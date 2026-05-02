export default function Badge({ label, color = '#818cf8' }) {
  return (
    <span
      style={{
        padding: '2px 8px',
        borderRadius: 6,
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: '0.06em',
        color,
        background: `${color}1a`,
        border: `1px solid ${color}30`,
      }}
    >
      {label}
    </span>
  )
}
