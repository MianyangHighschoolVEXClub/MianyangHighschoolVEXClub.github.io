import React from 'react'
import projectA from '../assets/images/fotograf/2749A.jpg'
import projectB from '../assets/images/fotograf/2749B.jpg'
import projectE from '../assets/images/fotograf/2749E.webp'

const Projects = () => {
  const projects = [
    { id: 'A', name: '2749A', description: 'Grade 11', image: projectA },
    { id: 'B', name: '2749B', description: 'Grade 11', image: projectB },
    { id: 'E', name: '2749E', description: 'Grade 10', image: projectE }
  ]

  return (
    <section id="projects">
      <div className="container">
        <div className="section-title fade-in">
          <h2>Our Projects</h2>
          <p>Our Robots</p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card fade-in" key={project.id}>
              <div className="project-image">
                <img src={project.image} alt={project.name} loading="lazy" />
              </div>
              <div className="project-info">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <a href="#" className="project-link">Learn More <i className="fas fa-arrow-right"></i></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects