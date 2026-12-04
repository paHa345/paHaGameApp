import { useGLTF, Clone, useAnimations } from "@react-three/drei";
import { createPortal, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo } from "react";
import * as THREE from "three";
import PlayerPreviewRightHandSword from "./PlayerPreviewRightHandSword";
import PlayerPreviewLeftHandShield from "./PlayerPreviewLeftHandShield";

interface IModelInstanceProp {
  position: [number, number, number];
  playerModelRef: React.RefObject<THREE.Mesh<
    THREE.BufferGeometry<THREE.NormalBufferAttributes, THREE.BufferGeometryEventMap>,
    THREE.Material | THREE.Material[],
    THREE.Object3DEventMap
  > | null>;
  playerModelScale: number;
  animationName?: string; // какую анимацию играть
  playing?: boolean; // пауза/плей
}

export function ModelInstance({ position, playerModelRef, playerModelScale }: IModelInstanceProp) {
  const { scene, nodes, animations } = useGLTF("./models/characters/2/character-a.glb", true);

  //   for (const name in nodes) {
  //     nodes[name].castShadow = true;
  //   }

  const clonedScene = useMemo(() => scene.clone(), [scene]);
  const { actions, names } = useAnimations(animations, clonedScene);

  const rightArm = useMemo(() => clonedScene.getObjectByName("arm-right") ?? null, [clonedScene]);
  const leftArm = useMemo(() => clonedScene.getObjectByName("arm-left") ?? null, [clonedScene]);

  useEffect(() => {
    // ✅ выбираем клип по имени, с fallback

    const action = actions[animations[2]?.name];
    if (!action) return;

    // ✅ запуск без stop/fadeOut
    action.reset().fadeIn(0.1).play();

    return () => {
      action.fadeOut(0.1);
    };
  }, [actions, names]);

  return (
    <>
      <primitive
        object={clonedScene}
        position={position}
        ref={playerModelRef}
        scale={playerModelScale}
        castShadow
        dispose={null}
        rotation-y={Math.PI / 6}
      />
      {rightArm && leftArm && (
        <Suspense fallback={null}>
          ({createPortal(<PlayerPreviewRightHandSword></PlayerPreviewRightHandSword>, rightArm)})
          {createPortal(<PlayerPreviewLeftHandShield></PlayerPreviewLeftHandShield>, leftArm)}
        </Suspense>
      )}
    </>
  );
}
