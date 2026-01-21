import React from 'react'

const Sponsors = () => {
  return (
    <section className="sponsors" id="sponsors">
      <div className="container">
        <div className="section-title fade-in">
          <h2>Our Sponsors & Partners</h2>
          <p>We are grateful for the support of these organizations that help make our project possible.</p>
          <p>But None T_T</p>
        </div>
        <div className="sponsors-grid fade-in">
          {/* 赞助商列表将在这里动态生成 */}
        </div>
        <div className="sponsor-text fade-in">
          <p>Interested in supporting our research? <a href="#contact" style={{ color: 'var(--primary)' }}>Contact us</a> WE R NOT NIKOLA!!</p>
        </div>
      </div>
    </section>
  )
}

export default Sponsors