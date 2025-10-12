import React from 'react'



export const SkillTag = ({skills}) => {
  const chunks = chunkArray(skills, 6);

  return (
    <div className="flex flex-col items-center space-y-4 mb-5">
      {chunks.map((group, index) => (
        <div key={index} className="flex justify-center flex-wrap gap-2">
          {group.map((skill, i) => (
            <div key={i} className="dark:bg-gray-200 bg-gray-700 rounded-2xl px-3 py-1 dark:text-black text-white text-sm font-semibold">
              {skill}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};



const chunkArray = (arr, size) => {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};
