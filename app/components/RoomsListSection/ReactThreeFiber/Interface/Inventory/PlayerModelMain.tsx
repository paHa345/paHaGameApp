import { View } from "@react-three/drei";
import React from "react";

const PlayerModelMain = () => {
  return (
    <div className=" top-[10%] left-[30%] absolute h-1/3 w-1/5">
      <View style={{ width: "100%", height: "100%" }}>
        {/* <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} />

        <boxGeometry />
        <meshStandardMaterial color={"yellow"} /> */}
      </View>
    </div>
  );
};

export default PlayerModelMain;
