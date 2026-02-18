import React, { useContext, useState } from "react";
import { useDispatch } from "react-redux";
import { ColourTypeContext } from "../Context/ColourType";
import { GlobelThemeContext } from "../Context/GlobelThemeContext";
import { changecanvasColourType } from "../redux/CanvasConfigSlice";
import { useEffect } from "react";

const ColourType = () => {
  const { colourType, setcolourType } = useContext(ColourTypeContext);
  const { bgTheme, setbgTheme } = useContext(GlobelThemeContext);
  const dispatch = useDispatch();

  useEffect(() => {
    setcolourType("gradient");
    setbgTheme("linear");
    dispatch(changecanvasColourType("linear"));
  }, []);

  const activeStyle = "bg-[#5b5a5a6b]";
  const baseStyle = "flex flex-1 justify-center items-center bg-[#1111116b] border border-[#af9f9f9e] h-[38px] m-1 rounded-[4px] cursor-pointer text-sm text-gray-300 transition-colors hover:bg-white/10";

  return (
    <div className="flex w-full bg-[#1111116b] border border-[#af9f9f9e] p-1 rounded-md">
      <div
        onClick={() => {
          setcolourType("solid");
          setbgTheme("solid");
          dispatch(changecanvasColourType("solid"));
        }}
        className={`${baseStyle} ${colourType === "solid" ? activeStyle : ""}`}
      >
        Solid
      </div>
      <div
        onClick={() => {
          setcolourType("gradient");
          setbgTheme("linear");
          dispatch(changecanvasColourType("linear"));
        }}
        className={`${baseStyle} ${colourType === "gradient" ? activeStyle : ""}`}
      >
        Gradient
      </div>
    </div>
  );
};

export default ColourType;
