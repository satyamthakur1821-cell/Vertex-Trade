import { fmt, pct } from '../utils/helpers'
import { PORTFOLIO_HOLDINGS, PORTFOLIO_COLORS } from '../data/mockData'

export default function Portfolio({ stocks }) {
  const holdings = PORTFOLIO_HOLDINGS.map((h, i) => {
    const s = stocks.find(x => x.symbol === h.symbol) || {}
    const curVal = (s.price || 0) * h.shares
    const cost   = h.avgCost * h.shares
    const profit = curVal - cost
    const profitPct = cost > 0 ? (profit / cost) * 100 : 0
    return { ...h, ...s, curVal, cost, profit, profitPct, color: PORTFOLIO_COLORS[i] }
  })

  const totVal  = holdings.reduce((a, h) => a + h.curVal, 0)
  const totCost = holdings.reduce((a, h) => a + h.cost,   0)
  const totPnl  = totVal - totCost
  const totPct  = totCost > 0 ? (totPnl / totCost) * 100 : 0

  // Build conic gradient for donut
  let acc = 0
  const donutSegs = holdings.map(h => {
    const share = (h.curVal / totVal) * 100
    const start = acc; acc += share
    return { ...h, share, start }
  })
  const conicGrad = donutSegs
    .map(s => `${s.color} ${s.start.toFixed(1)}% ${(s.start + s.share).toFixed(1)}%`)
    .join(', ')

  const summaryCards = [
    { l: 'Total Value',   v: `$${fmt(totVal)}`,  sub: 'Current worth',   col: '#818cf8' },
    { l: 'Total Invested',v: `$${fmt(totCost)}`, sub: 'Capital deployed', col: '#5c6680' },
    { l: 'Total P&L',     v: `${totPnl >= 0 ? '+' : ''}$${fmt(Math.abs(totPnl))}`, sub: pct(totPct), col: totPnl >= 0 ? '#00d4aa' : '#ef4444' },
    { l: 'Day Change',    v: '+$1,284.50',        sub: '+0.82% today',    col: '#00d4aa' },
  ]

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.03em' }}>Portfolio</h1>
        <p style={{ color: '#5c6680', fontSize: 13, marginTop: 4 }}>Holdings & performance</p>
      </div>

      {/* Summary KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(165px,1fr))', gap: 14, marginBottom: 22 }}>
        {summaryCards.map(card => (
          <div key={card.l} style={{
            padding: 20, borderRadius: 16,
            background: 'rgba(11,15,30,0.9)',
            border: '1px solid rgba(255,255,255,0.065)',
          }}>
            <div style={{ fontSize: 10, color: '#5c6680', fontWeight: 700, letterSpacing: '0.08em', marginBottom: 8 }}>
              {card.l.toUpperCase()}
            </div>
            <div className="font-mono" style={{ fontSize: 22, fontWeight: 800, color: card.col }}>{card.v}</div>
            <div style={{ fontSize: 11, color: '#5c6680', marginTop: 4 }}>{card.sub}</div>
          </div>
        ))}
      </div>

      {/* Holdings table + donut */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 268px', gap: 16 }}>
        {/* Table */}
        <div style={{
          padding: 24, borderRadius: 16,
          background: 'rgba(11,15,30,0.9)',
          border: '1px solid rgba(255,255,255,0.065)',
          overflowX: 'auto',
        }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 18 }}>Holdings</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.065)' }}>
                {['Stock', 'Shares', 'Avg Cost', 'Price', 'P&L', 'Weight'].map(h => (
                  <th key={h} style={{ padding: '8px 10px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#5c6680', letterSpacing: '0.08em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {holdings.map(h => (
                <tr
                  key={h.symbol}
                  className="tr-hover"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.065)' }}
                >
                  <td style={{ padding: '13px 10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                      <div style={{
                        width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                        background: `${h.color}1a`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 800, color: h.color,
                      }}>
                        {h.symbol.slice(0, 2)}
                      </div>
                      <span style={{ fontWeight: 700, fontSize: 13 }}>{h.symbol}</span>
                    </div>
                  </td>
                  <td className="font-mono" style={{ padding: '13px 10px', fontSize: 12 }}>{h.shares}</td>
                  <td className="font-mono" style={{ padding: '13px 10px', fontSize: 12 }}>${fmt(h.avgCost)}</td>
                  <td className="font-mono" style={{ padding: '13px 10px', fontSize: 12 }}>${fmt(h.price || 0)}</td>
                  <td style={{ padding: '13px 10px' }}>
                    <div className="font-mono" style={{ fontSize: 12, fontWeight: 700, color: h.profit >= 0 ? '#00d4aa' : '#ef4444' }}>
                      {h.profit >= 0 ? '+' : ''}${fmt(Math.abs(h.profit))}
                    </div>
                    <div style={{ fontSize: 10, color: h.profitPct >= 0 ? '#00d4aa' : '#ef4444' }}>
                      {pct(h.profitPct)}
                    </div>
                  </td>
                  <td style={{ padding: '13px 10px' }}>
                    <div className="font-mono" style={{ fontSize: 10, color: '#5c6680', marginBottom: 4 }}>
                      {fmt((h.curVal / totVal) * 100, 1)}%
                    </div>
                    <div style={{ height: 3, borderRadius: 3, background: 'rgba(255,255,255,0.06)' }}>
                      <div style={{ height: '100%', borderRadius: 3, background: h.color, width: `${(h.curVal / totVal) * 100}%` }} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Donut */}
        <div style={{
          padding: 24, borderRadius: 16,
          background: 'rgba(11,15,30,0.9)',
          border: '1px solid rgba(255,255,255,0.065)',
        }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 20 }}>Allocation</h3>

          <div style={{ position: 'relative', width: 150, height: 150, margin: '0 auto 24px' }}>
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: `conic-gradient(${conicGrad})` }} />
            <div style={{
              position: 'absolute', inset: 22, borderRadius: '50%',
              background: 'rgba(11,15,30,0.9)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
            }}>
              <div style={{ fontSize: 10, color: '#5c6680', fontWeight: 700 }}>TOTAL</div>
              <div className="font-mono" style={{ fontSize: 14, fontWeight: 800 }}>
                ${(totVal / 1000).toFixed(1)}K
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {holdings.map(h => (
              <div key={h.symbol} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: h.color, flexShrink: 0 }} />
                <span style={{ fontSize: 12, fontWeight: 600, flex: 1 }}>{h.symbol}</span>
                <span className="font-mono" style={{ fontSize: 12, color: '#5c6680' }}>
                  {fmt((h.curVal / totVal) * 100, 1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
