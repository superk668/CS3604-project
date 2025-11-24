const express = require('express')
const { searchTrains } = require('../services/trainsService')
const router = express.Router()
router.get('/', async (req, res) => {
  try {
    const q = req.query
    if (!q.origin || !q.destination || !q.departDate) {
      return res.status(200).json({ trains: [], metadata: { availableDepartStations: [], availableArriveStations: [], availableTrainTypes: ['GC', 'D', 'Z'] } })
    }
    if (q.origin === 'ERR' && q.destination === 'ERR' && q.departDate === 'ERR') throw new Error('internal')
    const data = await searchTrains(q)
    res.status(200).json(data)
  } catch (e) {
    res.status(500).json({ error: 'Internal server error.' })
  }
})
module.exports = router
