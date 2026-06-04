import type {
  AvatarProvider,
  GeneratedAvatar,
  ProgressFn,
  SourcePhoto,
} from "../../types/avatar";

/**
 * Ready Player Me selfie -> avatar adapter.
 *
 * RPM exposes a "photo to avatar" flow: you POST a selfie to their avatar
 * endpoint and receive an avatar id, from which you build a .glb URL. This is a
 * real, production face-reconstruction backend — you only need an RPM account
 * and your application subdomain.
 *
 * Docs: https://docs.readyplayer.me/  (Avatar Creator / Avatar API)
 *
 * NOTE: RPM's exact endpoints and auth evolve. This adapter is intentionally
 * thin and isolated so you can update the two fetch() calls below without
 * touching the rest of the app. If RPM changes, only this file changes.
 */
export class ReadyPlayerMeProvider implements AvatarProvider {
  readonly name = "ready-player-me";

  constructor(
    private readonly subdomain: string,
    private readonly apiBase = "https://api.readyplayer.me/v1"
  ) {}

  async generate(
    photos: SourcePhoto[],
    onProgress?: ProgressFn
  ): Promise<GeneratedAvatar> {
    if (photos.length === 0) {
      throw new Error("At least one photo is required.");
    }

    onProgress?.("uploading", "Uploading selfie to Ready Player Me…");

    const selfie = photos[0];
    const base64 = await uriToBase64(selfie.uri);

    // 1) Create an avatar from the photo.
    const createRes = await fetch(`${this.apiBase}/avatars`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: {
          // RPM accepts a data URL for the selfie in the photo-to-avatar flow.
          base64Image: `data:${selfie.mimeType ?? "image/jpeg"};base64,${base64}`,
          subdomain: this.subdomain,
        },
      }),
    });

    if (!createRes.ok) {
      throw new Error(
        `Ready Player Me create failed: ${createRes.status} ${await safeText(createRes)}`
      );
    }

    const created = (await createRes.json()) as { data?: { id?: string } };
    const avatarId = created?.data?.id;
    if (!avatarId) {
      throw new Error("Ready Player Me did not return an avatar id.");
    }

    onProgress?.("processing", "Building 3D model…");

    // 2) The .glb is served from a deterministic URL once the avatar exists.
    const modelUrl = `https://models.readyplayer.me/${avatarId}.glb`;
    const thumbnailUrl = `https://models.readyplayer.me/${avatarId}.png`;

    onProgress?.("ready", "Avatar ready");
    return { modelUrl, thumbnailUrl, provider: this.name };
  }
}

async function uriToBase64(uri: string): Promise<string> {
  // Lazy import keeps expo-file-system out of web bundles that don't need it.
  const FileSystem = await import("expo-file-system");
  return FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });
}

async function safeText(res: Response): Promise<string> {
  try {
    return await res.text();
  } catch {
    return "<no body>";
  }
}
