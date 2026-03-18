import { Copy, Tag } from 'lucide-react'
import { useState } from 'react'

export function TopCouponBar() {
  const code = 'HERBALSAVE'
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch {
      // ignore
    }
  }

  return (
    <div className="border-b border-white/60 bg-gradient-to-r from-amber-100 via-rose-100 to-emerald-100">
      <div className="container-page flex flex-col items-center justify-between gap-2 py-2 text-center text-xs font-semibold text-slate-800 md:flex-row md:text-left">
        <div className="flex items-center gap-2">
          <Tag className="h-4 w-4 text-rose-700" />
          <span className="font-extrabold text-rose-700">Get 25% Off</span>
          <span className="text-slate-700">Up to ₹200 Off*</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full bg-white/70 px-3 py-1 font-extrabold text-slate-700">
            COUPON CODE
          </span>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-black tracking-wide text-white hover:bg-slate-800"
            aria-label="Copy coupon code"
          >
            {code}
            <Copy className="h-4 w-4" />
          </button>
          <span className="text-[11px] text-slate-600">
            {copied ? 'Copied!' : 'On your first order • T&C apply'}
          </span>
        </div>
      </div>
    </div>
  )
}

