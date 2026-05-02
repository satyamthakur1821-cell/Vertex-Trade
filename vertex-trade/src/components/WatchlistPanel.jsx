import { Plus, BookMarked } from 'lucide-react'
import { fmt, pct } from '../utils/helpers'
import Skeleton from './ui/Skeleton'

export default function WatchlistPanel({ stocks, watchlist, selected, onSelect, onAdd, loading }) {
  const watched = stocks.filter(s => watchlist.includes(s.symbol))

  return (
    <div style={{
      padding: 20, borderRadius: 16, flex: 1,
      background: 'rgba(11,15,30,0.9)',
      border: '1px solid rgba(255,255,255,0.065)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700 }}>Watchlist</h3>
        <button
          onClick={onAdd}
          style={{
            width: 28, height: 28, borderRadius: 8, cursor: 'pointer',
            border: '1px solid rgba(99,102,241,0.25)',
            background: 'rgba(99,102,241,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#818cf8',
          }}
        >
          <Plus size={13} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {loading ? (
          Array(4).fill(0).map((_, i) => (
            <div key={i} style={{ padding: '10px 0' }}>
              <Skeleton height={14} />
              <div style={{ marginTop: 5 }}><Skeleton width="60%" height={11} /></div>
            </div>
          ))
        ) : watched.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: '#5c6680', fontSize: 13 }}>
            <BookMarked size={28} style={{ opacity: 0.2, display: 'block', margin: '0 auto 8px' }} />
            No stocks yet
          </div>
        ) : watched.map(s => {
          const up = s.change >= 0
          const isSelected = s.symbol === selected
          return (
            <div
              key={s.symbol}
              onClick={() => onSelect(s.symbol)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 12px', borderRadius: 10, cursor: 'pointer',
                transition: 'background 0.12s',
                border: `1px solid ${isSelected ? 'rgba(99,102,241,0.2)' : 'transparent'}`,
                background: isSelected ? 'rgba(99,102,241,0.06)' : 'transparent',
              }}
              onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = 'rgba(99,102,241,0.04)' }}
              onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = 'transparent' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                  background: up ? 'rgba(0,212,170,0.1)' : 'rgba(239,68,68,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, fontWeight: 800,
                  color: up ? '#00d4aa' : '#ef4444',
                }}>
                  {s.symbol.slice(0, 2)}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 12 }}>{s.symbol}</div>
                  <div style={{ fontSize: 10, color: '#5c6680' }}>{s.sector}</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="font-mono" style={{ fontSize: 12, fontWeight: 700 }}>${fmt(s.price)}</div>
                <div style={{ fontSize: 10, fontWeight: 700, color: up ? '#00d4aa' : '#ef4444' }}>
                  {pct(s.change)}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
