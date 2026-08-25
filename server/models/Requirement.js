const mongoose = require('mongoose')

const requirementSchema = new mongoose.Schema({
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  jobTitle: { type: String, required: true },
  skillsRequired: [String],
  experienceRequired: String,
  jobType: { type: String, enum: ['Full Time', 'Part Time', 'Contract', 'Freelance'], default: 'Full Time' },
  budget: String,
  location: String,
  description: String,
  status: { type: String, enum: ['open', 'closed'], default: 'open' },
}, { timestamps: true })

module.exports = mongoose.model('Requirement', requirementSchema)
