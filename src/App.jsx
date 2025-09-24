import React from 'react'
import Particles from './components/Bg'
import img from "./assets/home-main.svg"
import SecondContiner from './components/SecondContiner'

const App = () => {
  return (
      <>
       <div className='fist-continer'>
      <div className='particles-container'>
        <Particles />
      </div>

      <div className='hero-continer'>

        <div className='info-continer'>

          <div className='child-info'>
            <h1 className='name-text'> I Am Krushna Jagtap  </h1>
            <h1 className='text-hedline'>Frontend Developer</h1>
            <p className='para-text'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rerum, debitis similique praesentium iusto recusandae accusamus .</p>

          </div>

         <div >          
        <button className='btn'>Resume</button>
        </div>

        </div>

        <div className='img-continer'>

          <div className='img'>
            <img src={img} height={'100%'} width={'100%'} />
          </div>

        </div>




      </div>


    </div>

    <SecondContiner />
      
      </>
  )
}

export default App