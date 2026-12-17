import { View } from "@react-three/drei";
import React, { useRef } from "react";
import * as THREE from "three";

import { ModelInstance } from "../../PlayerModelInstance";
import { useFrame } from "@react-three/fiber";
import { useSelector } from "react-redux";
import { IReactThreeFiberGameSlice } from "@/app/store/ReactThreeFiberGameSlice";

const PlayerModelMain = () => {
  const playerModelRef = useRef<THREE.Object3D>(null);

  const previewModelRotationDirection = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.previewModelRotation,
  );

  const shieldModelName = useSelector(
    (state: IReactThreeFiberGameSlice) =>
      state.ReactThreeFiberGameState.playerItems.equipment.shield.modelName,
  );

  const swordModelName = useSelector(
    (state: IReactThreeFiberGameSlice) =>
      state.ReactThreeFiberGameState.playerItems.equipment.weapon.modelName,
  );

  const animationName = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.previewModelAnimation,
  );

  useFrame((state, delta) => {
    if (!playerModelRef.current) return;
    if (previewModelRotationDirection === null) return;

    switch (previewModelRotationDirection) {
      case "left": {
        playerModelRef.current.rotation.y -= Math.PI * delta;
        break;
      }
      case "right": {
        playerModelRef.current.rotation.y += Math.PI * delta;
        break;
      }
    }
  });
  return (
    <>
      <ModelInstance
        position={[0, -2.5, -1]}
        playerModelRef={playerModelRef}
        playerModelScale={2}
        animationName={animationName}
        rightArmSwordModelName={swordModelName}
        leftArmShieldModelName={shieldModelName}
      ></ModelInstance>
    </>
  );
};

export default PlayerModelMain;
