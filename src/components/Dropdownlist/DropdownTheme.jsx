import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeFontTheme } from "../../redux/CanvasConfigSlice";
import Select from "../Select";

const DropdownTheme = ({ placeHolder, options }) => {
  const dispatch = useDispatch();
  const FontTheme = useSelector((state) => state.canvasStyle.FontTheme);

  const handleSelect = (option) => {
    dispatch(changeFontTheme(option.value));
  };

  return (
    <div className="w-full">
      <Select
        value={FontTheme}
        onChange={handleSelect}
        options={options}
        placeholder={placeHolder}
      />
    </div>
  );
};

export default DropdownTheme;
