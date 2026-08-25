import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerEmployee } from '../utils/storage'
import './RegisterForm.css'

const emptyEducation = { degree: '', institution: '', year: '' }
const emptyPortfolioItem = { title: '', link: '', description: '' }

export default function EmployeeRegister() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    title: '',
    location: '',
    yearsExperience: '',
    rate: '',
    about: '',
  })
  const [skillsInput, setSkillsInput] = useState('')
  const [technologiesInput, setTechnologiesInput] = useState('')
  const [languagesInput, setLanguagesInput] = useState('')
  const [education, setEducation] = useState([{ ...emptyEducation }])
  const [portfolio, setPortfolio] = useState([{ ...emptyPortfolioItem }])
  const [cvLink, setCvLink] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }))

  const updateEducationRow = (idx, field, value) => {
    setEducation(rows => rows.map((r, i) => (i === idx ? { ...r, [field]: value } : r)))
  }
  const addEducationRow = () => setEducation(rows => [...rows, { ...emptyEducation }])
  const removeEducationRow = (idx) => setEducation(rows => rows.filter((_, i) => i !== idx))

  const updatePortfolioRow = (idx, field, value) => {
    setPortfolio(rows => rows.map((r, i) => (i === idx ? { ...r, [field]: value } : r)))
  }
  const addPortfolioRow = () => setPortfolio(rows => [...rows, { ...emptyPortfolioItem }])
  const removePortfolioRow = (idx) => setPortfolio(rows => rows.filter((_, i) => i !== idx))

  const handleSubmit = (e) => {
    e.preventDefault()

    const skills = skillsInput.split(',').map(s => s.trim()).filter(Boolean)
    const technologies = technologiesInput.split(',').map(s => s.trim()).filter(Boolean)
    const languages = languagesInput.split(',').map(s => s.trim()).filter(Boolean)

    const profile = {
      ...form,
      experience: form.yearsExperience ? `${form.yearsExperience} years experience` : '',
      skills,
      technologies,
      languages,
      education: education.filter(e => e.degree || e.institution),
      portfolio: portfolio.filter(p => p.title || p.link),
      cvLink,
    }

    const created = registerEmployee(profile)
    setSubmitted(true)
    setTimeout(() => navigate(`/developers/${created.id}`), 900)
  }

  if (submitted) {
    return (
      <div className="register-page">
        <div className="container">
          <div className="card success-card">
            <div className="success-icon">✓</div>
            <h2>Profile Created!</h2>
            <p>Redirecting you to your new profile…</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="register-page">
      <div className="container">
        <div className="register-header">
          <p className="section-label">Join as Talent</p>
          <h1>Create Your Developer Profile</h1>
          <p className="register-sub">
            Fill in your details below. Once submitted, your profile appears on the{' '}
            <Link to="/hire-developers">Hire Developers</Link> page for companies to find you.
          </p>
        </div>

        <form className="card register-form" onSubmit={handleSubmit}>
          <h3>Basic Information</h3>
          <div className="form-grid">
            <label>
              Full Name *
              <input required value={form.name} onChange={e => update('name', e.target.value)} placeholder="e.g. Ali Hassan" />
            </label>
            <label>
              Email *
              <input required type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com" />
            </label>
            <label>
              Phone
              <input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+92 3xx xxxxxxx" />
            </label>
            <label>
              Location
              <input value={form.location} onChange={e => update('location', e.target.value)} placeholder="City, Country" />
            </label>
          </div>

          <h3>Professional Details</h3>
          <div className="form-grid">
            <label>
              Job Title / Role *
              <input required value={form.title} onChange={e => update('title', e.target.value)} placeholder="e.g. Full Stack Developer" />
            </label>
            <label>
              Years of Experience *
              <input required type="number" min="0" value={form.yearsExperience} onChange={e => update('yearsExperience', e.target.value)} placeholder="e.g. 3" />
            </label>
            <label>
              Hourly Rate (USD) *
              <input required type="number" min="0" value={form.rate} onChange={e => update('rate', e.target.value)} placeholder="e.g. 25" />
            </label>
            <label>
              Languages Spoken
              <input value={languagesInput} onChange={e => setLanguagesInput(e.target.value)} placeholder="English, Urdu (comma separated)" />
            </label>
          </div>

          <label className="full-width">
            Skills *
            <input required value={skillsInput} onChange={e => setSkillsInput(e.target.value)} placeholder="React, Node.js, UI/UX (comma separated)" />
          </label>

          <label className="full-width">
            Technologies / Tools
            <input value={technologiesInput} onChange={e => setTechnologiesInput(e.target.value)} placeholder="MongoDB, AWS, Docker (comma separated)" />
          </label>

          <label className="full-width">
            About You
            <textarea rows={4} value={form.about} onChange={e => update('about', e.target.value)} placeholder="Briefly describe your background and what you're great at..." />
          </label>

          <h3>Education</h3>
          {education.map((row, idx) => (
            <div className="repeat-row" key={idx}>
              <input placeholder="Degree (e.g. BS Computer Science)" value={row.degree} onChange={e => updateEducationRow(idx, 'degree', e.target.value)} />
              <input placeholder="Institution" value={row.institution} onChange={e => updateEducationRow(idx, 'institution', e.target.value)} />
              <input placeholder="Year" value={row.year} onChange={e => updateEducationRow(idx, 'year', e.target.value)} />
              {education.length > 1 && (
                <button type="button" className="remove-btn" onClick={() => removeEducationRow(idx)}>✕</button>
              )}
            </div>
          ))}
          <button type="button" className="btn btn-outline btn-sm add-btn" onClick={addEducationRow}>+ Add Education</button>

          <h3>Portfolio / Projects</h3>
          {portfolio.map((row, idx) => (
            <div className="repeat-row repeat-row-3" key={idx}>
              <input placeholder="Project Title" value={row.title} onChange={e => updatePortfolioRow(idx, 'title', e.target.value)} />
              <input placeholder="Link (URL)" value={row.link} onChange={e => updatePortfolioRow(idx, 'link', e.target.value)} />
              <input placeholder="Short description" value={row.description} onChange={e => updatePortfolioRow(idx, 'description', e.target.value)} />
              {portfolio.length > 1 && (
                <button type="button" className="remove-btn" onClick={() => removePortfolioRow(idx)}>✕</button>
              )}
            </div>
          ))}
          <button type="button" className="btn btn-outline btn-sm add-btn" onClick={addPortfolioRow}>+ Add Project</button>

          <h3>CV / Resume</h3>
          <label className="full-width">
            CV Link (Google Drive, Dropbox, personal site, etc.)
            <input value={cvLink} onChange={e => setCvLink(e.target.value)} placeholder="https://drive.google.com/..." />
          </label>

          <button type="submit" className="btn btn-primary submit-btn">Create Profile</button>
        </form>
      </div>
    </div>
  )
}
