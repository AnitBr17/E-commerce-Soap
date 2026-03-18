import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useShop } from '../state/ShopContext.jsx'

function money(n) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0)
}

function pickVariant100(product) {
  return (product?.variants || []).find((x) => x.sizeGrams === 100) || (product?.variants || [])[0]
}

function ProductTile({ product }) {
  const v = pickVariant100(product)
  if (!product) return null
  return (
    <Link
      to={`/products/${product._id}`}
      className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/60"
    >
      <div className="aspect-[4/3] w-full bg-white/40">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : null}
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-3">
        <div className="line-clamp-1 text-sm font-extrabold text-white">
          {product.name}
        </div>
        <div className="mt-0.5 text-xs font-semibold text-white/90">
          {money(v?.price)}{' '}
          <span className="text-white/70 line-through">{money(v?.mrp)}</span>
        </div>
      </div>
    </Link>
  )
}

export function HeroCarousel() {
  const { products } = useShop()

  const productByName = useMemo(() => {
    const map = new Map()
    for (const p of products) map.set(String(p.name || '').toLowerCase(), p)
    return map
  }, [products])

  const tiles = useMemo(() => {
    const wanted = [
      'rose soap',
      'neem + aloe vera soap',
      'sandalwood + turmeric soap',
      'charcoal detox soap',
    ]
    const found = wanted
      .map((n) => productByName.get(n))
      .filter(Boolean)

    // fallback: if names change, just use first 4 products
    if (found.length >= 4) return found.slice(0, 4)
    return products.slice(0, 4)
  }, [products, productByName])

  const slides = useMemo(
    () => [
      {
        title: 'Get 25% Off',
        subtitle: 'Up to ₹200 off on your first order',
        code: 'HERBALSAVE',
        cta: 'Shop Flash Deals',
        href: '/products?category=Detox',
        bg: 'from-amber-100 via-rose-100 to-emerald-100',
        productTiles: tiles,
      },
      {
        title: 'Glow & Brighten',
        subtitle: 'Sandalwood + Turmeric bestsellers',
        code: 'GLOW10',
        cta: 'Shop Brightening',
        href: '/products?category=Brightening',
        bg: 'from-amber-100 via-amber-50 to-white',
        productTiles: tiles.slice(0, 4),
      },
      {
        title: 'Clean & Calm',
        subtitle: 'Neem + Aloe Vera daily care',
        code: 'NEEM5',
        cta: 'Shop Ayurvedic',
        href: '/products?category=Ayurvedic',
        bg: 'from-emerald-100 via-emerald-50 to-white',
        productTiles: tiles.slice(0, 4),
      },
    ],
    [tiles],
  )

  const [idx, setIdx] = useState(0)
  const timerRef = useRef(0)

  function next() {
    setIdx((i) => (i + 1) % slides.length)
  }
  function prev() {
    setIdx((i) => (i - 1 + slides.length) % slides.length)
  }

  useEffect(() => {
    window.clearInterval(timerRef.current)
    timerRef.current = window.setInterval(next, 4500)
    return () => window.clearInterval(timerRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slides.length])

  const s = slides[idx]

  return (
    <section className="container-page pt-6">
      <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/60 shadow-sm">
        <motion.div
          key={idx}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -80) next()
            else if (info.offset.x > 80) prev()
          }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className={`grid gap-6 bg-gradient-to-r ${s.bg} p-6 md:grid-cols-2 md:items-center`}
        >
          <div className="text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-extrabold text-slate-800">
              Limited offer <span className="text-slate-400">•</span> Coupon{' '}
              <span className="font-black tracking-wide">{s.code}</span>
            </div>
            <div className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
              {s.title}
            </div>
            <div className="mt-2 text-sm font-semibold text-slate-700">
              {s.subtitle}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link to={s.href} className="btn-primary">
                {s.cta}
              </Link>
              <div className="rounded-2xl bg-white/70 px-4 py-2 text-xs font-extrabold text-slate-800">
                50g <span className="text-slate-400 line-through">₹30</span>{' '}
                <span className="text-emerald-700">₹15</span> • 100g{' '}
                <span className="text-slate-400 line-through">₹70</span>{' '}
                <span className="text-emerald-700">₹30</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="grid gap-3 md:grid-cols-2">
              {(s.productTiles || []).slice(0, 4).map((p) => (
                <ProductTile key={p._id} product={p} />
              ))}
            </div>
          </div>
        </motion.div>

        <button
          type="button"
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-sm hover:bg-white"
          aria-label="Previous"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-sm hover:bg-white"
          aria-label="Next"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              className={`h-2 w-2 rounded-full ${i === idx ? 'bg-slate-900' : 'bg-slate-400/60'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

