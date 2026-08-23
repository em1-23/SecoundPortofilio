import React from 'react'
import Tech from './Tech.jsx'

function TechUsed() {
  const ArrayOfSvgItems = [
      {id:1,NameOfTech:"VS Code",SRC:"VSCode"},
      {id:2,NameOfTech:"Canva",SRC:"Canva"},
      {id:3,NameOfTech:"React",SRC:"React"},
      {id:4,NameOfTech:"Git",SRC:"Git"},
      {id:5,NameOfTech:"Gitlab",SRC:"Gitlab"},
      {id:6,NameOfTech:"Github",SRC:"Github"},
      {id:7,NameOfTech:"Figma",SRC:"Figma"},
      {id:8,NameOfTech:"SQL",SRC:"Sql"},
      {id:9,NameOfTech:"Type Script",SRC:"Ts"},
      {id:10,NameOfTech:"Java Script",SRC:"Js"},
      {id:11,NameOfTech:"Css",SRC:"Css"},
      {id:12,NameOfTech:"Express.js",SRC:"Express"},
      {id:13,NameOfTech:"Node.js",SRC:"Node"},
      {id:14,NameOfTech:"Vercel",SRC:"Vercel"},
      {id:15,NameOfTech:"Docker",SRC:"Docker"}
  ]
  return (
    <div className='Section TechSection' id="Tech">
      <span className='Logo'>My <span className="Sqares">Tech</span> Useing</span><br />
      <div className="FlexTechSection">
        {ArrayOfSvgItems.map((map)=>(
          <Tech 
            key={map.id}
            NameOfTech={map.NameOfTech}
            SRC={map.SRC}
          />
        ))}
      </div>
    </div>
  )
}

export default TechUsed