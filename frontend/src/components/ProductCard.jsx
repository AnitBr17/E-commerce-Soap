import { Heart, ShoppingBag, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useShop } from '../state/ShopContext.jsx'
import { RatingStars } from './RatingStars.jsx'

function money(n) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0)
}

export function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useShop()
  const wished = wishlist.some((w) => w.productId === product._id)
  const v =
    (product.variants || []).find((x) => x.sizeGrams === 100) ||
    (product.variants || [])[0]
  const discountPct =
    v?.mrp && v?.price ? Math.max(0, Math.round(((v.mrp - v.price) / v.mrp) * 100)) : 0

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative">
        <Link to={`/products/${product._id}`} className="block">
          <div className="aspect-[4/3] w-full bg-slate-50">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm font-semibold text-slate-500">
                No image
              </div>
            )}
          </div>
        </Link>

        {product.isFlashDeal ? (
          <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-rose-600 px-3 py-1 text-xs font-extrabold text-white">
            <Zap className="h-3.5 w-3.5" /> Flash Deal
          </div>
        ) : null}

        {discountPct > 0 ? (
          <div className="absolute right-3 top-3 rounded-lg bg-amber-400 px-2 py-1 text-xs font-black text-slate-900">
            -{discountPct}%
          </div>
        ) : null}
      </div>

      <div className="p-4 text-left">
        <Link
          to={`/products/${product._id}`}
          className="line-clamp-2 text-sm font-bold text-slate-900 hover:underline"
          title={product.name}
        >
          {product.name}
        </Link>

        <div className="mt-1 flex items-center gap-2 text-xs text-slate-600">
          <RatingStars value={product.ratingAvg || 4.5} />
          <span className="font-semibold">{Number(product.ratingAvg || 4.5).toFixed(1)}</span>
          <span className="text-slate-400">•</span>
          <span>({product.ratingCount || 120})</span>
        </div>

        <div className="mt-2 line-clamp-2 text-xs text-slate-600">
          {product.shortDescription}
        </div>

        <div className="mt-3 flex items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold text-slate-500">
              {product.category || 'Herbal'} • {v?.sizeGrams || 100}g
            </div>
            <div className="mt-0.5 flex items-end gap-2">
              <div className="text-lg font-black text-slate-900">{money(v?.price)}</div>
              <div className="pb-0.5 text-xs font-semibold text-slate-500 line-through">
                {money(v?.mrp)}
              </div>
            </div>
          </div>

          <button
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
            onClick={() => addToCart(product, 1, v?.sizeGrams || 100)}
          >
            <ShoppingBag className="h-4 w-4" />
            Add
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <button
            className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${
              wished ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-50 text-slate-700'
            } hover:bg-slate-100`}
            onClick={() => toggleWishlist(product)}
            aria-label="Toggle wishlist"
            title="Wishlist"
          >
            <Heart className={`h-4 w-4 ${wished ? 'fill-emerald-600 text-emerald-600' : ''}`} />
            Wishlist
          </button>

          {product.isFeatured ? (
            <span className="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-extrabold text-white">
              Featured
            </span>
          ) : (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-700">
              Bestseller
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

