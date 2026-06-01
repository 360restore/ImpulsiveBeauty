import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Header.css'

const NAV = [
  { to: '/',         label: 'Home'     },
  { to: '/about',    label: 'About'    },
  { to: '/services', label: 'Services' },
  { to: '/gallery',  label: 'Gallery'  },
  { to: '/training', label: 'Training' },
]

export default function Header() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const transparent = isHome && !scrolled

  return (
    <>
      <header className={`hdr ${scrolled ? 'hdr--scrolled' : ''} ${transparent ? 'hdr--transparent' : ''}`}>
        <div className="hdr__inner container">

          {/* Logo */}
          <Link to="/" className="hdr__logo">
            <img src="/images/icon.jpg" alt="Impulsive Beauty logo" />
            <span className="hdr__logo-text">
              <strong>Impulsive</strong>
              <em>Beauty</em>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hdr__nav" aria-label="Main navigation">
            {NAV.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `hdr__link ${isActive ? 'hdr__link--active' : ''}`}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* CTA */}
          <Link to="/booking" className="btn btn-primary hdr__cta">
            Book Now
          </Link>

          {/* Hamburger */}
          <button
            className={`hdr__burger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div className={`mob-menu ${menuOpen ? 'mob-menu--open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mob-menu__inner">
          <nav className="mob-menu__nav">
            {NAV.map(({ to, label }, i) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className="mob-menu__link"
                style={{ animationDelay: `${i * 0.07 + 0.1}s` }}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <Link
            to="/booking"
            className="btn btn-primary mob-menu__book"
            style={{ animationDelay: '0.45s' }}
          >
            Book Your Appointment
          </Link>
          <p className="mob-menu__url">www.impulsivebeauty.com</p>
        </div>
      </div>
    </>
  )
}
