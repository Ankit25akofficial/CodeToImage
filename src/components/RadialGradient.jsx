import React from "react";
import ColourPicker from "./ColourPicker";

const RadialGradient = () => {
  const labelStyle = "text-xs font-semibold text-gray-400 w-24 flex-shrink-0";
  const controlBoxStyle = "flex flex-1 items-center bg-[#111111]/40 border border-[#af9f9f]/30 rounded-lg px-3 h-[42px] hover:border-[#af9f9f]/60 transition-colors";

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Gradient Start Row */}
      <div className="flex items-center gap-3">
        <span className={labelStyle}>Start Color</span>
        <div className={controlBoxStyle}>
          <ColourPicker bgType="radial 0" />
        </div>
      </div>

      {/* Gradient End Row */}
      <div className="flex items-center gap-3">
        <span className={labelStyle}>End Color</span>
        <div className={controlBoxStyle}>
          <ColourPicker bgType="radial 1" />
        </div>
      </div>
    </div>
  );
};

export default RadialGradient;
