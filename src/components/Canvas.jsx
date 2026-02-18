import React, { useContext, useEffect } from "react";
import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs/components/prism-core";

import "prismjs/components/prism-clike";
// Languages...
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-python";
import "prismjs/components/prism-java";
import "prismjs/components/prism-ruby";
import "prismjs/components/prism-swift";
import "prismjs/components/prism-kotlin";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-csharp";
import "prismjs/components/prism-go";
import "prismjs/components/prism-scala";
import "prismjs/components/prism-rust";
import "prismjs/components/prism-lua";
import "prismjs/components/prism-perl";
import "prismjs/components/prism-haskell";
import "prismjs/components/prism-dart";
import "prismjs/components/prism-sql";
import "prismjs/components/prism-css";

import "../index.css";

import { useDispatch, useSelector } from "react-redux";
import {
  changecodeContent,
  changesnippetFileName,
} from "../redux/CanvasConfigSlice.js";
import { GlobelThemeContext } from "../Context/GlobelThemeContext";
import StyledTheme from "../styled/StyledTheme";


const Canvas = ({ sharedRef }) => {
  const dispatch = useDispatch();

  const canvasPadding = useSelector((state) => state.canvasStyle.canvasPadding);
  const canvasBackGround = useSelector(
    (state) => state.canvasStyle.canvasBackGround,
  );
  const snippetFontFamily = useSelector(
    (state) => state.canvasStyle.snippetFontFamily,
  );
  const snippetMode = useSelector((state) => state.canvasStyle.snippetMode);
  const codeLanguage = useSelector((state) => state.canvasStyle.codeLanguage);
  const codeContent = useSelector((state) => state.canvasStyle.codeContent);
  const canvasWidth = useSelector((state) => state.canvasStyle.canvasWidth);
  const canvasGradientBackgroundStart = useSelector(
    (state) => state.canvasStyle.canvasGradientBackgroundStart,
  );
  const canvasGradientBackgroundEnd = useSelector(
    (state) => state.canvasStyle.canvasGradientBackgroundEnd,
  );
  const canvasGradientBackgroundAngle = useSelector(
    (state) => state.canvasStyle.canvasGradientBackgroundAngle,
  );
  const snippetFileName = useSelector(
    (state) => state.canvasStyle.snippetFileName,
  );
  const canvasColourType = useSelector(
    (state) => state.canvasStyle.canvasColourType,
  );
  const FontTheme = useSelector((state) => state.canvasStyle.FontTheme);
  const snippetFontSize = useSelector((state) => state.canvasStyle.snippetFontSize);

  const [code, setCode] = React.useState(
    `function add(a, b) {\n  return a + b;\n}`,
  );

  const { bgTheme } = useContext(GlobelThemeContext);

  const exportWithBackground = useSelector((state) => state.canvasStyle.exportWithBackground);

  // Construct background style dynamically
  const getBackgroundStyle = () => {
    if (bgTheme === "solid") {
      return { background: canvasBackGround };
    } else if (bgTheme === "linear") {
      return {
        background: `linear-gradient(${canvasGradientBackgroundAngle}deg, ${canvasGradientBackgroundStart}, ${canvasGradientBackgroundEnd})`,
      };
    } else {
      return {
        background: `radial-gradient(circle, ${canvasGradientBackgroundStart}, ${canvasGradientBackgroundEnd})`,
      };
    }
  };

  // Refs for outer container (with background) and inner container (code only)
  const outerRef = React.useRef(null);
  const innerRef = React.useRef(null);

  // Update sharedRef based on user preference
  React.useLayoutEffect(() => {
    if (sharedRef) {
      sharedRef.current = exportWithBackground ? outerRef.current : innerRef.current;
      console.log("Canvas: Ref updated. ExportWithBackground:", exportWithBackground, "Ref ID:", sharedRef.current?.id);
    }
  });

  return (
    <div
      ref={outerRef}
      className="flex justify-center items-center h-auto transition-all duration-500 ease-in-out relative"
      style={{
        ...getBackgroundStyle(),
        padding: canvasPadding,
        width: canvasWidth,
        transition: "all 0.5s ease",
        borderRadius: "16px", // Smooth corners for the canvas background
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)" // Deep shadow for depth
      }}
      id="outer-canvas"
    >
      <div className="w-full h-full flex justify-center items-center">
        <div
          ref={innerRef}
          id="inner-code-card"
          className={`${snippetMode === "dark"
            ? "bg-black/60 backdrop-blur-xl border border-white/10 shadow-2xl"
            : "bg-white/80 backdrop-blur-xl border border-black/5 shadow-xl"
            } rounded-xl overflow-hidden w-full min-w-[300px] transition-all duration-300`}
        >
          {/* Window Controls Header */}
          <div className={`px-4 py-3 flex items-center justify-between ${snippetMode === "dark" ? "bg-white/5 border-b border-white/5" : "bg-black/5 border-b border-black/5"
            }`}>
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-sm" /> {/* Red */}
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-sm" /> {/* Yellow */}
              <div className="w-3 h-3 rounded-full bg-[#27C93F] shadow-sm" /> {/* Green */}
            </div>

            <div className="flex-1 text-center">
              <input
                value={snippetFileName}
                onChange={(e) => dispatch(changesnippetFileName(e.target.value))}
                className={`text-center bg-transparent text-sm font-medium focus:outline-none ${snippetMode === "dark" ? "text-gray-400 placeholder-gray-600" : "text-gray-600 placeholder-gray-400"
                  }`}
                placeholder="Untitled"
              />
            </div>

            <div className="w-12" /> {/* Spacer for balance */}
          </div>

          {/* Editor Area */}
          <div className="p-2">
            <StyledTheme>
              <div className={`${FontTheme} text-[15px] leading-relaxed`}>
                <Editor
                  value={code}
                  onValueChange={(code) => {
                    setCode(code);
                    dispatch(changecodeContent(code));
                  }}
                  highlight={(code) => highlight(code, languages[codeLanguage])}
                  padding={20}
                  style={{
                    fontFamily: snippetFontFamily,
                    fontSize: `${snippetFontSize}px`,
                    backgroundColor: "transparent",
                    minHeight: "300px",
                  }}
                  textareaClassName="focus:outline-none"
                />
              </div>
            </StyledTheme>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Canvas;
