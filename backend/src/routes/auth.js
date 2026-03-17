const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const { auth } = require('../middleware/auth')

const router = express.Router()

function signToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body || {}
  if (!name || !email || !password)
    return res.status(400).json({ message: 'Missing fields' })
  if (String(password).length < 6)
    return res.status(400).json({ message: 'Password must be at least 6 characters' })

  const exists = await User.findOne({ email: String(email).toLowerCase() })
  if (exists) return res.status(409).json({ message: 'Email already registered' })

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await User.create({ name, email, passwordHash })
  const token = signToken(user._id.toString())
  return res.json({ token, user: { _id: user._id, name: user.name, email: user.email } })
})

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {}
  if (!email || !password)
    return res.status(400).json({ message: 'Missing fields' })

  const user = await User.findOne({ email: String(email).toLowerCase() })
  if (!user) return res.status(401).json({ message: 'Invalid email or password' })
  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return res.status(401).json({ message: 'Invalid email or password' })

  const token = signToken(user._id.toString())
  return res.json({ token, user: { _id: user._id, name: user.name, email: user.email } })
})

router.get('/me', auth, async (req, res) => {
  const user = await User.findById(req.userId).select('_id name email')
  if (!user) return res.status(404).json({ message: 'User not found' })
  return res.json({ user })
})

module.exports = router

