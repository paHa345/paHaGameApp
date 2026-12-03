import { useGLTF } from "@react-three/drei";
import React from "react";

const PreloadModelsComponent = () => {
  useGLTF.preload([
    "./models/characters/2/character-o.glb",
    "./models/MiniForest/tree-high.glb",
    "./models/MiniForest/patch-grass.glb",
    "./models/MiniForest/rocks-high.glb",
    "/models/characters/2/character-a.glb",
    "./models/SurvivalKit/tree-log.glb",
    "./models/SurvivalKit/tool-axe-upgraded.glb",
    "./models/PlatformerKit/block-grass-large-slope-narrow.glb",
    "./models/PlatformerKit/barrel.glb",
    "./models/Shields/shield_13.glb",
    "./models/Hammers/hammer_11.glb",
    "./models/Hammers/hammer_13.glb",
    "./models/Swords/sword_7.glb",
    "./models/Swords/sword_23.glb",
    "./models/Houses/house_20.glb",
  ]);
  return <></>;
};

export default PreloadModelsComponent;
