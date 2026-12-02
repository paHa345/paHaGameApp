import {
  IReactThreeFiberGameSlice,
  ReactThreeFiberGameActions,
} from "@/app/store/ReactThreeFiberGameSlice";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Pointer from "./Pointer";
import PointerDragContainer from "./PointerDragContainer";
import { AppDispatch } from "@/app/store";
import { inventoryItemTypes, PointerDownType, PointerUpType, StatType } from "@/app/types";

const PointerMain = () => {
  // const [movePointerStatus, setMovePointerStatus] = useState(false);

  const pointerDownContainerTypeRef = useRef<PointerDownType>(null);
  const pointerDownCurrentElRef = useRef<HTMLElement>(null);
  const pointerUpContainerTypeRef = useRef<PointerUpType>(null);
  const pointerUpCurrentElRef = useRef<HTMLElement>(null);

  const dispatch = useDispatch<AppDispatch>();
  const showInventory = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.showInventory,
  );
  const canvasHeight = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.canvasHeight,
  );
  const canvasWidht = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.canvasWidth,
  );

  const windowHeightWidth = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.windowHeightWidth,
  );

  const pointerClickCoords = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.pointerClickCoords,
  );

  const movePointerStatus = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.movePointerStatus,
  );

  const coordsRef = useRef({ x: 0, y: 0 });
  const pointerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (showInventory) {
        if (document.pointerLockElement && document) {
          const mouseVector = {
            x: (e.movementX / canvasHeight) * 2,
            y: (e.movementY / canvasWidht) * 2,
          };

          if (coordsRef.current.x + mouseVector.x * 100 > windowHeightWidth.width) {
            coordsRef.current.x = windowHeightWidth.width;
          } else {
            coordsRef.current.x =
              coordsRef.current.x + mouseVector.x * 100 < 0
                ? 0
                : coordsRef.current.x + mouseVector.x * 100;
          }
          if (coordsRef.current.y + mouseVector.y * 100 > windowHeightWidth.height) {
            coordsRef.current.y = windowHeightWidth.height;
          } else {
            coordsRef.current.y =
              coordsRef.current.y + mouseVector.y * 100 < 0
                ? 0
                : coordsRef.current.y + mouseVector.y * 100;
          }

          if (
            pointerClickCoords.x !== 0 &&
            pointerClickCoords.y !== 0 &&
            (Math.abs(Math.abs(coordsRef.current.x) - Math.abs(pointerClickCoords.x)) > 20 ||
              Math.abs(Math.abs(coordsRef.current.y) - Math.abs(pointerClickCoords.y)) > 20)
          ) {
            if (!movePointerStatus) {
              // setMovePointerStatus(true);
              dispatch(ReactThreeFiberGameActions.setMovePointerStatus(true));
            }
          }

          if (pointerRef.current) {
            pointerRef.current.style.transform = `translate3d(${coordsRef.current.x}px, ${coordsRef.current.y}px, 0)`;
          }
        }
      }
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [showInventory, pointerClickCoords]);

  useEffect(() => {
    if (!window) return;

    const pointerDownHandler = (e: MouseEvent) => {
      if (!showInventory) return;
      e.preventDefault();
      console.log("Inventory click");

      pointerDownContainerTypeRef.current = null;
      pointerDownCurrentElRef.current = null;

      const pointerDownContainerEls = document.elementsFromPoint(
        coordsRef.current.x,
        coordsRef.current.y,
      );
      for (const el of pointerDownContainerEls) {
        const element = el as HTMLElement;

        if (
          element.classList.contains("inventoryContainer") &&
          element.getAttribute("data-index")
        ) {
          pointerDownContainerTypeRef.current = PointerDownType.Inventory;
          pointerDownCurrentElRef.current = element;
          break;
        }
        if (
          element.classList.contains("equipmentContainer") &&
          element.getAttribute("data-equipmenttype")
        ) {
          pointerDownContainerTypeRef.current = PointerDownType.Equipment;
          pointerDownCurrentElRef.current = element;

          break;
        }
        if (element.classList.contains("levelUpIcon")) {
          pointerDownContainerTypeRef.current = PointerDownType.LevelUp;
          pointerDownCurrentElRef.current = element;

          break;
        }
        if (element.classList.contains("setStatButton")) {
          pointerDownContainerTypeRef.current = PointerDownType.SetStat;
          pointerDownCurrentElRef.current = element;

          break;
        }
        if (element.classList.contains("applyCancelLevelUp")) {
          pointerDownContainerTypeRef.current = PointerDownType.ApplyCancelLevelUp;
          pointerDownCurrentElRef.current = element;

          break;
        }
      }

      if (!pointerDownCurrentElRef.current) return;

      switch (pointerDownContainerTypeRef.current) {
        case PointerDownType.Inventory: {
          const dataIndex = Number(pointerDownCurrentElRef.current.getAttribute("data-index"));
          dispatch(
            ReactThreeFiberGameActions.setPointerClickCoords({
              x: coordsRef.current.x,
              y: coordsRef.current.y,
            }),
          );
          dispatch(
            ReactThreeFiberGameActions.setSelectedItem({
              position: "inventory",
              index: dataIndex,
            }),
          );
          dispatch(
            ReactThreeFiberGameActions.addInventoryItemToDragContainer({
              dragItemIndex: dataIndex,
            }),
          );
          break;
        }
        case PointerDownType.Equipment: {
          const dataEquipmentType = pointerDownCurrentElRef.current.getAttribute(
            "data-equipmenttype",
          ) as inventoryItemTypes;
          dispatch(
            ReactThreeFiberGameActions.setPointerClickCoords({
              x: coordsRef.current.x,
              y: coordsRef.current.y,
            }),
          );

          dispatch(
            ReactThreeFiberGameActions.setSelectedItem({
              position: "equipment",
              type: dataEquipmentType,
            }),
          );

          dispatch(
            ReactThreeFiberGameActions.addEquipmentItemToDragContainer({
              equipmentItemType: dataEquipmentType,
            }),
          );
          break;
        }
        case PointerDownType.LevelUp: {
          dispatch(ReactThreeFiberGameActions.setShowLevelUpMenuStatus(true));

          break;
        }
        case PointerDownType.SetStat: {
          const type = pointerDownCurrentElRef.current.dataset.type as StatType;
          const action = pointerDownCurrentElRef.current.dataset.action as "increase" | "decrease";
          dispatch(
            ReactThreeFiberGameActions.setLevelUpPlayerStat({
              statType: type,
              statAction: action,
            }),
          );
          break;
        }
        case PointerDownType.ApplyCancelLevelUp: {
          const applylevelupstatus = pointerDownCurrentElRef.current.dataset.applylevelupstatus;

          if (applylevelupstatus === "true") {
            dispatch(ReactThreeFiberGameActions.applyPlayersStatChange());
          }
          if (applylevelupstatus === "false") {
            dispatch(ReactThreeFiberGameActions.deniedPlayersStatChange());
          }
          break;
        }
      }
    };

    const pointerUpHandler = (e: MouseEvent) => {
      // setMovePointerStatus(false);
      pointerUpContainerTypeRef.current = null;
      pointerUpCurrentElRef.current = null;
      dispatch(ReactThreeFiberGameActions.setMovePointerStatus(false));

      dispatch(ReactThreeFiberGameActions.setPointerClickCoords({ x: 0, y: 0 }));
      if (!showInventory) return;

      const pointerUpEquipmentElements = document.elementsFromPoint(
        coordsRef.current.x,
        coordsRef.current.y,
      );

      for (const el of pointerUpEquipmentElements) {
        const element = el as HTMLElement;

        if (el.classList.contains("equipmentContainer")) {
          pointerUpContainerTypeRef.current = PointerUpType.Equipment;
          pointerUpCurrentElRef.current = element;
          break;
        }
        if (el.classList.contains("inventoryContainer")) {
          pointerUpContainerTypeRef.current = PointerUpType.Inventory;
          pointerUpCurrentElRef.current = element;
          break;
        }
      }

      console.log(pointerUpContainerTypeRef);

      if (!pointerUpCurrentElRef.current) return;

      switch (pointerUpContainerTypeRef.current) {
        case PointerUpType.Inventory: {
          dispatch(ReactThreeFiberGameActions.addDragItemToInventory());
          break;
        }
        case PointerUpType.Equipment: {
          if (!pointerUpCurrentElRef.current.getAttribute("data-equipmenttype")) {
            dispatch(ReactThreeFiberGameActions.clearDragItemContainer());
          }
          if (pointerUpCurrentElRef.current.getAttribute("data-equipmenttype")) {
            dispatch(
              ReactThreeFiberGameActions.addDragItemToEquipment({
                addedEquipmentType: pointerUpCurrentElRef.current.getAttribute(
                  "data-equipmenttype",
                ) as inventoryItemTypes,
              }),
            );

            dispatch(
              ReactThreeFiberGameActions.setSelectedItem({
                position: "equipment",
                type: pointerUpCurrentElRef.current.getAttribute(
                  "data-equipmenttype",
                ) as inventoryItemTypes,
              }),
            );
          }
          break;
        }
      }

      // const pointerUpEquipmentElement = document
      //   .elementsFromPoint(coordsRef.current.x, coordsRef.current.y)
      //   .find((el) => {
      //     return el.classList.contains("equipmentContainer");
      //   });
      // const inventoryContainer = document
      //   .elementsFromPoint(coordsRef.current.x, coordsRef.current.y)
      //   .find((el) => {
      //     return el.classList.contains("inventoryContainer");
      //   });
      // if (inventoryContainer) {
      //   dispatch(ReactThreeFiberGameActions.addDragItemToInventory());
      // }
      // if (!pointerUpEquipmentElement?.getAttribute("data-equipmenttype")) {
      //   dispatch(ReactThreeFiberGameActions.clearDragItemContainer());
      // }
      // if (pointerUpEquipmentElement?.getAttribute("data-equipmenttype")) {
      //   dispatch(
      //     ReactThreeFiberGameActions.addDragItemToEquipment({
      //       addedEquipmentType: pointerUpEquipmentElement?.getAttribute(
      //         "data-equipmenttype",
      //       ) as inventoryItemTypes,
      //     }),
      //   );

      //   dispatch(
      //     ReactThreeFiberGameActions.setSelectedItem({
      //       position: "equipment",
      //       type: pointerUpEquipmentElement?.getAttribute(
      //         "data-equipmenttype",
      //       ) as inventoryItemTypes,
      //     }),
      //   );
      // }
    };

    const pointerClickHandler = (e: MouseEvent) => {
      e.preventDefault();
      const closeSelectedElMenuButton = document
        .elementsFromPoint(coordsRef.current.x, coordsRef.current.y)
        .find((el) => {
          return el.classList.contains("closeSelectedElMenu");
        });

      const closeLevelUpMenu = document
        .elementsFromPoint(coordsRef.current.x, coordsRef.current.y)
        .find((el) => {
          return el.classList.contains("closeLevelUpMenu");
        });

      if (closeSelectedElMenuButton) {
        dispatch(ReactThreeFiberGameActions.clearSelectedItem({ action: "closeButton" }));
      }

      if (closeLevelUpMenu) {
        console.log("closeLevelUpMenu");
        dispatch(ReactThreeFiberGameActions.deniedPlayersStatChange());
        dispatch(ReactThreeFiberGameActions.setShowLevelUpMenuStatus(false));
      }
    };

    window.addEventListener("click", pointerClickHandler);
    window.addEventListener("pointerdown", pointerDownHandler);
    window.addEventListener("pointerup", pointerUpHandler);
    return () => {
      window.removeEventListener("click", pointerClickHandler);
      window.removeEventListener("pointerdown", pointerDownHandler);
      window.removeEventListener("pointerup", pointerUpHandler);
    };
  }, [showInventory]);

  return (
    <>
      {showInventory && (
        <div
          ref={pointerRef}
          // style={{ top: `${coordsRef.current.y}px`, left: `${coordsRef.current.x}px` }}
          className=" absolute "
        >
          <Pointer></Pointer>
          {movePointerStatus && <PointerDragContainer></PointerDragContainer>}
        </div>
      )}
    </>
  );
};

export default PointerMain;
