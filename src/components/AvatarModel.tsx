import { useRef } from "react";
import { useFrame } from "@react-three/fiber/native";
import { useGLTF } from "@react-three/drei/native";
import type { Group } from "three";

interface AvatarModelProps {
  /** URL to a .glb / .gltf human model. */
  url: string;
  /** Auto-rotate the model so the user sees it in the round. */
  autoRotate?: boolean;
}

/**
 * Loads and displays a 3D human .glb and (optionally) slowly spins it.
 * Suspense-driven: wrap in <Suspense> upstream to show a loader while it
 * downloads + parses.
 */
export function AvatarModel({ url, autoRotate = true }: AvatarModelProps) {
  const group = useRef<Group>(null);
  const { scene } = useGLTF(url);

  useFrame((_, delta) => {
    if (autoRotate && group.current) {
      group.current.rotation.y += delta * 0.4;
    }
  });

  // Center-ish framing for a typical full-body humanoid model.
  return (
    <group ref={group} position={[0, -1, 0]} scale={1}>
      <primitive object={scene} />
    </group>
  );
}

/** Hint the loader to prefetch a model URL (call before navigating). */
export function preloadAvatar(url: string) {
  useGLTF.preload(url);
}

// Free GPU/CPU memory for previously loaded models when appropriate.
export function clearAvatar(url: string) {
  useGLTF.clear(url);
}
