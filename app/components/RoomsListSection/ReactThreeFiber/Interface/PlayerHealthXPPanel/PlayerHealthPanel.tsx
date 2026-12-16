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

  const currentResolution = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.userResolution,
  );

  useEffect(() => {
    setHealth((playerCurrentHP / playerBaseHP) * 100);
  }, [playerCurrentHP, playerBaseHP]);

  // lg:bottom-[15px] lg:left-[14.5px]
  // lg:bottom-[-280px]
  return (
    <>
      <div
        style={{
          bottom: `${(currentResolution.height / 1060) * -275}px `,
        }}
        className=" absolute left-0"
      >
        <div
          style={{
            clipPath: `polygon(0 ${100 - health}%, 100% ${100 - health}%, 100% 100%, 0 100%)`,
          }}
          className=" z-[-10] w-[42%] h-[42%]  absolute 
          left-[1%] top-[2%]
  
           rounded-full bg-red-900  "
        ></div>

        <PlayerExperienceBar></PlayerExperienceBar>

        <img
          style={{
            // height: `530 /  ${currentResolution.height}) * 530`,
            height: ` ${(currentResolution.height / 1060) * 530}px `,
          }}
          className={` h-[20%]  `}
          // height={(530 / currentResolution.height) * 530}
          // width={550 / currentResolution.width*100}
          src="/RPGUI/PlayerHealthPanel.png"
          alt=""
        />
      </div>
    </>
  );
};

export default PlayerHealthPanel;
