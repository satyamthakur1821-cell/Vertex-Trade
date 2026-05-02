export default function Toggle({ on, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        width: 44, height: 24, borderRadius: 12, cursor: 'pointer',
        background: on ? '#00d4aa' : 'rgba(255,255,255,0.1)',
        display: 'flex', alignItems: 'center', padding: '0 3px',
        transition: 'background 0.25s',
      }}
    >
      <div
        style={{
          width: 18, height: 18, borderRadius: '50%',
          background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
          transition: 'transform 0.25s',
          transform: on ? 'translateX(20px)' : 'translateX(0)',
        }}
      />
    </div>
  )
}
