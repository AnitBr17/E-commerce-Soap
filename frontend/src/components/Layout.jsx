import { Header } from './Header.jsx'
import { Footer } from './Footer.jsx'

export function Layout({ children }) {
  return (
    <div className="min-h-dvh">
      <Header />
      {children}
      <Footer />
    </div>
  )
}

