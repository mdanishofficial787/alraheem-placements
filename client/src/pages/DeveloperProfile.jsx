import { useParams, Link, useNavigate } from 'react-router-dom'
import { getEmployeeById } from '../utils/storage'
import './DeveloperProfile.css'

export default function DeveloperProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dev = getEmployeeById(id)

  if (!dev) {
    return (
      <div className="profile-page">
        <div className="container">
          <Link to="/hire-developers" className="back-link">
            ← Back to Search
          </Link>

          <div
            className="card profile-section"
            style={{ padding: 40, textAlign: 'center' }}
          >
            <h3>Profile not found</h3>
            <p>This developer profile doesn't exist or was removed.</p>
          </div>
        </div>
      </div>
    )
  }

  const skills = dev.skills || []
  const technologies = dev.technologies || []
  const strengths = dev.strengths || []
  const languages = dev.languages || []
  const education = dev.education || []
  const portfolio = dev.portfolio || []

  // Hire Now button
  const handleHire = () => {
    navigate(`/hire/${id}`)
  }

  return (
    <div className="profile-page">
      <div className="container">

        <Link to="/hire-developers" className="back-link">
          ← Back to Search
        </Link>

        <div className="profile-header card">

          <div className="profile-avatar">
            {dev.avatar}
          </div>

          <div className="profile-info">

            <h2>
              {dev.name}

              {dev.registered && (
                <span className="verified">✔</span>
              )}
            </h2>

            <p className="profile-title">
              {dev.title}
            </p>

            <div className="profile-meta">

              {dev.location && (
                <span>📍 {dev.location}</span>
              )}

              {dev.experience && (
                <span>🕒 {dev.experience}</span>
              )}

              {dev.rating > 0 && (
                <span>
                  ⭐ {dev.rating} ({dev.reviews} reviews)
                </span>
              )}

              {dev.email && (
                <span>✉️ {dev.email}</span>
              )}

            </div>
          </div>

          <div className="profile-actions">

            <div className="profile-rate">
              ${dev.rate}/hr
            </div>

            <div className="profile-buttons">

              {/* WORKING HIRE BUTTON */}
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleHire}
              >
                Hire Now
              </button>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  if (dev.email) {
                    window.location.href = `mailto:${dev.email}`
                  } else {
                    alert('Email address is not available for this developer.')
                  }
                }}
              >
                Message
              </button>

              {dev.cvLink && (
                <a
                  href={dev.cvLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  CV
                </a>
              )}

            </div>
          </div>
        </div>

        <div className="profile-layout">

          <div className="profile-main">

            {dev.about && (
              <div className="card profile-section">

                <h3>About Me</h3>

                <p>{dev.about}</p>

                {strengths.length > 0 && (
                  <ul>
                    {strengths.map((s) => (
                      <li key={s}>
                        ✓ {s}
                      </li>
                    ))}
                  </ul>
                )}

              </div>
            )}

            {education.length > 0 && (
              <div className="card profile-section">

                <h3>Education</h3>

                {education.map((ed, i) => (
                  <div key={i} className="edu-row">

                    <strong>
                      {ed.degree}
                    </strong>

                    <span>
                      {ed.institution}
                      {ed.year ? ` · ${ed.year}` : ''}
                    </span>

                  </div>
                ))}

              </div>
            )}

            {languages.length > 0 && (
              <div className="card profile-section">

                <h3>Languages</h3>

                <p>
                  {languages.join(' · ')}
                </p>

              </div>
            )}

          </div>

          <div className="profile-side">

            {(skills.length > 0 || technologies.length > 0) && (
              <div className="card profile-section">

                <h3>Skills & Technologies</h3>

                <div className="skills-wrap">

                  {skills.map((s) => (
                    <span
                      key={s}
                      className="badge"
                    >
                      {s}
                    </span>
                  ))}

                  {technologies.map((t) => (
                    <span
                      key={t}
                      className="badge badge-tech"
                    >
                      {t}
                    </span>
                  ))}

                </div>

              </div>
            )}

            {portfolio.length > 0 && (
              <div className="card profile-section">

                <h3>Portfolio</h3>

                <div className="portfolio-list">

                  {portfolio.map((p, i) => (
                    <a
                      key={i}
                      href={p.link || '#'}
                      target="_blank"
                      rel="noreferrer"
                      className="portfolio-item"
                    >

                      <strong>
                        {p.title}
                      </strong>

                      {p.description && (
                        <p>
                          {p.description}
                        </p>
                      )}

                    </a>
                  ))}

                </div>

              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}