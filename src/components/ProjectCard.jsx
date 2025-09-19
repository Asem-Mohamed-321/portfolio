import React from "react";
import { SmallSkillTag } from "./SmallSkillTag";
import { useNavigate } from "react-router";
// import me from "../assets/me.jpg";

export const ProjectCard = ({projects}) => {
  // const arr=['ReactJs','NextJs','js','bla bla']
  const navigate = useNavigate()

  // const viewProject = (projectName)=>{
  //   navigate('projects/'+ projectName)
  // }
  // console.log(projects)
  return (
    <>
    {projects.map((project)=>
      <div onClick={()=>(navigate('projects/'+project.projectName))} key={project.projectName} className="flex rounded-xl bg-gray-400 w-full sm:w-[600px] my-5 h-40 mx-auto hover:h-45 transition-all cursor-pointer">
      <div className="w-full min-w-1/4 max-w-1/4 hidden sm:block sm:max-h-full">
        <img src={project.mainImage[0]} className="object-cover rounded-xl w-full h-full"></img>
      </div>
      {/* <div className="w-[150px] h-full flex-shrink-0">
  <img 
    src={project.mainImage} 
    alt={project.projectName}
    className="w-full h-full  rounded-xl" 
  />
</div> */}
      <div className="flex flex-col justify-between ml-3 pt-2 w-full">
        <p className="font-bold text-lg">{project.projectName}</p>
        <p className="mt-5 text-gray-300 overflow-auto text-sm">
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
    )
    }
    </>
    
  );
};
