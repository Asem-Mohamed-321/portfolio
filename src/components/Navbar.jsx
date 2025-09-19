import React, { useState } from 'react'
import { ToggleModeBtn } from './ToggleModeBtn'
import { Link } from 'react-router';
import { HashLink } from 'react-router-hash-link';

export const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false);
    // console.log(showMenu)

  return (
    <>
      <div className=' relative flex justify-between items-center py-3 border-b border-white/20 '>
        <Link to='/' className='font-bold text-3xl'>3asem</Link>
        <div className='hidden sm:flex md:space-x-5'>
          {/* "HashLink" is a specific tag in react-router-dom for this specific use case : scroll to a section,even if you are on another route" */}
          <HashLink smooth to="/#projects"  className='hover:bg-white/10 p-2 rounded'>Projects</HashLink>
          <Link to='/contact' className='hover:bg-white/10 p-2 rounded' href='#'>Contact me</Link>
        </div>

          {/* drop down icon */}
        <div className='sm:hidden block cursor-pointer'>
          <svg
          onClick={() => setShowMenu(!showMenu)}
           xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"   className={`size-6 transition-transform duration-300 ${showMenu ? 'rotate-180' : ''}`}
>
            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
          {/* drop down menu in mobile */}
        <div
            className={`
              absolute left-0 w-full top-15 bg-gray-700  text-white rounded shadow-lg z-50 overflow-hidden
              transition-all duration-300 ease-in-out
              ${showMenu ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}
            `}
          >
            <a href="#" className="block px-4 py-2 hover:bg-slate-500">Projects</a>
            <a href="#" className="block px-4 py-2 hover:bg-slate-500">Contact me</a>
          </div>
        
        
        </div>
        
        
          {/* <button className='bg-blue-400 rounded py-1 px-2 text-blue-100 hover:bg-blue-600 hover:text-white cursor-pointer '>change mode</button> */}
          <ToggleModeBtn/>
        
      </div>
    </>
  )
}
