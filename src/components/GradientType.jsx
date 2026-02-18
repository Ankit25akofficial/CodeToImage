import React, { useContext } from "react";
import { useDispatch } from "react-redux";
import { GlobelThemeContext } from "../Context/GlobelThemeContext";
import { GradientTypeContext } from "../Context/GradientTypeContext";
import { changecanvasColourType } from "../redux/CanvasConfigSlice";

const GradientType = () => {
  const { gradientType, setgradientType } = useContext(GradientTypeContext);
  const { bgTheme, setbgTheme } = useContext(GlobelThemeContext);
  const dispatch = useDispatch();

  const activeStyle = "bg-[#5b5a5a6b]";
  const baseStyle = "flex flex-1 justify-center items-center bg-[#1111116b] border border-[#af9f9f9e] h-[38px] m-1 rounded-[4px] cursor-pointer text-sm text-gray-300 transition-colors hover:bg-white/10";

  return (
    <div className="flex w-full bg-[#1111116b] border border-[#af9f9f9e] p-1 rounded-md">
      <div
        onClick={() => {
          setgradientType("linear");
          setbgTheme("linear");
          dispatch(changecanvasColourType("linear"));
        }}
        className={`${baseStyle} ${gradientType === "linear" ? activeStyle : ""}`}
      >
        Linear
      </div>
      <div
        onClick={() => {
          setgradientType("radial");
          setbgTheme("radial");
          dispatch(changecanvasColourType("radial"));
        }}
        className={`${baseStyle} ${gradientType === "radial" ? activeStyle : ""}`}
      >
        Radial
      </div>
    </div>
  );
};

export default GradientType;
