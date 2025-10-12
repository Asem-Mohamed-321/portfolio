import React from "react";
import { SmallSkillTag } from "./SmallSkillTag";
import { useNavigate } from "react-router";

export const ProjectCard = ({project}) => {
  const navigate = useNavigate()

  return (
    <>
    <div onClick={()=>(navigate('projects/'+project.projectName))} className="flex rounded-xl bg-gray-300 dark:bg-gray-400 w-full sm:w-[600px] my-5 h-40 mx-auto hover:h-45 transition-all cursor-pointer">
      <div className="w-full min-w-1/4 max-w-1/4 hidden sm:block sm:max-h-full">
        <img src={project.mainImage[0]} className="object-cover rounded-xl w-full h-full"></img>
      </div>
      
      <div className="flex flex-col justify-between ml-3 pt-2 w-full">
        <p className="dark:text-white text-slate-800 font-bold text-lg">{project.projectName}</p>
        <p className="mt-5 dark:text-gray-300 text-gray-500 overflow-auto text-sm">
          {" "}
          {project.preview.length > 100
          ? project.preview.slice(0, 100) + '...'
          : project.preview}
        </p>
        <div className="flex gap-1 flex-wrap my-1 ">
          {project.skills.map(skill=>(
            <SmallSkillTag key={skill} skill={skill} />
          ))}
        </div>
      </div>
    </div>
    </>
    
  );
};
