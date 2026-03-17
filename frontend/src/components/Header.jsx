import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Heart, LogOut, Search, ShoppingBag, User } from 'lucide-react'
import { useAuth } from '../state/AuthContext.jsx'
import { useShop } from '../state/ShopContext.jsx'

function Pill({ children }) {
  return (
    <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-emerald-600 px-2 py-0.5 text-xs font-bold text-white">
      {children}
    </span>
  )
}

export function Header() {
  const { user, logout } = useAuth()
  const { cart, wishlist, searchQuery, setSearchQuery } = useShop()
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/65 backdrop-blur">
      <div className="container-page grid grid-cols-2 items-center gap-3 py-4 md:grid-cols-[auto,1fr,auto]">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 text-white shadow-sm">
            HS
          </div>
          <div className="text-left">
            <div className="text-sm font-extrabold leading-4 text-slate-900">
              Homemade Herbal Soap
            </div>
            <div className="text-xs text-slate-600">Natural • Handmade • Gentle</div>
          </div>
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          <div className="card flex w-full max-w-xl items-center gap-2 px-3 py-2">
            <Search className="h-4 w-4 text-slate-500" />
            <input
              value={searchQuery}
              onChange={(e) => {
                const next = e.target.value
                setSearchQuery(next)
                const url = `/products?q=${encodeURIComponent(next)}`
                if (location.pathname !== '/products') navigate(url)
                else navigate(url, { replace: true })
              }}
              placeholder="Search soaps: rose, neem, charcoal..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <nav className="hidden items-center gap-6 lg:flex">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-sm font-semibold ${isActive ? 'text-emerald-700' : 'text-slate-700 hover:text-slate-900'}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `text-sm font-semibold ${isActive ? 'text-emerald-700' : 'text-slate-700 hover:text-slate-900'}`
              }
            >
              Shop
            </NavLink>
            <NavLink
              to="/wishlist"
              className={({ isActive }) =>
                `text-sm font-semibold ${isActive ? 'text-emerald-700' : 'text-slate-700 hover:text-slate-900'}`
              }
            >
              Wishlist
            </NavLink>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `text-sm font-semibold ${isActive ? 'text-emerald-700' : 'text-slate-700 hover:text-slate-900'}`
              }
            >
              Cart
            </NavLink>
          </nav>
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            className="btn-ghost"
            onClick={() => navigate('/wishlist')}
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && <Pill>{wishlist.length}</Pill>}
          </button>
          <button
            className="btn-ghost"
            onClick={() => navigate('/cart')}
            aria-label="Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cart.length > 0 && <Pill>{cart.length}</Pill>}
          </button>

          {user ? (
            <>
              <div className="hidden items-center gap-2 rounded-xl bg-white/60 px-3 py-2 text-sm font-semibold text-slate-700 md:flex">
                <User className="h-4 w-4" />
                {user.name}
              </div>
              <button className="btn-ghost" onClick={logout} aria-label="Logout">
                <LogOut className="h-5 w-5" />
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-primary">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}

