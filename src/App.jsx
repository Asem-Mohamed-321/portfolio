import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'

import { Home } from './pages/Home'
import { Projects } from './pages/Projects';

import { useState } from 'react'
import {  Route, Routes } from "react-router";
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';


function App() {
  const [count, setCount] = useState(0)
  const siteLinks = [
    {
      display : 'Projects',
      to : '/#projects',
      hashlink : true, // if the link is going for a section in a page using the hashlink tag
    },
    {
      display : 'Contact me',
      to : '/contact',
      hashlink : false
    }
  ]

  return (
    <>
      <Navbar site='3asem' links={siteLinks}/>

      <main className='flex-grow'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/projects/:project' element={<Projects/>}/>
          <Route path='/contact' element={<Contact/>}/>

          <Route path='*' element={<NotFound/>}/>

        </Routes>
      </main>
        
      
    
      <Footer statment="© 2025 Asem Mohamed. All rights reserved." links={siteLinks}/>
    </>
  )
}

export default App
