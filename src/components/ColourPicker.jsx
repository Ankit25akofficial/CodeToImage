import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  changecanvasBackGround,
  changecanvasBackgroundEnd,
  changecanvasBackgroundStart,
} from "../redux/CanvasConfigSlice";

const ColourPicker = (props) => {
  const canvasGradientBackgroundStart = useSelector(
    (state) => state.canvasStyle.canvasGradientBackgroundStart,
  );
  const canvasGradientBackgroundEnd = useSelector(
    (state) => state.canvasStyle.canvasGradientBackgroundEnd,
  );
  const canvasBackGround = useSelector(
    (state) => state.canvasStyle.canvasBackGround,
  );

  const [color, setColor] = useState(canvasBackGround);
  const [colorStart, setcolorStart] = useState(canvasGradientBackgroundStart);
  const [colorEnd, setcolorEnd] = useState(canvasGradientBackgroundEnd);
  const dispatch = useDispatch();

  const handleColorChange = (newColor) => {
    if (props.bgType === "solid") {
      setColor(newColor);
      dispatch(changecanvasBackGround(newColor));
    } else if (props.bgType === "linear 0" || props.bgType === "radial 0") {
      setcolorStart(newColor);
      dispatch(changecanvasBackgroundStart(newColor));
    } else if (props.bgType === "linear 1" || props.bgType === "radial 1") {
      setcolorEnd(newColor);
      dispatch(changecanvasBackgroundEnd(newColor));
    }
  };

  const getCurrentColor = () => {
    if (props.bgType === "solid") return color;
    if (props.bgType === "linear 0" || props.bgType === "radial 0") return colorStart;
    return colorEnd;
  }

  // Effect to sync local state if store changes (optional but good practice)
  useEffect(() => {
    if (props.bgType === "solid") setColor(canvasBackGround);
    if (props.bgType.includes("0")) setcolorStart(canvasGradientBackgroundStart);
    if (props.bgType.includes("1")) setcolorEnd(canvasGradientBackgroundEnd);
  }, [canvasBackGround, canvasGradientBackgroundStart, canvasGradientBackgroundEnd, props.bgType]);


  return (
    <div className="flex items-center w-full gap-2 h-full">
      {/* Color Swatch / Input */}
      <div className="relative w-8 h-8 rounded overflow-hidden flex-shrink-0 border border-white/20 ring-1 ring-black/20">
        <input
          type="color"
          value={getCurrentColor()}
          onChange={(e) => handleColorChange(e.target.value)}
          className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 p-0 m-0 border-none cursor-pointer"
        />
      </div>

      {/* Hex Text Input */}
      <input
        type="text"
        value={getCurrentColor()}
        onChange={(e) => handleColorChange(e.target.value)}
        className="w-full bg-transparent text-gray-300 font-mono text-xs focus:outline-none uppercase"
      />
    </div>
  );
};

export default ColourPicker;
