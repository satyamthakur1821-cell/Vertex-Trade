import { useState, useRef, useEffect } from 'react'
import { Search } from 'lucide-react'
import { fmt, pct } from '../utils/helpers'

const TRENDING = ['AAPL', 'NVDA', 'TSLA', 'BTC', 'META', 'ETH']

export default function SearchOverlay({ stocks, onClose, onSelect, isDark }) {
  const [q, setQ] = useState('')
  const inputRef = useRef(null)

  useEffect(() => { inputRef.current?.focus() }, [])

  const results = q.length > 1
    ? stocks.filter(s =>
        s.symbol.includes(q.toUpperCase()) ||
        s.name.toLowerCase().includes(q.toLowerCase())
      )
    : stocks.slice(0, 7)

  const bgMain  = isDark ? 'rgba(10,14,26,0.98)' : 'rgba(252,253,255,0.98)'
  const divider = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'

  return (
    <div
      className="animate-overlay"
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.7)',
        zIndex: 1000, backdropFilter: 'blur(6px)',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          position: 'absolute', top: '12%', left: '50%',
          transform: 'translateX(-50%)', width: 'min(560px,92vw)',
          background: bgMain,
          border: '1px solid rgba(99,102,241,0.3)',
          borderRadius: 18,
          boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
          overflow: 'hidden',
        }}
      >
        {/* Input */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '14px 20px', borderBottom: `1px solid ${divider}`,
        }}>
          <Search size={16} color="#5c6680" />
          <input
            ref={inputRef}
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search stocks, indices, crypto…"
            style={{
              flex: 1, background: 'none', border: 'none', outline: 'none',
              color: isDark ? '#e8eaf6' : '#1a1d2e',
              fontSize: 15, fontFamily: "'Syne', sans-serif",
            }}
          />
          <kbd style={{
            padding: '2px 7px', borderRadius: 6, fontSize: 10, fontWeight: 700,
            background: 'rgba(255,255,255,0.06)', color: '#5c6680',
            border: '1px solid rgba(255,255,255,0.1)',
          }}>
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div style={{ maxHeight: 380, overflowY: 'auto' }}>
          {q.length > 1 && results.length === 0 && (
            <div style={{ padding: 32, textAlign: 'center', color: '#5c6680', fontSize: 14 }}>
              No results for <b style={{ color: '#818cf8' }}>"{q}"</b>
            </div>
          )}

          {(q.length < 2 ? stocks.slice(0, 7) : results).map(s => (
            <div
              key={s.symbol}
              onClick={() => onSelect(s.symbol)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '13px 20px', cursor: 'pointer', transition: 'background 0.12s',
                borderBottom: `1px solid ${divider}`,
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,102,241,0.07)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10,
                  background: s.change >= 0 ? 'rgba(0,212,170,0.1)' : 'rgba(239,68,68,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 800,
                  color: s.change >= 0 ? '#00d4aa' : '#ef4444',
                }}>
                  {s.symbol.slice(0, 2)}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{s.symbol}</div>
                  <div style={{ fontSize: 11, color: '#5c6680' }}>{s.name}</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="font-mono" style={{ fontWeight: 600, fontSize: 14 }}>
                  ${fmt(s.price)}
                </div>
                <div style={{ fontSize: 11, fontWeight: 700, marginTop: 2, color: s.change >= 0 ? '#00d4aa' : '#ef4444' }}>
                  {pct(s.change)}
                </div>
              </div>
            </div>
          ))}

          {/* Trending chips */}
          {q.length < 2 && (
            <div style={{ padding: '10px 20px 16px', borderTop: `1px solid ${divider}` }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#5c6680', letterSpacing: '0.1em', marginBottom: 8 }}>
                TRENDING
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {TRENDING.map(sym => (
                  <span
                    key={sym}
                    onClick={() => onSelect(sym)}
                    style={{
                      padding: '5px 12px', borderRadius: 20, fontSize: 12,
                      fontWeight: 700, cursor: 'pointer',
                      background: 'rgba(99,102,241,0.1)', color: '#818cf8',
                      border: '1px solid rgba(99,102,241,0.2)',
                    }}
                  >
                    {sym}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
