import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Footer from '../blocks/Footer'
import Header from '../components/Header'

function useRouteScroll() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
}

function SiteLayout() {
  useRouteScroll()

  return (
    <div className="page">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default SiteLayout
