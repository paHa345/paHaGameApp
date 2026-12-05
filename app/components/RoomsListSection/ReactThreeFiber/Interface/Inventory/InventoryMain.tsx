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
import { useGraph } from "@react-three/fiber";
import { ModelInstance } from "../../PlayerModelInstance";

const InventoryMain = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [subscribeKeys, getKeys] = useKeyboardControls();
  const showInventory = useSelector(
    (state: IReactThreeFiberGameSlice) =>
      state.ReactThreeFiberGameState.showInventory,
  );
  const playerModelRef = useRef<THREE.Mesh>(null);

  // const { scene, animations, nodes } = useGLTF("./models/characters/2/character-a.glb", true);

  // const cloneModel = useMemo(() => scene.clone(), [scene]);

  // const { nodes: clonedNodes } = useGraph(cloneModel);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const unsubscribeThrowObject = subscribeKeys(
      (state) => {
        return state.showInventoryButton;
      },
      (value) => {
        if (value) {
          dispatch(
            ReactThreeFiberGameActions.setShowHideInventory(!showInventory),
          );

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
      {showInventory && (
        <InventoryMenuMain isMobile={isMobile}></InventoryMenuMain>
      )}
      <View
        index={1}
        visible={showInventory}
        style={{
          borderRadius: 8,
          overflow: "hidden",
        }}
        className={` absolute top-[6%] xl:top-[9%] right-[15%] xl:right-[18%]  w-[150px] xl:w-[200px] h-[180px] xl:h-[260px]`}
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
              {/* <primitive
                // ref={playerModelRef}
                position={[0, -0.6, 0]}
                object={cloneModel}
                scale={0.4}
                castShadow
                dispose={null}
              >
              </primitive> */}
              <ModelInstance
                position={[0, -2.5, 0]}
                playerModelRef={playerModelRef}
                playerModelScale={2}
              ></ModelInstance>
            </group>
          </mesh>
          <OrbitControls />
        </group>
      </View>
    </>
  );
};

export default InventoryMain;
