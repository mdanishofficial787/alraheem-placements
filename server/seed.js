require('dotenv').config()
const mongoose = require('mongoose')
const Developer = require('./models/Developer')
const Job = require('./models/Job')

const developers = [
  {
    name: "Alex Morgan", title: "Senior Full Stack Developer", location: "New York, USA",
    experience: "8 years experience", rate: 80, rating: 4.9, reviews: 68,
    skills: ["React", "Node.js", "TypeScript", "AWS", "Docker", "PostgreSQL", "MongoDB", "Tailwind CSS"],
    about: "Full stack developer with 8+ years of experience building scalable web applications.",
    strengths: ["Strong problem-solving skills", "Clean and maintainable code", "Agile and team player", "On-time delivery"],
    languages: ["English (Native)", "Spanish (Conversational)"], avatar: "AM"
  },
  {
    name: "Sarah Williams", title: "React Developer", location: "London, UK",
    experience: "5 years experience", rate: 70, rating: 4.8, reviews: 45,
    skills: ["React", "Next.js", "TypeScript", "Tailwind"],
    about: "Frontend specialist crafting fast, accessible interfaces with React and Next.js.",
    strengths: ["Pixel-perfect UI", "Performance tuning", "Great communicator"],
    languages: ["English (Native)"], avatar: "SW"
  },
  {
    name: "Michael Chen", title: "Backend Developer", location: "Toronto, Canada",
    experience: "6 years experience", rate: 75, rating: 4.9, reviews: 52,
    skills: ["Node.js", "Python", "Docker", "AWS"],
    about: "Backend engineer focused on scalable APIs and cloud infrastructure.",
    strengths: ["System design", "API architecture", "DevOps"],
    languages: ["English", "Mandarin (Native)"], avatar: "MC"
  },
  {
    name: "Jessica Lee", title: "Full Stack Developer", location: "Sydney, Australia",
    experience: "10 years experience", rate: 85, rating: 5.0, reviews: 91,
    skills: ["React", "Node.js", "MongoDB", "AWS"],
    about: "Full stack developer delivering end-to-end products for startups and enterprises alike.",
    strengths: ["Product thinking", "Mentorship", "Fast delivery"],
    languages: ["English (Native)"], avatar: "JL"
  }
]

const jobs = [
  {
    title: "Senior React Developer", company: "TechCorp Inc.", location: "New York, USA",
    type: "Full Time", rate: "$120 - $150/hr",
    description: "We are looking for a Senior React Developer to join our team and build amazing user experiences.",
    requirements: ["5+ years of experience with React", "Strong knowledge of JavaScript / TypeScript", "Experience with state management (Redux, Zustand)", "Experience with REST APIs and GraphQL"],
    benefits: ["Health, dental and vision insurance", "Flexible working hours", "Remote friendly"]
  },
  {
    title: "UI/UX Designer", company: "DesignStudio", location: "Remote",
    type: "Contract", rate: "$60 - $90/hr",
    description: "Join our creative team designing beautiful and intuitive product experiences.",
    requirements: ["3+ years UI/UX experience", "Proficient in Figma", "Strong portfolio"],
    benefits: ["Flexible schedule", "Remote work"]
  },
  {
    title: "Product Manager", company: "InnovateX", location: "Austin, USA",
    type: "Full Time", rate: "$90 - $130/hr",
    description: "Lead product strategy and roadmap for our flagship SaaS platform.",
    requirements: ["4+ years product management", "Strong analytical skills", "Excellent communication"],
    benefits: ["Equity", "Health insurance", "401k"]
  },
  {
    title: "Python Developer", company: "DataFlow", location: "Berlin, Germany",
    type: "Full Time", rate: "$70 - $100/hr",
    description: "Build data pipelines and backend services using Python and Django.",
    requirements: ["3+ years Python experience", "Django or Flask", "SQL databases"],
    benefits: ["Relocation support", "Health insurance"]
  }
]

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Connected to MongoDB')

    await Developer.deleteMany()
    await Job.deleteMany()

    await Developer.insertMany(developers)
    await Job.insertMany(jobs)

    console.log('Seed data inserted successfully!')
    process.exit()
  } catch (err) {
    console.error(err)
    process.exit(1)
  }
}

seed()
