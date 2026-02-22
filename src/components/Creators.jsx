import Section from './Section'
import SectionLabel from './SectionLabel'

const creatorTypes = [
  {
    label: 'Meal prep educators',
    desc: 'Creators who teach practical, repeatable meal preparation systems. Their audiences trust them for weekly planning, budget-friendly strategies, and structured approaches to nutrition.',
    color: 'var(--color-accent-muted)',
  },
  {
    label: 'High-protein recipe creators',
    desc: 'Content creators focused on macro-conscious cooking. They develop recipes that balance taste with nutritional precision, serving audiences with specific fitness goals.',
    color: 'var(--color-accent-subtle)',
  },
  {
    label: 'Fitness nutrition specialists',
    desc: 'Voices at the intersection of training and eating. These creators connect exercise programming with nutritional strategy, bringing credibility and depth to every partnership.',
    color: 'var(--color-accent-muted)',
  },
]

export default function Creators() {
  return (
    <Section id="creators">
      <SectionLabel>Creators</SectionLabel>

      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)',
        fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.02em',
        maxWidth: '600px', marginBottom: '20px',
      }}>
        Representing creators who earn trust through expertise.
      </h2>

      <p style={{
        fontSize: '0.95rem', lineHeight: 1.78,
        color: 'var(--color-text-secondary)', fontWeight: 400,
        maxWidth: '540px', marginBottom: '56px',
      }}>
        The creators on this roster are selected for depth of knowledge, consistency,
        and the trust they've built within the fitness nutrition community.
      </p>

      {/* Creator type cards with images */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '2px',
        background: 'var(--color-border)',
      }} className="creators-grid">
        {creatorTypes.map((type, i) => (
          <div key={type.label} style={{
            background: 'var(--color-surface)',
            overflow: 'hidden',
          }}>
            {/* Color accent bar */}
            <div style={{
              height: '6px',
              background: i === 1
                ? 'linear-gradient(to right, var(--color-accent), var(--color-accent-hover))'
                : `linear-gradient(to right, var(--color-accent), transparent)`,
              opacity: i === 1 ? 0.8 : 0.4,
            }} />

            {/* Text */}
            <div style={{ padding: 'clamp(28px, 3vw, 36px)' }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.82rem', fontWeight: 500, fontStyle: 'italic',
                color: 'var(--color-accent)',
                display: 'block', marginBottom: '14px',
              }}>
                0{i + 1}
              </span>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.1rem', fontWeight: 600,
                marginBottom: '12px',
              }}>
                {type.label}
              </h3>
              <p style={{
                fontSize: '0.86rem', lineHeight: 1.65,
                color: 'var(--color-text-secondary)', fontWeight: 400,
              }}>
                {type.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Aside */}
      <div style={{
        maxWidth: '540px', marginTop: '40px',
        padding: '20px 0', borderTop: '1px solid var(--color-border)',
      }}>
        <p style={{
          fontSize: '0.88rem', lineHeight: 1.65,
          color: 'var(--color-text-tertiary)', fontWeight: 400,
          fontStyle: 'italic',
        }}>
          If you're a creator working in fitness meal prep or high-protein cooking and looking
          for representation, reach out. The roster is intentionally small, but always open to
          the right conversation.
        </p>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .creators-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Section>
  )
}
