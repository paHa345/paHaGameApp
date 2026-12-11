import { IReactThreeFiberGameSlice } from "@/app/store/ReactThreeFiberGameSlice";
import React, { useRef } from "react";
import { useSelector } from "react-redux";
import * as THREE from "three";
import GameMenu from "./GameMenu";

const StartGameMenuMain = () => {
  const gamePauseStatus = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.gamePauseStatus,
  );
  return <>{gamePauseStatus && <GameMenu></GameMenu>}</>;
};

export default StartGameMenuMain;
