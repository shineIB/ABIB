import Section from './Section'
import SectionLabel from './SectionLabel'

export default function About() {
  return (
    <Section id="about">
      {/* Two-column: text + image */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 0.85fr',
        gap: 'clamp(40px, 6vw, 80px)',
        alignItems: 'center',
      }} className="about-grid">
        <div>
          <SectionLabel>About the firm</SectionLabel>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)',
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            marginBottom: '28px',
          }}>
            A focused approach to creator representation.
          </h2>

          <p style={{
            fontSize: '0.95rem', lineHeight: 1.78,
            color: 'var(--color-text-secondary)', fontWeight: 400,
            marginBottom: '18px',
          }}>
            Abdullahi Ibrahim operates at the intersection of fitness nutrition content and brand
            partnership strategy. This firm was built on a clear conviction: creators who educate
            their audience about meal preparation, macros, and high-protein cooking deserve
            representation that understands the nuances of their work.
          </p>
          <p style={{
            fontSize: '0.95rem', lineHeight: 1.78,
            color: 'var(--color-text-secondary)', fontWeight: 400,
          }}>
            Every partnership is selected with care. The focus is always on alignment — between
            a creator's voice and a brand's values, between audience trust and commercial objectives.
            This is not a volume business. It is a relationship business.
          </p>
        </div>

        {/* Accent block */}
        <div style={{
          position: 'relative',
          background: 'var(--color-accent-muted)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'clamp(40px, 5vw, 64px)',
        }}>
          <div style={{ textAlign: 'center' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 4vw, 3.2rem)',
              fontWeight: 700,
              color: 'var(--color-accent)',
              display: 'block',
              lineHeight: 1,
              letterSpacing: '-0.02em',
            }}>
              AI
            </span>
            <span style={{
              display: 'block', marginTop: '16px',
              fontSize: '0.72rem', fontWeight: 600,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              color: 'var(--color-text-tertiary)',
            }}>
              Est. 2025
            </span>
          </div>
          <div style={{
            position: 'absolute', bottom: 0, right: 0,
            width: '40%', height: '3px',
            background: 'var(--color-accent)',
          }} />
        </div>
      </div>

      {/* Philosophy pillars */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '0',
        marginTop: '72px',
        border: '1px solid var(--color-border)',
      }}>
        {[
          { num: '01', title: 'Niche focus', text: 'Fitness meal prep and high-protein cooking — exclusively.' },
          { num: '02', title: 'Selective roster', text: 'A small number of creators, each represented with full attention.' },
          { num: '03', title: 'Long-term thinking', text: 'Partnerships built for sustained value, not one-off transactions.' },
        ].map((item, i) => (
          <div key={item.num} style={{
            padding: 'clamp(28px, 3vw, 40px)',
            background: i === 1 ? 'var(--color-accent-muted)' : 'var(--color-surface)',
            borderLeft: i > 0 ? '1px solid var(--color-border)' : 'none',
          }} className="pillar-card">
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.9rem', fontWeight: 500, fontStyle: 'italic',
              color: 'var(--color-accent)',
              display: 'block', marginBottom: '16px',
            }}>
              {item.num}
            </span>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.05rem', fontWeight: 600,
              marginBottom: '10px',
            }}>
              {item.title}
            </h3>
            <p style={{
              fontSize: '0.87rem', lineHeight: 1.65,
              color: 'var(--color-text-secondary)', fontWeight: 400,
            }}>
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
          .pillar-card { border-left: none !important; border-top: 1px solid var(--color-border); }
          .pillar-card:first-child { border-top: none; }
        }
      `}</style>
    </Section>
  )
}
