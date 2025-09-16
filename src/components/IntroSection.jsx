import React from "react";
import linkedin from "../assets/linkedin2.svg";
import github from "../assets/github-dark.svg";
import google from "../assets/gmail2.svg";
import me from "../assets/me.jpg";

export const IntroSection = () => {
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
        <div className="ml-10 flex space-x-2">
          <img src={linkedin} className="w-6 hover:w-7 cursor-pointer hover:rotate-10 transition-all"></img>
          <img src={github} className="w-6 hover:w-7 cursor-pointer hover:rotate-10 transition-all"></img>
          <img src={google} className=" rounded-md w-6 hover:w-7 cursor-pointer hover:rotate-10 transition-all"></img>
        </div>
      </div>
    </>
  );
};
