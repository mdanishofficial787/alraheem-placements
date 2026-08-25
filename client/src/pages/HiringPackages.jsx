import { Link, useNavigate, useParams } from 'react-router-dom'
import { getRequirementById, selectHiringPackage } from '../utils/storage'
import './HiringPackages.css'

const packages = [
  {
    id: 'starter',
    name: 'Starter',
    people: 1,
    discount: 'Standard rate',
    basePrice: 100,
    price: 100,
    savings: 0,
    description: 'A flexible option for companies that need one dedicated technology professional.',
    features: ['1 dedicated employee', 'Talent matching & screening', 'HR coordination', 'Replacement support']
  },
  {
    id: 'team',
    name: 'Small Team',
    people: 3,
    discount: '5% team discount',
    basePrice: 300,
    price: 285,
    savings: 15,
    description: 'Hire three employees together and save 5% compared with the standard rate.',
    features: ['3 dedicated employees', '5% package discount', 'Priority talent matching', 'Dedicated HR support']
  },
  {
    id: 'business',
    name: 'Growth Team',
    people: 5,
    discount: '10% team discount',
    basePrice: 500,
    price: 450,
    savings: 50,
    description: 'Our recommended package for companies building a five-person outsourced technology team.',
    features: ['5 dedicated employees', '10% package discount', 'Priority candidate access', 'Dedicated account & HR support'],
    featured: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise Team',
    people: 10,
    discount: '15% team discount',
    basePrice: 1000,
    price: 850,
    savings: 150,
    description: 'A larger outsourced team with the biggest package discount and stronger scaling support.',
    features: ['10 dedicated employees', '15% package discount', 'Dedicated account manager', 'Priority replacement & scaling']
  }
]

export default function HiringPackages() {
  const { id } = useParams()
  const navigate = useNavigate()
  const requirement = getRequirementById(id)

  if (id && !requirement) return (
    <div className="packages-page"><div className="container"><div className="card packages-empty">
      <h2>Requirement not found</h2>
      <Link className="btn btn-primary" to="/register-company">Post a Requirement</Link>
    </div></div></div>
  )

  const choosePackage = (hiringPackage) => {
    if (id) {
      selectHiringPackage(id, hiringPackage)
      navigate(`/requirements/${id}/matches`)
      return
    }
    navigate('/register-company', { state: { hiringPackage } })
  }

  return (
    <main className="packages-page">
      <div className="container">
        <div className="packages-heading">
          <p className="section-label">Outsource With AL Raheem Technologies</p>
          <h1>{requirement ? `Build your ${requirement.jobTitle} team.` : 'Choose a discounted outsourcing package.'}</h1>
          <p>Our example outsourcing rate starts at $100 per employee/month. When you hire multiple employees together, you receive a package discount. {requirement ? 'You’ll then see your best talent matches.' : 'Choose a package to continue.'}</p>
        </div>
        <div className="packages-grid">
          {packages.map((hiringPackage) => (
            <article key={hiringPackage.id} className={`package-card card ${hiringPackage.featured ? 'package-featured' : ''}`}>
              {hiringPackage.featured && <span className="package-badge">Best value</span>}
              <h2>{hiringPackage.name}</h2>
              <p className="package-people">Outsource <strong>{hiringPackage.people} {hiringPackage.people === 1 ? 'employee' : 'employees'}</strong></p>
              <span className="package-discount">{hiringPackage.discount}</span>
              <div className="package-price"><strong>${hiringPackage.price.toLocaleString()}</strong><span>/month</span></div>
              <div className="package-cost-breakdown">
                <span>Standard: ${hiringPackage.basePrice.toLocaleString()}</span>
                {hiringPackage.savings > 0 && <strong>Save ${hiringPackage.savings.toLocaleString()}/month</strong>}
              </div>
              <p className="package-price-note">Example rate: $100 per employee/month before package discounts.</p>
              <p className="package-description">{hiringPackage.description}</p>
              <ul>{hiringPackage.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
              <button className={`btn ${hiringPackage.featured ? 'btn-primary' : 'btn-outline'} package-button`} onClick={() => choosePackage(hiringPackage)}>Choose {hiringPackage.name}</button>
            </article>
          ))}
        </div>
        <p className="packages-note">Packages are billed monthly. The $100 per employee rate is an example for demonstrating the package model; final pricing can vary by role, seniority, skills and experience. You can review matched candidates before confirming any hire.</p>
      </div>
    </main>
  )
}
