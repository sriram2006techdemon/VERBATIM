import type {
  AvatarProvider,
  GeneratedAvatar,
  ProgressFn,
  SourcePhoto,
} from "../../types/avatar";

/**
 * MockProvider lets the whole app run end-to-end with zero backend / API keys.
 * It ignores the photos and returns a known-good public photoreal human .glb
 * after a short simulated "processing" delay.
 *
 * Use this for development and for verifying the 3D viewer works. Switch to a
 * real provider (see readyPlayerMeProvider.ts) for actual face reconstruction.
 */
export class MockProvider implements AvatarProvider {
  readonly name = "mock";

  // A small, CORS-friendly, well-known glTF human-ish model from the
  // Khronos sample assets. Replace with any .glb you like.
  private readonly demoModelUrl =
    "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/CesiumMan/glTF-Binary/CesiumMan.glb";

  async generate(
    photos: SourcePhoto[],
    onProgress?: ProgressFn
  ): Promise<GeneratedAvatar> {
    onProgress?.("uploading", `Uploading ${photos.length} photo(s)…`);
    await delay(700);

    onProgress?.("processing", "Reconstructing 3D face & body…");
    await delay(1500);

    onProgress?.("ready", "Avatar ready");
    return {
      modelUrl: this.demoModelUrl,
      provider: this.name,
    };
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
