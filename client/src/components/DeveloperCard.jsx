import { Link } from 'react-router-dom'
import './DeveloperCard.css'

export default function DeveloperCard({ dev }) {
  return (
    <div className="dev-card card">
      <div className="dev-card-top">
        <div className="dev-avatar">{dev.avatar}</div>
        <div className="dev-info">
          <h4>{dev.name}</h4>
          <p>{dev.title}</p>
          <span className="dev-meta">📍 {dev.location} · {dev.experience}</span>
        </div>
        <div className="dev-rate">
          ${dev.rate}/hr
          <div className="dev-rating">⭐ {dev.rating} ({dev.reviews})</div>
        </div>
      </div>

      <div className="dev-skills">
        {dev.skills.slice(0, 4).map((s) => (
          <span key={s} className="badge">{s}</span>
        ))}
      </div>

      <div className="dev-card-actions">
        <Link to={`/developers/${dev.id}`} className="btn btn-outline btn-sm">View Profile</Link>
      </div>
    </div>
  )
}
