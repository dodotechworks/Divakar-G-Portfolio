import { BugPlay } from 'lucide-react'
import React from 'react'

const Project = () => {
  return (
    <section id='projects'>
      <div className='Projects'>
        <div className='ProjectCard'>
          <h6>Wireless Sensor Network Attact Prediciton Using Maching Learning Algorithms</h6>
          <p>IoT and WSNs power industries with real-time applications. This work boosts IoT security using
            machine learning for attack classification and insights. It will find a attact in wireless networks and also it will provide a details about the attact and it uses to avoid the upcoming error and attacks.
          </p>
          <div className='Bugplay'>
            <BugPlay />          
          </div>
        </div>
        <div className='ProjectCard'>
          <h6>OfficeBAU Incentive Management Website</h6>
          <p>Contributed to the front-end development of the OfficeBAU Incentive Management System
              using React. Focused on building responsive UI components and improving user experience.
              Worked on implementing screens and features to support tracking and management of
              incentive programs.
          </p>
          <div className='Bugplay'>
            <BugPlay />          
          </div>
        </div>
      </div>
    </section>
  )
}

export default Project