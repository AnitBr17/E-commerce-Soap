import { Header } from './Header.jsx'
import { Footer } from './Footer.jsx'
import { TopCouponBar } from './TopCouponBar.jsx'

export function Layout({ children }) {
  return (
    <div className="min-h-dvh">
      <TopCouponBar />
      <Header />
      {children}
      <Footer />
    </div>
  )
}

