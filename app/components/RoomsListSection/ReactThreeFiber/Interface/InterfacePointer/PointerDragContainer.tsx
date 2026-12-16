import { IReactThreeFiberGameSlice } from "@/app/store/ReactThreeFiberGameSlice";
import React from "react";
import { useSelector } from "react-redux";
import styles from "./pointerDragContainer.module.css";

const PointerDragContainer = () => {
  const dragItem = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.playerItems.dragItem.item,
  );

  const currentResolution = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.userResolution,
  );
  return (
    <>
      {dragItem.id ? (
        <div
          style={{
            height: ` ${currentResolution.width / 30}px`,
            width: ` ${currentResolution.width / 30}px`,
            right: ` ${currentResolution.width / 40}px`,
            bottom: ` ${currentResolution.width / 40}px`,
          }}
          className={` ${styles.gradientBorder} dragObjectContainer 
          absolute overflow-hidden `}
        >
          <img
            style={{
              top: `${dragItem?.position?.top}%`,
              left: `${dragItem?.position?.left}%`,
            }}
            className={` h-[500%] relative max-w-none `}
            src="/RPGUI/icons.png"
            alt="icons"
          />
        </div>
      ) : (
        <div></div>
      )}
    </>
  );
};

export default PointerDragContainer;
