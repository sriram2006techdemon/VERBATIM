/**
 * Shared types for the avatar pipeline.
 */

/** A photo the user captured or picked, ready to send to a provider. */
export interface SourcePhoto {
  /** Local file URI (file://...). */
  uri: string;
  width: number;
  height: number;
  /** MIME type, e.g. "image/jpeg". */
  mimeType?: string;
}

/** Status of an avatar-generation job. */
export type AvatarJobStatus = "idle" | "uploading" | "processing" | "ready" | "error";

/** The finished, renderable avatar. */
export interface GeneratedAvatar {
  /** Remote or local URI to a .glb/.gltf model. */
  modelUrl: string;
  /** Optional preview image URI. */
  thumbnailUrl?: string;
  /** Provider that produced it, for debugging. */
  provider: string;
}

/** Progress callback so the UI can show a spinner / percentage. */
export type ProgressFn = (status: AvatarJobStatus, message?: string) => void;

/**
 * The contract every avatar backend must satisfy. Swap implementations
 * (Ready Player Me, Avaturn, your own ML service, a local mock) without
 * touching any UI code.
 */
export interface AvatarProvider {
  readonly name: string;
  /**
   * Turn one or more source photos into a renderable 3D human.
   * Should call `onProgress` as it advances and reject on failure.
   */
  generate(photos: SourcePhoto[], onProgress?: ProgressFn): Promise<GeneratedAvatar>;
}
