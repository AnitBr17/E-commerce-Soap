const express = require('express')
const { auth } = require('../middleware/auth')
const Product = require('../models/Product')
const Order = require('../models/Order')
const Cart = require('../models/Cart')

const router = express.Router()

router.get('/', auth, async (req, res) => {
  const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 })
  return res.json({ orders })
})

router.post('/', auth, async (req, res) => {
  const { paymentMethod, items, shippingAddress } = req.body || {}
  if (paymentMethod !== 'COD')
    return res.status(400).json({ message: 'Only COD is supported' })
  if (!Array.isArray(items) || items.length === 0)
    return res.status(400).json({ message: 'Cart is empty' })
  const required = ['name', 'phone', 'address', 'city', 'pincode']
  for (const k of required) {
    if (!shippingAddress?.[k])
      return res.status(400).json({ message: `Missing shippingAddress.${k}` })
  }

  const products = await Product.find({
    _id: { $in: items.map((i) => i.productId) },
  })
  const map = new Map(products.map((p) => [p._id.toString(), p]))

  const orderItems = []
  for (const i of items) {
    const p = map.get(String(i.productId))
    if (!p) return res.status(400).json({ message: 'Invalid product in cart' })
    const size = Number(i.sizeGrams || 100)
    const variant = (p.variants || []).find((v) => v.sizeGrams === size)
    if (!variant) return res.status(400).json({ message: 'Invalid size in cart' })
    const qty = Math.max(1, Number(i.qty || 1))
    orderItems.push({
      product: p._id,
      name: p.name,
      sizeGrams: size,
      mrp: variant.mrp,
      price: variant.price,
      qty,
    })
  }

  const subtotal = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0)
  const shippingFee = subtotal >= 499 ? 0 : 49
  const total = subtotal + shippingFee

  const order = await Order.create({
    user: req.userId,
    items: orderItems,
    shippingAddress,
    paymentMethod: 'COD',
    paymentStatus: 'pending',
    orderStatus: 'placed',
    subtotal,
    shippingFee,
    total,
  })

  await Cart.findOneAndUpdate({ user: req.userId }, { $set: { items: [] } })

  return res.json({ order })
})

module.exports = router

