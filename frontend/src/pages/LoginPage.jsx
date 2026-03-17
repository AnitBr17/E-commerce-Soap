import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { MotionPage } from '../components/MotionPage.jsx'
import { useAuth } from '../state/AuthContext.jsx'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setErr('')
    setBusy(true)
    try {
      await login({ email, password })
      navigate(from)
    } catch (e2) {
      setErr(e2?.response?.data?.message || 'Login failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <MotionPage>
      <div className="mx-auto max-w-md">
        <div className="text-left">
          <h1 className="text-3xl font-black text-slate-900">Login</h1>
          <p className="mt-2 text-sm text-slate-600">
            Sign in to save your cart, wishlist and place COD orders.
          </p>
        </div>

        <form onSubmit={onSubmit} className="card mt-6 p-6 text-left">
          {err ? (
            <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-semibold text-rose-800">
              {err}
            </div>
          ) : null}
          <label className="text-xs font-bold uppercase tracking-wide text-slate-600">
            Email
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
            className="mt-2 w-full rounded-xl border border-white/60 bg-white/60 px-3 py-2 text-sm outline-none"
            placeholder="you@example.com"
          />

          <label className="mt-4 block text-xs font-bold uppercase tracking-wide text-slate-600">
            Password
          </label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
            className="mt-2 w-full rounded-xl border border-white/60 bg-white/60 px-3 py-2 text-sm outline-none"
            placeholder="••••••••"
          />

          <button disabled={busy} className="btn-primary mt-6 w-full">
            {busy ? 'Signing in…' : 'Login'}
          </button>

          <div className="mt-4 text-center text-sm text-slate-600">
            New here?{' '}
            <Link to="/register" className="font-bold text-emerald-700 hover:underline">
              Create an account
            </Link>
          </div>
        </form>
      </div>
    </MotionPage>
  )
}

