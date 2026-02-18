import React, { useState } from "react";
import ColourType from "./ColourType";
import GradientType from "./GradientType";
import LinearGradientColour from "./LinearGradientColour";
import RadialGradient from "./RadialGradient";
import { GradientTypeContext } from "../Context/GradientTypeContext";

const GradientColour = () => {
  const [gradientType, setgradientType] = useState("linear");

  // Common styles to replicate FeatureGeneralBox
  const boxStyle = "flex items-center justify-start bg-[#111111]/40 border border-[#af9f9f]/60 rounded-md text-[#bbadad] font-mono text-[13px] px-3 h-[52px]";

  return (
    <div className="w-full">
      <GradientTypeContext.Provider value={{ gradientType, setgradientType }}>
        <div className="flex flex-col gap-2 w-full">
          {/* Gradient Type Row */}
          <div className="grid grid-cols-[1.5fr_1fr] gap-2 items-center">
            <div className={boxStyle}>
              Gradient type
            </div>
            <div className="w-full">
              <GradientType />
            </div>
          </div>

          {/* Gradient Controls */}
          <div className="w-full">
            {gradientType === "linear" ? (
              <LinearGradientColour />
            ) : (
              <RadialGradient />
            )}
          </div>
        </div>
      </GradientTypeContext.Provider>
    </div>
  );
};

export default GradientColour;
