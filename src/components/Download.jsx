import React, { useCallback, useState } from "react";
import { toPng, toSvg, toJpeg } from "html-to-image";
import { useSelector } from "react-redux";
import DropdownDownload from "./Dropdownlist/DropdownDownload";
import { FormatList } from "../constants/Constants";
import { DownloadFormatContext } from "../Context/DownloadFormatContext";
import confetti from "canvas-confetti";

const Download = ({ sharedRef }) => {
  const [canvasFormat, setcanvasFormat] = useState(".png");
  const snippetFileName = useSelector(
    (state) => state.canvasStyle.snippetFileName,
  );

  const exportWithBackground = useSelector(
    (state) => state.canvasStyle.exportWithBackground
  );

  const getExportElement = () => {
    // Directly find the element by ID to ensure we get the correct one based on current state
    const elementId = exportWithBackground ? "outer-canvas" : "inner-code-card";
    const element = document.getElementById(elementId);

    if (!element) {
      console.error(`Element with id ${elementId} not found`);
      return null;
    }
    return element;
  };

  const onButtonClickForPng = useCallback(async () => {
    const element = getExportElement();
    if (!element) return;

    console.log("Downloading PNG from element:", element.id);

    await toPng(element, { cacheBust: true })
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = `${snippetFileName.split(".")[0]}`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.log(err);
      });
  }, [snippetFileName, exportWithBackground]);

  const onButtonClickForJpeg = useCallback(() => {
    const element = getExportElement();
    if (!element) return;

    console.log("Downloading JPEG from element:", element.id);

    toJpeg(element, { cacheBust: true })
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = `${snippetFileName.split(".")[0]}`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.log(err);
      });
  }, [snippetFileName, exportWithBackground]);

  const onButtonClickForSVG = useCallback(() => {
    const element = getExportElement();
    if (!element) return;

    console.log("Downloading SVG from element:", element.id);

    toSvg(element, { cacheBust: true })
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = `${snippetFileName.split(".")[0]}`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.log(err);
      });
  }, [snippetFileName, exportWithBackground]);

  const handleFormatClick = () => {
    if (canvasFormat === ".png") {
      onButtonClickForPng();
    } else if (canvasFormat === ".svg") {
      onButtonClickForSVG();
    } else if (canvasFormat === ".jpeg") {
      onButtonClickForJpeg();
    }
  };

  const boxStyle = "flex items-center bg-[#111111]/40 border border-[#af9f9f]/60 rounded-md text-[#bbadad] font-mono text-[13px] px-3 h-[52px]";


  return (
    <>
      <DownloadFormatContext.Provider value={{ canvasFormat, setcanvasFormat }}>
        <div className="flex flex-col gap-3 w-full">

          {/* Format Selection Row */}
          <div className="grid grid-cols-[1fr_2fr] gap-2 items-center">
            <div className={`${boxStyle} justify-start`}>
              Format
            </div>
            <div className="w-full">
              <DropdownDownload placeHolder="PNG" options={FormatList} />
            </div>
          </div>

          {/* Export Button */}
          <div
            className="cursor-pointer w-full"
            onClick={() => {
              handleFormatClick();
              confetti({
                particleCount: 500,
                spread: 200000,
                origin: { y: -0.2 },
              });
            }}
          >
            <div className={`${boxStyle} justify-center w-full transition-all hover:bg-black/60 hover:border-white/20 hover:text-white bg-blue-600/10 border-blue-500/30 text-blue-200 font-bold h-[59px]`}>
              EXPORT {exportWithBackground ? "(WITH BG)" : "(NO BG)"}
            </div>
          </div>

        </div>
      </DownloadFormatContext.Provider>
    </>
  );
};

export default Download;
