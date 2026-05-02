import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { fmt, pct } from '../utils/helpers'
import Sparkline from './ui/Sparkline'

export default function IndexCard({ card, onClick }) {
  const up = card.change >= 0

  return (
    <div
      onClick={onClick}
      style={{
        padding: 20, borderRadius: 16, cursor: 'pointer',
        background: 'var(--card-bg, rgba(11,15,30,0.9))',
        border: '1px solid rgba(255,255,255,0.065)',
        transition: 'all 0.2s',
        boxShadow: up ? '0 0 28px rgba(0,212,170,0.08)' : '0 0 28px rgba(239,68,68,0.08)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = up ? 'rgba(0,212,170,0.3)' : 'rgba(239,68,68,0.3)'
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.065)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <span style={{ fontSize: 14 }}>{card.flag}</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#5c6680', letterSpacing: '0.08em' }}>
              {card.label}
            </span>
          </div>
          <div className="font-mono" style={{ fontSize: 21, fontWeight: 700 }}>
            {fmt(card.price)}
          </div>
        </div>
        <div style={{
          padding: '4px 9px', borderRadius: 8, fontSize: 12, fontWeight: 700,
          background: up ? 'rgba(0,212,170,0.1)' : 'rgba(239,68,68,0.1)',
          color: up ? '#00d4aa' : '#ef4444',
          display: 'flex', alignItems: 'center', gap: 3,
        }}>
          {up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {pct(card.change)}
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        <Sparkline data={card.spark} up={up} height={44} />
      </div>
    </div>
  )
}
