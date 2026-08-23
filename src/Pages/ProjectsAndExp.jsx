import React from 'react'
import ProjectCard from './ProjectCard.jsx'
import { Projects } from './Projects.js'

function ProjectsAndExp() {
  return (
    <div className='ProjectsAndExp Section' id='ProjectsAndExp'>
      <span className='Logo'>My Projects</span><br />
      <div className="ProjectsPlace">
        {Projects.map((Pro) => (
          <ProjectCard
          key={Pro.id}
          Src={Pro.Src}
          Description={Pro.Description}
          ProjectName={Pro.ProjectName}
          Link={Pro.Link}
          />
        ))}
      </div>
      <a className="Button MyTech" href="#Tech">{'>'}</a>
    </div>
  )
}

export default ProjectsAndExp