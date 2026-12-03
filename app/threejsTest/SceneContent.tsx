// "use client";

// import React, { useEffect } from "react";
// import { useGLTF, useFBX } from "@react-three/drei";
// import ReactThreeFiberMain from "../components/RoomsListSection/ReactThreeFiber/ReactThreeFiberMain";

// const MODEL_PATHS = [
//   "./models/DesertMountain/Hill_desert_001.fbx",
//   "./models/DesertMountain/Plateau_desert_004.fbx",
//   "./models/Houses/house_15_full.fbx",
//   "./models/Houses/house_15_1.fbx",
// ];

// const GLTF_PATHS = [
//   "./models/characters/2/character-o.glb",
//   "./models/MiniForest/tree-high.glb",
//   "./models/MiniForest/patch-grass.glb",
//   "./models/MiniForest/rocks-high.glb",
//   "./models/characters/2/character-a.glb",
//   "./models/SurvivalKit/tree-log.glb",
//   "./models/SurvivalKit/tool-axe-upgraded.glb",
//   "./models/PlatformerKit/block-grass-large-slope-narrow.glb",
//   "./models/PlatformerKit/barrel.glb",
//   "./models/Shields/shield_13.glb",
//   "./models/Hammers/hammer_11.glb",
//   "./models/Hammers/hammer_13.glb",
//   "./models/Swords/sword_7.glb",
//   "./models/Swords/sword_23.glb",
//   "./models/Houses/house_20.glb",
// ];

// export default function SceneContent() {
//   // Preload лучше запускать в useEffect — гарантированно только на клиенте,
//   // после монтирования. И ровно один раз, а не на каждом ре-рендере.
//   useEffect(() => {
//     useGLTF.preload(GLTF_PATHS);
//     MODEL_PATHS.forEach((path) => useFBX.preload(path));
//   }, []);

//   return <ReactThreeFiberMain />;
// }
