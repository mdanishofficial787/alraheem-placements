const express = require('express')
const Requirement = require('../models/Requirement')
const Developer = require('../models/Developer')

const router = express.Router()

// @route  GET /api/requirements?company=
router.get('/', async (req, res) => {
  try {
    const filter = {}
    if (req.query.company) filter.company = req.query.company
    const requirements = await Requirement.find(filter)
      .populate('company')
      .sort({ createdAt: -1 })
    res.json(requirements)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// @route  GET /api/requirements/:id
router.get('/:id', async (req, res) => {
  try {
    const requirement = await Requirement.findById(req.params.id).populate('company')
    if (!requirement) return res.status(404).json({ message: 'Requirement not found' })
    res.json(requirement)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// @route  POST /api/requirements
router.post('/', async (req, res) => {
  try {
    const requirement = await Requirement.create(req.body)
    res.status(201).json(requirement)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// @route  GET /api/requirements/:id/matches
// Finds developers whose skills overlap with the requirement's skillsRequired,
// ranked by number of matching skills.
router.get('/:id/matches', async (req, res) => {
  try {
    const requirement = await Requirement.findById(req.params.id)
    if (!requirement) return res.status(404).json({ message: 'Requirement not found' })

    const required = (requirement.skillsRequired || []).map(s => s.toLowerCase().trim())
    const developers = await Developer.find({ status: 'approved' })

    const scored = developers.map(dev => {
      const devSkills = [...(dev.skills || []), ...(dev.technologies || [])].map(s => s.toLowerCase().trim())
      const matched = required.filter(skill => devSkills.includes(skill))
      return { developer: dev, matchedSkills: matched, matchScore: matched.length }
    })

    const matches = scored
      .filter(m => m.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore)

    res.json({ requirement, matches })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
