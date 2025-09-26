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

  return (
    <>
      <Navbar />

      <main className='flex-grow'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/projects/:project' element={<Projects/>}/>
          <Route path='/contact' element={<Contact/>}/>

          <Route path='*' element={<NotFound/>}/>

        </Routes>
      </main>
        
      
    
      <Footer/>
    </>
  )
}

export default App
