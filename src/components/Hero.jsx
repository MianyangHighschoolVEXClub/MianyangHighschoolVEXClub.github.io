import React from 'react'

const Hero = () => {
  return (
    <section 
      className="hero" 
      id="home"
      style={{ 
        backgroundImage: `url('/src/assets/images/fotograf/member.jpg')`, 
        backgroundSize: 'cover', 
        backgroundRepeat: 'no-repeat', 
        backgroundAttachment: 'fixed' 
      }}
    >
      <div className="container">
        <div className="hero-content fade-in">
          <h1>Learn Diligently, Cultivate Virtue, and Excel in the World</h1>
          <div style={{ padding: '20px' }}>
            <p style={{ 
              background: 'linear-gradient(135deg, #ffd700, #ffed4e)', 
              display: 'inline-block', 
              padding: '10px 20px', 
              borderRadius: '8px', 
              fontFamily: 'Microsoft YaHei, sans-serif', 
              fontSize: '18px', 
              fontWeight: 'bold', 
              color: '#333', 
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)', 
              textShadow: '0 1px 1px rgba(255,255,255,0.5)' 
            }}>
              乐学修德，卓行天下
            </p>
          </div>
          <div>
            <a href="#projects" className="btn">View Our Vex</a>
            <a href="#contact" className="btn btn-outline">Learn More</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero