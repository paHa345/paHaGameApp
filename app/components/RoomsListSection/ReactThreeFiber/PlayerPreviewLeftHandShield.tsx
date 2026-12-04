import { IReactThreeFiberGameSlice } from "@/app/store/ReactThreeFiberGameSlice";
import { useGLTF, useTexture } from "@react-three/drei";
import React, { useEffect, useMemo, useRef } from "react";
import { useSelector } from "react-redux";
import * as THREE from "three";

const PlayerPreviewLeftHandShield = () => {
  const shieldModelName = useSelector(
    (state: IReactThreeFiberGameSlice) =>
      state.ReactThreeFiberGameState.playerItems.equipment.shield.modelName,
  );

  if (!shieldModelName) return null;

  return <LeftHandShieldModel key={shieldModelName} modelName={shieldModelName} />;
};

type ShieldModelProps = { modelName: string };

const LeftHandShieldModel = ({ modelName }: ShieldModelProps) => {
  const { scene } = useGLTF(`./models/Shields/${modelName}.glb`);
  const colorMap = useTexture("./models/Shields/Texture_MAp_shields.png");
  const meshRef = useRef<THREE.Mesh>(null);

  const mesh = useMemo(() => scene.clone(), [scene]);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ map: colorMap }), [colorMap]);

  useEffect(() => () => material.dispose(), [material]);

  return (
    <primitive
      object={mesh}
      ref={meshRef}
      scale={1}
      position={[0.48, -1.2, 0.2]}
      // rotation-x={`${blockStatus ? Math.PI / 4 : Math.PI * 2}`}
      rotation-y={Math.PI / 6}
      rotation-z={-Math.PI * 2}
      dispose={null}
      // object={scene}
      material={material}
    ></primitive>
  );
};

export default PlayerPreviewLeftHandShield;
