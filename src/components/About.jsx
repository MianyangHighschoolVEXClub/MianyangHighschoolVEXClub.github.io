import React from 'react'
import awardWallImage from '../assets/images/fotograf/awardwall.jpg'

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <div className="section-title fade-in">
          <h2>About Us</h2>
          <p>The budget should not limit us.</p>
        </div>
        <div className="about-content">
          <div className="about-text fade-in">
            <h3>Mianyang High School's robotics team</h3>
            <p>Founded in 2009</p>
            <p>We have won the national championship (Mainland China), but our funds are extremely limited.</p>
            <p>Please follow us on Bilibili or YouTube.</p>
            <a href="#" className="btn" style={{ marginTop: '20px' }}>Learn More</a>
          </div>
          <div className="about-image fade-in">
            <img src={awardWallImage} alt="awardwall" loading="lazy" />
        </div>
        </div>
      </div>
    </section>
  )
}

export default About