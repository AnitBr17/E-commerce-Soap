const mongoose = require('mongoose')

const CartItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    sizeGrams: { type: Number, enum: [50, 100], required: true },
    qty: { type: Number, required: true, min: 1 },
  },
  { _id: false },
)

const CartSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, required: true },
    items: { type: [CartItemSchema], default: [] },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Cart', CartSchema)

