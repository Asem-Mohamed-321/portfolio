import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Navbar } from './components/Navbar'
import { IntroSection } from './components/IntroSection'
import { HorizontalLine } from './components/HorizontalLine'
import { ProjectCard } from './components/ProjectCard'
import { Title } from './components/Title'
import { SkillTag } from './components/SkillTag'
import { ToggleModeBtn } from './components/ToggleModeBtn'
import { Footer } from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />
    <IntroSection />
    <HorizontalLine/>
    <Title title='projects :'/>
    <ProjectCard />
    <ProjectCard/>
    <HorizontalLine/>
    <Title title='Skills :' />
    <SkillTag/>
    <Footer/>
    </>
  )
}

export default App
