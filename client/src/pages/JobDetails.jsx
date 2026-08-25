import { useParams, Link } from 'react-router-dom'
import { jobs } from '../data/mockData'
import './JobDetails.css'

export default function JobDetails() {
  const { id } = useParams()
  const job = jobs.find(j => String(j.id) === id) || jobs[0]

  return (
    <div className="job-details-page">
      <div className="container">
        <Link to="/find-jobs" className="back-link">← Back to Jobs</Link>

        <div className="job-details-card card">
          <div className="job-details-header">
            <div>
              <h2>{job.title}</h2>
              <p className="job-company">{job.company}</p>
            </div>
            <div className="job-details-actions">
              <button className="btn btn-primary">Apply Now</button>
              <button className="btn btn-outline">Save Job</button>
            </div>
          </div>

          <div className="job-details-meta">
            <span>📍 {job.location}</span>
            <span>🕒 {job.type}</span>
            <span>💰 {job.rate}</span>
            <span>Posted {job.posted}</span>
          </div>

          <h4>Job Description</h4>
          <p>{job.description}</p>

          <h4>Requirements</h4>
          <ul>
            {job.requirements.map(r => <li key={r}>{r}</li>)}
          </ul>

          <h4>Benefits</h4>
          <ul>
            {job.benefits.map(b => <li key={b}>{b}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}
