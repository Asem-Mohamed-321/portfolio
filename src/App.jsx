import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'

import { Home } from './pages/Home'
import { Projects } from './pages/Projects';

import { useEffect, useState } from 'react'
import {  Route, Routes } from "react-router";
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

import { links } from './data/siteLinks';

function App() {
  const [count, setCount] = useState(0)
  const siteLinks = links
  const [theme,setTheme] = useState("dark");

  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark");
  }, [theme]);


  return (
    <div className={theme}>
      <Navbar site='3asem' links={siteLinks} setTheme={setTheme} theme={theme}/>

      <main className='flex-grow'>
        <Routes>
          <Route path='/' element={<Home theme={theme}/>}/>
          <Route path='/projects/:project' element={<Projects/>}/>
          <Route path='/contact' element={<Contact/>}/>

          <Route path='*' element={<NotFound/>}/>

        </Routes>
      </main>
        
      
    
      <Footer statment="© 2025 Asem Mohamed. All rights reserved." links={siteLinks}/>
    </div>
  )
}

export default App
