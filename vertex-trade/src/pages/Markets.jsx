import { useState, useMemo } from 'react'
import { TrendingUp, TrendingDown, Activity, ChevronUp, ChevronDown } from 'lucide-react'
import { fmt, pct, genSpark } from '../utils/helpers'
import { SECTORS } from '../data/mockData'
import Sparkline from '../components/ui/Sparkline'

export default function Markets({ stocks, onSelectStock }) {
  const [tab,     setTab]     = useState('gainers')
  const [sortField, setSortField] = useState('change')
  const [sortDir,   setSortDir]   = useState('desc')

  const gainers = useMemo(() => [...stocks].sort((a, b) => b.change - a.change).slice(0, 6), [stocks])
  const losers  = useMemo(() => [...stocks].sort((a, b) => a.change - b.change).slice(0, 6), [stocks])
  const active  = useMemo(() => [...stocks].sort((a, b) => parseFloat(b.vol) - parseFloat(a.vol)).slice(0, 6), [stocks])
  const tabData = { gainers, losers, active }[tab]

  const handleSort = (key) => {
    if (sortField === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(key); setSortDir('desc') }
  }

  const COLS = [
    { key: null,     label: '#'       },
    { key: 'symbol', label: 'Symbol'  },
    { key: 'name',   label: 'Company' },
    { key: 'price',  label: 'Price'   },
    { key: 'change', label: 'Change'  },
    { key: 'mktCap', label: 'Mkt Cap' },
    { key: 'vol',    label: 'Volume'  },
    { key: null,     label: 'Trend'   },
  ]

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.03em' }}>Market Trends</h1>
        <p style={{ color: '#5c6680', fontSize: 13, marginTop: 4 }}>Live movers & sector performance</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {[
          { id: 'gainers', label: 'Top Gainers',  Icon: TrendingUp  },
          { id: 'losers',  label: 'Top Losers',   Icon: TrendingDown },
          { id: 'active',  label: 'Most Active',  Icon: Activity     },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 7,
              padding: '9px 18px', borderRadius: 12, border: '1px solid',
              cursor: 'pointer', fontSize: 13, fontWeight: 700,
              fontFamily: "'Syne', sans-serif", transition: 'all 0.15s',
              background: tab === t.id ? 'linear-gradient(135deg,#6366f1,#8b5cf6)' : 'rgba(17,23,44,0.8)',
              borderColor: tab === t.id ? 'transparent' : 'rgba(255,255,255,0.065)',
              color: tab === t.id ? '#fff' : '#5c6680',
              boxShadow: tab === t.id ? '0 4px 14px rgba(99,102,241,0.35)' : 'none',
            }}
          >
            <t.Icon size={13} /> {t.label}
          </button>
        ))}
      </div>

      {/* Movers table */}
      <div style={{
        borderRadius: 16, background: 'rgba(11,15,30,0.9)',
        border: '1px solid rgba(255,255,255,0.065)',
        overflow: 'hidden', marginBottom: 20,
      }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(99,102,241,0.04)', borderBottom: '1px solid rgba(255,255,255,0.065)' }}>
                {COLS.map((col, i) => (
                  <th
                    key={i}
                    onClick={() => col.key && handleSort(col.key)}
                    style={{
                      padding: '13px 16px', textAlign: 'left', fontSize: 10,
                      fontWeight: 700, color: '#5c6680', letterSpacing: '0.07em',
                      cursor: col.key ? 'pointer' : 'default',
                      userSelect: 'none', whiteSpace: 'nowrap',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      {col.label}
                      {sortField === col.key && (
                        sortDir === 'asc' ? <ChevronUp size={10} /> : <ChevronDown size={10} />
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tabData.map((s, idx) => {
                const up = s.change >= 0
                return (
                  <tr
                    key={s.symbol}
                    className="tr-hover"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.065)', cursor: 'pointer' }}
                    onClick={() => onSelectStock(s.symbol)}
                  >
                    <td style={{ padding: '14px 16px', color: '#5c6680', fontSize: 12, fontWeight: 700 }}>{idx + 1}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: 9, flexShrink: 0,
                          background: up ? 'rgba(0,212,170,0.1)' : 'rgba(239,68,68,0.1)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 11, fontWeight: 800, color: up ? '#00d4aa' : '#ef4444',
                        }}>
                          {s.symbol.slice(0, 2)}
                        </div>
                        <span style={{ fontWeight: 800, fontSize: 13 }}>{s.symbol}</span>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: 12, color: '#5c6680' }}>{s.name}</td>
                    <td className="font-mono" style={{ padding: '14px 16px', fontSize: 13, fontWeight: 700 }}>${fmt(s.price)}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 4,
                        padding: '4px 10px', borderRadius: 8, fontWeight: 700, fontSize: 12,
                        background: up ? 'rgba(0,212,170,0.1)' : 'rgba(239,68,68,0.1)',
                        color: up ? '#00d4aa' : '#ef4444',
                      }}>
                        {up ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                        {pct(s.change)}
                      </div>
                    </td>
                    <td className="font-mono" style={{ padding: '14px 16px', fontSize: 11, color: '#5c6680' }}>{s.mktCap}</td>
                    <td className="font-mono" style={{ padding: '14px 16px', fontSize: 11, color: '#5c6680' }}>{s.vol}</td>
                    <td style={{ padding: '14px 16px', width: 80 }}>
                      <Sparkline data={genSpark(s.price)} up={up} height={32} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sector heatmap */}
      <div style={{
        padding: 24, borderRadius: 16,
        background: 'rgba(11,15,30,0.9)',
        border: '1px solid rgba(255,255,255,0.065)',
      }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Sector Heatmap</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(125px,1fr))', gap: 10 }}>
          {SECTORS.map(sec => {
            const up = sec.change >= 0
            const intensity = Math.min(Math.abs(sec.change) * 0.04, 0.22)
            return (
              <div
                key={sec.name}
                style={{
                  padding: '14px 16px', borderRadius: 12, cursor: 'pointer',
                  background: up
                    ? `rgba(0,212,170,${0.07 + intensity})`
                    : `rgba(239,68,68,${0.07 + intensity})`,
                  border: `1px solid ${up ? 'rgba(0,212,170,0.2)' : 'rgba(239,68,68,0.2)'}`,
                  transition: 'transform 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>{sec.name}</div>
                <div className="font-mono" style={{ fontSize: 16, fontWeight: 800, color: up ? '#00d4aa' : '#ef4444' }}>
                  {pct(sec.change)}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
