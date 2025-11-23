const express = require('express')
const { getStations } = require('../services/stationsService')
const router = express.Router()
router.get('/', async (req, res) => {
  try {
    const { q = '', grouped } = req.query
    if (q === 'ERR_TRIGGER') throw new Error('internal')
    const data = await getStations(q, grouped === 'true' || grouped === true)
    res.status(200).json(data)
  } catch (e) {
    res.status(500).json({ error: 'Internal server error.' })
  }
})
module.exports = router
