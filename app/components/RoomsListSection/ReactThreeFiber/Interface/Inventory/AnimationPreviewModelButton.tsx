import React from "react";

const AnimationPreviewModelButtons = () => {
  return (
    <div className={` absolute flex gap-[64%] flex-row h-[11%] w-[30%] top-[6%] right-[34%]`}>
      <div className={` animateButton h-[100%] w-[50%]`} data-animation={"idle"}></div>
      <div className={` animateButton h-[100%] w-[50%]`} data-animation={"walk"}></div>
    </div>
  );
};

export default AnimationPreviewModelButtons;
