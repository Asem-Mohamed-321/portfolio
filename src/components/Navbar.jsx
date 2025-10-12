import React, { useEffect, useRef, useState } from 'react'
import { ToggleModeBtn } from './ToggleModeBtn'
import { Link } from 'react-router';
import { HashLink } from 'react-router-hash-link';

export const Navbar = ({site,links,setTheme,theme}) => {
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
    if (!showMenu) return;

    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMenu]);

  return (
    <>
      <div className=' relative flex justify-between items-center py-3 border-b dark:border-white/20 border-black/20 '>
        <Link to='/' className='font-bold text-3xl'>{site}</Link>
        <div className='hidden sm:flex md:space-x-5'>
          {
            links.map((link,index)=>{
              {/* "HashLink" is a specific tag in react-router-dom for this specific use case : scroll to a section,even if you are on another route" */}
              if(link.hashlink){
                return <HashLink smooth to={link.to} key={index} className='dark:hover:bg-white/10 hover:bg-black/10 p-2 rounded'>{link.display}</HashLink>
              }
              else{
                return <Link to={link.to} key={index} className='dark:hover:bg-white/10 hover:bg-black/10 p-2 rounded'>{link.display}</Link>
              }
            })
          }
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
          ref={menuRef}
            className={`
              absolute left-0 w-full top-15 dark:bg-gray-700 bg-gray-300  dark:text-gray-500 text-gray-600 rounded shadow-lg z-50 overflow-hidden
              transition-all duration-300 ease-in-out
              ${showMenu ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}
            `}
          >
            {
              links.map((link,index)=>{
                {/* "HashLink" is a specific tag in react-router-dom for this specific use case : scroll to a section,even if you are on another route" */}
                if(link.hashlink){
                  return <HashLink smooth to={link.to} key={index} className="block px-4 py-2 dark:hover:bg-slate-500 hover:bg-slate-200 hover:text-black dark:hover:text-white" onClick={() => setShowMenu(false)}>{link.display}</HashLink>
                }
                else{
                  return <Link to={link.to} key={index} className="block px-4 py-2 dark:hover:bg-slate-500 hover:bg-slate-200 hover:text-black dark:hover:text-white " onClick={() => setShowMenu(false)}>{link.display}</Link>
                }
              })
            }
          </div>
        </div>
        {/* <button className='bg-blue-400 rounded py-1 px-2 text-blue-100 hover:bg-blue-600 hover:text-white cursor-pointer '>change mode</button> */}
        <ToggleModeBtn setTheme={setTheme} theme={theme}/>
        
      </div>
    </>
  )
}
