require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')

const projectsRouter = require('./routes/projects')
const contactRouter = require('./routes/contact')

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// API Routes
app.use('/api/projects', projectsRouter)
app.use('/api/contact', contactRouter)

// Serve frontend in production
const frontendPath = path.join(__dirname, '../../frontend/dist')
app.use(express.static(frontendPath))

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'))
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})