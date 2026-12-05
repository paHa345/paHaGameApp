import { IReactThreeFiberGameSlice } from "@/app/store/ReactThreeFiberGameSlice";
import { inventoryItemTypes } from "@/app/types";
import React from "react";
import { useSelector } from "react-redux";
import styles from "./EquipmentMain.module.css";

const EquipmentMain = () => {
  const playersEquipment = useSelector(
    (state: IReactThreeFiberGameSlice) =>
      state.ReactThreeFiberGameState.playerItems.equipment,
  );
  const selectedEl = useSelector(
    (state: IReactThreeFiberGameSlice) =>
      state.ReactThreeFiberGameState.playerItems.selectedItem,
  );
  return (
    <>
      {/* Shield */}
      <div
        data-equipmenttype={`${inventoryItemTypes.Shield}`}
        className={` ${selectedEl.selectedItemData.position === "equipment" && selectedEl.selectedItemData.type === inventoryItemTypes.Shield ? `${styles.selected}` : ""} 
        equipmentContainer right-[66%] top-[32%] w-[55px] h-[63px] 
        absolute overflow-hidden xl:right-[66%] xl:top-[32%]  
        xl:h-[90px] xl:w-[80px]   `}
      >
        {playersEquipment.shield?.id ? (
          <img
            className={`
    h-[500%] relative max-w-none xl:h-[500%]
    top-[var(--top)] left-[var(--left)]
    xl:top-[var(--xl-top)] xl:left-[var(--xl-left)]  `}
            style={
              {
                "--top": `${playersEquipment?.shield?.position?.equipmentTop}px`,
                "--left": `${playersEquipment?.shield?.position?.equipmentLeft}px`,
                "--xl-top": `${playersEquipment?.shield?.position?.equipmentXlTop}px`,
                "--xl-left": `${playersEquipment?.shield?.position?.equipmentXlLeft}px`,
              } as React.CSSProperties
            }
            src="/RPGUI/icons.png"
            alt="icons"
          />
        ) : (
          <img
            className={` h-[500%] relative max-w-none top-[-255px] left-[-29px]  xl:h-[600%]  xl:top-[-444px] xl:left-[-58px]  `}
            src="/RPGUI/InventoryMainMenu_002.png"
            alt=""
          />
        )}
      </div>
      {/* Sword */}
      <div
        data-equipmenttype={`${inventoryItemTypes.Weapon}`}
        className={` ${selectedEl.selectedItemData.position === "equipment" && selectedEl.selectedItemData.type === inventoryItemTypes.Weapon ? `${styles.selected}` : ""} equipmentContainer right-[66%] top-[9%] w-[25px] h-[80px] absolute overflow-hidden xl:right-[66%] xl:top-[9%]  xl:h-[95px] xl:w-[35px]   `}
      >
        {playersEquipment.weapon?.id ? (
          <img
            className={`
    h-[500%] relative max-w-none xl:h-[500%]
    top-[var(--top)] left-[var(--left)]
    xl:top-[var(--xl-top)] xl:left-[var(--xl-left)] -rotate-45 `}
            style={
              {
                "--top": `${playersEquipment?.weapon?.position?.equipmentTop}px`,
                "--left": `${playersEquipment?.weapon?.position?.equipmentLeft}px`,
                "--xl-top": `${playersEquipment?.weapon?.position?.equipmentXlTop}px`,
                "--xl-left": `${playersEquipment?.weapon?.position?.equipmentXlLeft}px`,
              } as React.CSSProperties
            }
            src="/RPGUI/icons.png"
            alt="icons"
          />
        ) : (
          <img
            className={` h-[500%] relative max-w-none top-[-330px] left-[-9px] xl:h-[600%]  xl:top-[-470px] xl:left-[-15px]  `}
            src="/RPGUI/InventoryMainMenu_002.png"
            alt=""
          />
        )}
      </div>
      {/* Helmet */}
      <div
        data-equipmenttype={`${inventoryItemTypes.Helmet}`}
        className={` ${selectedEl.selectedItemData.position === "equipment" && selectedEl.selectedItemData.type === inventoryItemTypes.Helmet ? `${styles.selected}` : ""} 
        equipmentContainer right-[22%] top-[9%] w-[36px] h-[40px] xl:right-[22%]
         xl:top-[9%]  xl:h-[54px] xl:w-[50px]  absolute overflow-hidden `}
      >
        <img
          className={`h-[1200%]   relative max-w-none top-[-407px] left-[-202px] xl:h-[1400%]  xl:top-[-650px]  xl:left-[-325px]  `}
          src="/RPGUI/InventoryMainMenu_002.png"
          alt=""
        />
      </div>
      {/* Armour */}
      <div
        data-equipmenttype={`${inventoryItemTypes.Armour}`}
        className={` ${selectedEl.selectedItemData.position === "equipment" && selectedEl.selectedItemData.type === inventoryItemTypes.Helmet ? `${styles.selected}` : ""} 
        equipmentContainer right-[14%] top-[25%] w-[70px] h-[83px] 
        xl:right-[14%] xl:top-[25%]  xl:h-[120px] xl:w-[110px] absolute overflow-hidden `}
      >
        <img
          className={` h-[500%] relative max-w-none top-[-340px] left-[-108px] xl:h-[600%]  xl:top-[-590px] xl:left-[-194px]`}
          src="/RPGUI/InventoryMainMenu_002.png"
          alt=""
        />
      </div>
    </>
  );
};

export default EquipmentMain;
