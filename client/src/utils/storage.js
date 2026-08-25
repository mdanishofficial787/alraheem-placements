import { developers as seedDevelopers } from '../data/mockData'

const EMPLOYEES_KEY = 'alraheem_employees'
const COMPANIES_KEY = 'alraheem_companies'
const REQUIREMENTS_KEY = 'alraheem_requirements'

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function nextId(list) {
  return list.length ? Math.max(...list.map(i => Number(i.id) || 0)) + 1 : 1
}

/* ---------------- Employees / Developers ---------------- */

// Seed localStorage with the mock developers on first load so the
// Hire page always has something to show, then registered employees
// get appended on top of that.
export function getEmployees() {
  const existing = read(EMPLOYEES_KEY, null)
  const seeded = seedDevelopers.map(d => ({ ...d, technologies: [], registered: false }))
  if (existing === null) {
    write(EMPLOYEES_KEY, seeded)
    return seeded
  }
  const existingIds = new Set(existing.map(employee => String(employee.id)))
  const missingSeedProfiles = seeded.filter(employee => !existingIds.has(String(employee.id)))
  if (missingSeedProfiles.length) {
    const updated = [...existing, ...missingSeedProfiles]
    write(EMPLOYEES_KEY, updated)
    return updated
  }
  const renamed = existing.map(employee =>
    employee.name === 'Muhammad Mudaasir urf Cheema'
      ? { ...employee, name: 'Muddasir Khan' }
      : employee
  )
  if (renamed.some((employee, index) => employee !== existing[index])) {
    write(EMPLOYEES_KEY, renamed)
  }
  return renamed
}

export function getEmployeeById(id) {
  return getEmployees().find(e => String(e.id) === String(id))
}

export function registerEmployee(profile) {
  const employees = getEmployees()
  const id = nextId(employees)
  const initials = (profile.name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase())
    .join('') || 'NA'

  const newEmployee = {
    id,
    name: profile.name,
    email: profile.email,
    phone: profile.phone,
    title: profile.title,
    location: profile.location,
    experience: profile.experience,
    yearsExperience: Number(profile.yearsExperience) || 0,
    rate: Number(profile.rate) || 0,
    rating: 0,
    reviews: 0,
    skills: profile.skills || [],
    technologies: profile.technologies || [],
    about: profile.about || '',
    strengths: profile.strengths || [],
    education: profile.education || [],
    portfolio: profile.portfolio || [],
    cvLink: profile.cvLink || '',
    languages: profile.languages || [],
    avatar: initials,
    registered: true,
  }

  const updated = [...employees, newEmployee]
  write(EMPLOYEES_KEY, updated)
  return newEmployee
}

/* ---------------- Companies ---------------- */

export function getCompanies() {
  return read(COMPANIES_KEY, [])
}

export function registerCompany(data) {
  const companies = getCompanies()
  const id = nextId(companies)
  const newCompany = { id, ...data }
  write(COMPANIES_KEY, [...companies, newCompany])
  return newCompany
}

/* ---------------- Requirements ---------------- */

export function getRequirements() {
  return read(REQUIREMENTS_KEY, [])
}

export function getRequirementById(id) {
  return getRequirements().find(r => String(r.id) === String(id))
}

export function submitRequirement(data) {
  const requirements = getRequirements()
  const id = nextId(requirements)
  const newRequirement = { id, ...data }
  write(REQUIREMENTS_KEY, [...requirements, newRequirement])
  return newRequirement
}

export function selectHiringPackage(requirementId, hiringPackage) {
  const requirements = getRequirements()
  const updated = requirements.map(requirement =>
    String(requirement.id) === String(requirementId)
      ? { ...requirement, hiringPackage }
      : requirement
  )
  write(REQUIREMENTS_KEY, updated)
  return updated.find(requirement => String(requirement.id) === String(requirementId))
}

/* ---------------- Matching ---------------- */

// Scores every employee against a requirement's skill list and returns
// them ranked by number of matching skills (highest first).
export function findMatches(requirement) {
  const required = (requirement.skillsRequired || []).map(s => s.toLowerCase().trim())
  const employees = getEmployees()

  const scored = employees.map(emp => {
    const empSkills = [...(emp.skills || []), ...(emp.technologies || [])].map(s => s.toLowerCase().trim())
    const matchedSkills = required.filter(skill => empSkills.includes(skill))
    return { employee: emp, matchedSkills, matchScore: matchedSkills.length }
  })

  return scored
    .filter(m => m.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
}
