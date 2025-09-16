import React from "react";
import me from "../assets/me.jpg";

export const ProjectCard = () => {
  return (
    <div className="flex rounded-xl bg-gray-400 w-full sm:w-[600px] my-5 h-40 mx-auto hover:h-45 transition-all cursor-pointer">
      <div className="w-full min-w-1/4 max-w-1/4 max-h-full">
        <img src={me} className="object-cover rounded-xl w-full h-full"></img>
      </div>
      <div className="flex flex-col ml-3 pt-2 w-full">
        <p className="font-bold text-lg">Project Name</p>
        <p className="mt-5 text-gray-300 overflow-auto">
          {" "}
          bla bla bla
        </p>
      </div>
    </div>
  );
};
