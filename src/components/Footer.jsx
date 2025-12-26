import React from 'react'

const Footer = () => {
  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <h3>RoboTeam</h3>
            <p style={{ color: 'var(--gray)', marginBottom: '24px' }}>Advancing robotics through innovative research and collaboration.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#team">Team</a></li>
              <li><a href="#mentors">Mentors</a></li>
              <li><a href="#sponsors">Sponsors</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Resources</h3>
            <ul className="footer-links">
              <li><a href="#">Engineering Notes</a></li>
              <li><a href="#">odom(no way)</a></li>
              <li><a href="#">Open Source</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Contact Us</h3>
            <ul className="footer-links">
              <li><i className="fas fa-map-marker-alt"></i> No. 26, Jianmen West Street</li>
              <li><i className="fas fa-city"></i> Mianyang City, Sichuan Province 621000</li>
              <li><i className="fas fa-envelope"></i> zhaoceaser@gmail.com</li>
              <li><i className="fas fa-phone"></i>+86 18380502661</li>
            </ul>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; 2025 myzx_vex_team. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer