const express = require('express')
const Cart = require('../models/Cart')
const Product = require('../models/Product')
const { auth } = require('../middleware/auth')

const router = express.Router()

async function getOrCreateCart(userId) {
  let cart = await Cart.findOne({ user: userId })
  if (!cart) cart = await Cart.create({ user: userId, items: [] })
  return cart
}

router.get('/', auth, async (req, res) => {
  const cart = await getOrCreateCart(req.userId)
  const products = await Product.find({ _id: { $in: cart.items.map((i) => i.product) } })
  const map = new Map(products.map((p) => [p._id.toString(), p]))
  const items = cart.items.map((i) => ({
    productId: i.product.toString(),
    sizeGrams: i.sizeGrams,
    qty: i.qty,
    productSnapshot: map.get(i.product.toString()),
  }))
  return res.json({ items })
})

router.post('/add', auth, async (req, res) => {
  const { productId, qty, sizeGrams } = req.body || {}
  const product = await Product.findById(productId)
  if (!product) return res.status(404).json({ message: 'Product not found' })
  const q = Math.max(1, Number(qty || 1))
  const size = Number(sizeGrams || 100)
  const variant = (product.variants || []).find((v) => v.sizeGrams === size)
  if (!variant) return res.status(400).json({ message: 'Invalid size' })

  const cart = await getOrCreateCart(req.userId)
  const idx = cart.items.findIndex(
    (i) => i.product.toString() === productId && i.sizeGrams === size,
  )
  if (idx >= 0) cart.items[idx].qty += q
  else cart.items.push({ product: productId, sizeGrams: size, qty: q })
  await cart.save()
  return res.json({ ok: true })
})

router.post('/set', auth, async (req, res) => {
  const { productId, qty, sizeGrams } = req.body || {}
  const q = Number(qty || 0)
  const size = Number(sizeGrams || 100)
  const cart = await getOrCreateCart(req.userId)
  cart.items = cart.items
    .map((i) =>
      i.product.toString() === productId && i.sizeGrams === size
        ? { ...i.toObject(), qty: q }
        : i,
    )
    .filter((i) => i.qty > 0)
  await cart.save()
  return res.json({ ok: true })
})

router.post('/remove', auth, async (req, res) => {
  const { productId, sizeGrams } = req.body || {}
  const size = Number(sizeGrams || 100)
  const cart = await getOrCreateCart(req.userId)
  cart.items = cart.items.filter(
    (i) => !(i.product.toString() === productId && i.sizeGrams === size),
  )
  await cart.save()
  return res.json({ ok: true })
})

module.exports = router

