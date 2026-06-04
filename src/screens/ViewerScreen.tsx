import { Suspense } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { Canvas } from "@react-three/fiber/native";
import { OrbitControls } from "@react-three/drei/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AvatarModel } from "../components/AvatarModel";
import type { RootStackParamList } from "../navigation";

type Props = NativeStackScreenProps<RootStackParamList, "Viewer">;

export function ViewerScreen({ route }: Props) {
  const { avatar } = route.params;

  return (
    <View style={styles.container}>
      <Canvas camera={{ position: [0, 0.5, 3.2], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 5, 2]} intensity={1.2} />
        <directionalLight position={[-3, 2, -2]} intensity={0.5} />
        <Suspense fallback={null}>
          <AvatarModel url={avatar.modelUrl} />
        </Suspense>
        <OrbitControls enablePan={false} minDistance={1.5} maxDistance={6} />
      </Canvas>

      <View style={styles.badge} pointerEvents="none">
        <Text style={styles.badgeText}>Drag to rotate · pinch to zoom</Text>
        <Text style={styles.providerText}>provider: {avatar.provider}</Text>
      </View>

      {/* Visible until the GLB finishes loading (Canvas renders over it). */}
      <View style={styles.loaderHint} pointerEvents="none">
        <ActivityIndicator color="#5b5bff" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0b12" },
  badge: {
    position: "absolute",
    bottom: 28,
    alignSelf: "center",
    backgroundColor: "rgba(20,20,30,0.7)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    alignItems: "center",
  },
  badgeText: { color: "white", fontSize: 13 },
  providerText: { color: "#6b6b80", fontSize: 11, marginTop: 2 },
  loaderHint: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    zIndex: -1,
  },
});
