import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { getEmployeeById } from '../utils/storage'

export default function HireRequest() {
  const { id } = useParams()
  const dev = getEmployeeById(id)

  const [formData, setFormData] = useState({
    hiringType: 'Full Time',
    projectTitle: '',
    duration: '',
    startDate: '',
    budget: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  if (!dev) {
    return (
      <div
        style={{
          maxWidth: '900px',
          margin: '60px auto',
          padding: '20px',
          textAlign: 'center',
        }}
      >
        <h2>Developer Not Found</h2>

        <p>
          The developer you are trying to hire does not exist.
        </p>

        <Link
          to="/hire-developers"
          style={{
            display: 'inline-block',
            marginTop: '20px',
            padding: '12px 20px',
            background: '#315bea',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '8px',
          }}
        >
          Back to Find Talent
        </Link>
      </div>
    )
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const hiringRequest = {
      id: Date.now(),
      developerId: id,
      developerName: dev.name,
      developerTitle: dev.title,
      developerRate: dev.rate,
      hiringType: formData.hiringType,
      projectTitle: formData.projectTitle,
      duration: formData.duration,
      startDate: formData.startDate,
      budget: formData.budget,
      message: formData.message,
      submittedAt: new Date().toISOString(),
      status: 'Pending',
    }

    // Save hiring request in browser storage
    const existingRequests =
      JSON.parse(localStorage.getItem('hiringRequests')) || []

    existingRequests.push(hiringRequest)

    localStorage.setItem(
      'hiringRequests',
      JSON.stringify(existingRequests)
    )

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div
        style={{
          maxWidth: '800px',
          margin: '70px auto',
          padding: '40px',
          background: '#fff',
          border: '1px solid #e2e5eb',
          borderRadius: '16px',
          textAlign: 'center',
          boxShadow: '0 8px 30px rgba(0,0,0,0.06)',
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            margin: '0 auto 20px',
            borderRadius: '50%',
            background: '#e8f7ee',
            color: '#198754',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '30px',
            fontWeight: '700',
          }}
        >
          ✓
        </div>

        <h2>Hiring Request Sent!</h2>

        <p
          style={{
            color: '#666',
            fontSize: '16px',
            lineHeight: '1.6',
          }}
        >
          Your hiring request for{' '}
          <strong>{dev.name}</strong> has been submitted
          successfully.
        </p>

        <p
          style={{
            color: '#666',
          }}
        >
          Our team will review your request and contact you
          regarding the next steps.
        </p>

        <div
          style={{
            marginTop: '30px',
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <Link
            to={`/developers/${id}`}
            style={{
              padding: '12px 20px',
              border: '1px solid #d7dce5',
              borderRadius: '8px',
              color: '#111',
              textDecoration: 'none',
              fontWeight: '600',
            }}
          >
            Back to Profile
          </Link>

          <Link
            to="/hire-developers"
            style={{
              padding: '12px 20px',
              background: '#315bea',
              color: '#fff',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: '600',
            }}
          >
            Find More Talent
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        maxWidth: '950px',
        margin: '40px auto',
        padding: '20px',
      }}
    >
      <Link
        to={`/developers/${id}`}
        style={{
          color: '#315bea',
          textDecoration: 'none',
          fontWeight: '600',
        }}
      >
        ← Back to Profile
      </Link>

      <div
        style={{
          marginTop: '20px',
          background: '#fff',
          border: '1px solid #e2e5eb',
          borderRadius: '16px',
          padding: '30px',
          boxShadow: '0 8px 30px rgba(0,0,0,0.05)',
        }}
      >
        <h1
          style={{
            marginTop: 0,
            marginBottom: '8px',
          }}
        >
          Hire {dev.name}
        </h1>

        <p
          style={{
            color: '#666',
            marginBottom: '30px',
          }}
        >
          Submit your hiring requirements and our team will
          process your request.
        </p>

        {/* Selected Developer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            padding: '18px',
            background: '#f6f8ff',
            borderRadius: '12px',
            marginBottom: '30px',
          }}
        >
          <div
            style={{
              width: '55px',
              height: '55px',
              borderRadius: '50%',
              background: '#4169e1',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '700',
              fontSize: '18px',
            }}
          >
            {dev.avatar}
          </div>

          <div style={{ flex: 1 }}>
            <strong
              style={{
                display: 'block',
                fontSize: '17px',
              }}
            >
              {dev.name}
            </strong>

            <span
              style={{
                display: 'block',
                color: '#666',
                marginTop: '4px',
              }}
            >
              {dev.title}
            </span>
          </div>

          <strong
            style={{
              fontSize: '18px',
            }}
          >
            ${dev.rate}/hr
          </strong>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Hiring Type */}
          <div style={{ marginBottom: '20px' }}>
            <label
              style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
              }}
            >
              Hiring Type *
            </label>

            <select
              name="hiringType"
              value={formData.hiringType}
              onChange={handleChange}
              required
              style={inputStyle}
            >
              <option value="Full Time">
                Full Time
              </option>

              <option value="Part Time">
                Part Time
              </option>

              <option value="Contract">
                Contract
              </option>

              <option value="Freelance">
                Freelance
              </option>
            </select>
          </div>

          {/* Project Title */}
          <div style={{ marginBottom: '20px' }}>
            <label
              style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
              }}
            >
              Project / Position *
            </label>

            <input
              type="text"
              name="projectTitle"
              value={formData.projectTitle}
              onChange={handleChange}
              placeholder="e.g. Senior React Developer"
              required
              style={inputStyle}
            />
          </div>

          {/* Duration */}
          <div style={{ marginBottom: '20px' }}>
            <label
              style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
              }}
            >
              Expected Duration
            </label>

            <input
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g. 3 months"
              style={inputStyle}
            />
          </div>

          {/* Start Date */}
          <div style={{ marginBottom: '20px' }}>
            <label
              style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
              }}
            >
              Preferred Start Date
            </label>

            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          {/* Budget */}
          <div style={{ marginBottom: '20px' }}>
            <label
              style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
              }}
            >
              Budget / Hourly Rate
            </label>

            <input
              type="text"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              placeholder={`e.g. $${dev.rate}/hr`}
              style={inputStyle}
            />
          </div>

          {/* Message */}
          <div style={{ marginBottom: '25px' }}>
            <label
              style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
              }}
            >
              Project Details / Message *
            </label>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Describe your project, responsibilities, requirements, and any additional information..."
              required
              rows="6"
              style={{
                ...inputStyle,
                resize: 'vertical',
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '14px 20px',
              background: '#315bea',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            Send Hiring Request
          </button>

        </form>
      </div>
    </div>
  )
}

const inputStyle = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '12px 14px',
  border: '1px solid #d8dce5',
  borderRadius: '8px',
  fontSize: '15px',
  fontFamily: 'inherit',
  outline: 'none',
}