import React from 'react'
import { IntroSection } from '../components/IntroSection'
import { HorizontalLine } from '../components/HorizontalLine'
import { ProjectCard } from '../components/ProjectCard'
import { Title } from '../components/Title'
import { SkillTag } from '../components/SkillTag'

import { projects } from '../data/projects'



export const Home = () => {
      const projectsArray = projects

  return (
    <>
    <IntroSection />
    <div id="projects">
        <HorizontalLine/>
    </div>
    <Title title='projects :'/>
    <ProjectCard projects={projectsArray} />
    
    <HorizontalLine/>
    <Title title='Skills :' />
    <SkillTag/>
    </>
  )
}
