import React from 'react'
import dzjImage from '../assets/images/members/dzj.jpg'
import zwzImage from '../assets/images/members/zwz.jpg'
import czxImage from '../assets/images/members/czx.jpg'
import ydxImage from '../assets/images/members/ydx.jpg'

const Team = () => {
  const teamMembers = [
    {
      name: 'Zijun Dai',
      role: 'Club President & Operator',
      image: dzjImage
    },
    {
      name: 'CeaserZhao',
      role: 'Engineer&author of this website',
      image: zwzImage
    },
    {
      name: 'Zexi Chen',
      role: 'Motor Programming',
      image: czxImage
    },
    {
      name: 'Duoxuan Yuan',
      role: 'Engineering Notes',
      image: ydxImage
    }
  ]

  return (
    <section id="team">
      <div className="container">
        <div className="section-title fade-in">
          <h2>Our Team</h2>
          <p>Meet the talented individuals driving innovation in our robotics lab.</p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div className="team-member fade-in" key={index}>
              <div className="member-photo">
                <img src={member.image} alt={member.name} loading="lazy" />
              </div>
              <div className="member-info">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <div className="member-social">
                  <a href="#"><i className="fab fa-linkedin-in"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fas fa-envelope"></i></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team