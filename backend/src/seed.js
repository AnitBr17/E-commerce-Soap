require('dotenv').config()
const { connectDB } = require('./config/db')
const Product = require('./models/Product')

const defaultVariants = [
  { sizeGrams: 50, mrp: 30, price: 15 },
  { sizeGrams: 100, mrp: 70, price: 30 },
]

async function seed() {
  await connectDB(process.env.MONGO_URI)

  await Product.deleteMany({})
  await Product.insertMany([
    {
      name: 'Rose Soap',
      category: 'Floral',
      isFeatured: true,
      isFlashDeal: true,
      ratingAvg: 4.7,
      ratingCount: 1542,
      variants: defaultVariants,
      imageUrl:
        'https://www.mefohhealthcare.in/wp-content/uploads/2024/08/ROSE-SOAP.jpg',
      shortDescription: 'Soft floral aroma with a gentle, creamy lather.',
      description:
        'A rose-infused handmade soap for daily cleansing. Leaves skin feeling fresh and soft.',
      ingredients: 'Natural oils, rose fragrance, herbal extracts',
      skinType: 'Normal / Dry',
    },
    {
      name: 'Sandalwood + Turmeric Soap',
      category: 'Brightening',
      isFeatured: true,
      ratingAvg: 4.6,
      ratingCount: 982,
      variants: defaultVariants,
      imageUrl:
        'https://m.media-amazon.com/images/I/61IBGHCDGgL.jpg',
      shortDescription: 'Warm sandalwood with turmeric for a bright, clean feel.',
      description:
        'A traditional blend of sandalwood and turmeric crafted for a refreshed look and feel.',
      ingredients: 'Natural oils, sandalwood fragrance, turmeric, herbal extracts',
      skinType: 'All skin types',
    },
    {
      name: 'Neem + Aloe Vera Soap',
      category: 'Ayurvedic',
      isFeatured: true,
      ratingAvg: 4.5,
      ratingCount: 1211,
      variants: defaultVariants,
      imageUrl:
        'https://www.mefohhealthcare.in/wp-content/uploads/2024/08/NEEM-TULSI-SOAP.jpg',
      shortDescription: 'Neem cleansing with aloe soothing comfort.',
      description:
        'Neem and aloe vera are a classic combo for a clean, calm feel — great for everyday use.',
      ingredients: 'Natural oils, neem, aloe vera',
      skinType: 'Oily / Acne-prone',
    },
    {
      name: 'Charcoal Detox Soap',
      category: 'Detox',
      isFlashDeal: true,
      ratingAvg: 4.6,
      ratingCount: 2078,
      variants: defaultVariants,
      imageUrl:
        'https://ishalife.sadhguru.org/media/catalog/product/a/r/artboard_4.jpg?optimize=medium&fit=bounds&height=&width=',
      shortDescription: 'Activated charcoal for deep-clean detox.',
      description:
        'A deep-cleansing soap with activated charcoal to help remove dirt and excess oil.',
      ingredients: 'Natural oils, activated charcoal, essential oils',
      skinType: 'Oily / Combination',
    },
    {
      name: 'Sandalwood + Multani Mitti Soap',
      category: 'Detox',
      isFlashDeal: true,
      ratingAvg: 4.4,
      ratingCount: 645,
      variants: defaultVariants,
      imageUrl:
        'https://www.multani.org/cdn/shop/files/Chandan_Haldi_SOAP_Mockup_2.jpg?v=1770034902',
      shortDescription: 'Clay-based cleanse with sandalwood warmth.',
      description:
        'Multani mitti (fuller’s earth) helps with a clean feel, while sandalwood adds a soothing aroma.',
      ingredients: 'Natural oils, sandalwood fragrance, multani mitti',
      skinType: 'Oily / Combination',
    },
    {
      name: 'Beetroot Soap',
      category: 'Brightening',
      ratingAvg: 4.3,
      ratingCount: 402,
      variants: defaultVariants,
      imageUrl:
        'https://images-cdn.ubuy.co.in/63547e25650122318878ba44-bancream-beetroot-whitening-soap.jpg',
      shortDescription: 'Bright, fresh feel with a soft natural vibe.',
      description:
        'A colorful handmade soap inspired by beetroot tones for a fresh and fun bath experience.',
      ingredients: 'Natural oils, beetroot-inspired fragrance, herbal extracts',
      skinType: 'All skin types',
    },
    {
      name: 'Aloe Vera Soap',
      category: 'Soothing',
      ratingAvg: 4.5,
      ratingCount: 888,
      variants: defaultVariants,
      imageUrl:
        'https://rukminim2.flixcart.com/image/480/640/xif0q/soap/2/j/c/1-375-organic-aloevera-soap-khadi-natural-original-imahckt9ckapxr4k.jpeg?q=90',
      shortDescription: 'Soothing aloe comfort for everyday cleansing.',
      description:
        'A gentle soap with aloe vera feel — simple, clean and calming for daily use.',
      ingredients: 'Natural oils, aloe vera, mild fragrance',
      skinType: 'Sensitive / Normal',
    },
    {
      name: 'Sandalwood + Saffron Soap',
      category: 'Ayurvedic',
      isFeatured: true,
      ratingAvg: 4.6,
      ratingCount: 533,
      variants: defaultVariants,
      imageUrl:
        'https://rukminim3.flixcart.com/image/824/972/xif0q/shopsy-soap/h/6/0/1-150-soaps-sandalwood-saffron-magic-soaps-glowing-skin-perlente-enriched-2-original-imah3nu2sswgzhrk.jpeg?q=60&crop=false',
      shortDescription: 'Premium aroma with saffron-inspired touch.',
      description:
        'A luxe blend of sandalwood aroma with saffron-inspired notes for a rich bathing experience.',
      ingredients: 'Natural oils, sandalwood fragrance, saffron-inspired essence',
      skinType: 'All skin types',
    },
    {
      name: 'Lavender Calm Soap',
      category: 'Soothing',
      ratingAvg: 4.4,
      ratingCount: 310,
      variants: defaultVariants,
      imageUrl:
        'https://www.twasa.com/cdn/shop/files/lavender-soap_809x.jpg?v=1766567399',
      shortDescription: 'Relaxing lavender-inspired aroma.',
      description:
        'A calming soap for evening showers with a soft, relaxing fragrance.',
      ingredients: 'Natural oils, lavender-inspired fragrance',
      skinType: 'All skin types',
    },
    {
      name: 'Lemon Fresh Soap',
      category: 'Fresh',
      ratingAvg: 4.3,
      ratingCount: 221,
      variants: defaultVariants,
      imageUrl:
        'https://media6.ppl-media.com/tr:h-750,w-750,c-at_max,dpr-2/static/img/product/365670/healthy-forever-homemade-lemon-fresh-soap-with-100-percentage-herbal-and-pure-ingredients-for-sun-tan-120-g_3_display_1692705198_e8817a84.jpg',
      shortDescription: 'Citrus-fresh cleanse for a bright start.',
      description:
        'A bright, fresh soap with a citrus-inspired scent that feels clean and energizing.',
      ingredients: 'Natural oils, lemon-inspired fragrance',
      skinType: 'Normal / Oily',
    },
    {
      name: 'Coffee Scrub Soap',
      category: 'Detox',
      isFlashDeal: true,
      ratingAvg: 4.2,
      ratingCount: 189,
      variants: defaultVariants,
      imageUrl:
        'https://soapywise.com/cdn/shop/files/b-4-Recovered_grande.jpg?v=1749442469',
      shortDescription: 'Coffee-inspired scrubby feel.',
      description:
        'A soap with coffee-inspired notes for a refreshed and awake feeling.',
      ingredients: 'Natural oils, coffee-inspired fragrance',
      skinType: 'Normal / Combination',
    },
    {
      name: 'Honey Oats Soap',
      category: 'Soothing',
      ratingAvg: 4.4,
      ratingCount: 267,
      variants: defaultVariants,
      imageUrl:
        'https://allhandmade.in/cdn/shop/files/honey4-_1.jpg?v=1757671855&width=3840',
      shortDescription: 'Soft and comforting, gentle daily care.',
      description:
        'A comforting soap inspired by honey + oats for a cozy, gentle cleanse.',
      ingredients: 'Natural oils, honey-inspired fragrance, oats',
      skinType: 'Dry / Normal',
    },
    {
      name: 'Mint Cooling Soap',
      category: 'Fresh',
      isFlashDeal: true,
      ratingAvg: 4.3,
      ratingCount: 142,
      variants: defaultVariants,
      imageUrl:
        'https://sarikarprakritik.com/wp-content/uploads/2025/08/IMG-20250616-WA00741-1457x1536.jpg',
      shortDescription: 'Fresh minty feel for hot days.',
      description:
        'A cooling, refreshing soap with mint-inspired notes — perfect for summer.',
      ingredients: 'Natural oils, mint-inspired fragrance',
      skinType: 'All skin types',
    },
  ])

  console.log('Seed complete.')
  process.exit(0)
}

seed().catch((e) => {
  console.error(e)
  process.exit(1)
})

