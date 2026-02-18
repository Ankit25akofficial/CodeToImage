import React, { useContext, useState } from "react";
import {
  FontFamilyList,
  PaddingList,
  ProgrammingLanguages,
  ThemeList,
  WidthList,
  FontSizeList,
} from "../constants/Constants";
import Dropdown from "./Dropdownlist/Dropdown";
import DropdownLanguage from "./Dropdownlist/DropdownLanguage";
import DropdownPadding from "./Dropdownlist/DropdownPadding";
import DropdownWidth from "./Dropdownlist/DropdownWidth";
import DropdownFontSize from "./Dropdownlist/DropdownFontSize";
// Removed styled-components imports
import SolidColour from "./SolidColour";
import GradientColour from "./GradientColour";
import ColourType from "./ColourType";
import { ColourTypeContext } from "../Context/ColourType";
import ToggleSwitch from "./ToggleSwitch/ToggleSwitch";
import { useDispatch, useSelector } from "react-redux";
import { changesnippetMode, changeExportWithBackground } from "../redux/CanvasConfigSlice";
import Download from "./Download";
import { VisibleContext } from "../Context/VisibleContext";
import DropdownTheme from "./Dropdownlist/DropdownTheme";

const Feature = ({ sharedRef }) => {
  const { visiblity } = useContext(VisibleContext);
  const dispatch = useDispatch();
  const [colourType, setcolourType] = useState("solid");
  const [isWindowControlsEnabled, setIsWindowControlsEnabled] = useState(true);

  // Selectors must be at the top level
  const exportWithBackground = useSelector((state) => state.canvasStyle.exportWithBackground);
  const isDarkMode = useSelector((state) => state.canvasStyle.snippetMode === "dark");

  return (
    <div className={`h-full w-full lg:w-[400px] bg-[#141414] border-l border-white/10 p-6 overflow-y-auto flex-shrink-0 z-40 transition-transform duration-300 ease-in-out ${visiblity ? "translate-x-0" : "translate-x-full lg:translate-x-full"
      }`}>
      <div className="flex flex-col gap-8">
        <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Settings
        </h2>

        {/* Font & Layout Group */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Typography & Layout</h3>

          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-400">Font Family</span>
            <Dropdown placeHolder="Select..." options={FontFamilyList} />
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-400">Font Size</span>
            <DropdownFontSize placeHolder="16" options={FontSizeList} />
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-400">Padding</span>
            <DropdownPadding placeHolder="30" options={PaddingList} />
          </div>
        </div>

        {/* Code Customization Group */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Code</h3>

          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-400">Language</span>
            <DropdownLanguage placeHolder="JavaScript" options={ProgrammingLanguages} />
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-400">Theme</span>
            <DropdownTheme placeHolder="Atom dark" options={ThemeList} />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">Dark Mode</span>
            <ToggleSwitch
              label="Dark Mode"
              toggled={isDarkMode}
              onClick={(state) => {
                state ? dispatch(changesnippetMode("dark")) : dispatch(changesnippetMode("light"));
              }}
            />
          </div>
        </div>

        {/* Background Group */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Background</h3>

          <ColourTypeContext.Provider value={{ colourType, setcolourType }}>
            <div className="flex flex-col gap-3">
              <ColourType />

              <div className="p-4 bg-black/40 rounded-xl border border-white/5">
                {colourType === "solid" ? <SolidColour /> : <GradientColour />}
              </div>
            </div>
          </ColourTypeContext.Provider>
        </div>

        {/* Export Group */}
        <div className="space-y-4 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">Export Background</span>
            <ToggleSwitch
              label="Export Background"
              toggled={exportWithBackground}
              onClick={(state) => {
                dispatch(changeExportWithBackground(state));
              }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-400">Export Width</span>
            <DropdownWidth placeHolder="800" options={WidthList} />
          </div>

          <div className="pt-2">
            <Download sharedRef={sharedRef} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Feature;
