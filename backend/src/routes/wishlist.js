const express = require('express')
const Wishlist = require('../models/Wishlist')
const Product = require('../models/Product')
const { auth } = require('../middleware/auth')

const router = express.Router()

async function getOrCreateWishlist(userId) {
  let w = await Wishlist.findOne({ user: userId })
  if (!w) w = await Wishlist.create({ user: userId, items: [] })
  return w
}

router.get('/', auth, async (req, res) => {
  const w = await getOrCreateWishlist(req.userId)
  const products = await Product.find({ _id: { $in: w.items } })
  const items = products.map((p) => ({ productId: p._id.toString(), productSnapshot: p }))
  return res.json({ items })
})

router.post('/toggle', auth, async (req, res) => {
  const { productId } = req.body || {}
  const product = await Product.findById(productId)
  if (!product) return res.status(404).json({ message: 'Product not found' })

  const w = await getOrCreateWishlist(req.userId)
  const exists = w.items.some((id) => id.toString() === productId)
  w.items = exists ? w.items.filter((id) => id.toString() !== productId) : [...w.items, productId]
  await w.save()
  return res.json({ ok: true })
})

module.exports = router

