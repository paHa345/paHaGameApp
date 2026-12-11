"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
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
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "@/app/store";
import {
  IReactThreeFiberGameSlice,
  ReactThreeFiberGameActions,
  setStartAttackStatus,
  setStartBlockAction,
  stopPlayerThrowBarrelAndCalculateImpact,
} from "@/app/store/ReactThreeFiberGameSlice";
import PreloadModelsComponent from "./PreloadModelsComponent";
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

  const userResolution = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.userResolution,
  );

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
          <div
            ref={container}
            style={{
              // Этот div теперь отвечает только за позиционирование View
              position: "relative",
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* Контейнер для View, который мы будем масштабировать */}
            <div
              id="game-view-container"
              style={{
                width: `${userResolution.width}px`, // ← ваше фиксированное разрешение
                height: `${userResolution.height}px`,
                transformOrigin: "center center", // масштабирование из центра
                // transform будет задаваться динамически
              }}
            >
              <View index={0} style={{ width: "100%", height: "100%", pointerEvents: "all" }}>
                <CanvasClickHandler />
                <fog attach="fog" args={["white", 20, 50]} />
                <Experience />
                {performanceMonitoring && <PerfMonitor position="top-left" />}
              </View>
            </div>
          </div>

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
            >
              <View.Port></View.Port>
            </Canvas>
          )}
          <Interface></Interface>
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
