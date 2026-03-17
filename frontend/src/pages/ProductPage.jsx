import { Heart, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MotionPage } from '../components/MotionPage.jsx'
import { useShop } from '../state/ShopContext.jsx'

function money(n) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0)
}

export function ProductPage() {
  const { id } = useParams()
  const { products, addToCart, toggleWishlist, wishlist } = useShop()
  const product = useMemo(() => products.find((p) => p._id === id), [products, id])
  const [qty, setQty] = useState(1)
  const [sizeGrams, setSizeGrams] = useState(100)
  const wished = wishlist.some((w) => w.productId === id)

  if (!product) {
    return (
      <MotionPage>
        <div className="card p-6 text-left">
          <div className="text-lg font-extrabold text-slate-900">
            Product not found
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Please go back to shop.
          </p>
          <Link to="/products" className="btn-primary mt-4 w-fit">
            Back to products
          </Link>
        </div>
      </MotionPage>
    )
  }

  return (
    <MotionPage>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card overflow-hidden">
          <div className="aspect-[4/3] w-full bg-gradient-to-br from-emerald-50 to-amber-50">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm font-semibold text-slate-500">
                No image
              </div>
            )}
          </div>
        </div>

        <div className="text-left">
          <h1 className="text-3xl font-black text-slate-900">{product.name}</h1>
          <p className="mt-2 text-sm text-slate-600">{product.description}</p>
          {(() => {
            const v =
              (product.variants || []).find((x) => x.sizeGrams === Number(sizeGrams)) ||
              (product.variants || [])[0]
            return (
              <div className="mt-4 flex items-end gap-3">
                <div className="text-2xl font-black text-slate-900">{money(v?.price)}</div>
                <div className="pb-0.5 text-sm font-bold text-slate-500 line-through">
                  {money(v?.mrp)}
                </div>
              </div>
            )
          })()}

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {(product.variants || []).map((v) => (
              <button
                key={v.sizeGrams}
                className={`btn-ghost ${
                  Number(sizeGrams) === v.sizeGrams ? 'ring-2 ring-emerald-300' : ''
                }`}
                onClick={() => setSizeGrams(v.sizeGrams)}
                type="button"
              >
                {v.sizeGrams}g
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="card flex items-center gap-2 p-2">
              <button
                className="btn-ghost"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <div className="w-10 text-center text-sm font-extrabold text-slate-900">
                {qty}
              </div>
              <button
                className="btn-ghost"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              className="btn-primary"
              onClick={() => addToCart(product, qty, sizeGrams)}
            >
              <ShoppingBag className="h-4 w-4" />
              Add to cart
            </button>

            <button
              className={`btn-ghost ${wished ? 'ring-2 ring-emerald-300' : ''}`}
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
            >
              <Heart className={`h-5 w-5 ${wished ? 'fill-emerald-600' : ''}`} />
            </button>
          </div>

          <div className="mt-8 grid gap-3">
            {[
              ['Ingredients', product.ingredients || 'Natural oils, herbs & fragrance'],
              ['Skin type', product.skinType || 'All skin types'],
              ['Weight options', (product.variants || []).map((v) => `${v.sizeGrams}g`).join(' / ') || '50g / 100g'],
            ].map(([k, v]) => (
              <div key={k} className="card p-4">
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {k}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-800">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MotionPage>
  )
}

