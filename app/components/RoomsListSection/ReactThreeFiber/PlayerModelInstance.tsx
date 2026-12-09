import { useGLTF, Clone, useAnimations } from "@react-three/drei";
import { clone as skeletonClone } from "three/examples/jsm/utils/SkeletonUtils.js";

import { createPortal, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import PlayerPreviewRightHandSword from "./PlayerPreviewRightHandSword";
import PlayerPreviewLeftHandShield from "./PlayerPreviewLeftHandShield";

interface IModelInstanceProp {
  position: [number, number, number];
  playerModelRef: React.RefObject<THREE.Object3D<THREE.Object3DEventMap> | null>;
  playerModelScale: number;
  animationName: string; // какую анимацию играть
  playing?: boolean; // пауза/плей
  rightArmSwordModelName: string | undefined;
  leftArmShieldModelName: string | undefined;
}

export function ModelInstance({
  position,
  playerModelRef,
  playerModelScale,
  animationName,
  rightArmSwordModelName,
  leftArmShieldModelName,
}: IModelInstanceProp) {
  const { scene, nodes, animations } = useGLTF("./models/characters/2/character-a.glb", true);

  //   for (const name in nodes) {
  //     nodes[name].castShadow = true;
  //   }

  const clonedScene = useMemo(() => skeletonClone(scene), [scene]);
  const { actions, names } = useAnimations(animations, clonedScene);

  const rightArm = useMemo(() => clonedScene.getObjectByName("arm-right") ?? null, [clonedScene]);
  const leftArm = useMemo(() => clonedScene.getObjectByName("arm-left") ?? null, [clonedScene]);

  useEffect(() => {
    const action = actions[animationName];
    if (!action) return;

    // ✅ запуск без stop/fadeOut
    action.reset().fadeIn(0.1).play();

    return () => {
      action.fadeOut(0.1);
    };
  }, [actions, names, animationName]);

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
          {createPortal(
            <PlayerPreviewRightHandSword
              swordModelName={rightArmSwordModelName}
            ></PlayerPreviewRightHandSword>,
            rightArm,
          )}
          {createPortal(
            <PlayerPreviewLeftHandShield
              shieldModelName={leftArmShieldModelName}
            ></PlayerPreviewLeftHandShield>,
            leftArm,
          )}
        </Suspense>
      )}
    </>
  );
}
