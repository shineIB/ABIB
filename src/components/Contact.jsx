import Section from './Section'
import SectionLabel from './SectionLabel'

export default function Contact() {
  return (
    <Section id="contact">
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'clamp(40px, 6vw, 80px)',
        alignItems: 'start',
      }} className="contact-grid">
        <div>
          <SectionLabel>Contact</SectionLabel>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)',
            fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.02em',
            marginBottom: '20px',
          }}>
            Let's talk.
          </h2>
          <p style={{
            fontSize: '0.95rem', lineHeight: 1.78,
            color: 'var(--color-text-secondary)', fontWeight: 400,
            maxWidth: '440px',
          }}>
            Whether you're a creator looking for representation or a brand exploring
            partnerships in the fitness nutrition space — a conversation is always the
            best place to start.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', paddingTop: '4px' }}>
          {/* Email */}
          <div>
            <span style={{
              display: 'block',
              fontSize: '0.68rem', fontWeight: 600,
              letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'var(--color-text-tertiary)',
              marginBottom: '12px',
            }}>
              Email
            </span>
            <a href="mailto:abdullahi@abdullahiibrahim.com" style={{
              fontSize: 'clamp(1rem, 1.6vw, 1.15rem)',
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
              color: 'var(--color-text)',
              borderBottom: '1px solid var(--color-border)',
              paddingBottom: '4px',
              transition: 'all 0.25s ease',
              display: 'inline-block',
            }}
            onMouseEnter={e => { e.target.style.color = 'var(--color-accent)'; e.target.style.borderColor = 'var(--color-accent)' }}
            onMouseLeave={e => { e.target.style.color = 'var(--color-text)'; e.target.style.borderColor = 'var(--color-border)' }}
            >
              abdullahi@abdullahiibrahim.com
            </a>
          </div>

          {/* Note */}
          <div style={{
            padding: '24px',
            background: 'var(--color-bg-alt)',
            borderLeft: '3px solid var(--color-accent)',
          }}>
            <p style={{
              fontSize: '0.87rem', lineHeight: 1.65,
              color: 'var(--color-text-secondary)', fontWeight: 400,
            }}>
              Include a brief overview of who you are, what you're looking for, and any relevant
              links. Responses are typically sent within two business days.
            </p>
          </div>

          {/* CTA */}
          <a href="mailto:abdullahi@abdullahiibrahim.com" style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
            padding: '15px 34px',
            background: 'var(--color-accent)',
            color: '#fff',
            fontSize: '0.84rem', fontWeight: 500, letterSpacing: '0.03em',
            transition: 'all 0.3s ease',
            alignSelf: 'flex-start',
          }}
          onMouseEnter={e => { e.target.style.background = 'var(--color-accent-hover)'; e.target.style.transform = 'translateY(-1px)' }}
          onMouseLeave={e => { e.target.style.background = 'var(--color-accent)'; e.target.style.transform = 'translateY(0)' }}
          >
            Send an email
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Section>
  )
}
