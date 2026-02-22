import Section from './Section'
import SectionLabel from './SectionLabel'

const services = [
  { title: 'Creator representation', desc: 'Full management of brand relationships on behalf of creators. From inbound inquiries to ongoing partnerships, every detail is handled so creators can focus on content.' },
  { title: 'Brand partnerships', desc: 'Strategic matchmaking between fitness nutrition brands and creators whose audience, values, and content style align with the brand\'s positioning.' },
  { title: 'Campaign coordination', desc: 'End-to-end campaign management including briefing, content review timelines, deliverable tracking, and performance communication.' },
  { title: 'Negotiation & positioning', desc: 'Rate structuring, usage rights, exclusivity terms, and long-term deal frameworks — negotiated with precision and the creator\'s best interest in mind.' },
]

export default function Services() {
  return (
    <Section id="services" dark>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '0.4fr 1fr',
        gap: 'clamp(40px, 6vw, 80px)',
        alignItems: 'start',
      }} className="services-layout">
        {/* Left sticky label */}
        <div style={{ position: 'sticky', top: '120px' }} className="services-label-col">
          <SectionLabel dark>Services</SectionLabel>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.8rem, 3vw, 2.4rem)',
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
          }}>
            Focused expertise across every stage.
          </h2>
          <div style={{
            width: '32px', height: '2px',
            background: 'var(--color-accent)',
            marginTop: '24px',
          }} />
        </div>

        {/* Right — cards */}
        <div>
          {services.map((s, i) => (
            <div
              key={s.title}
              style={{
                padding: 'clamp(28px, 3vw, 40px) 0',
                borderTop: '1px solid rgba(255,255,255,0.07)',
                display: 'grid',
                gridTemplateColumns: '48px 1fr',
                gap: '20px',
                alignItems: 'start',
                transition: 'background 0.3s ease',
              }}
            >
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem', fontWeight: 500,
                color: 'rgba(255,255,255,0.08)',
                lineHeight: 1,
                marginTop: '2px',
              }}>
                0{i + 1}
              </span>
              <div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem', fontWeight: 600,
                  marginBottom: '10px',
                }}>
                  {s.title}
                </h3>
                <p style={{
                  fontSize: '0.88rem', lineHeight: 1.7,
                  color: 'var(--color-dark-text-secondary)', fontWeight: 400,
                }}>
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .services-layout { grid-template-columns: 1fr !important; }
          .services-label-col { position: static !important; margin-bottom: 16px; }
        }
      `}</style>
    </Section>
  )
}
