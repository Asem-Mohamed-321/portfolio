import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'

import { ImageSlider } from '../components/ImageSlider'

import { projects } from '../data/projects'
import { Title } from '../components/Title'



export const Projects = () => {
  const projectId = useParams().project
  const navigate = useNavigate()

  const project = projects.find(p=> p.projectName == projectId)
  useEffect(()=>{
    if(!project){
    navigate('/404-notFound')
  }
  },[])
  
  return (
    <>
        <div className='my-3'></div>
        <Title title={"Project : " + project.projectName }/>
        <div className=''>
          <ImageSlider images={project.mainImage.map(img => ({
          original: img,
          thumbnail: img,
          sizes:500
        }))} />
        </div>
        
        <p className='lg:ml-20 xl:mx-50 mt-5 text-sm sm:text-base whitespace-pre-line dark:text-white/70 text-black/70'><span className='font-bold dark:text-white text-black'>description :  </span> {project.desc}</p>

        <p className='lg:ml-20 xl:mx-50 mt-5 text-sm sm:text-base whitespace-pre-line dark:text-white/70 text-black/70 dark:hover:text-white/90 hover:text-black'><span className='font-semibold dark:text-white text-black'>Github repo : </span> <a className='underline' href={project.link} target='_blank'>{project.link}</a></p>


    </>
  )
}
