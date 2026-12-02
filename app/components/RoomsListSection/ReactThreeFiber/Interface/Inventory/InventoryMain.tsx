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
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import InventoryMenuMain from "./InventoryMenuMain";
import * as THREE from "three";
import { useGraph } from "@react-three/fiber";

const InventoryMain = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [subscribeKeys, getKeys] = useKeyboardControls();
  const showInventory = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.showInventory,
  );

  const { scene, animations, nodes } = useGLTF("./models/characters/2/character-a.glb", true);

  const cloneModel = useMemo(() => scene.clone(), [scene]);

  const { nodes: clonedNodes } = useGraph(cloneModel);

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
      {showInventory && <InventoryMenuMain isMobile={isMobile}></InventoryMenuMain>}

      <View
        index={1}
        visible={showInventory}
        style={{
          borderRadius: 8,
          overflow: "hidden",
        }}
        className={` absolute top-[5%] left-[30%] w-[200px] h-[300px]`}
      >
        <color attach="background" args={["#222"]} />

        <group>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} />

          {/* Скайбокс: камера внутри сферы */}
          <mesh scale={[-1, 1, 1]}>
            {" "}
            {/* ← отрицательный scale по X = инверсия нормалей */}
            <sphereGeometry args={[50, 32, 32]} />
            <meshBasicMaterial side={THREE.BackSide} depthWrite={false}>
              <GradientTexture
                stops={[0, 0.5, 1]}
                colors={[
                  "rgba(189, 255, 191, 0.99)",
                  "rgba(228, 252, 159, 0.99)",
                  "rgba(252, 237, 159, 0.99)",
                ]}
                size={512}
              />
            </meshBasicMaterial>
          </mesh>

          <mesh>
            <group>
              <primitive
                // ref={playerModelRef}
                position={[0, -0.6, 0]}
                object={cloneModel}
                scale={0.4}
                castShadow
                dispose={null}
              >
                {/* <meshBasicMaterial map={playerTexture} /> */}
              </primitive>
              {/* <Suspense fallback={null}>
              {createPortal(<RightHandWeapon></RightHandWeapon>, player.nodes["arm-right"])}
              {createPortal(<LeftHandShield></LeftHandShield>, player.nodes["arm-left"])}
            </Suspense> */}
            </group>
          </mesh>
          <OrbitControls />
        </group>
      </View>
    </>
  );
};

export default InventoryMain;
