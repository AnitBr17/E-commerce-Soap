import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../lib/api.js'
import { useAuth } from './AuthContext.jsx'

const ShopContext = createContext(null)

function readJson(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

export function ShopProvider({ children }) {
  const { token } = useAuth()
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState(() => readJson('cart', []))
  const [wishlist, setWishlist] = useState(() => readJson('wishlist', []))
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  useEffect(() => {
    async function loadProducts() {
      const { data } = await api.get('/products')
      setProducts(data.products)
    }
    loadProducts()
  }, [])

  async function refreshRemoteState() {
    if (!token) return
    const [c, w] = await Promise.all([api.get('/cart'), api.get('/wishlist')])
    setCart(c.data.items)
    setWishlist(w.data.items)
  }

  useEffect(() => {
    refreshRemoteState().catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  function getVariant(product, sizeGrams) {
    const size = Number(sizeGrams || 100)
    const v = (product?.variants || []).find((x) => x.sizeGrams === size)
    return v || (product?.variants || [])[0] || { sizeGrams: size, mrp: 0, price: 0 }
  }

  async function addToCart(product, qty = 1, sizeGrams = 100) {
    const size = Number(sizeGrams || 100)
    const variant = getVariant(product, size)
    const next = [...cart]
    const idx = next.findIndex(
      (i) => i.productId === product._id && Number(i.sizeGrams || 100) === size,
    )
    if (idx >= 0) next[idx] = { ...next[idx], qty: next[idx].qty + qty }
    else
      next.push({
        productId: product._id,
        sizeGrams: size,
        qty,
        productSnapshot: product,
        variantSnapshot: variant,
      })
    setCart(next)
    if (token) await api.post('/cart/add', { productId: product._id, qty, sizeGrams: size })
  }

  async function updateCartQty(productId, sizeGrams, qty) {
    const size = Number(sizeGrams || 100)
    const next = cart
      .map((i) =>
        i.productId === productId && Number(i.sizeGrams || 100) === size ? { ...i, qty } : i,
      )
      .filter((i) => i.qty > 0)
    setCart(next)
    if (token) await api.post('/cart/set', { productId, sizeGrams: size, qty })
  }

  async function removeFromCart(productId, sizeGrams) {
    const size = Number(sizeGrams || 100)
    setCart(cart.filter((i) => !(i.productId === productId && Number(i.sizeGrams || 100) === size)))
    if (token) await api.post('/cart/remove', { productId, sizeGrams: size })
  }

  async function toggleWishlist(product) {
    const exists = wishlist.some((i) => i.productId === product._id)
    const next = exists
      ? wishlist.filter((i) => i.productId !== product._id)
      : [...wishlist, { productId: product._id, productSnapshot: product }]
    setWishlist(next)
    if (token) await api.post('/wishlist/toggle', { productId: product._id })
  }

  const cartDetailed = useMemo(() => {
    const map = new Map(products.map((p) => [p._id, p]))
    return cart.map((i) => ({
      ...i,
      product: map.get(i.productId) || i.productSnapshot,
    }))
  }, [cart, products])

  const wishlistDetailed = useMemo(() => {
    const map = new Map(products.map((p) => [p._id, p]))
    return wishlist.map((i) => ({
      ...i,
      product: map.get(i.productId) || i.productSnapshot,
    }))
  }, [wishlist, products])

  const subtotal = useMemo(
    () =>
      cartDetailed.reduce(
        (sum, i) => {
          const p = i.product || i.productSnapshot
          const v =
            (p?.variants || []).find((x) => x.sizeGrams === Number(i.sizeGrams || 100)) ||
            i.variantSnapshot
          return sum + (v?.price || 0) * i.qty
        },
        0,
      ),
    [cartDetailed],
  )

  const value = useMemo(
    () => ({
      products,
      cart: cartDetailed,
      wishlist: wishlistDetailed,
      subtotal,
      searchQuery,
      setSearchQuery,
      addToCart,
      updateCartQty,
      removeFromCart,
      toggleWishlist,
      refreshRemoteState,
      setCart,
    }),
    [products, cartDetailed, wishlistDetailed, subtotal, token, searchQuery],
  )

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used within ShopProvider')
  return ctx
}

