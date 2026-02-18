import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  changecanvasWidth,
} from "../../redux/CanvasConfigSlice";
import Select from "../Select";


const DropdownWidth = ({ placeHolder, options }) => {
  const dispatch = useDispatch();
  const canvasWidth = useSelector((state) => state.canvasStyle.canvasWidth);

  const handleSelect = (option) => {
    dispatch(changecanvasWidth(option.value));
  };

  return (
    <div className="w-full">
      <Select
        value={canvasWidth}
        onChange={handleSelect}
        options={options}
        placeholder={placeHolder}
      />
    </div>
  );
};

export default DropdownWidth;
