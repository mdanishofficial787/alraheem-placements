const mongoose = require('mongoose')

const developerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  title: { type: String, required: true },
  location: String,
  experience: String,
  yearsExperience: { type: Number, default: 0 },
  rate: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  skills: [String],
  technologies: [String],
  about: String,
  strengths: [String],
  education: [
    {
      degree: String,
      institution: String,
      year: String,
    }
  ],
  portfolio: [
    {
      title: String,
      link: String,
      description: String,
    }
  ],
  cvLink: String,
  languages: [String],
  avatar: String,
  status: { type: String, enum: ['pending', 'approved'], default: 'approved' },
}, { timestamps: true })

module.exports = mongoose.model('Developer', developerSchema)
