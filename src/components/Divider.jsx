export default function Divider() {
  return (
    <div style={{
      maxWidth: 'var(--content-max)',
      margin: '0 auto',
      padding: '0 clamp(24px, 5vw, 48px)',
    }}>
      <div style={{ height: '1px', background: 'var(--color-border)' }} />
    </div>
  )
}
