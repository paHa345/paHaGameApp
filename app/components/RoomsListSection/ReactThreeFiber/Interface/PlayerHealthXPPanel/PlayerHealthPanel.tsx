import { IReactThreeFiberGameSlice } from "@/app/store/ReactThreeFiberGameSlice";
import { useThree } from "@react-three/fiber";
import { polygon } from "framer-motion/client";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import * as THREE from "three";
import PlayerExperienceBar from "./PlayerExperienceBar";
import { height } from "@fortawesome/free-regular-svg-icons/faSave";

const PlayerHealthPanel = () => {
  const [health, setHealth] = useState(100);

  const playerCurrentHP = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.playerStat.currentHP,
  );
  const playerBaseHP = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.playerStat.baseHP,
  );

  useEffect(() => {
    setHealth((playerCurrentHP / playerBaseHP) * 100);
  }, [playerCurrentHP, playerBaseHP]);

  return (
    <>
      <div
        style={{
          clipPath: `polygon(0 ${100 - health}%, 100% ${100 - health}%, 100% 100%, 0 100%)`,
        }}
        className="  lg:w-52 lg:h-52 w-[112px] h-[112px]  absolute bottom-[6px] left-[3px] lg:bottom-[15px] lg:left-[14.5px] rounded-full bg-red-900  "
      ></div>
      <div className=" absolute bottom-[-140px] lg:bottom-[-280px] left-0">
        <PlayerExperienceBar></PlayerExperienceBar>

        <img
          className={` h-[265px] lg:h-[530px] `}
          // height={isMobile ? 530 / 2 : 530}
          // width={isMobile ? 550 / 2 : 550}
          src="/RPGUI/PlayerHealthPanel.png"
          alt=""
        />
      </div>
    </>
  );
};

export default PlayerHealthPanel;
