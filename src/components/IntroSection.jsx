import React from "react";

import me from "../assets/me.jpg";
import { useNavigate } from "react-router";
import { SmallIcon } from "./smallIcon";

export const IntroSection = ({icons,theme}) => {

  
  return (
    <>
      <div className="flex flex-col space-y-6 lg:px-20 py-10">
        <div className="flex flex-col  sm:flex-row items-center">
          <img
            src={me}
            className=" max-w-50 max-h-50 object-cover  inline   -z-10 rounded-2xl"
          ></img>

          <div className="px-2  text-lg sm:text-2xl font-extrabold  w-auto">
            <div className="inline">👋 Hi, I'm Asem</div>

            <div
              className=" block font-extrabold pl-7 sm:pl-10"
            >
            a <span className="text-red-500">full-stack software engineer </span> specializing in building fast,
              scalable web applications with React and Laravel.
            </div>
          </div>
        </div>
        {/* social media icons below the photo */}
        <div className="ml-10 flex space-x-2">
          {
            icons.map(icon =>(
              <SmallIcon icon={theme === "dark" ? icon.icon_dark : icon.icon_light} iconLink={icon.iconLink} rounded={icon.explicitRounded} key={icon.icon_dark}/>
            ))
          }
          </div>
      </div>
    </>
  );
};
