import React from 'react'

function ProjectCard(NOX) {
  let src = `src/Photes/ProjectsImgs/${NOX.Src}.png`;
  return (
    <div className='ProjectCard'>
      <img src={src} alt={NOX.ProjectName} className='ProjectImg'/>
      <h2 className='ProjectName'>{NOX.ProjectName}</h2>
      <span className="Description Project">{NOX.Description}</span><br />
      <a href={NOX.Link} target='_blank' className="Button Project">See It</a>
    </div>
  )
}

export default ProjectCard