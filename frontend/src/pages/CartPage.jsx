import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { MotionPage } from '../components/MotionPage.jsx'
import { useShop } from '../state/ShopContext.jsx'

function money(n) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0)
}

export function CartPage() {
  const { cart, subtotal, updateCartQty, removeFromCart } = useShop()
  const navigate = useNavigate()

  const shipping = subtotal >= 499 ? 0 : cart.length ? 49 : 0
  const total = subtotal + shipping

  return (
    <MotionPage>
      <div className="flex items-end justify-between gap-4">
        <div className="text-left">
          <h1 className="text-3xl font-black text-slate-900">Your cart</h1>
          <p className="mt-2 text-sm text-slate-600">
            Review items and proceed to Cash on Delivery checkout.
          </p>
        </div>
        <Link to="/products" className="btn-ghost">
          Continue shopping
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="card mt-6 p-8 text-left">
          <div className="text-lg font-extrabold text-slate-900">Cart is empty</div>
          <p className="mt-2 text-sm text-slate-600">
            Add some soaps to your cart.
          </p>
          <Link to="/products" className="btn-primary mt-4 w-fit">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-3">
            {cart.map((item) => (
              <div key={`${item.productId}-${item.sizeGrams || 100}`} className="card p-4">
                <div className="flex gap-4">
                  <div className="h-24 w-32 overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 to-amber-50">
                    {item.product?.imageUrl ? (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          to={`/products/${item.productId}`}
                          className="text-sm font-extrabold text-slate-900 hover:underline"
                        >
                          {item.product?.name || 'Soap'}
                        </Link>
                        <div className="mt-1 text-xs text-slate-600 line-clamp-2">
                          {item.product?.shortDescription}
                        </div>
                        <div className="mt-1 text-xs font-bold text-slate-600">
                          Size: {item.sizeGrams || 100}g
                        </div>
                      </div>
                      <div className="text-sm font-extrabold text-slate-900">
                        {(() => {
                          const v =
                            (item.product?.variants || []).find(
                              (x) => x.sizeGrams === Number(item.sizeGrams || 100),
                            ) || item.variantSnapshot
                          return money((v?.price || 0) * item.qty)
                        })()}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="card flex items-center gap-2 p-2">
                        <button
                          className="btn-ghost"
                          onClick={() =>
                            updateCartQty(item.productId, item.sizeGrams, item.qty - 1)
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <div className="w-10 text-center text-sm font-extrabold text-slate-900">
                          {item.qty}
                        </div>
                        <button
                          className="btn-ghost"
                          onClick={() =>
                            updateCartQty(item.productId, item.sizeGrams, item.qty + 1)
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <button
                        className="btn-ghost"
                        onClick={() => removeFromCart(item.productId, item.sizeGrams)}
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card h-fit p-5 text-left">
            <div className="text-lg font-black text-slate-900">Order summary</div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-bold text-slate-900">{money(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Shipping</span>
                <span className="font-bold text-slate-900">
                  {shipping === 0 ? 'Free' : money(shipping)}
                </span>
              </div>
              <div className="h-px bg-white/70" />
              <div className="flex justify-between text-base">
                <span className="font-extrabold text-slate-900">Total</span>
                <span className="font-black text-slate-900">{money(total)}</span>
              </div>
            </div>

            <button
              className="btn-primary mt-5 w-full"
              onClick={() => navigate('/checkout')}
            >
              Checkout (Cash on Delivery)
            </button>

            <p className="mt-3 text-xs text-slate-600">
              COD means you pay when your order arrives. We’ll confirm your address
              before shipping.
            </p>
          </div>
        </div>
      )}
    </MotionPage>
  )
}

