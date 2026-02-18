import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { changesnippetFontSize } from "../../redux/CanvasConfigSlice";
import Select from "../Select";

const DropdownFontSize = ({ placeHolder, options }) => {
    const dispatch = useDispatch();
    const snippetFontSize = useSelector((state) => state.canvasStyle.snippetFontSize);

    const handleSelect = (option) => {
        dispatch(changesnippetFontSize(option.value));
    };

    return (
        <div className="w-full">
            <Select
                value={snippetFontSize}
                onChange={handleSelect}
                options={options}
                placeholder={placeHolder}
            />
        </div>
    );
};

export default DropdownFontSize;
