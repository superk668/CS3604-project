const express = require('express')
const cors = require('cors')
const app = express()
app.use(cors())
app.use(express.json())
const stationsRouter = require('./routes/stations')
const authSessionRouter = require('./routes/authSession')
const trainsSearchRouter = require('./routes/trainsSearch')
app.use('/api/stations', stationsRouter)
app.use('/api/auth/session', authSessionRouter)
app.use('/api/trains/search', trainsSearchRouter)
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})
app.use((err, req, res, next) => {
  res.status(500).json({ error: 'Internal server error.' })
})
module.exports = app
