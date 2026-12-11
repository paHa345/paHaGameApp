import localFont from "next/font/local";
import React, { MouseEventHandler, useState } from "react";
import { Float, Text, useCursor } from "@react-three/drei";
import { BoxGeometry } from "three";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/app/store";
import { ReactThreeFiberGameActions } from "@/app/store/ReactThreeFiberGameSlice";
// import { useThree } from "@react-three/fiber";

// const Shonen = localFont({
//   src: "../../../../../public/fonts/Shonen.ttf",
//   variable: "--font-geist-mono",
//   weight: "100 900",
// });

const GameMenu = () => {
  // const [hovered, setHovered] = useState(false);
  // const { size, viewport } = useThree();

  // useCursor(hovered);
  const dispatch = useDispatch<AppDispatch>();
  const startGameButtonHandler = (e: any) => {
    console.log(e);
    dispatch(ReactThreeFiberGameActions.setGamePauseStatus());
  };

  const setResolutionHandler = (e: React.MouseEvent<HTMLDivElement>) => {
    console.log(e.currentTarget.dataset);
    dispatch(
      ReactThreeFiberGameActions.setUserResolution({
        userResolution: {
          height: e.currentTarget.dataset.height as string,
          width: e.currentTarget.dataset.width as string,
        },
      }),
    );
  };

  return (
    <>
      <div className={`pointer-events-auto  `}>
        <div
          onClick={startGameButtonHandler}
          className=" absolute hover:cursor-pointer top-[10%] left-[30%] py-4 w-[40%] bg-yellow-800 hover:bg-yellow-900 text-2xl text-slate-100 text-center"
        >
          <p>Начать</p>
        </div>
        <div className=" absolute top-[30%] left-[30%] py-3 w-[40%] bg-yellow-800 text-2xl text-slate-100 text-center">
          <p>Разрешение</p>
          <div className=" flex flex-col items-center gap-3 py-3  ">
            <div
              onClick={setResolutionHandler}
              data-width={640}
              data-height={480}
              className="  w-[60%]  hover:bg-yellow-900 hover:cursor-pointer"
            >
              <p>640/480</p>
            </div>

            <div
              onClick={setResolutionHandler}
              data-width={800}
              data-height={600}
              className="  w-[60%]  hover:bg-yellow-900 hover:cursor-pointer"
            >
              <p>800/600</p>
            </div>
            <div
              onClick={setResolutionHandler}
              data-width={1024}
              data-height={768}
              className=" w-[60%] hover:bg-yellow-900 hover:cursor-pointer"
            >
              <p>1024/768</p>
            </div>
            <div
              onClick={setResolutionHandler}
              data-width={1152}
              data-height={864}
              className=" w-[60%] hover:bg-yellow-900 hover:cursor-pointer"
            >
              <p>1152/864</p>
            </div>
            <div
              onClick={setResolutionHandler}
              data-width={1600}
              data-height={1200}
              className=" w-[60%] hover:bg-yellow-900 hover:cursor-pointer"
            >
              <p>1600/1200</p>
            </div>
            <div
              onClick={setResolutionHandler}
              data-width={1920}
              data-height={1080}
              className=" w-[60%] hover:bg-yellow-900 hover:cursor-pointer"
            >
              <p>1920/1080</p>
            </div>
          </div>
        </div>
      </div>

      {/* <mesh>
        <Float
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onClick={startGameButtonHandler}
          floatIntensity={0.25}
          rotationIntensity={0.25}
        >
          <Text
            font="./fonts/Shonen.ttf"
            scale={size.width < 1024 ? 0.15 : 0.3}
            maxWidth={3}
            lineHeight={0.85}
            textAlign="right"
            position={[0, 0, 0]}
          >
            {" "}
            Начать
          </Text>
          <meshBasicMaterial toneMapped={false} />
        </Float>
        {size.width < 1024 ? (
          <mesh position={[0, 0, -0.3]} scale={[1, 1, 0.02]}>
            <boxGeometry />
            <meshStandardMaterial color={"red"} />
          </mesh>
        ) : (
          <mesh position={[0, 0, -0.3]} scale={[2, 2, 0.02]}>
            <boxGeometry />
            <meshStandardMaterial color={"red"} />
          </mesh>
        )}

        <mesh>
          <Text
            font="./fonts/Shonen.ttf"
            scale={size.width < 1024 ? 0.15 : 0.3}
            maxWidth={3}
            lineHeight={0.85}
            textAlign="right"
            position={[0, 2, 0]}
          >
            {" "}
            Разрешение
          </Text>
        </mesh>
      </mesh> */}
    </>
  );
};

export default GameMenu;
