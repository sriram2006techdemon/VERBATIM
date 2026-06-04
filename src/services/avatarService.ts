import Constants from "expo-constants";
import type { AvatarProvider } from "../types/avatar";
import { MockProvider } from "./providers/mockProvider";
import { ReadyPlayerMeProvider } from "./providers/readyPlayerMeProvider";

/**
 * Single place that decides which avatar backend the app uses.
 *
 * Controlled by `expo.extra.avatarProvider` in app.json:
 *   - "mock"            -> runs offline, returns a demo human model
 *   - "ready-player-me" -> real selfie-to-avatar reconstruction
 *
 * The rest of the app only ever talks to the AvatarProvider interface, so
 * adding "avaturn", "my-own-ml", etc. is a one-line change here.
 */
export function getAvatarProvider(): AvatarProvider {
  const extra = (Constants.expoConfig?.extra ?? {}) as {
    avatarProvider?: string;
    readyPlayerMeSubdomain?: string;
  };

  switch (extra.avatarProvider) {
    case "ready-player-me":
      return new ReadyPlayerMeProvider(extra.readyPlayerMeSubdomain ?? "demo");
    case "mock":
    default:
      return new MockProvider();
  }
}
