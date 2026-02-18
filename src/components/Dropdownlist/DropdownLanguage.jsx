import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { changecodeLanguage } from "../../redux/CanvasConfigSlice";
import Select from "../Select";




const DropdownLanguage = ({ placeHolder, options }) => {
  const dispatch = useDispatch();
  const codeLanguage = useSelector((state) => state.canvasStyle.codeLanguage);

  const handleSelect = (option) => {
    dispatch(changecodeLanguage(option.value));
  };

  return (
    <div className="w-full">
      <Select
        value={codeLanguage}
        onChange={handleSelect}
        options={options}
        placeholder={placeHolder}
      />
    </div>
  );
};

export default DropdownLanguage;
