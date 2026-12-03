import { useGLTF, Clone } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";

interface IModelInstanceProp {
  position: [number, number, number];
  playerModelRef: React.RefObject<THREE.Mesh<
    THREE.BufferGeometry<THREE.NormalBufferAttributes, THREE.BufferGeometryEventMap>,
    THREE.Material | THREE.Material[],
    THREE.Object3DEventMap
  > | null>;
  playerModelScale: number;
}

export function ModelInstance({ position, playerModelRef, playerModelScale }: IModelInstanceProp) {
  const { scene, nodes } = useGLTF("./models/characters/2/character-a.glb", true);

  //   for (const name in nodes) {
  //     nodes[name].castShadow = true;
  //   }

  const clonedScene = useMemo(() => scene.clone(), [scene]);
  return (
    <primitive
      object={clonedScene}
      position={position}
      ref={playerModelRef}
      scale={playerModelScale}
      castShadow
      dispose={null}
    />
  );
}
