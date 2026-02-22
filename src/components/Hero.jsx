import { useEffect, useState } from 'react'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { setTimeout(() => setLoaded(true), 100) }, [])

  const t = (delay) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? 'translateY(0)' : 'translateY(24px)',
    transition: `all 0.8s var(--ease-out) ${delay}s`,
  })

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Abstract dark background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'var(--color-charcoal)',
      }} />

      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(28,30,33,1) 0%, rgba(36,39,45,1) 50%, rgba(61,90,69,0.25) 100%)',
      }} />

      {/* Subtle grain texture */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
        opacity: 0.5,
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: 'var(--content-max)',
        margin: '0 auto',
        padding: '0 clamp(24px, 5vw, 48px)',
        paddingTop: '160px',
        paddingBottom: 'var(--section-padding)',
        width: '100%',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Overline */}
        <div style={t(0.2)}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '12px',
            fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.5)',
          }}>
            <span style={{ width: '36px', height: '1px', background: 'var(--color-accent-hover)', display: 'inline-block' }} />
            Creator Representation
          </span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.6rem, 5.8vw, 4.6rem)',
          fontWeight: 700,
          lineHeight: 1.08,
          letterSpacing: '-0.025em',
          maxWidth: '780px',
          color: '#fff',
          marginTop: '28px',
          ...t(0.35),
        }}>
          Representation for fitness meal prep & high-protein cooking creators.
        </h1>

        {/* Supporting text */}
        <p style={{
          fontSize: 'clamp(0.95rem, 1.4vw, 1.08rem)',
          lineHeight: 1.72,
          color: 'rgba(255,255,255,0.55)',
          maxWidth: '500px',
          marginTop: '28px',
          fontWeight: 300,
          ...t(0.5),
        }}>
          A boutique firm connecting trusted voices in fitness nutrition with brands
          that value authenticity, engagement, and long-term partnership.
        </p>

        {/* CTA row */}
        <div style={{ marginTop: '48px', display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap', ...t(0.65) }}>
          <a href="#contact" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '15px 34px',
            background: 'var(--color-accent)',
            color: '#fff',
            fontSize: '0.84rem', fontWeight: 500, letterSpacing: '0.03em',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={e => { e.target.style.background = 'var(--color-accent-hover)'; e.target.style.transform = 'translateY(-1px)' }}
          onMouseLeave={e => { e.target.style.background = 'var(--color-accent)'; e.target.style.transform = 'translateY(0)' }}
          >
            Start a conversation
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#about" style={{
            fontSize: '0.84rem', fontWeight: 400, color: 'rgba(255,255,255,0.5)',
            borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '2px',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={e => { e.target.style.color = 'rgba(255,255,255,0.8)'; e.target.style.borderColor = 'rgba(255,255,255,0.5)' }}
          onMouseLeave={e => { e.target.style.color = 'rgba(255,255,255,0.5)'; e.target.style.borderColor = 'rgba(255,255,255,0.2)' }}
          >
            Learn more
          </a>
        </div>

        {/* Bottom accent line */}
        <div style={{
          position: 'absolute', bottom: '60px', left: 'clamp(24px, 5vw, 48px)',
          width: '40px', height: '2px',
          background: 'var(--color-accent)',
          opacity: loaded ? 0.6 : 0,
          transition: 'opacity 1s var(--ease-out) 1s',
        }} />
      </div>
    </section>
  )
}
