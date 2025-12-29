import React from 'react'
import Divakar from '../assets/Divakar.jpg'
import TiltedCard from './TiltedCard'

const About = () => {
  return (
    <section id='about'>
      <div className='About'>
        <div className='AboutContainer'>
          <p className='AboutContent mb-2.5'>I am from Chennai and completed my B.Tech in Artificial Intelligence and Data Science at Dhanalakshmi College of Engineering. I began my career at Cognitive Value Tech, working on real-time projects and continuing there as a trainee.
            I am a Full Stack Developer and AI Engineer with extensive experience in building web applications using React for the frontend and Python for backend development and data analysis. I have worked on integrating complex functionalities, developing interactive user interfaces, and implementing AI and machine learning solutions. My skills also include working with databases, API development, and creating efficient, scalable, and maintainable code.</p>
          <TiltedCard
            imageSrc={Divakar}
            altText="Divakar"
            captionText="Divakar G"
            containerHeight="300px"
            containerWidth="300px"
            imageHeight="300px"
            imageWidth="300px"
            rotateAmplitude={12}
            scaleOnHover={1.2}
            showMobileWarning={false}
            showTooltip={true}
            displayOverlayContent={true}
            overlayContent={
              <p className="tilted-card-demo-text text-black ml-5 mt-5">
                Divakar
              </p>
            }
          />
        </div>
      </div>
    </section>
  )
}

export default About;