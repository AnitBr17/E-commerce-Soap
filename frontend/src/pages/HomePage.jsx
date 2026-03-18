import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MotionPage } from '../components/MotionPage.jsx'
import { ProductCard } from '../components/ProductCard.jsx'
import { useShop } from '../state/ShopContext.jsx'
import { AutoMarquee } from '../components/AutoMarquee.jsx'
import { HeroCarousel } from '../components/HeroCarousel.jsx'

export function HomePage() {
  const { products } = useShop()
  const featured = products.filter((p) => p.isFeatured).slice(0, 6)
  const flashDeals = products.filter((p) => p.isFlashDeal).slice(0, 6)

  const categories = Array.from(
    new Set(products.map((p) => p.category).filter(Boolean)),
  )

  return (
    <>
      <HeroCarousel />
      <MotionPage>
      <section className="grid gap-8 md:grid-cols-2 md:items-center">
        <div className="text-left">
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl"
          >
            Handmade Herbal Soaps,
            <span className="text-emerald-700"> fresh & skin-friendly</span>
          </motion.h1>
          <p className="mt-4 text-base text-slate-600">
            Rose, sandalwood + turmeric, neem + aloe vera, charcoal and more —
            crafted in small batches.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/products" className="btn-primary">
              Shop now
            </Link>
            <Link to="/cart" className="btn-ghost">
              View cart
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              ['Natural oils', 'Gentle daily care'],
              ['COD', 'Cash on delivery'],
              ['Fast shipping', '2–5 days'],
            ].map(([title, desc]) => (
              <div key={title} className="card p-4">
                <div className="text-sm font-extrabold text-slate-900">
                  {title}
                </div>
                <div className="mt-1 text-xs text-slate-600">{desc}</div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <AutoMarquee speedPxPerSec={55}>
              {[
                'Rose',
                'Neem + Aloe Vera',
                'Sandalwood + Turmeric',
                'Charcoal Detox',
                '50g @ ₹15',
                '100g @ ₹30',
                'Flash Deals',
                'Featured',
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/60 bg-white/60 px-4 py-2 text-xs font-extrabold text-slate-700"
                >
                  {t}
                </span>
              ))}
            </AutoMarquee>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="card relative overflow-hidden p-6"
        >
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-200/60 blur-2xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-amber-200/60 blur-2xl" />
          <div className="relative">
            <div className="text-left text-sm font-extrabold text-slate-900">
              Today’s pick
            </div>
            <div className="mt-2 text-left text-2xl font-black text-slate-900">
              Rose Glow Soap
            </div>
            <div className="mt-2 text-left text-sm text-slate-600">
              Light floral aroma • Creamy lather • Everyday glow
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {['Sandalwood + Turmeric', 'Neem + Aloe Vera', 'Charcoal Detox', 'Rose'].map(
                (label) => (
                  <motion.div
                    key={label}
                    whileHover={{ y: -3 }}
                    className="rounded-2xl border border-white/60 bg-white/60 p-4 text-left text-sm font-semibold text-slate-700"
                  >
                    {label}
                  </motion.div>
                ),
              )}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <div className="text-left">
            <h2 className="text-xl font-black text-slate-900">Flash deals</h2>
            <p className="mt-1 text-sm text-slate-600">
              Limited-time offers (best savings).
            </p>
          </div>
          <Link to="/products" className="btn-ghost">
            Shop all
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {flashDeals.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <div className="text-left">
            <h2 className="text-xl font-black text-slate-900">Featured soaps</h2>
            <p className="mt-1 text-sm text-slate-600">
              Popular picks customers love.
            </p>
          </div>
          <Link to="/products" className="btn-ghost">
            See all
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="text-left">
          <h2 className="text-xl font-black text-slate-900">Shop by category</h2>
          <p className="mt-1 text-sm text-slate-600">
            Pick a vibe and explore.
          </p>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.slice(0, 6).map((c) => (
            <Link
              key={c}
              to={`/products?category=${encodeURIComponent(c)}`}
              className="card group p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                Category
              </div>
              <div className="mt-1 text-lg font-black text-slate-900">{c}</div>
              <div className="mt-2 text-sm text-slate-600">
                Explore {c.toLowerCase()} soaps
              </div>
              <div className="mt-4 text-sm font-extrabold text-emerald-700 group-hover:underline">
                View products →
              </div>
            </Link>
          ))}
        </div>
      </section>
      </MotionPage>
    </>
  )
}

