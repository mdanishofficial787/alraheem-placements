import { useParams, Link } from 'react-router-dom'
import { getRequirementById, findMatches } from '../utils/storage'
import './RequirementMatches.css'

export default function RequirementMatches() {
  const { id } = useParams()
  const requirement = getRequirementById(id)

  if (!requirement) {
    return (
      <div className="matches-page">
        <div className="container">
          <div className="card empty-state">
            <h2>Requirement not found</h2>
            <p>This requirement may have been removed, or the link is incorrect.</p>
            <Link to="/register-company" className="btn btn-primary">Post a New Requirement</Link>
          </div>
        </div>
      </div>
    )
  }

  const matches = findMatches(requirement)

  return (
    <div className="matches-page">
      <div className="container">
        <div className="matches-header card">
          <div>
            <p className="section-label">Requirement Submitted by {requirement.companyName}</p>
            <h1>{requirement.jobTitle}</h1>
            <div className="req-meta">
              <span>💼 {requirement.jobType}</span>
              {requirement.experienceRequired && <span>🕒 {requirement.experienceRequired}</span>}
              {requirement.budget && <span>💰 {requirement.budget}</span>}
              {requirement.location && <span>📍 {requirement.location}</span>}
            </div>
            <div className="req-skills">
              {(requirement.skillsRequired || []).map(s => (
                <span key={s} className="badge">{s}</span>
              ))}
            </div>
            {requirement.hiringPackage && (
              <p className="selected-package">{requirement.hiringPackage.name} package selected: up to {requirement.hiringPackage.people} people for ${requirement.hiringPackage.price}/month.</p>
            )}
          </div>
          <Link to="/register-company" className="btn btn-outline btn-sm">Post Another Requirement</Link>
        </div>

        <h2 className="matches-title">
          {matches.length > 0
            ? `${matches.length} Suitable Developer${matches.length > 1 ? 's' : ''} Found`
            : 'No Matches Yet'}
        </h2>

        {matches.length === 0 && (
          <div className="card empty-state">
            <p>No registered developers match these skills yet. As more developers join, matches will appear here.</p>
            <Link to="/hire-developers" className="btn btn-outline">Browse All Developers</Link>
          </div>
        )}

        <div className="matches-list">
          {matches.map(({ employee, matchedSkills, matchScore }) => (
            <div className="card match-card" key={employee.id}>
              <div className="match-avatar">{employee.avatar}</div>
              <div className="match-info">
                <div className="match-top">
                  <h4>{employee.name}</h4>
                  <span className="match-score">{matchScore} skill match{matchScore > 1 ? 'es' : ''}</span>
                </div>
                <p className="match-title">{employee.title} · {employee.location}</p>
                <div className="match-skills">
                  {(employee.skills || []).map(s => (
                    <span key={s} className={`badge ${matchedSkills.includes(s.toLowerCase()) ? 'badge-matched' : ''}`}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="match-actions">
                <div className="match-rate">${employee.rate}/hr</div>
                <Link to={`/developers/${employee.id}`} className="btn btn-primary btn-sm">View Profile</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
