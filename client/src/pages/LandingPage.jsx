import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, companies } from '../data/mockData'
import './LandingPage.css'

const techParticles = [
  { x: 8, y: 20, size: 'sm', delay: '0s' },
  { x: 23, y: 66, size: 'md', delay: '-2.1s' },
  { x: 42, y: 14, size: 'sm', delay: '-4s' },
  { x: 57, y: 78, size: 'lg', delay: '-1s' },
  { x: 73, y: 16, size: 'md', delay: '-3.4s' },
  { x: 88, y: 61, size: 'sm', delay: '-5s' },
  { x: 94, y: 32, size: 'lg', delay: '-2.7s' },
]

export default function LandingPage() {
  const [particleOffsets, setParticleOffsets] = useState(() => techParticles.map(() => ({ x: 0, y: 0 })))

  const handleParticleRepel = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const pointerX = event.clientX - rect.left
    const pointerY = event.clientY - rect.top
    const radius = 150

    setParticleOffsets(techParticles.map((particle) => {
      const particleX = (particle.x / 100) * rect.width
      const particleY = (particle.y / 100) * rect.height
      const distanceX = particleX - pointerX
      const distanceY = particleY - pointerY
      const distance = Math.hypot(distanceX, distanceY) || 1
      const force = Math.max(0, 1 - distance / radius) ** 2 * 58
      return { x: (distanceX / distance) * force, y: (distanceY / distance) * force }
    }))
  }

  const resetParticleOffsets = () => setParticleOffsets(techParticles.map(() => ({ x: 0, y: 0 })))

  return (
    <div className="landing">
      {/* HERO */}
      <section className="hero" onPointerMove={handleParticleRepel} onPointerLeave={resetParticleOffsets}>
        <div className="tech-particles" aria-hidden="true">
          {techParticles.map((particle, index) => (
            <span
              key={index}
              className={`tech-particle ${particle.size}`}
              style={{
                left: `${particle.x}%`, top: `${particle.y}%`, animationDelay: particle.delay,
                '--repel-x': `${particleOffsets[index].x}px`, '--repel-y': `${particleOffsets[index].y}px`,
              }}
            ><i /></span>
          ))}
        </div>
        <div className="container hero-inner">
          <div className="hero-text">
            <p className="section-label">Technology Talent, On Demand</p>
            <h1>Hire Top Technology <span>Talent, On Demand.</span></h1>
            <p className="hero-sub">
              Connect with skilled, pre-vetted technology professionals ready to help your
              business build, scale, and succeed.
            </p>
            <div className="hero-actions">
              <Link to="/register-company" className="btn btn-primary">Hire Talent</Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="floating-card fc1">
              <div className="fc-content">
                <div className="fc-avatar">MD<span className="fc-online" /></div>
                <div>
                  <strong>Muhammad Danish</strong>
                  <p>React Developer</p>
                </div>
                <span className="fc-rate">$80/hr</span>
              </div>
            </div>
            <div className="floating-card fc2">
              <div className="fc-content">
                <div className="fc-avatar">AR<span className="fc-online" /></div>
                <div>
                  <strong>Ahmed Raza</strong>
                  <p>UI/UX Designer</p>
                </div>
                <span className="fc-rate">$75/hr</span>
              </div>
            </div>
            <div className="floating-card fc3">
              <div className="fc-content">
                <div className="fc-avatar">AH<span className="fc-online" /></div>
                <div>
                  <strong>Ali Hassan</strong>
                  <p>Product Manager</p>
                </div>
                <span className="fc-rate">$90/hr</span>
              </div>
            </div>
            <div className="hero-globe-wrap" aria-hidden="true">
              <div className="hero-globe" />
              <span className="orbit-dot od1" />
              <span className="orbit-dot od2" />
              <span className="orbit-dot od3" />
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className="trusted">
        <div className="container">
          <p className="trusted-label">TRUSTED BY LEADING COMPANIES</p>
          <div className="trusted-logos">
            {companies.map((c) => <span key={c}>{c}</span>)}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories">
        <div className="container">
          <p className="section-label" style={{ textAlign: 'center' }}>Explore Top Talent by Category</p>
          <h2 className="section-title">Hire Talent in Any Category</h2>
          <div className="category-grid">
            {categories.map((cat) => (
              <Link to="/hire-developers" key={cat.name} className="category-card card">
                <span className="category-icon">{cat.icon}</span>
                <h4>{cat.name}</h4>
                <p>{cat.desc}</p>
                <span className="category-link">View Talent →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="why-choose">
        <div className="container">
          <h2>The Best Talent. The Best Experience.</h2>
          <div className="why-grid">
            <div className="why-item">
              <span className="why-icon">🎯</span>
              <h4>Top 3% Talent</h4>
              <p>Rigorous screening to ensure only the best.</p>
            </div>
            <div className="why-item">
              <span className="why-icon">⚡</span>
              <h4>Quick Matching</h4>
              <p>Get matched with the right talent in 48 hours.</p>
            </div>
            <div className="why-item">
              <span className="why-icon">🛡️</span>
              <h4>Risk-Free Trials</h4>
              <p>Try talent risk-free for up to 2 weeks.</p>
            </div>
            <div className="why-item">
              <span className="why-icon">🌍</span>
              <h4>Global Network</h4>
              <p>Access talent from around the world.</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-it-works">
        <div className="container">
          <p className="section-label" style={{ textAlign: 'center' }}>How It Works</p>
          <h2 className="section-title">Hire in 3 Simple Steps</h2>
          <div className="steps-grid">
            <div className="step-item">
              <span className="step-num">1</span>
              <h4>Share Your Needs</h4>
              <p>Tell us what skills and expertise you're looking for.</p>
            </div>
            <div className="step-item">
              <span className="step-num">2</span>
              <h4>Get Matched</h4>
              <p>We match you with pre-vetted talent within 48 hours.</p>
            </div>
            <div className="step-item">
              <span className="step-num">3</span>
              <h4>Start Working</h4>
              <p>Try risk-free and start collaborating right away.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
