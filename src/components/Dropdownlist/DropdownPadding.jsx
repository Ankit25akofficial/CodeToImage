import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { changecanvasPadding } from "../../redux/CanvasConfigSlice";
import Select from "../Select";

const DropdownPadding = ({ placeHolder, options }) => {
  const dispatch = useDispatch();
  const canvasPadding = useSelector((state) => state.canvasStyle.canvasPadding);

  // Parse options to match the format expected by Select/Redux
  // The padding might be stored as string or number, ensure consistency
  // options usually come as { label, value }

  const handleSelect = (option) => {
    dispatch(changecanvasPadding(option.value));
  };

  return (
    <div className="w-full">
      <Select
        value={canvasPadding}
        onChange={handleSelect}
        options={options}
        placeholder={placeHolder}
      />
    </div>
  );
};

export default DropdownPadding;
