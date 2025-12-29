import React from 'react'
import Navbar from './Navbar'
import Links from './Links'
import BlurText from './BlurText'

const handleAnimationComplete = () => {
  console.log('Animation completed!');
};

const Sidebar = ({ lenis }) => {
  return (
    <div className='Sidebar'>
     <div className='Intro'>
      <BlurText
        text="Divakar G"
        delay={150}
        animateBy="words"
        direction="top"
        onAnimationComplete={handleAnimationComplete}
        className="text-6xl font-bold text-white mb-8"
      />
      <h5 className='Domain'>Software Engineer</h5>
      <p className='Tag'>I build accessible, pixel-perfect digital experiences for the web.</p>
      <Navbar lenis={lenis}/>
      <Links />
     </div>
    </div>
  )
}

export default Sidebar