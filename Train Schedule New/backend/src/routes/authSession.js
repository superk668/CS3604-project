const express = require('express')
const router = express.Router()
router.get('/', async (req, res) => {
  try {
    const cookie = req.headers.cookie || ''
    if (cookie.includes('sid=error')) throw new Error('internal')
    if (cookie.includes('sid=mock')) {
      return res.status(200).json({ isLoggedIn: true, username: '张三' })
    }
    res.status(200).json({ isLoggedIn: false, username: null })
  } catch (e) {
    res.status(500).json({ error: 'Internal server error.' })
  }
})
module.exports = router
