import * as THREE from "three";

import React, { useEffect, useRef, useState } from "react";
import {
  CapsuleCollider,
  CuboidCollider,
  RapierRigidBody,
  RigidBody,
  useRapier,
} from "@react-three/rapier";
import { useAnimations, useGLTF, useTexture } from "@react-three/drei";
import { useControls } from "leva";
import { useFrame, useThree } from "@react-three/fiber";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "@/app/store";
import {
  IReactThreeFiberGameSlice,
  ReactThreeFiberGameActions,
} from "@/app/store/ReactThreeFiberGameSlice";
import AncientOrc from "../AncientOrcEnemy/AncientOrcEnemy";
import { conditionPatternStatus } from "@/app/types";
import MainTreesComponent from "./MainTreesComponent";
import MainTreeLog from "./MainTreeLog";
import NPCMain from "./NPCMain";
import MainDesertMountainsComponent from "./MainDesertMountainsComponent";
import Platforms from "./Platforms";
import Houses from "./Houses";
import SparksMain from "../Effects/Sparks/SparksMain";
import BarrelsMain from "./Barrels/BarrelsMain";
import Bounds from "./Bounds";
import Grass from "./Grass";

// const floor1Material = new THREE.MeshStandardMaterial({ color: "limegreen" });
// const floor2Material = new THREE.MeshStandardMaterial({ color: "greenyellow" });
// const obstacMaterial = new THREE.MeshStandardMaterial({ color: "orangered" });
// const wallMaterial = new THREE.MeshStandardMaterial({ color: "slategrey" });

export function Trees() {
  const treeHigh = useGLTF("./models/MiniForest/tree-high.glb");
  const patchGrass = useGLTF("./models/MiniForest/patch-grass.glb");
  const rocksHigh = useGLTF("./models/MiniForest/rocks-high.glb");

  treeHigh.scene.children.forEach((mesh) => {
    mesh.castShadow = true;
  });

  rocksHigh.scene.children.forEach((mesh) => {
    mesh.castShadow = true;
  });

  return (
    <>
      <mesh position={[0, -0.1, -1.2]}>
        <primitive object={patchGrass.scene} scale={3} receiveShadow></primitive>
      </mesh>
      <RigidBody
        type="fixed"
        colliders="hull"
        position={[0, 0.01, -1.2]}
        restitution={0.2}
        friction={0}
      >
        <primitive object={treeHigh.scene} scale={3} castShadow>
          {/* <meshBasicMaterial map={forestTexture} /> */}
        </primitive>
      </RigidBody>

      <RigidBody type="fixed" colliders="hull" position={[5, 1, 0]} restitution={0.2} friction={0}>
        <primitive object={rocksHigh.scene} scale={2} castShadow>
          {/* <meshBasicMaterial map={forestTexture} /> */}
        </primitive>
      </RigidBody>
    </>
  );
}

const ForestLevel = () => {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <>
      <Bounds></Bounds>
      <Grass></Grass>
      <Trees></Trees>
      <MainTreesComponent></MainTreesComponent>
      <MainTreeLog></MainTreeLog>
      <Platforms></Platforms>
      <NPCMain></NPCMain>
      <MainDesertMountainsComponent></MainDesertMountainsComponent>
      <Houses></Houses>
      <SparksMain></SparksMain>
      <BarrelsMain></BarrelsMain>
      {/* <StartGameMenuMain></StartGameMenuMain> */}

      {/* <Enemyes></Enemyes> */}
    </>
  );
};

export default ForestLevel;
