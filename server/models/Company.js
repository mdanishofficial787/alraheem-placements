const mongoose = require('mongoose')

const companySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  companyName: { type: String, required: true },
  contactName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  website: String,
  industry: String,
  companySize: String,
  location: String,
  about: String,
}, { timestamps: true })

module.exports = mongoose.model('Company', companySchema)
