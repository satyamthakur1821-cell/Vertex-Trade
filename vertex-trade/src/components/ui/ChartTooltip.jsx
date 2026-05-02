import { fmt } from '../../utils/helpers'

export default function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const d = payload[0]?.payload ?? {}

  return (
    <div style={{
      background: 'rgba(8,12,26,0.97)',
      border: '1px solid rgba(99,102,241,0.3)',
      borderRadius: 10,
      padding: '10px 14px',
      backdropFilter: 'blur(16px)',
      boxShadow: '0 8px 32px rgba(0,0,0,0.55)',
    }}>
      <div style={{ color: '#5c6680', fontSize: 10, marginBottom: 5 }}>{label}</div>
      <div className="font-mono" style={{ color: '#00d4aa', fontSize: 16, fontWeight: 700 }}>
        ${fmt(d.price ?? payload[0]?.value)}
      </div>
      {d.volume && (
        <div style={{ color: '#5c6680', fontSize: 10, marginTop: 3 }}>
          Vol: {(d.volume / 1e6).toFixed(2)}M
        </div>
      )}
    </div>
  )
}
