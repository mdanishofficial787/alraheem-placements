const express = require('express')
const Application = require('../models/Application')

const router = express.Router()

// @route  GET /api/applications?applicant=
router.get('/', async (req, res) => {
  try {
    const filter = {}
    if (req.query.applicant) filter.applicant = req.query.applicant
    if (req.query.job) filter.job = req.query.job

    const applications = await Application.find(filter)
      .populate('job')
      .populate('applicant', 'name email')
      .sort({ createdAt: -1 })
    res.json(applications)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// @route  POST /api/applications
router.post('/', async (req, res) => {
  try {
    const application = await Application.create(req.body)
    res.status(201).json(application)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// @route  PUT /api/applications/:id
router.put('/:id', async (req, res) => {
  try {
    const application = await Application.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(application)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

module.exports = router
