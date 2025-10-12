import React from 'react'
import { IntroSection } from '../components/IntroSection'
import { HorizontalLine } from '../components/HorizontalLine'
import { ProjectCard } from '../components/ProjectCard'
import { Title } from '../components/Title'
import { SkillTag } from '../components/SkillTag'

import { projects } from '../data/projects'
import {icons} from '../data/socialIcons'
import {skills} from '../data/skills'

const skillsArray = skills;

export const Home = ({theme}) => {
  const projectsArray = projects;
  const iconsArray = icons;

  return (
    <>
    <IntroSection icons={iconsArray} theme={theme}/>
    <div id="projects">
        <HorizontalLine/>
    </div>
    <Title title='projects :'/>
    {
      projects.map((project)=>(
        <ProjectCard project={project} key={project.projectName}/>
      ))
    }
    <HorizontalLine/>
    <Title title='Skills :' />
    <SkillTag skills={skillsArray}/>
    </>
  )
}
