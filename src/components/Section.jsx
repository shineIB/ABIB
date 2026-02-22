import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Section({ children, className = '', dark = false, id = '' }) {
  const [ref, isVisible] = useScrollReveal(0.08)

  return (
    <section
      ref={ref}
      id={id}
      className={`animate-on-scroll ${isVisible ? 'visible' : ''} ${className}`}
      style={{
        padding: `var(--section-padding) 0`,
        background: dark ? 'var(--color-dark)' : 'transparent',
        color: dark ? 'var(--color-dark-text)' : 'var(--color-text)',
      }}
    >
      <div style={{
        maxWidth: 'var(--content-max)',
        margin: '0 auto',
        padding: '0 clamp(24px, 5vw, 48px)',
      }}>
        {children}
      </div>
    </section>
  )
}
