import Section from './Section'
import SectionLabel from './SectionLabel'

const steps = [
  { step: '01', title: 'Initial conversation', text: 'A short call or exchange to understand goals, audience, and what a good partnership looks like for you.' },
  { step: '02', title: 'Alignment & matching', text: 'Identifying the right creators or brands based on niche fit, audience overlap, and shared values.' },
  { step: '03', title: 'Terms & structure', text: 'Clear deal terms, deliverables, timelines, and expectations — agreed before any content begins.' },
  { step: '04', title: 'Execution & delivery', text: 'Campaign coordination from start to finish, with quality and communication maintained throughout.' },
]

export default function Process() {
  return (
    <Section id="process" dark>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'clamp(40px, 6vw, 80px)',
        alignItems: 'start',
      }} className="process-layout">
        {/* Left heading */}
        <div>
          <SectionLabel dark>Process</SectionLabel>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)',
            fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.02em',
            marginBottom: '20px',
          }}>
            Clear from first conversation to final delivery.
          </h2>
          <p style={{
            fontSize: '0.93rem', lineHeight: 1.75,
            color: 'var(--color-dark-text-secondary)', fontWeight: 400,
            maxWidth: '420px',
          }}>
            No unnecessary complexity. Every engagement follows the same structured, transparent process.
          </p>

          {/* Accent element */}
          <div style={{
            marginTop: '40px',
            padding: '32px',
            border: '1px solid rgba(255,255,255,0.06)',
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute', top: 0, left: 0,
              width: '30%', height: '2px',
              background: 'var(--color-accent)',
            }} />
            <p style={{
              fontSize: '0.85rem', lineHeight: 1.65,
              color: 'var(--color-dark-text-secondary)', fontWeight: 400,
              fontStyle: 'italic',
            }}>
              Every step is designed for clarity, so both creators and brands know exactly 
              where things stand at all times.
            </p>
          </div>
        </div>

        {/* Right — steps */}
        <div>
          {steps.map((item, i) => (
            <div key={item.step} style={{
              padding: 'clamp(24px, 2.5vw, 32px) 0',
              borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              display: 'grid',
              gridTemplateColumns: '44px 1fr',
              gap: '16px',
              alignItems: 'start',
            }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.85rem', fontWeight: 500, fontStyle: 'italic',
                color: 'var(--color-accent-hover)',
                marginTop: '2px',
              }}>
                {item.step}
              </span>
              <div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.05rem', fontWeight: 600,
                  marginBottom: '8px',
                }}>
                  {item.title}
                </h3>
                <p style={{
                  fontSize: '0.87rem', lineHeight: 1.65,
                  color: 'var(--color-dark-text-secondary)', fontWeight: 400,
                }}>
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .process-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Section>
  )
}
