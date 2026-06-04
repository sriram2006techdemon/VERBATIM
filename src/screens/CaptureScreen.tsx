import { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { PhotoPicker } from "../components/PhotoPicker";
import { getAvatarProvider } from "../services/avatarService";
import type { AvatarJobStatus, SourcePhoto } from "../types/avatar";
import type { RootStackParamList } from "../navigation";

type Props = NativeStackScreenProps<RootStackParamList, "Capture">;

export function CaptureScreen({ navigation }: Props) {
  const [photo, setPhoto] = useState<SourcePhoto | undefined>();
  const [status, setStatus] = useState<AvatarJobStatus>("idle");
  const [message, setMessage] = useState<string>("");

  const busy = status === "uploading" || status === "processing";

  async function buildAvatar() {
    if (!photo) return;
    const provider = getAvatarProvider();
    try {
      const avatar = await provider.generate([photo], (s, m) => {
        setStatus(s);
        setMessage(m ?? "");
      });
      setStatus("ready");
      navigation.navigate("Viewer", { avatar });
    } catch (e) {
      setStatus("error");
      setMessage(e instanceof Error ? e.message : "Something went wrong.");
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Build your 3D twin</Text>
      <Text style={styles.subtitle}>
        Take or pick a clear, front-facing selfie. We'll reconstruct a
        photorealistic 3D human you can view in the round.
      </Text>

      <PhotoPicker photo={photo} onPhoto={setPhoto} />

      <TouchableOpacity
        style={[styles.cta, (!photo || busy) && styles.ctaDisabled]}
        disabled={!photo || busy}
        onPress={buildAvatar}
      >
        {busy ? (
          <View style={styles.ctaBusy}>
            <ActivityIndicator color="white" />
            <Text style={styles.ctaText}>{message || "Working…"}</Text>
          </View>
        ) : (
          <Text style={styles.ctaText}>🧍 Generate avatar</Text>
        )}
      </TouchableOpacity>

      {status === "error" ? (
        <Text style={styles.error}>{message}</Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    gap: 24,
    justifyContent: "center",
    backgroundColor: "#0b0b12",
  },
  title: { color: "white", fontSize: 28, fontWeight: "800", textAlign: "center" },
  subtitle: { color: "#9a9ab0", fontSize: 15, textAlign: "center", lineHeight: 22 },
  cta: {
    backgroundColor: "#5b5bff",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  ctaDisabled: { opacity: 0.4 },
  ctaBusy: { flexDirection: "row", alignItems: "center", gap: 10 },
  ctaText: { color: "white", fontSize: 16, fontWeight: "700" },
  error: { color: "#ff6b6b", textAlign: "center" },
});
