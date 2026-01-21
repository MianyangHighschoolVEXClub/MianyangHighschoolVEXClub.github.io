import React, { useEffect, useRef } from 'react'

const Stats = () => {
  const statsRef = useRef(null)
  const animated = useRef(false)

  const stats = [
    { number: 16, label: 'Years Experience' },
    { number: 52, label: 'Won championship' },
    { number: 24, label: 'Team Members' }
  ]

  useEffect(() => {
    const animateNumbers = () => {
      const statNumbers = document.querySelectorAll('.stat-number')
      
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'))
        const duration = 2000
        const step = target / (duration / 16)
        let current = 0
        
        const timer = setInterval(() => {
          current += step
          if (current >= target) {
            current = target
            clearInterval(timer)
          }
          stat.textContent = Math.floor(current)
        }, 16)
      })
    }

    const isElementInViewport = (el) => {
      const rect = el.getBoundingClientRect()
      return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
      )
    }

    const handleScroll = () => {
      if (statsRef.current && isElementInViewport(statsRef.current) && !animated.current) {
        animateNumbers()
        animated.current = true
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check initial position

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <section>
      <div className="container">
        <div className="stats fade-in" ref={statsRef}>
          {stats.map((stat, index) => (
            <div className="stat-item" key={index}>
              <div className="stat-number" data-target={stat.number}>0</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats