import React from 'react'
import xhtImage from '../assets/images/members/xht.webp'

const Mentors = () => {
  const mentors = [
    {
      name: 'Hetian Xia',
      title: 'Lecturer',
      specialty: 'General Technology',
      bio: 'unknown',
      image: xhtImage
    }
  ]

  return (
    <section id="mentors" className="mentors">
      <div className="container">
        <div className="section-title fade-in">
          <h2>Our Mentor</h2>
          <p>Experienced mentor providing students with professional guidance and support(maybe lol)</p>
        </div>
        <div className="mentors-grid">
          {mentors.map((mentor, index) => (
            <div className="mentor-card fade-in" key={index}>
              <div className="mentor-photo">
                <img src={mentor.image} alt={mentor.name} loading="lazy" />
              </div>
              <div className="mentor-info">
                <h3>{mentor.name}</h3>
                <p className="mentor-title">{mentor.title}</p>
                <p className="mentor-specialty">{mentor.specialty}</p>
                <div className="mentor-bio">
                  <p>{mentor.bio}</p>
                </div>
                <div className="mentor-contact">
                  <a href="mailto:mentor1@example.com"><i className="fas fa-envelope"></i></a>
                  <a href="#"><i className="fab fa-linkedin-in"></i></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Mentors