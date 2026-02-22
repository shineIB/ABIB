import Section from './Section'
import SectionLabel from './SectionLabel'

const benefits = [
  'Access to a curated roster of vetted fitness nutrition creators',
  'Audience and engagement data to inform selection',
  'End-to-end coordination from brief to delivery',
  'Rate transparency and structured deal terms',
  'Ongoing relationship management for multi-campaign partnerships',
]

export default function Brands() {
  return (
    <Section id="brands">
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'clamp(40px, 6vw, 80px)',
        alignItems: 'start',
      }} className="brands-grid">
        {/* Left */}
        <div>
          <SectionLabel>For brands</SectionLabel>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)',
            fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.02em',
            marginBottom: '28px',
          }}>
            Access creators your audience already trusts.
          </h2>

          <p style={{
            fontSize: '0.95rem', lineHeight: 1.78,
            color: 'var(--color-text-secondary)', fontWeight: 400,
            marginBottom: '18px',
          }}>
            If your brand operates in nutrition, supplements, health food, kitchen products, or
            fitness-adjacent categories, the creators on this roster speak directly to your customer.
            Their audiences follow them for practical, trustworthy guidance — and they engage at
            rates that reflect real attention.
          </p>
          <p style={{
            fontSize: '0.95rem', lineHeight: 1.78,
            color: 'var(--color-text-secondary)', fontWeight: 400,
          }}>
            Every brand partnership begins with understanding. Before discussing formats or deliverables,
            the first step is always alignment: is this the right creator for this brand?
          </p>
        </div>

        {/* Right — benefits card */}
        <div style={{
          background: 'var(--color-slate)',
          padding: 'clamp(32px, 4vw, 48px)',
          color: 'var(--color-dark-text)',
        }}>
          <h3 style={{
            fontSize: '0.68rem', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'var(--color-dark-text-secondary)',
            marginBottom: '32px',
          }}>
            What working together looks like
          </h3>

          {benefits.map((item, i) => (
            <div key={i} style={{
              display: 'flex', gap: '16px', alignItems: 'flex-start',
              padding: '18px 0',
              borderBottom: i < benefits.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
            }}>
              <span style={{
                width: '18px', height: '18px', flexShrink: 0,
                borderRadius: '50%',
                background: 'var(--color-accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginTop: '2px',
              }}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2.5 2.5L8 3" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span style={{
                fontSize: '0.9rem', lineHeight: 1.6,
                color: 'rgba(255,255,255,0.7)', fontWeight: 400,
              }}>
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .brands-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Section>
  )
}
