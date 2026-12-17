import { AppDispatch } from "@/app/store";
import {
  IReactThreeFiberGameSlice,
  ReactThreeFiberGameActions,
} from "@/app/store/ReactThreeFiberGameSlice";
import {
  GradientTexture,
  OrbitControls,
  useGLTF,
  useKeyboardControls,
  useTexture,
  View,
} from "@react-three/drei";
import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import InventoryMenuMain from "./InventoryMenuMain";
import * as THREE from "three";
import { useFrame, useGraph } from "@react-three/fiber";
import { ModelInstance } from "../../PlayerModelInstance";
import PlayerModelMain from "./PlayerModelMain";

const InventoryMain = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [subscribeKeys, getKeys] = useKeyboardControls();
  const showInventory = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.showInventory,
  );

  const currentResolution = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.userResolution,
  );

  useEffect(() => {
    const unsubscribeThrowObject = subscribeKeys(
      (state) => {
        return state.showInventoryButton;
      },
      (value) => {
        if (value) {
          dispatch(ReactThreeFiberGameActions.setShowHideInventory(!showInventory));

          // showInventory ? console.log("HideInventory") : console.log("ShowInventory");
        }
      },
    );

    return () => {
      unsubscribeThrowObject();
    };
  }, [showInventory]);
  return (
    <>
      {showInventory && <InventoryMenuMain></InventoryMenuMain>}

      <View
        index={1}
        visible={showInventory}
        style={{
          borderRadius: 8,
          overflow: "hidden",

          top: `${currentResolution.height / 20}px`,
          right: `${currentResolution.height / 5.5}px`,
          width: `${currentResolution.height / 4.2}px`,
          height: `${(currentResolution.height / 4.2) * 1.2}px`,
        }}
        className={` absolute `}
      >
        <color attach="background" args={["#222"]} />

        <group>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} />

          <mesh scale={[-1, 1, 1]}>
            {" "}
            <sphereGeometry args={[50, 32, 32]} />
            <meshBasicMaterial side={THREE.BackSide} depthWrite={false}>
              <GradientTexture
                stops={[0, 0.5, 1]}
                colors={["#86fcbd", "#abfc86", "#fafc86"]}
                size={512}
              />
            </meshBasicMaterial>
          </mesh>

          <mesh>
            <group>
              <PlayerModelMain></PlayerModelMain>
            </group>
          </mesh>
          <OrbitControls />
        </group>
      </View>
    </>
  );
};

export default InventoryMain;
