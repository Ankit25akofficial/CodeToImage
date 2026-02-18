import React, { useContext } from "react";
import { DownloadFormatContext } from "../../Context/DownloadFormatContext";
import Select from "../Select";

const DropdownDownload = ({ placeHolder, options }) => {
  const { canvasFormat, setcanvasFormat } = useContext(DownloadFormatContext);

  const handleSelect = (option) => {
    setcanvasFormat(option.value);
  };

  return (
    <div className="w-full">
      <Select
        value={canvasFormat}
        onChange={handleSelect}
        options={options}
        placeholder={placeHolder}
      />
    </div>
  );
};

export default DropdownDownload;
