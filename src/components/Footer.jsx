export default function Footer() {
  return (
    <footer style={{
      padding: '40px 0',
      borderTop: '1px solid var(--color-border)',
      background: 'var(--color-bg)',
    }}>
      <div style={{
        maxWidth: 'var(--content-max)',
        margin: '0 auto',
        padding: '0 clamp(24px, 5vw, 48px)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
      }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1rem', fontWeight: 600,
          color: 'var(--color-charcoal)',
        }}>
          Abdullahi Ibrahim
        </span>
        <span style={{
          fontSize: '0.76rem', fontWeight: 400,
          color: 'var(--color-text-tertiary)',
        }}>
          &copy; {new Date().getFullYear()} &middot; Creator representation for the fitness nutrition space
        </span>
      </div>
    </footer>
  )
}
