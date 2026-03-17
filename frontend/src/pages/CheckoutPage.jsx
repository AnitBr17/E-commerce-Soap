import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { MotionPage } from '../components/MotionPage.jsx'
import { useAuth } from '../state/AuthContext.jsx'
import { useShop } from '../state/ShopContext.jsx'
import { api } from '../lib/api.js'

function money(n) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0)
}

export function CheckoutPage() {
  const { user } = useAuth()
  const { cart, subtotal, setCart } = useShop()
  const navigate = useNavigate()
  const location = useLocation()

  const shipping = subtotal >= 499 ? 0 : cart.length ? 49 : 0
  const total = subtotal + shipping

  const [name, setName] = useState(user?.name || '')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [pincode, setPincode] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')

  const itemsPayload = useMemo(
    () =>
      cart.map((i) => ({
        productId: i.productId,
        sizeGrams: i.sizeGrams || 100,
        qty: i.qty,
      })),
    [cart],
  )

  async function placeOrder(e) {
    e.preventDefault()
    if (!user) {
      navigate('/login', { state: { from: '/checkout' } })
      return
    }
    setMsg('')
    setBusy(true)
    try {
      const { data } = await api.post('/orders', {
        paymentMethod: 'COD',
        items: itemsPayload,
        shippingAddress: { name, phone, address, city, pincode },
      })
      setCart([])
      setMsg(`Order placed! Order ID: ${data.order._id}`)
      setTimeout(() => navigate('/'), 1200)
    } catch (e2) {
      setMsg(e2?.response?.data?.message || 'Could not place order')
    } finally {
      setBusy(false)
    }
  }

  return (
    <MotionPage>
      <div className="flex items-end justify-between gap-4">
        <div className="text-left">
          <h1 className="text-3xl font-black text-slate-900">Checkout</h1>
          <p className="mt-2 text-sm text-slate-600">
            Payment method: <span className="font-bold">Cash on Delivery</span>
          </p>
        </div>
        <Link to="/cart" className="btn-ghost">
          Back to cart
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="card mt-6 p-8 text-left">
          <div className="text-lg font-extrabold text-slate-900">No items</div>
          <p className="mt-2 text-sm text-slate-600">
            Your cart is empty. Add soaps to checkout.
          </p>
          <Link to="/products" className="btn-primary mt-4 w-fit">
            Shop soaps
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <form onSubmit={placeOrder} className="lg:col-span-2 card p-6 text-left">
            {!user ? (
              <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-900">
                Please login to place your order.{' '}
                <Link
                  to="/login"
                  state={{ from: location.pathname }}
                  className="underline"
                >
                  Login
                </Link>
              </div>
            ) : null}

            {msg ? (
              <div className="mb-4 rounded-xl border border-white/60 bg-white/60 p-3 text-sm font-semibold text-slate-800">
                {msg}
              </div>
            ) : null}

            <div className="text-sm font-black text-slate-900">Delivery details</div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Full name
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="mt-2 w-full rounded-xl border border-white/60 bg-white/60 px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Phone
                </label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="mt-2 w-full rounded-xl border border-white/60 bg-white/60 px-3 py-2 text-sm outline-none"
                  placeholder="10-digit mobile"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Address
                </label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  rows={3}
                  className="mt-2 w-full resize-none rounded-xl border border-white/60 bg-white/60 px-3 py-2 text-sm outline-none"
                  placeholder="House no, street, area..."
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  City
                </label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                  className="mt-2 w-full rounded-xl border border-white/60 bg-white/60 px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Pincode
                </label>
                <input
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  required
                  className="mt-2 w-full rounded-xl border border-white/60 bg-white/60 px-3 py-2 text-sm outline-none"
                />
              </div>
            </div>

            <button disabled={busy || !user} className="btn-primary mt-6 w-full">
              {busy ? 'Placing order…' : 'Place order (COD)'}
            </button>
            <p className="mt-3 text-xs text-slate-600">
              No online payment in this demo — COD order will be stored in MongoDB.
            </p>
          </form>

          <div className="card h-fit p-6 text-left">
            <div className="text-sm font-black text-slate-900">Summary</div>
            <div className="mt-4 space-y-2 text-sm">
              {cart.map((i) => (
                <div key={`${i.productId}-${i.sizeGrams || 100}`} className="flex justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-slate-800">
                      {i.product?.name}
                    </div>
                    <div className="text-xs text-slate-600">
                      {i.sizeGrams || 100}g • Qty: {i.qty}
                    </div>
                  </div>
                  <div className="font-bold text-slate-900">
                    {(() => {
                      const v =
                        (i.product?.variants || []).find(
                          (x) => x.sizeGrams === Number(i.sizeGrams || 100),
                        ) || i.variantSnapshot
                      return money((v?.price || 0) * i.qty)
                    })()}
                  </div>
                </div>
              ))}
              <div className="h-px bg-white/70" />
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
              <div className="flex justify-between text-base">
                <span className="font-extrabold text-slate-900">Total</span>
                <span className="font-black text-slate-900">{money(total)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </MotionPage>
  )
}

