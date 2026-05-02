import { Plus, X, TrendingUp, TrendingDown, BookMarked } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { fmt, pct, genSpark } from '../utils/helpers'
import Sparkline from '../components/ui/Sparkline'
import Badge from '../components/ui/Badge'

export default function Watchlist({ stocks, watchlist, toggleWatch, onOpenSearch, onSelectStock }) {
  const navigate = useNavigate()
  const watched = stocks.filter(s => watchlist.includes(s.symbol))

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.03em' }}>Watchlist</h1>
          <p style={{ color: '#5c6680', fontSize: 13, marginTop: 4 }}>{watchlist.length} stocks tracked</p>
        </div>
        <button
          onClick={onOpenSearch}
          style={{
            display: 'flex', alignItems: 'center', gap: 7,
            padding: '9px 18px', borderRadius: 12, border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
            color: '#fff', fontSize: 13, fontWeight: 700, fontFamily: "'Syne', sans-serif",
            boxShadow: '0 4px 18px rgba(99,102,241,0.38)',
          }}
        >
          <Plus size={14} /> Add Stock
        </button>
      </div>

      {/* Watched cards grid */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))',
        gap: 14, marginBottom: 24,
      }}>
        {watched.map(s => {
          const up = s.change >= 0
          return (
            <div
              key={s.symbol}
              onClick={() => onSelectStock(s.symbol)}
              style={{
                padding: 20, borderRadius: 16, cursor: 'pointer',
                background: 'rgba(11,15,30,0.9)',
                border: '1px solid rgba(255,255,255,0.065)',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.borderColor = up ? 'rgba(0,212,170,0.3)' : 'rgba(239,68,68,0.3)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.065)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: up ? 'rgba(0,212,170,0.1)' : 'rgba(239,68,68,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, fontWeight: 800, color: up ? '#00d4aa' : '#ef4444',
                  }}>
                    {s.symbol.slice(0, 2)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 14 }}>{s.symbol}</div>
                    <div style={{ fontSize: 11, color: '#5c6680' }}>{s.sector}</div>
                  </div>
                </div>
                <button
                  onClick={e => { e.stopPropagation(); toggleWatch(s.symbol) }}
                  style={{
                    width: 28, height: 28, borderRadius: 8,
                    border: '1px solid rgba(239,68,68,0.2)',
                    background: 'rgba(239,68,68,0.07)',
                    cursor: 'pointer', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', color: '#ef4444',
                  }}
                >
                  <X size={12} />
                </button>
              </div>

              <div className="font-mono" style={{ fontSize: 22, fontWeight: 800, marginTop: 14 }}>
                ${fmt(s.price)}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                <div style={{
                  padding: '3px 9px', borderRadius: 7, fontSize: 11, fontWeight: 700,
                  background: up ? 'rgba(0,212,170,0.1)' : 'rgba(239,68,68,0.1)',
                  color: up ? '#00d4aa' : '#ef4444',
                  display: 'flex', alignItems: 'center', gap: 3,
                }}>
                  {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {pct(s.change)}
                </div>
                <span style={{ fontSize: 10, color: '#5c6680' }}>{s.mktCap}</span>
              </div>
              <div style={{ marginTop: 14 }}>
                <Sparkline data={genSpark(s.price)} up={up} height={40} />
              </div>
            </div>
          )
        })}

        {watchlist.length === 0 && (
          <div style={{ gridColumn: '1/-1', padding: '60px 0', textAlign: 'center' }}>
            <BookMarked size={36} style={{ opacity: 0.15, display: 'block', margin: '0 auto 12px' }} />
            <p style={{ color: '#5c6680', fontSize: 15 }}>Your watchlist is empty.</p>
          </div>
        )}
      </div>

      {/* All stocks table */}
      <div style={{
        padding: 24, borderRadius: 16,
        background: 'rgba(11,15,30,0.9)',
        border: '1px solid rgba(255,255,255,0.065)',
      }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 18 }}>All Stocks</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.065)' }}>
                {['Symbol', 'Company', 'Price', 'Change', 'Mkt Cap', 'Sector', ''].map(h => (
                  <th key={h} style={{ padding: '9px 12px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#5c6680', letterSpacing: '0.07em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stocks.map(s => (
                <tr
                  key={s.symbol}
                  className="tr-hover"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.065)', cursor: 'pointer' }}
                  onClick={() => onSelectStock(s.symbol)}
                >
                  <td style={{ padding: '11px 12px', fontWeight: 800, fontSize: 13 }}>{s.symbol}</td>
                  <td style={{ padding: '11px 12px', fontSize: 12, color: '#5c6680' }}>{s.name}</td>
                  <td className="font-mono" style={{ padding: '11px 12px', fontSize: 12, fontWeight: 600 }}>${fmt(s.price)}</td>
                  <td style={{ padding: '11px 12px' }}>
                    <span className="font-mono" style={{ fontSize: 12, fontWeight: 700, color: s.change >= 0 ? '#00d4aa' : '#ef4444' }}>
                      {pct(s.change)}
                    </span>
                  </td>
                  <td className="font-mono" style={{ padding: '11px 12px', fontSize: 11, color: '#5c6680' }}>{s.mktCap}</td>
                  <td style={{ padding: '11px 12px' }}><Badge label={s.sector} /></td>
                  <td style={{ padding: '11px 12px' }}>
                    <button
                      onClick={e => { e.stopPropagation(); toggleWatch(s.symbol) }}
                      style={{
                        padding: '5px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
                        fontSize: 11, fontWeight: 700, fontFamily: "'Syne', sans-serif",
                        background: watchlist.includes(s.symbol) ? 'rgba(239,68,68,0.1)' : 'rgba(99,102,241,0.1)',
                        color: watchlist.includes(s.symbol) ? '#ef4444' : '#818cf8',
                      }}
                    >
                      {watchlist.includes(s.symbol) ? 'Remove' : '+ Add'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
