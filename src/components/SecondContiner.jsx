import React from 'react'
// import "App.css"
import img from "../assets/home-main.svg"
import ProjectCard from './ProjectCard'
import { DATA } from './utils/data'

const SecondContiner = () => {
    return (
        <div className='second-page'>

            <h1 className='second-heddding'>MY Summary...</h1>
            <p className='summary-text'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ratione perferendis, quidem expedita rem, laudantium nihil dolorem velit officiis,
                eum iure nisi praesentium id voluptatum odit temporibus incidunt culpa a suscipit.
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro adipisci unde accusantium quia, ipsa ipsum quas ex distinctio commodi delectus. Similique eligendi nihil iure perspiciatis, mollitia molestias ipsa rerum magni!
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum consequuntur dicta neque? Excepturi aliquam labore facere enim nemo deleniti, ducimus illum repellendus possimus expedita fugit est magni. Cum, perspiciatis repellat.
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, eaque ratione voluptatum numquam, temporibus voluptatibus doloribus nam cumque a voluptate nisi vero voluptatem modi cupiditate laborum officiis ab? Repellat, quaerat?
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Mollitia, magni. Quibusdam veniam odio quis alias, dolorem minima dolor voluptas quia libero reiciendis iusto, unde fugiat mollitia optio ab. Rem, voluptatum.


            </p>

            <div className='project-continer'>
               
                 {
                   DATA?.map((project)=>{
                
                    //   console.log(project.name)
                       return  <ProjectCard project={project}/>
                   })
                 }

            </div>


          <div>

            <h1 className='second-heddding'>MY Technology</h1>
            
             <div className='skills-continer'>
                   <span  className='skill' >HTML</span>
                   <span  className='skill'>CSS</span>
                   <span  className='skill'>JAVASCRIPT</span>
                    <span className='skill' >React Js</span>
                    <span className='skill' > Node Js </span>
                    <span className='skill' > Mongo DB </span>
                  
             </div>
              
          </div>




        </div>
    )
}

export default SecondContiner