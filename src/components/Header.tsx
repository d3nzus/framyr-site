import { useState } from 'react'
import { Link } from 'react-router'
import { MARK, NAV_LINKS, REPO } from '../content/site'
import GitHubIcon from './GitHubIcon'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" to="/" aria-label="Framyr home" onClick={closeMenu}>
          <span className="brand-mark">
            <img src={MARK} alt="" />
          </span>
          <span className="brand-name">framyr</span>
        </Link>

        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} onClick={closeMenu}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <a className="ghost-link" href={REPO} target="_blank" rel="noreferrer">
            <GitHubIcon />
            <span>GitHub</span>
          </a>
          <Link className="button button--small" to="/#start" onClick={closeMenu}>
            Get started
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
