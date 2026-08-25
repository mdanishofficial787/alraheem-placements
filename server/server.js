require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

const authRoutes = require('./routes/auth')
const developerRoutes = require('./routes/developers')
const jobRoutes = require('./routes/jobs')
const applicationRoutes = require('./routes/applications')
const companyRoutes = require('./routes/companies')
const requirementRoutes = require('./routes/requirements')

const app = express()

app.use(cors())
app.use(express.json())

// Connect MongoDB
connectDB()

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/developers', developerRoutes)
app.use('/api/jobs', jobRoutes)
app.use('/api/applications', applicationRoutes)
app.use('/api/companies', companyRoutes)
app.use('/api/requirements', requirementRoutes)

app.get('/', (req, res) => {
  res.send('AL Raheem Technologies API is running...')
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
