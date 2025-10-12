import React from 'react'
export const SmallSkillTag = ({skill}) => {
    return (
                <div  className="dark:bg-white/70 bg-black/40 rounded-2xl px-3 py-1 dark:text-black text-white text-xs font-light ">
                    {skill}
                </div>
    );
};

