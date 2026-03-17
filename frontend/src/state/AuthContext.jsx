import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { api, setAuthToken } from '../lib/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setAuthToken(token)
  }, [token])

  useEffect(() => {
    async function bootstrap() {
      try {
        if (!token) {
          setUser(null)
          return
        }
        const { data } = await api.get('/auth/me')
        setUser(data.user)
      } catch {
        setToken('')
        localStorage.removeItem('token')
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    bootstrap()
  }, [token])

  async function login({ email, password }) {
    const { data } = await api.post('/auth/login', { email, password })
    setToken(data.token)
    localStorage.setItem('token', data.token)
    setUser(data.user)
  }

  async function register({ name, email, password }) {
    const { data } = await api.post('/auth/register', { name, email, password })
    setToken(data.token)
    localStorage.setItem('token', data.token)
    setUser(data.user)
  }

  function logout() {
    setToken('')
    localStorage.removeItem('token')
    setUser(null)
  }

  const value = useMemo(
    () => ({ token, user, loading, login, register, logout }),
    [token, user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

