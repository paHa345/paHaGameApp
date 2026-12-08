import React, { useEffect } from "react";

const RotatePreviewModelButtons = () => {
  return (
    <>
      <div className={` absolute flex gap-[20%] flex-row h-[8%] w-[30%] top-[45%] right-[34%]`}>
        <div className={` rotateButton h-[100%] w-[50%]`} data-rotation={"left"}></div>
        <div className={` rotateButton h-[100%] w-[50%]`} data-rotation={"right"}></div>
      </div>
    </>
  );
};

export default RotatePreviewModelButtons;
