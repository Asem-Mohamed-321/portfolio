import React from 'react'
import linkedin from "../assets/linkedin2.svg";

export const SmallIcon = ({icon,iconLink,rounded = false}) => {
  return (
    <a href={iconLink} target="_blank"><img src={icon} className={`w-6 hover:w-7 cursor-pointer hover:rotate-10 transition-all ${rounded ? "rounded-md" : "rounded"}`}></img></a>
    
  )
}
