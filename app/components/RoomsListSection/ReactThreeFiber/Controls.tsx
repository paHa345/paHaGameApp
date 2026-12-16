import { AppDispatch } from "@/app/store";
import {
  IReactThreeFiberGameSlice,
  ReactThreeFiberGameActions,
} from "@/app/store/ReactThreeFiberGameSlice";
import { PointerLockControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

const Controls = () => {
  const controls = useRef(null);
  const dispatch = useDispatch<AppDispatch>();
  const gamePauseStatus = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.gamePauseStatus,
  );

  const userResolution = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.userResolution,
  );

  const { gl } = useThree();

  useEffect(() => {
    console.log("Pause");
    if (!gamePauseStatus) {
      gl.domElement.requestPointerLock({
        unadjustedMovement: true,
      });
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Ошибка при переходе в полноэкранный режим: ${err.message}`);
      });
    }
    if (gamePauseStatus) {
      document.exitPointerLock();
    }
  }, [gamePauseStatus]);

  useEffect(() => {
    const container = document.getElementById("game-view-container");
    if (!container) return;

    const updateScale = () => {
      // Если мы в полноэкранном режиме, масштабируем контейнер под размер экрана
      if (document.fullscreenElement) {
        dispatch(ReactThreeFiberGameActions.setFullscreenMode(true));

        const scale = Math.min(
          window.innerWidth / userResolution.width,
          window.innerHeight / userResolution.height,
        );
        container.style.transform = `scale(${scale})`;
      } else {
        // В обычном режиме возвращаем исходный размер
        dispatch(ReactThreeFiberGameActions.setFullscreenMode(false));

        container.style.transform = "scale(1)";
      }
    };

    // Слушаем изменения полноэкранного режима
    document.addEventListener("fullscreenchange", updateScale);
    // И изменения размера окна (на всякий случай)
    window.addEventListener("resize", updateScale);

    // Вызываем один раз при монтировании
    updateScale();

    return () => {
      document.removeEventListener("fullscreenchange", updateScale);
      window.removeEventListener("resize", updateScale);
    };
  }, [userResolution]);

  // useEffect(() => {
  //   const canvas = gl.domElement;

  //   const handleMouseMove = (e: MouseEvent) => {
  //     if (document.pointerLockElement && document) {
  //       const mouseVector = {
  //         x: (e.movementX / canvas.height) * 2,
  //         y: (e.movementY / canvas.width) * 2,
  //       };
  //       dispatch(ReactThreeFiberGameActions.setMouseCoords(mouseVector));
  //     }
  //   };

  //   canvas.addEventListener("mousemove", handleMouseMove);
  //   return () => {
  //     canvas.removeEventListener("mousemove", handleMouseMove);
  //   };
  // }, [gl]);

  return <></>;
  // <PointerLockControls ref={controls} />;
};

export default Controls;
