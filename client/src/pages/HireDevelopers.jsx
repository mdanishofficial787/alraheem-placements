import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { getEmployees } from '../utils/storage'
import DeveloperCard from '../components/DeveloperCard.jsx'
import './HireDevelopers.css'

const experienceList = ["0-2 years", "2-5 years", "5-10 years", "10+ years"]

function matchesExperienceBucket(years, bucket) {
  const y = Number(years) || 0
  if (bucket === "0-2 years") return y <= 2
  if (bucket === "2-5 years") return y > 2 && y <= 5
  if (bucket === "5-10 years") return y > 5 && y <= 10
  if (bucket === "10+ years") return y > 10
  return true
}

export default function HireDevelopers() {
  const employees = useMemo(() => getEmployees(), [])

  const [search, setSearch] = useState('')
  const [selectedSkills, setSelectedSkills] = useState([])
  const [selectedExperience, setSelectedExperience] = useState([])
  const [maxRate, setMaxRate] = useState(200)

  const allSkills = useMemo(() => {
    const set = new Set()
    employees.forEach(e => (e.skills || []).forEach(s => set.add(s)))
    return Array.from(set).slice(0, 8)
  }, [employees])

  const toggleSkill = (skill) => {
    setSelectedSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill])
  }
  const toggleExperience = (bucket) => {
    setSelectedExperience(prev => prev.includes(bucket) ? prev.filter(b => b !== bucket) : [...prev, bucket])
  }

  const filtered = employees.filter(d => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      (d.skills || []).some(s => s.toLowerCase().includes(search.toLowerCase()))

    const matchesSkills = selectedSkills.length === 0 ||
      selectedSkills.every(s => (d.skills || []).includes(s))

    const matchesExperience = selectedExperience.length === 0 ||
      selectedExperience.some(bucket => matchesExperienceBucket(d.yearsExperience, bucket))

    const matchesRate = (d.rate || 0) <= maxRate

    return matchesSearch && matchesSkills && matchesExperience && matchesRate
  })

  return (
    <div className="hire-page">
      <div className="container">
        <div className="hire-title-row">
          <div>
            <h1>Hire Developers</h1>
            <p className="hire-sub">Browse registered developer profiles and find the right talent.</p>
          </div>
          <Link to="/register-employee" className="btn btn-primary">+ Register as Talent</Link>
        </div>

        <div className="hire-search card">
          <input
            type="text"
            placeholder="Search by name, title, or skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="hire-search-filters">
            <span className="sort-label">{filtered.length} developer{filtered.length !== 1 ? 's' : ''} found</span>
          </div>
        </div>

        <div className="hire-layout">
          <aside className="hire-sidebar card">
            <div className="filter-group">
              <h5>Skills</h5>
              {allSkills.length === 0 && <p className="filter-empty">No skills yet</p>}
              {allSkills.map(s => (
                <label key={s}>
                  <input type="checkbox" checked={selectedSkills.includes(s)} onChange={() => toggleSkill(s)} /> {s}
                </label>
              ))}
            </div>
            <div className="filter-group">
              <h5>Experience</h5>
              {experienceList.map(e => (
                <label key={e}>
                  <input type="checkbox" checked={selectedExperience.includes(e)} onChange={() => toggleExperience(e)} /> {e}
                </label>
              ))}
            </div>
            <div className="filter-group">
              <h5>Max Hourly Rate</h5>
              <input
                type="range" min="0" max="200" value={maxRate}
                onChange={(e) => setMaxRate(Number(e.target.value))}
                className="rate-slider"
              />
              <div className="rate-range"><span>$0</span><span>${maxRate}{maxRate === 200 ? '+' : ''}</span></div>
            </div>
          </aside>

          <main className="hire-results">
            {filtered.length === 0 && (
              <div className="card empty-results">
                <p>No developers match these filters yet.</p>
              </div>
            )}
            {filtered.map(dev => <DeveloperCard key={dev.id} dev={dev} />)}
          </main>
        </div>
      </div>
    </div>
  )
}
