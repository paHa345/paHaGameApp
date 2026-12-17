import { IReactThreeFiberGameSlice } from "@/app/store/ReactThreeFiberGameSlice";
import React from "react";
import { useSelector } from "react-redux";
import {
  faWandSparkles,
  faShieldHalved,
  faHeart,
  faSquarePlus,
  faSquareMinus,
  faWandMagic,
  faSquareCheck,
  faSquareXmark,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { StatType } from "@/app/types";
import { div } from "framer-motion/client";

const LevelUpMenuMain = () => {
  const showLevelUpMenuStatus = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.showLevelUpMenu,
  );

  const levelPoints = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.playerStat.levelPoints,
  );

  const playerStat = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.playerStat,
  );

  const currentResolution = useSelector(
    (state: IReactThreeFiberGameSlice) => state.ReactThreeFiberGameState.userResolution,
  );

  return (
    <>
      {showLevelUpMenuStatus && (
        <div
          style={{
            height: `${currentResolution.height / 4}px`,
            width: `${((currentResolution.height / 4) * 25) / 23}px`,
          }}
          className=" overflow-hidden absolute 
         top-[42%] right-[48%] "
        >
          <div
            className="closeLevelUpMenu h-[10%] w-[10%] 
          top-[0%] right-[23%]
          absolute"
          ></div>
          <img
            className=" h-[120%] w-[120%] absolute top-[-8%] left-[-9%]"
            src="/RPGUI/SelectedItemMenu.png"
            alt="selectedInventoryItemMenu"
          />

          <div className=" absolute top-[6%] left-[10%] w-[55%] ">
            <div
              style={{
                fontSize: `${currentResolution.height / 60}px`,
                lineHeight: `${currentResolution.height / 80}px`,
              }}
              className=" flex flex-row justify-center gap-2 "
            >
              <p className=" text-center text-slate-100 ">Очки опыта: </p>
              <p className=" text-center text-slate-100 ">{levelPoints}</p>
            </div>
          </div>

          <div className=" absolute top-[20%] left-[6%] w-[65%] ">
            <div className=" flex flex-col gap-2 ">
              <div
                style={{
                  fontSize: `${currentResolution.height / 60}px`,
                  lineHeight: `${currentResolution.height / 80}px`,
                }}
                className=" flex flex-row items-center gap-1 text-center justify-center text-slate-100 text-xs lg:text-xl"
              >
                {playerStat.temporalDamage > 0 ? (
                  <FontAwesomeIcon
                    data-type={StatType.Damage}
                    data-action="decrease"
                    className=" fa-2xl setStatButton "
                    icon={faSquareMinus}
                  />
                ) : (
                  <div className=" w-[15%]"></div>
                )}

                <div className="  flex flex-row">
                  <FontAwesomeIcon className="" icon={faWandSparkles} />
                  <p>
                    {
                      playerStat.baseDamage + playerStat.temporalDamage
                      //    + playerStat.extraDamage
                    }
                  </p>
                </div>
                {playerStat.levelPoints > 0 ? (
                  <FontAwesomeIcon
                    data-type={StatType.Damage}
                    data-action="increase"
                    className=" fa-2xl setStatButton "
                    icon={faSquarePlus}
                  />
                ) : (
                  <div className="  w-[15%]"></div>
                )}
              </div>

              <div
                style={{
                  fontSize: `${currentResolution.height / 60}px`,
                  lineHeight: `${currentResolution.height / 80}px`,
                }}
                className=" flex flex-row items-center gap-1 text-center justify-center text-slate-100 text-xs lg:text-xl"
              >
                {playerStat.temporalDefence > 0 ? (
                  <FontAwesomeIcon
                    data-type={StatType.Defence}
                    data-action="decrease"
                    className=" fa-2xl setStatButton  "
                    icon={faSquareMinus}
                  />
                ) : (
                  <div className=" w-[15%]"></div>
                )}
                <div className="  flex flex-row">
                  <FontAwesomeIcon className="" icon={faShieldHalved} />
                  <p>{playerStat.baseDefence + playerStat.temporalDefence}</p>
                </div>
                {playerStat.levelPoints > 0 ? (
                  <FontAwesomeIcon
                    data-type={StatType.Defence}
                    data-action="increase"
                    className=" fa-2xl setStatButton "
                    icon={faSquarePlus}
                  />
                ) : (
                  <div className="  w-[15%]"></div>
                )}
              </div>

              <div
                style={{
                  fontSize: `${currentResolution.height / 60}px`,
                  lineHeight: `${currentResolution.height / 80}px`,
                }}
                className=" flex flex-row items-center gap-1 text-center justify-center text-slate-100 text-xs lg:text-xl"
              >
                {playerStat.temporalHP > 0 ? (
                  <FontAwesomeIcon
                    data-type={StatType.HP}
                    data-action="decrease"
                    className=" fa-2xl setStatButton "
                    icon={faSquareMinus}
                  />
                ) : (
                  <div className="  w-[15%]"></div>
                )}
                <div className="  flex flex-row">
                  <FontAwesomeIcon className="" icon={faHeart} />
                  <p>{playerStat.baseHP + playerStat.temporalHP}</p>
                </div>
                {playerStat.levelPoints > 0 ? (
                  <FontAwesomeIcon
                    data-type={StatType.HP}
                    data-action="increase"
                    className=" fa-2xl setStatButton "
                    icon={faSquarePlus}
                  />
                ) : (
                  <div className="  w-[15%]"></div>
                )}
              </div>
              <div className="  w-[100%] ">
                <div
                  style={{
                    fontSize: `${currentResolution.height / 60}px`,
                    lineHeight: `${currentResolution.height / 80}px`,
                    paddingLeft: ` ${currentResolution.height / 80}px`,
                  }}
                  className=" flex flex-row items-center gap-1 text-center justify-evenly "
                >
                  <FontAwesomeIcon
                    data-applylevelupstatus={true}
                    className="  applyCancelLevelUp fa-2xl text-green-400 "
                    icon={faCheckCircle}
                  />
                  <FontAwesomeIcon
                    data-applylevelupstatus={false}
                    className=" applyCancelLevelUp fa-2xl text-rose-400 "
                    icon={faSquareXmark}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LevelUpMenuMain;
