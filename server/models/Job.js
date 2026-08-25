const mongoose = require('mongoose')

const jobSchema = new mongoose.Schema({
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: String,
  type: { type: String, enum: ['Full Time', 'Part Time', 'Contract'], default: 'Full Time' },
  rate: String,
  description: String,
  requirements: [String],
  benefits: [String],
}, { timestamps: true })

module.exports = mongoose.model('Job', jobSchema)
