import React, { useEffect, useState } from "react";
import Inventory from "./Inventory";
import { useSelector } from "react-redux";
import { IReactThreeFiberGameSlice } from "@/app/store/ReactThreeFiberGameSlice";
import { inventoryItemTypes } from "@/app/types";
import EquipmentMain from "./EquipmentMain";
import SelectedItemMenuMain from "./SelectedItemMenuMain";
import PlayerStats from "./PlayerStats";
import LevelUpIcon from "./LevelUpIcon";
import LevelUpMenuMain from "../LevelUpMenu/LevelUpMenuMain";
import PlayerModelMain from "./PlayerModelMain";
import { OrbitControls, View } from "@react-three/drei";
import RotatePreviewModelButtons from "./RotatePreviewModelButtons";
import AnimationPreviewModelButtons from "./AnimationPreviewModelButton";

const InventoryMenuMain = () => {
  const currentResolution = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.userResolution,
  );

  return (
    <div>
      <div
        style={{
          width: ` ${(currentResolution.height / 2) * 1.25}px`,
          height: `${currentResolution.height / 2}px`,
        }}
        className="  overflow-hidden absolute top-[4%] right-[0%] "
      >
        <img src="/RPGUI/InventoryMainMenu_003.png" alt="" />
        {/* Player Stats */}
        <PlayerStats></PlayerStats>
        {/* Level Up Icon */}
        <LevelUpIcon></LevelUpIcon>
        {/* Equipment */}
        <EquipmentMain></EquipmentMain>
        {/* Rotate model button */}
        <RotatePreviewModelButtons></RotatePreviewModelButtons>
        {/* Animation model buttons */}
        <AnimationPreviewModelButtons></AnimationPreviewModelButtons>

        {/* Inventory */}
        <Inventory></Inventory>
      </div>
      {/* Selected Item Menu */}
      <SelectedItemMenuMain></SelectedItemMenuMain>

      {/* Level Up Menu */}
      <LevelUpMenuMain></LevelUpMenuMain>

      {/* Player preview */}
      {/* <PlayerModelMain></PlayerModelMain> */}
    </div>
  );
};

export default InventoryMenuMain;
