import React from "react";
import ColourPicker from "./ColourPicker";
import {
  changecanvasBackgroundAngle,
} from "../redux/CanvasConfigSlice";
import { useDispatch, useSelector } from "react-redux";

const LinearGradientColour = () => {
  const canvasGradientBackgroundAngle = useSelector(
    (state) => state.canvasStyle.canvasGradientBackgroundAngle,
  );
  const dispatch = useDispatch();

  const labelStyle = "text-xs font-semibold text-gray-400 w-24 flex-shrink-0";
  const controlBoxStyle = "flex flex-1 items-center bg-[#111111]/40 border border-[#af9f9f]/30 rounded-lg px-3 h-[42px] hover:border-[#af9f9f]/60 transition-colors";

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Gradient Start Row */}
      <div className="flex items-center gap-3">
        <span className={labelStyle}>Start Color</span>
        <div className={controlBoxStyle}>
          <ColourPicker bgType="linear 0" />
        </div>
      </div>

      {/* Angle Row */}
      <div className="flex items-center gap-3">
        <span className={labelStyle}>Angle (deg)</span>
        <div className={controlBoxStyle}>
          <input
            type="number"
            onChange={(e) =>
              dispatch(changecanvasBackgroundAngle(e.target.value))
            }
            value={canvasGradientBackgroundAngle}
            className="bg-transparent outline-none w-full text-sm text-gray-300 placeholder-gray-600"
            placeholder="0"
          />
        </div>
      </div>

      {/* Gradient End Row */}
      <div className="flex items-center gap-3">
        <span className={labelStyle}>End Color</span>
        <div className={controlBoxStyle}>
          <ColourPicker bgType="linear 1" />
        </div>
      </div>
    </div>
  );
};

export default LinearGradientColour;
