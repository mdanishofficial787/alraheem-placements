import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { registerCompany, submitRequirement } from '../utils/storage'
import './RegisterForm.css'

const emptyRequirement = () => ({
  jobTitle: '',
  experienceRequired: '',
  jobType: 'Full Time',
  budget: '',
  location: '',
  description: '',
  skillsInput: '',
})

export default function CompanyRegister() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const selectedPackage = state?.hiringPackage

  const [company, setCompany] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    website: '',
    industry: '',
    companySize: '',
    location: '',
    about: '',
  })

  const [requirements, setRequirements] = useState([emptyRequirement()])

  const updateCompany = (field, value) => setCompany(prev => ({ ...prev, [field]: value }))

  const updateRequirement = (index, field, value) => {
    setRequirements(prev => prev.map((req, i) => (i === index ? { ...req, [field]: value } : req)))
  }

  const addRequirement = () => {
    setRequirements(prev => [...prev, emptyRequirement()])
  }

  const removeRequirement = (index) => {
    setRequirements(prev => (prev.length === 1 ? prev : prev.filter((_, i) => i !== index)))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newCompany = registerCompany(company)

    const createdRequirements = requirements.map(req => {
      const { skillsInput, ...rest } = req
      const skillsRequired = skillsInput.split(',').map(s => s.trim()).filter(Boolean)
      return submitRequirement({
        companyId: newCompany.id,
        companyName: newCompany.companyName,
        ...rest,
        skillsRequired,
        ...(selectedPackage ? { hiringPackage: selectedPackage } : {}),
      })
    })

    const firstRequirement = createdRequirements[0]
    navigate(
      selectedPackage
        ? `/requirements/${firstRequirement.id}/matches`
        : `/requirements/${firstRequirement.id}/packages`
    )
  }

  return (
    <div className="register-page">
      <div className="container">
        <div className="register-header">
          <p className="section-label">For Companies</p>
          <h1>Register Your Company &amp; Post a Requirement</h1>
          <p className="register-sub">
            Tell us about your company and the talent you need — we'll match you with suitable developers instantly.
          </p>
        </div>

        <form className="card register-form" onSubmit={handleSubmit}>
          {selectedPackage && <p className="selected-package">Selected package: {selectedPackage.name} — up to {selectedPackage.people} people for ${selectedPackage.price}/month.</p>}
          <h3>Company Details</h3>
          <div className="form-grid">
            <label>
              Company Name *
              <input required value={company.companyName} onChange={e => updateCompany('companyName', e.target.value)} placeholder="e.g. TechCorp Inc." />
            </label>
            <label>
              Contact Person *
              <input required value={company.contactName} onChange={e => updateCompany('contactName', e.target.value)} placeholder="Your full name" />
            </label>
            <label>
              Email *
              <input required type="email" value={company.email} onChange={e => updateCompany('email', e.target.value)} placeholder="you@company.com" />
            </label>
            <label>
              Phone
              <input value={company.phone} onChange={e => updateCompany('phone', e.target.value)} placeholder="+92 3xx xxxxxxx" />
            </label>
            <label>
              Website
              <input value={company.website} onChange={e => updateCompany('website', e.target.value)} placeholder="https://yourcompany.com" />
            </label>
            <label>
              Industry
              <input value={company.industry} onChange={e => updateCompany('industry', e.target.value)} placeholder="e.g. Software, Retail, Finance" />
            </label>
            <label>
              Company Size
              <select value={company.companySize} onChange={e => updateCompany('companySize', e.target.value)}>
                <option value="">Select size</option>
                <option value="1-10">1–10 employees</option>
                <option value="11-50">11–50 employees</option>
                <option value="51-200">51–200 employees</option>
                <option value="200+">200+ employees</option>
              </select>
            </label>
            <label>
              Location
              <input value={company.location} onChange={e => updateCompany('location', e.target.value)} placeholder="City, Country" />
            </label>
          </div>

          <label className="full-width">
            About the Company
            <textarea rows={3} value={company.about} onChange={e => updateCompany('about', e.target.value)} placeholder="Briefly describe your company..." />
          </label>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem' }}>
            <h3 style={{ margin: 0 }}>What Are You Looking For?</h3>
            <span style={{ fontSize: '0.85rem', color: '#666' }}>
              {requirements.length} position{requirements.length > 1 ? 's' : ''}
            </span>
          </div>

          {requirements.map((requirement, index) => (
            <div
              key={index}
              style={{
                border: '1px solid #e2e2e2',
                borderRadius: '10px',
                padding: '1rem',
                marginTop: '0.75rem',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <strong>Position {index + 1}</strong>
                {requirements.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeRequirement(index)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#c0392b',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                    }}
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="form-grid">
                <label>
                  Job Title / Role Needed *
                  <input required value={requirement.jobTitle} onChange={e => updateRequirement(index, 'jobTitle', e.target.value)} placeholder="e.g. Senior React Developer" />
                </label>
                <label>
                  Experience Required
                  <input value={requirement.experienceRequired} onChange={e => updateRequirement(index, 'experienceRequired', e.target.value)} placeholder="e.g. 3+ years" />
                </label>
                <label>
                  Engagement Type
                  <select value={requirement.jobType} onChange={e => updateRequirement(index, 'jobType', e.target.value)}>
                    <option>Full Time</option>
                    <option>Part Time</option>
                    <option>Contract</option>
                    <option>Freelance</option>
                  </select>
                </label>
                <label>
                  Budget / Rate
                  <input value={requirement.budget} onChange={e => updateRequirement(index, 'budget', e.target.value)} placeholder="e.g. $30-50/hr" />
                </label>
                <label>
                  Location / Remote
                  <input value={requirement.location} onChange={e => updateRequirement(index, 'location', e.target.value)} placeholder="e.g. Remote, Islamabad" />
                </label>
              </div>

              <label className="full-width">
                Required Skills *
                <input required value={requirement.skillsInput} onChange={e => updateRequirement(index, 'skillsInput', e.target.value)} placeholder="React, Node.js, MongoDB (comma separated)" />
              </label>

              <label className="full-width">
                Job Description / Requirements
                <textarea rows={3} value={requirement.description} onChange={e => updateRequirement(index, 'description', e.target.value)} placeholder="Describe the role, responsibilities, and any other requirements..." />
              </label>
            </div>
          ))}

          <button
            type="button"
            onClick={addRequirement}
            className="btn"
            style={{
              marginTop: '0.75rem',
              alignSelf: 'flex-start',
              border: '1px dashed #999',
              background: 'transparent',
            }}
          >
            + Add Another Position
          </button>

          <button type="submit" className="btn btn-primary submit-btn" style={{ marginTop: '1.25rem' }}>
            Submit &amp; Find Matches
          </button>
        </form>
      </div>
    </div>
  )
}