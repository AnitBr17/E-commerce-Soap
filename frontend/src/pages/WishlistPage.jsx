import { Link } from 'react-router-dom'
import { MotionPage } from '../components/MotionPage.jsx'
import { ProductCard } from '../components/ProductCard.jsx'
import { useShop } from '../state/ShopContext.jsx'

export function WishlistPage() {
  const { wishlist } = useShop()

  return (
    <MotionPage>
      <div className="flex items-end justify-between gap-4">
        <div className="text-left">
          <h1 className="text-3xl font-black text-slate-900">Wishlist</h1>
          <p className="mt-2 text-sm text-slate-600">Save soaps for later.</p>
        </div>
        <Link to="/products" className="btn-ghost">
          Browse products
        </Link>
      </div>

      {wishlist.length === 0 ? (
        <div className="card mt-6 p-8 text-left">
          <div className="text-lg font-extrabold text-slate-900">
            Wishlist is empty
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Tap the heart icon on a product to save it.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wishlist.map((w) => (
            <ProductCard key={w.productId} product={w.product} />
          ))}
        </div>
      )}
    </MotionPage>
  )
}

