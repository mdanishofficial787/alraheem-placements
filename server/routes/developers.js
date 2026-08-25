const express = require('express')
const Developer = require('../models/Developer')

const router = express.Router()

// @route  GET /api/developers?search=&skill=&minRate=&maxRate=
router.get('/', async (req, res) => {
  try {
    const { search, skill, minRate, maxRate } = req.query
    const filter = {}

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { title: { $regex: search, $options: 'i' } },
      ]
    }
    if (skill) filter.skills = { $in: [skill] }
    if (minRate || maxRate) {
      filter.rate = {}
      if (minRate) filter.rate.$gte = Number(minRate)
      if (maxRate) filter.rate.$lte = Number(maxRate)
    }

    const developers = await Developer.find(filter).sort({ rating: -1 })
    res.json(developers)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// @route  GET /api/developers/:id
router.get('/:id', async (req, res) => {
  try {
    const dev = await Developer.findById(req.params.id)
    if (!dev) return res.status(404).json({ message: 'Developer not found' })
    res.json(dev)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// @route  POST /api/developers
router.post('/', async (req, res) => {
  try {
    const dev = await Developer.create(req.body)
    res.status(201).json(dev)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// @route  PUT /api/developers/:id
router.put('/:id', async (req, res) => {
  try {
    const dev = await Developer.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(dev)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// @route  DELETE /api/developers/:id
router.delete('/:id', async (req, res) => {
  try {
    await Developer.findByIdAndDelete(req.params.id)
    res.json({ message: 'Developer removed' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
