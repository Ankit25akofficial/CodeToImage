import React from "react";
import ColourPicker from "./ColourPicker";

const SolidColour = () => {
  const labelStyle = "text-xs font-semibold text-gray-400 w-24 flex-shrink-0";
  const controlBoxStyle = "flex flex-1 items-center bg-[#111111]/40 border border-[#af9f9f]/30 rounded-lg px-3 h-[42px] hover:border-[#af9f9f]/60 transition-colors";

  return (
    <div className="w-full">
      <div className="flex items-center gap-3">
        <span className={labelStyle}>Background</span>
        <div className={controlBoxStyle}>
          <ColourPicker bgType="solid" />
        </div>
      </div>
    </div>
  );
};

export default SolidColour;
