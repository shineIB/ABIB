import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Creators', href: '#creators' },
  { label: 'Brands', href: '#brands' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? '14px 0' : '22px 0',
        background: scrolled ? 'rgba(247, 246, 243, 0.93)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--color-border-light)' : '1px solid transparent',
        transition: 'all 0.4s var(--ease-out)',
      }}>
        <div style={{
          maxWidth: 'var(--content-max)',
          margin: '0 auto',
          padding: '0 clamp(24px, 5vw, 48px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <a href="#" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.1rem, 1.8vw, 1.3rem)',
            fontWeight: 600,
            color: 'var(--color-charcoal)',
            letterSpacing: '-0.01em',
          }}>
            Abdullahi Ibrahim
          </a>

          <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="desktop-nav">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} style={{
                fontSize: '0.8rem',
                fontWeight: 500,
                color: 'var(--color-text-secondary)',
                letterSpacing: '0.02em',
                transition: 'color 0.25s ease',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--color-text)'}
              onMouseLeave={e => e.target.style.color = 'var(--color-text-secondary)'}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" style={{
              fontSize: '0.78rem',
              fontWeight: 500,
              padding: '9px 22px',
              background: 'var(--color-charcoal)',
              color: '#fff',
              letterSpacing: '0.03em',
              transition: 'background 0.3s ease',
            }}
            onMouseEnter={e => e.target.style.background = 'var(--color-accent)'}
            onMouseLeave={e => e.target.style.background = 'var(--color-charcoal)'}
            >
              Get in touch
            </a>
          </nav>

          <button
            className="mobile-nav-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            style={{ display: 'none', flexDirection: 'column', gap: '5px', padding: '4px', zIndex: 101 }}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: 'block', width: '22px', height: '1.5px',
                background: 'var(--color-charcoal)',
                transition: 'all 0.3s ease',
                transform: mobileOpen
                  ? i === 0 ? 'rotate(45deg) translateY(6.5px)'
                  : i === 2 ? 'rotate(-45deg) translateY(-6.5px)' : 'scaleX(0)'
                  : 'none',
                opacity: mobileOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 99,
        background: 'rgba(247, 246, 243, 0.98)',
        backdropFilter: 'blur(24px)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '28px',
        opacity: mobileOpen ? 1 : 0,
        pointerEvents: mobileOpen ? 'auto' : 'none',
        transition: 'opacity 0.35s var(--ease-out)',
      }}>
        {navLinks.map((link, i) => (
          <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
            style={{
              fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 500,
              color: 'var(--color-text)',
              opacity: mobileOpen ? 1 : 0,
              transform: mobileOpen ? 'translateY(0)' : 'translateY(12px)',
              transition: `all 0.4s var(--ease-out) ${i * 0.06}s`,
            }}>
            {link.label}
          </a>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav-toggle { display: flex !important; }
        }
      `}</style>
    </>
  )
}
