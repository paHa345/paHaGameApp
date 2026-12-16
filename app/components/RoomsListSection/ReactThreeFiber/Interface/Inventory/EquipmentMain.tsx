import { IReactThreeFiberGameSlice } from "@/app/store/ReactThreeFiberGameSlice";
import { inventoryItemTypes } from "@/app/types";
import React from "react";
import { useSelector } from "react-redux";
import styles from "./EquipmentMain.module.css";

const EquipmentMain = () => {
  const playersEquipment = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.playerItems.equipment,
  );
  const selectedEl = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.playerItems.selectedItem,
  );

  const currentResolution = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.userResolution,
  );

  return (
    <>
      {/* Shield */}
      <div
        data-equipmenttype={`${inventoryItemTypes.Shield}`}
        className={` h-[20%] w-[14%] ${selectedEl.selectedItemData.position === "equipment" && selectedEl.selectedItemData.type === inventoryItemTypes.Shield ? `${styles.selected}` : ""} 
        equipmentContainer right-[66%] top-[33%]  
        absolute overflow-hidden  
        `}
      >
        {playersEquipment.shield?.id ? (
          <img
            className={`
    h-[500%] relative max-w-none
    top-[var(--top)] left-[var(--left)]
   `}
            style={
              {
                "--top": `${playersEquipment?.shield?.position?.equipmentTop}%`,
                "--left": `${playersEquipment?.shield?.position?.equipmentLeft}%`,
              } as React.CSSProperties
            }
            src="/RPGUI/icons.png"
            alt="icons"
          />
        ) : (
          <img
            className={`relative max-w-none h-[512%] bottom-[414%] left-[-52%]  `}
            src="/RPGUI/InventoryMainMenu_002.png"
            alt=""
          />
        )}
      </div>
      {/* Sword */}
      <div
        data-equipmenttype={`${inventoryItemTypes.Weapon}`}
        className={` ${selectedEl.selectedItemData.position === "equipment" && selectedEl.selectedItemData.type === inventoryItemTypes.Weapon ? `${styles.selected}` : ""}
         equipmentContainer right-[66%] top-[8%] h-[22%] w-[6%]  
         absolute overflow-hidden   
          `}
      >
        {playersEquipment.weapon?.id ? (
          <img
            className={`
    h-[500%] relative max-w-none
    top-[var(--top)] left-[var(--left)]
     -rotate-45 `}
            style={
              {
                "--top": `${playersEquipment?.weapon?.position?.equipmentTop}%`,
                "--left": `${playersEquipment?.weapon?.position?.equipmentLeft}%`,
              } as React.CSSProperties
            }
            src="/RPGUI/icons.png"
            alt="icons"
          />
        ) : (
          <img
            className={` h-[500%] relative max-w-none 
              top-[-406%] left-[-24%] `}
            src="/RPGUI/InventoryMainMenu_002.png"
            alt=""
          />
        )}
      </div>
      {/* Helmet */}
      <div
        data-equipmenttype={`${inventoryItemTypes.Helmet}`}
        className={` ${selectedEl.selectedItemData.position === "equipment" && selectedEl.selectedItemData.type === inventoryItemTypes.Helmet ? `${styles.selected}` : ""} 
        equipmentContainer
        right-[22%] top-[9%] h-[12%] w-[8%]
        absolute overflow-hidden `}
      >
        <img
          className={`h-[1200%]   relative max-w-none top-[-1032%] left-[-612%]
              `}
          src="/RPGUI/InventoryMainMenu_002.png"
          alt=""
        />
      </div>
      {/* Armour */}
      <div
        data-equipmenttype={`${inventoryItemTypes.Armour}`}
        className={` ${selectedEl.selectedItemData.position === "equipment" && selectedEl.selectedItemData.type === inventoryItemTypes.Helmet ? `${styles.selected}` : ""} 
        equipmentContainer right-[14%] top-[25%] w-[18%] h-[28%] 
        absolute overflow-hidden `}
      >
        <img
          className={` h-[500%] relative max-w-none top-[-405%] left-[-164%]
            `}
          src="/RPGUI/InventoryMainMenu_002.png"
          alt=""
        />
      </div>
    </>
  );
};

export default EquipmentMain;
