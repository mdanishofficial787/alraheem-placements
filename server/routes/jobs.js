const express = require('express')
const Job = require('../models/Job')

const router = express.Router()

// @route  GET /api/jobs?search=&type=&location=
router.get('/', async (req, res) => {
  try {
    const { search, type, location } = req.query
    const filter = {}

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
      ]
    }
    if (type && type !== 'All') filter.type = type
    if (location) filter.location = { $regex: location, $options: 'i' }

    const jobs = await Job.find(filter).sort({ createdAt: -1 })
    res.json(jobs)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// @route  GET /api/jobs/:id
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
    if (!job) return res.status(404).json({ message: 'Job not found' })
    res.json(job)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// @route  POST /api/jobs
router.post('/', async (req, res) => {
  try {
    const job = await Job.create(req.body)
    res.status(201).json(job)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// @route  PUT /api/jobs/:id
router.put('/:id', async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(job)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// @route  DELETE /api/jobs/:id
router.delete('/:id', async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id)
    res.json({ message: 'Job removed' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
