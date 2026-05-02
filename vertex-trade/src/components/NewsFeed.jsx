import { NEWS } from '../data/mockData'
import Badge from './ui/Badge'

export default function NewsFeed() {
  return (
    <div style={{
      padding: 20, borderRadius: 16,
      background: 'rgba(11,15,30,0.9)',
      border: '1px solid rgba(255,255,255,0.065)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700 }}>Market News</h3>
        <Badge label="LIVE" color="#00d4aa" />
      </div>

      {NEWS.map((n, i) => (
        <div
          key={i}
          style={{
            padding: '12px 0',
            borderBottom: i < NEWS.length - 1 ? '1px solid rgba(255,255,255,0.065)' : 'none',
            cursor: 'pointer', transition: 'opacity 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 5 }}>
            <Badge label={n.tag} color={n.up ? '#00d4aa' : '#ef4444'} />
            <span style={{ fontSize: 10, color: '#5c6680' }}>{n.t} ago</span>
            <span style={{ marginLeft: 'auto', fontSize: 12 }}>{n.up ? '📈' : '📉'}</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.45 }}>{n.h}</div>
        </div>
      ))}
    </div>
  )
}
