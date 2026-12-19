import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '../data/site'
import { LogoMark } from './Logo'
import { useScrolled } from '../hooks/useInView'

export default function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(60)
  const { pathname } = useLocation()
  const overHero = pathname === '/'

  // Close mobile menu on route change
  useEffect(() => setOpen(false), [pathname])

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`${scrolled ? 'scrolled' : ''}${overHero ? ' over-hero' : ''}${open ? ' menu-open' : ''}`}
    >
      <div className="wrap">
        <nav>
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <span className="mark">
              <LogoMark />
            </span>
            <span>
              Insight Bridge Partners
              <small>Decades of specialist expertise</small>
            </span>
          </Link>

          <div className={`menu${open ? ' open' : ''}`}>
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {l.label}
              </NavLink>
            ))}
            <NavLink to="/contact" className="nav-cta">
              <span>Get in touch</span>
            </NavLink>
          </div>

          <button
            className="burger"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </div>
      {open && <div className="menu-overlay open" onClick={() => setOpen(false)} />}
    </header>
  )
}
