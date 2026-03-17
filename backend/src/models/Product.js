const mongoose = require('mongoose')

const VariantSchema = new mongoose.Schema(
  {
    sizeGrams: { type: Number, enum: [50, 100], required: true },
    mrp: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0 }, // discounted selling price
  },
  { _id: false },
)

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Floral', 'Ayurvedic', 'Detox', 'Brightening', 'Soothing', 'Fresh'],
      default: 'Ayurvedic',
    },
    imageUrl: { type: String, default: '' },
    shortDescription: { type: String, default: '' },
    description: { type: String, default: '' },
    ingredients: { type: String, default: '' },
    skinType: { type: String, default: '' },
    variants: { type: [VariantSchema], default: [] },
    ratingAvg: { type: Number, default: 4.5, min: 0, max: 5 },
    ratingCount: { type: Number, default: 120, min: 0 },
    isFeatured: { type: Boolean, default: false },
    isFlashDeal: { type: Boolean, default: false },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Product', ProductSchema)

