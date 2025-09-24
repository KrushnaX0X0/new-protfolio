import React from 'react'
import img from "../assets/home-main.svg"
import 'remixicon/fonts/remixicon.css'

const ProjectCard = ({project}) => {
    // console.log(project?.name)
    return (
        <div className='project-card'>
            
            <div className='project-links'>
               
                  <a href={project?.github_link}><span><i className="ri-github-fill"></i></span></a>
        
                 <a href={project?.live_line}><span><i className="ri-chrome-fill"></i></span></a>
           </div>

            <div>
                <img src={img} height={'150px'} />
            </div>

            <h2>{project?.name}</h2>
            <p>{project?.info}</p>



        </div>
    )
}

export default ProjectCard