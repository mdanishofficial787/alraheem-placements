import { Link } from 'react-router-dom'
import './JobCard.css'

export default function JobCard({ job }) {
  return (
    <Link to={`/jobs/${job.id}`} className="job-card card">
      <div className="job-card-icon">{job.company[0]}</div>
      <div className="job-card-body">
        <h4>{job.title}</h4>
        <p className="job-company">{job.company}</p>
        <div className="job-meta">
          <span>📍 {job.location}</span>
          <span>· {job.type}</span>
          <span>· {job.rate}</span>
        </div>
      </div>
      <span className="job-posted">{job.posted}</span>
    </Link>
  )
}
