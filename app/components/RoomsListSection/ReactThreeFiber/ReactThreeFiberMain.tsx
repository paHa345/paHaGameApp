"use client";

import React, { useEffect, useRef, useState } from "react";
import { CameraProps, Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Leva, useControls } from "leva";
import { PerfMonitor } from "r3f-monitor";
import Experience from "./Experience";
import {
  KeyboardControls,
  OrbitControls,
  PointerLockControls,
  useKeyboardControls,
  View,
} from "@react-three/drei";
import Interface from "./Interface/Interface";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/app/store";
import {
  ReactThreeFiberGameActions,
  setStartAttackStatus,
  setStartBlockAction,
  stopPlayerThrowBarrelAndCalculateImpact,
} from "@/app/store/ReactThreeFiberGameSlice";
import PreloadModelsComponent from "./PreloadModelsComponent";
import PlayerHealthPanel from "./Player/PlayerHealthPanel";
import CanvasClickHandler from "./CanvasClickHandler";
import { useFrame } from "@react-three/fiber";

const ReactThreeFiberMain = () => {
  const dispatch = useDispatch<AppDispatch>();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const container = useRef<HTMLDivElement>(null);
  // Реальный DOM-узел, а не RefObject — так не будет проблем с null в типах
  const [eventSource, setEventSource] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (container.current) setEventSource(container.current);
  }, []);

  // useEffect(() => {
  //   if (canvasRef !== null) {
  //     dispatch(ReactThreeFiberGameActions.setCanvasElement(canvasRef.current));
  //   }
  // }, []);

  const cameraSettings: CameraProps = {
    fov: 45,
    near: 0.1,
    far: 200,
    position: [4, 2, 6],
  };

  const { performanceMonitoring } = useControls({
    performanceMonitoring: true,
  });

  // useEffect(() => {
  //   document.addEventListener("mousemove", (e) => {
  //     if (document.pointerLockElement && document) {
  //       console.log(e.movementX);
  //       //   console.log(e.movementY);
  //     }
  //   });
  // });

  useEffect(() => {
    dispatch(
      ReactThreeFiberGameActions.setWindowHeightWidth({
        height: window.innerHeight,
        width: innerWidth,
      }),
    );
    const handleResize = () => {
      dispatch(
        ReactThreeFiberGameActions.setWindowHeightWidth({
          height: window.innerHeight,
          width: innerWidth,
        }),
      );
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  function RotatingBox() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((_, delta) => {
      if (!meshRef.current) return;
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.3;
    });

    return (
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    );
  }

  // --- Фигура для маленького View-превью ---
  function RotatingTorusKnot() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((_, delta) => {
      if (!meshRef.current) return;
      meshRef.current.rotation.y += delta;
    });
    return (
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[0.4, 0.15, 100, 16]} />
        <meshStandardMaterial color="hotpink" metalness={0.6} roughness={0.3} />
      </mesh>
    );
  }

  // const canvasClickHandler = (e: React.PointerEvent) => {
  //   e.preventDefault();
  //   // dispatch(ReactThreeFiberGameActions.setPlayerStartAttack());
  //   //левый клик
  //   if (e.button === 0) {
  //     dispatch(setStartAttackStatus({ page: 1, gameType: "werwer" }));
  //   }
  //   //правый клик
  //   if (e.button === 2) {
  //     dispatch(setStartBlockAction({ id: "player" }));
  //   }
  // };

  return (
    <>
      <div ref={container} className=" pt-5 h-full w-full absolute">
        <Leva collapsed></Leva>
        <KeyboardControls
          map={[
            { name: "forward", keys: ["ArrowUp", "KeyW"] },
            { name: "backward", keys: ["ArrowDown", "KeyS"] },
            { name: "leftward", keys: ["ArrowLeft", "KeyA"] },
            { name: "rightward", keys: ["ArrowRight", "KeyD"] },
            { name: "jump", keys: ["Space"] },
            { name: "escape", keys: ["Escape"] },
            { name: "rotateCamera", keys: ["F2"] },
            { name: "actionButton", keys: ["KeyE"] },
            { name: "throwObjectButton", keys: ["KeyF"] },
            { name: "showInventoryButton", keys: ["KeyI"] },
          ]}
        >
          <View index={0} style={{ position: "absolute", inset: 0, pointerEvents: "all" }}>
            <CanvasClickHandler></CanvasClickHandler>
            <fog attach="fog" args={["white", 20, 50]} />
            <Experience></Experience>
            {performanceMonitoring && <PerfMonitor position="top-left" />}
          </View>

          {eventSource && (
            <Canvas
              style={{
                position: "absolute",
                inset: 0,
                // pointerEvents: "none",
              }}
              gl={{
                toneMapping: THREE.NoToneMapping, // Отключаем тонирование
              }}
              // onPointerDown={canvasClickHandler}
              eventSource={eventSource}
              ref={canvasRef}
              className=" touch-none"
              shadows
              flat
              // camera={{
              //   fov: 45,
              //   near: 0.1,
              //   far: 200,
              //   position: [-4, 3, 6],
              // }}
            >
              <View.Port></View.Port>
            </Canvas>
          )}

          <Interface></Interface>
          <PlayerHealthPanel></PlayerHealthPanel>
        </KeyboardControls>
        {/* <PreloadModelsComponent></PreloadModelsComponent> */}
      </div>
    </>
  );

  // return (
  //   <main
  //     ref={container}
  //     style={{ position: "relative", width: "100vw", height: "100vh", overflow: "hidden" }}
  //   >
  //     <h1 style={{ position: "relative", zIndex: 3, padding: 20, color: "#fff" }}>
  //       HTML content here
  //       <View
  //         index={1}
  //         style={{
  //           position: "absolute",
  //           top: 80,
  //           right: 20,
  //           width: 200,
  //           height: 200,
  //           borderRadius: 8,
  //           overflow: "hidden",
  //           zIndex: 2,
  //         }}
  //       >
  //         <group>
  //           <color attach="background" args={["#222"]} />
  //           <ambientLight intensity={0.5} />
  //           <directionalLight position={[5, 5, 5]} intensity={1} />
  //           <RotatingTorusKnot />
  //           <OrbitControls />
  //         </group>
  //       </View>
  //     </h1>

  //     {/* 1. Полноэкранный View — основная 3D-сцена */}
  //     <View index={0} style={{ position: "absolute", inset: 0, background: "#1a1a2e" }}>
  //       <color attach="background" args={["#1a1a2e"]} />
  //       <ambientLight intensity={0.4} />
  //       <directionalLight position={[5, 5, 5]} intensity={1} />
  //       <RotatingBox />
  //       <OrbitControls />
  //     </View>

  //     {/* 3. Canvas — только «холст». Рендерит всё через View.Port */}
  //     {eventSource && (
  //       <Canvas
  //         eventSource={eventSource}
  //         style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
  //       >
  //         <View.Port />
  //       </Canvas>
  //     )}
  //   </main>
  // );
};

export default ReactThreeFiberMain;
