import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changesnippetFontFamily } from "../../redux/CanvasConfigSlice";
import Select from "../Select";

const Dropdown = ({ placeHolder, options }) => {
  const dispatch = useDispatch();
  const snippetFontFamily = useSelector((state) => state.canvasStyle.snippetFontFamily);

  const handleSelect = (option) => {
    dispatch(changesnippetFontFamily(option.value));
  };

  return (
    <div className="w-full">
      <Select
        value={snippetFontFamily}
        onChange={handleSelect}
        options={options}
        placeholder={placeHolder}
      />
    </div>
  );
};

export default Dropdown;
