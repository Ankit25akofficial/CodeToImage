import React, { useEffect, useState } from "react";
import MainLogo from "../assets/Frame 1.png";
import { AiFillGithub } from "react-icons/ai";
import { useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
//Just Checking Out
const Navbar = () => {
  const [gitLogo, setgitLogo] = React.useState(false);
  const canvasBackGround = useSelector(
    (state) => state.canvasStyle.canvasBackGround
  );
  const [mainLogo, setmainLogo] = useState(false);
  const history = useNavigate();
  useEffect(() => { }, [canvasBackGround, mainLogo]);

  return (
    <div className="flex justify-between items-center px-8 py-5 absolute top-0 left-0 w-full z-50 pointer-events-none">
      {/* Logo Section */}
      <div className="flex items-center gap-3 pointer-events-auto">
        <div
          className="cursor-pointer group relative bg-white/5 p-2 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300"
          onMouseOver={() => setmainLogo(true)}
          onMouseOut={() => setmainLogo(false)}
        >
          {/* Custom Code Window Logo */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-colors duration-300"
            style={{
              stroke: "#A78BFA"
            }}
          >
            <rect x="2" y="3" width="20" height="18" rx="2" stroke="#A78BFA" strokeWidth="2" />
            <path d="M2 9H22" stroke="#A78BFA" strokeWidth="2" />
            <path d="M10 13L8 15L10 17" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14 13L16 15L14 17" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="6" cy="6" r="1" fill="#A78BFA" />
            <circle cx="9" cy="6" r="1" fill="#A78BFA" />
            <circle cx="12" cy="6" r="1" fill="#A78BFA" />
          </svg>
        </div>

        <p
          className={`text-xl font-bold tracking-tight text-white/90`}
          style={{ fontFamily: "Jetbrains mono" }}
        >
          Code to Image
        </p>
      </div>

      {/* GitHub Link */}
      <div className="pointer-events-auto">
        <NavLink
          to="https://github.com/Ankit25akofficial/CodeToImage"
          target="_blank"
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 hover:scale-105 backdrop-blur-md group"
        >
          <AiFillGithub
            className="text-2xl text-white/80 group-hover:text-white transition-colors"
          />
          <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">GitHub</span>
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
