import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import type { SourcePhoto } from "../types/avatar";

interface PhotoPickerProps {
  onPhoto: (photo: SourcePhoto) => void;
  photo?: SourcePhoto;
}

/**
 * Lets the user grab a selfie either from the camera or the photo library,
 * normalizes the result into our SourcePhoto type, and previews it.
 */
export function PhotoPicker({ onPhoto, photo }: PhotoPickerProps) {
  const [error, setError] = useState<string | null>(null);

  async function takePhoto() {
    setError(null);
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      setError("Camera permission denied.");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.9,
      allowsEditing: true,
      aspect: [1, 1],
    });
    handleResult(result);
  }

  async function pickFromLibrary() {
    setError(null);
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.9,
      allowsEditing: true,
      aspect: [1, 1],
    });
    handleResult(result);
  }

  function handleResult(result: ImagePicker.ImagePickerResult) {
    if (result.canceled || result.assets.length === 0) return;
    const a = result.assets[0];
    onPhoto({
      uri: a.uri,
      width: a.width ?? 0,
      height: a.height ?? 0,
      mimeType: a.mimeType ?? "image/jpeg",
    });
  }

  return (
    <View style={styles.container}>
      <View style={styles.preview}>
        {photo ? (
          <Image source={{ uri: photo.uri }} style={styles.previewImage} />
        ) : (
          <Text style={styles.placeholder}>No photo yet</Text>
        )}
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={takePhoto}>
          <Text style={styles.buttonText}>📸 Take selfie</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={pickFromLibrary}>
          <Text style={styles.buttonText}>🖼️ Choose photo</Text>
        </TouchableOpacity>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 16, alignItems: "center" },
  preview: {
    width: 220,
    height: 220,
    borderRadius: 16,
    backgroundColor: "#15151f",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#2a2a3a",
  },
  previewImage: { width: "100%", height: "100%" },
  placeholder: { color: "#6b6b80" },
  row: { flexDirection: "row", gap: 12 },
  button: {
    backgroundColor: "#5b5bff",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  buttonText: { color: "white", fontWeight: "600" },
  error: { color: "#ff6b6b" },
});
