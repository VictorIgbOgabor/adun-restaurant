import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    padding: '0 2.5rem',
    height: scrolled ? '64px' : '80px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    transition: 'all 0.4s ease',
    background: scrolled ? 'rgba(253,250,245,0.95)' : isHome ? 'transparent' : 'rgba(253,250,245,0.95)',
    backdropFilter: scrolled ? 'blur(12px)' : 'none',
    borderBottom: scrolled ? '0.5px solid rgba(201,168,76,0.2)' : 'none',
  }

  const logoStyle = {
    fontFamily: 'var(--font-display)',
    fontSize: scrolled ? '1.6rem' : '2rem',
    fontWeight: 400,
    letterSpacing: '0.05em',
    color: isHome && !scrolled ? '#F5F0E8' : 'var(--clay)',
    transition: 'all 0.4s ease',
  }

  const linkStyle = (path) => ({
    fontFamily: 'var(--font-body)',
    fontSize: '0.72rem',
    fontWeight: 400,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    color: isHome && !scrolled ? 'rgba(245,240,232,0.85)' : location.pathname === path ? 'var(--rust)' : 'var(--muted)',
    transition: 'color 0.3s ease',
    padding: '4px 0',
    borderBottom: location.pathname === path ? '1px solid var(--rust)' : '1px solid transparent',
  })

  const reserveStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: '0.72rem',
    fontWeight: 400,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    background: 'var(--rust)',
    color: '#fff',
    padding: '10px 20px',
    transition: 'background 0.3s ease',
  }

  return (
    <>
      <nav style={navStyle}>
        <Link to="/" style={logoStyle}>Àdùn</Link>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }} className="desktop-nav">
          <Link to="/" style={linkStyle('/')}>Home</Link>
          <Link to="/menu" style={linkStyle('/menu')}>Menu</Link>
          <Link to="/about" style={linkStyle('/about')}>Our Story</Link>
          <Link to="/reservations" style={reserveStyle}>Reserve</Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: 'none', flexDirection: 'column', gap: '5px', padding: '4px' }}
          className="hamburger"
          aria-label="Menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', width: '24px', height: '1.5px',
              background: isHome && !scrolled ? '#F5F0E8' : 'var(--clay)',
              transition: 'all 0.3s ease',
              transform: menuOpen && i === 0 ? 'rotate(45deg) translate(4px, 4px)' :
                         menuOpen && i === 2 ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
              opacity: menuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99,
        background: 'var(--clay)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: '2.5rem',
        transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.4s cubic-bezier(0.76, 0, 0.24, 1)',
      }}>
        {[['/', 'Home'], ['/menu', 'Menu'], ['/about', 'Our Story'], ['/reservations', 'Reserve a Table']].map(([path, label]) => (
          <Link key={path} to={path} style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.5rem', fontWeight: 300, color: '#F5F0E8',
            letterSpacing: '0.05em', fontStyle: 'italic',
          }}>{label}</Link>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </>
  )
}
