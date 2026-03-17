import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { MotionPage } from '../components/MotionPage.jsx'
import { ProductCard } from '../components/ProductCard.jsx'
import { useShop } from '../state/ShopContext.jsx'

export function ProductsPage() {
  const { products, searchQuery, setSearchQuery } = useShop()
  const [params, setParams] = useSearchParams()
  const [category, setCategory] = useState('All')

  useEffect(() => {
    const q = params.get('q') || ''
    const c = params.get('category') || 'All'
    if (q !== searchQuery) setSearchQuery(q)
    setCategory(c)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  const filtered = useMemo(() => {
    const s = String(searchQuery || '').trim().toLowerCase()
    return products.filter((p) => {
      const okCategory = category === 'All' ? true : p.category === category
      const okSearch = !s
        ? true
        : `${p.name} ${p.shortDescription} ${p.category}`.toLowerCase().includes(s)
      return okCategory && okSearch
    })
  }, [products, searchQuery, category])

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean))
    return ['All', ...Array.from(set)]
  }, [products])

  return (
    <MotionPage>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="text-left">
          <h1 className="text-3xl font-black text-slate-900">Shop</h1>
          <p className="mt-2 text-sm text-slate-600">
            Handmade soaps for different skin needs.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 md:w-[520px] md:flex-row md:justify-end">
          <div className="card w-full p-3 md:w-64">
            <select
              value={category}
              onChange={(e) => {
                const next = e.target.value
                setCategory(next)
                const nextParams = new URLSearchParams(params)
                if (next === 'All') nextParams.delete('category')
                else nextParams.set('category', next)
                setParams(nextParams, { replace: true })
              }}
              className="w-full rounded-xl bg-transparent px-3 py-2 text-sm font-semibold outline-none"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="card w-full p-3 md:w-64">
            <input
              value={searchQuery}
              onChange={(e) => {
                const next = e.target.value
                setSearchQuery(next)
                const nextParams = new URLSearchParams(params)
                if (!next) nextParams.delete('q')
                else nextParams.set('q', next)
                setParams(nextParams, { replace: true })
              }}
              placeholder="Search soaps (rose, neem, charcoal...)"
              className="w-full rounded-xl bg-transparent px-3 py-2 text-sm outline-none placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </MotionPage>
  )
}

