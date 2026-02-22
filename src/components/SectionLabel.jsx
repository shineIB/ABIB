export default function SectionLabel({ children, dark = false }) {
  return (
    <span style={{
      display: 'inline-block',
      fontFamily: 'var(--font-body)',
      fontSize: '0.68rem',
      fontWeight: 600,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: dark ? 'var(--color-dark-text-secondary)' : 'var(--color-text-tertiary)',
      marginBottom: '20px',
    }}>
      {children}
    </span>
  )
}
