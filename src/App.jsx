import React, { useEffect } from 'react'
import { initScrollAnimations } from './utils/scrollAnimations.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import Sponsors from './components/Sponsors.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Team from './components/Team.jsx'
import Mentors from './components/Mentors.jsx'
import Footer from './components/Footer.jsx'

function App() {
  useEffect(() => {
    initScrollAnimations();
  }, []);

  return (
    <div className="App">
      <Header />
      <Hero />
      <Stats />
      <Sponsors />
      <About />
      <Projects />
      <Team />
      <Mentors />
      <Footer />
    </div>
  )
}

export default App