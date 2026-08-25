const express = require('express')
const Company = require('../models/Company')

const router = express.Router()

// @route  GET /api/companies
router.get('/', async (req, res) => {
  try {
    const companies = await Company.find().sort({ createdAt: -1 })
    res.json(companies)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// @route  GET /api/companies/:id
router.get('/:id', async (req, res) => {
  try {
    const company = await Company.findById(req.params.id)
    if (!company) return res.status(404).json({ message: 'Company not found' })
    res.json(company)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// @route  POST /api/companies
router.post('/', async (req, res) => {
  try {
    const company = await Company.create(req.body)
    res.status(201).json(company)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// @route  PUT /api/companies/:id
router.put('/:id', async (req, res) => {
  try {
    const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(company)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

module.exports = router
