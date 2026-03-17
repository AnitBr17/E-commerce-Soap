export function Footer() {
  return (
    <footer className="border-t border-white/60 bg-white/60">
      <div className="container-page grid gap-6 py-10 md:grid-cols-3">
        <div>
          <div className="text-sm font-extrabold text-slate-900">
            Homemade Herbal Soap
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Small-batch soaps with rose, sandalwood + turmeric, neem + aloe vera,
            charcoal and more.
          </p>
        </div>
        <div>
          <div className="text-sm font-bold text-slate-900">Support</div>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Cash on Delivery available</li>
            <li>Returns within 7 days (unused)</li>
            <li>Shipping: 2–5 business days</li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-bold text-slate-900">Contact</div>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>WhatsApp/Phone: +91-XXXXXXXXXX</li>
            <li>Email: support@example.com</li>
            <li>Made in India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/60 py-4 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} Homemade Herbal Soap. All rights reserved.
      </div>
    </footer>
  )
}

