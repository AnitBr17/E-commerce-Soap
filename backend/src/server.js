require('dotenv').config()
const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const { connectDB } = require('./config/db')

const authRoutes = require('./routes/auth')
const productRoutes = require('./routes/products')
const cartRoutes = require('./routes/cart')
const wishlistRoutes = require('./routes/wishlist')
const orderRoutes = require('./routes/orders')

const app = express()

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173', credentials: false }))
app.use(express.json({ limit: '1mb' }))
app.use(morgan('dev'))

app.get('/health', (req, res) => res.json({ ok: true }))

app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/cart', cartRoutes)
app.use('/api/wishlist', wishlistRoutes)
app.use('/api/orders', orderRoutes)

// Basic error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ message: 'Server error' })
})

async function start() {
  const mongoUri = process.env.MONGO_URI
  if (!mongoUri) throw new Error('MONGO_URI missing in .env')
  await connectDB(mongoUri)
  const port = Number(process.env.PORT || 5000)
  app.listen(port, () => console.log(`API listening on :${port}`))
}

start().catch((e) => {
  console.error(e)
  process.exit(1)
})

