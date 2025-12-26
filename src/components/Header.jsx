import React, { useState } from 'react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Team', href: '#team' },
    { name: 'Mentors', href: '#mentors' },
    { name: 'Sponsors', href: '#sponsors' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <header>
      <div className="container">
        <nav className="navbar" aria-label="Main Navigation">
          <a href="#home" className="logo" aria-label="MYZX VEX Robotics Club Home">myzx<span>vex</span></a>
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`} aria-label="Navigation Links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={window.location.hash === link.href ? 'page' : false}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <button
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            type="button"
          >
            <div></div>
            <div></div>
            <div></div>
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header