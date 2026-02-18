import { useRef, useState, useEffect } from "react";
import { CSSTransition } from "react-transition-group";
import Canvas from "./components/Canvas";
import ConfigTableVisible from "./components/ConfigTableVisible";
import Feature from "./components/Feature";
import Navbar from "./components/Navbar";
import { GlobelThemeContext } from "./Context/GlobelThemeContext";
import { VisibleContext } from "./Context/VisibleContext";

const MOBILE_BREAKPOINT = 768;

function App() {
  const myRef = useRef(null);
  const [visiblity, setvisiblity] = useState(true);
  const [bgTheme, setbgTheme] = useState("solid");

  const [isMobileView, setIsMobileView] = useState(false);
  const [hasDismissedWarning, setHasDismissedWarning] = useState(false);

  const popupNodeRef = useRef(null);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobileView(window.innerWidth < MOBILE_BREAKPOINT);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const dismissWarning = () => {
    setHasDismissedWarning(true);
  };

  return (
    <div className="h-screen bg-[#0f1014] text-white flex flex-col lg:flex-row font-sans overflow-hidden">
      <VisibleContext.Provider value={{ visiblity, setvisiblity }}>
        <Navbar />
        {/* Navbar might need adjustment or moving if it's top bar only. 
            For now, keeping it. If it was inside flex-col, it would push content down. 
            Since we switched to lg:flex-row, we might want Navbar to be fixed top or 
            part of left column. Let's make it fixed top for now or just part of left side.
            Actually, let's wrap Canvas in a flex-col so Navbar stays on top of Canvas.
        */}

        {/* Mobile Warning Popup */}
        <CSSTransition
          in={isMobileView && !hasDismissedWarning}
          timeout={300}
          classNames="popup-transition"
          unmountOnExit
          nodeRef={popupNodeRef}
        >
          <div
            ref={popupNodeRef}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <div className="glass-panel text-gray-100 rounded-2xl shadow-2xl p-6 max-w-sm w-full text-center relative border border-white/10">
              <h2 className="text-xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Desktop Experience
              </h2>
              <p className="mb-6 text-gray-300">
                For the best experience detailed code editing, please use a larger screen.
              </p>
              <button
                onClick={dismissWarning}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:shadow-lg hover:opacity-90 transition-all font-medium"
              >
                Continue Anyway
              </button>
            </div>
          </div>
        </CSSTransition>

        <GlobelThemeContext.Provider value={{ bgTheme, setbgTheme }}>

          {/* Main Layout Container */}
          <div className="flex-1 flex flex-col lg:flex-row h-full overflow-hidden">

            {/* Left: Canvas Area */}
            <div className="flex-1 relative h-full bg-[#0f1014] overflow-hidden flex flex-col">

              {/* Navbar inside the main area so it doesn't span the sidebar */}
              {/* Current Navbar component might need check if it fits here. 
                     Assuming it's a top bar. */}
              {/* Actually, the `Navbar` component in the original App was a top sibling. 
                     If we want full split, sidebar should go all the way to top? 
                     Or Navbar spans everything? 
                     User said: "send to left side and second another right side vatically".
                     Usually means Sidebar is right, full height. Canvas left, full height. 
                     Navbar usually sits on top of Canvas area or spans everything.
                     Let's span everything with Navbar for now, but Sidebar covers it? 
                     Or Sidebar sits below Navbar?
                     Let's try: Navbar spans top. Below is split.
                  */}

              {/* Background ambient glow effects (moved inside Canvas area) */}
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
              <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

              <div className="flex-1 overflow-auto relative z-10 scrollbar-hide flex">
                <div className="m-auto p-8">
                  <Canvas sharedRef={myRef} />
                </div>
              </div>
            </div>

            {/* Right: Settings Sidebar */}
            <Feature sharedRef={myRef} />

          </div>

        </GlobelThemeContext.Provider>

        <ConfigTableVisible />
      </VisibleContext.Provider>
    </div>
  );
}

export default App;
