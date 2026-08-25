import { useState } from 'react'
import { jobs } from '../data/mockData'
import JobCard from '../components/JobCard.jsx'
import './FindJobs.css'

export default function FindJobs() {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')

  const filtered = jobs.filter(j =>
    (typeFilter === 'All' || j.type === typeFilter) &&
    (j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="jobs-page">
      <div className="container">
        <h1>Find Jobs</h1>
        <div className="jobs-search card">
          <input
            type="text"
            placeholder="Job title, keywords..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-primary btn-sm">Find Job</button>
        </div>

        <div className="jobs-filters">
          {["All", "Full Time", "Contract"].map(t => (
            <button
              key={t}
              className={`filter-pill ${typeFilter === t ? 'active' : ''}`}
              onClick={() => setTypeFilter(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="jobs-list">
          {filtered.map(job => <JobCard key={job.id} job={job} />)}
        </div>
      </div>
    </div>
  )
}
