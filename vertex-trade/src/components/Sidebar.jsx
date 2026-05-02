import { useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, BookMarked, BarChart3,
  PieChart, Settings, Zap,
} from 'lucide-react'

const NAV = [
  { path: '/',          icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/watchlist', icon: BookMarked,       label: 'Watchlist' },
  { path: '/markets',   icon: BarChart3,        label: 'Markets'   },
  { path: '/portfolio', icon: PieChart,         label: 'Portfolio' },
  { path: '/settings',  icon: Settings,         label: 'Settings'  },
]

export default function Sidebar({ watchCount, liveTime, isDark }) {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <aside style={{
      width: 224, flexShrink: 0, display: 'flex', flexDirection: 'column',
      padding: '22px 14px',
      borderRight: `1px solid ${isDark ? 'rgba(255,255,255,0.065)' : 'rgba(0,0,0,0.08)'}`,
      background: isDark ? 'rgba(4,7,17,0.97)' : 'rgba(250,251,255,0.97)',
      backdropFilter: 'blur(24px)',
      position: 'sticky', top: 0, height: '100vh', overflowY: 'auto', zIndex: 10,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 34, paddingLeft: 6 }}>
        <div
          className="animate-float"
          style={{
            width: 38, height: 38, borderRadius: 11, flexShrink: 0,
            background: 'linear-gradient(135deg,#6366f1,#00d4aa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 18px rgba(99,102,241,0.45)',
          }}
        >
          <Zap size={18} fill="#fff" color="#fff" />
        </div>
        <div>
          <div className="gradient-text" style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.03em' }}>
            Vertex
          </div>
          <div style={{ fontSize: 9, color: '#5c6680', letterSpacing: '0.15em', fontWeight: 700 }}>TRADE</div>
        </div>
      </div>

      {/* Nav links */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 3, flex: 1 }}>
        {NAV.map(({ path, icon: Icon, label }) => {
          const active = location.pathname === path
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              style={{
                display: 'flex', alignItems: 'center', gap: 11,
                padding: '11px 14px', borderRadius: 12, cursor: 'pointer',
                transition: 'all 0.18s', border: 'none', textAlign: 'left',
                color: active ? '#818cf8' : '#5c6680',
                background: active ? 'rgba(99,102,241,0.1)' : 'transparent',
                outline: active ? '1px solid rgba(99,102,241,0.22)' : '1px solid transparent',
                fontWeight: active ? 700 : 500, fontSize: 14,
                fontFamily: "'Syne', sans-serif",
              }}
              onMouseEnter={e => {
                if (!active) {
                  e.currentTarget.style.background = 'rgba(99,102,241,0.06)'
                  e.currentTarget.style.color = isDark ? '#e8eaf6' : '#1a1d2e'
                }
              }}
              onMouseLeave={e => {
                if (!active) {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = '#5c6680'
                }
              }}
            >
              <Icon size={17} />
              <span>{label}</span>
              {label === 'Watchlist' && watchCount > 0 && (
                <span style={{
                  marginLeft: 'auto', background: 'rgba(99,102,241,0.18)', color: '#818cf8',
                  borderRadius: 20, padding: '1px 8px', fontSize: 11, fontWeight: 800,
                }}>
                  {watchCount}
                </span>
              )}
              {label === 'Portfolio' && (
                <span style={{
                  marginLeft: 'auto', background: 'rgba(245,158,11,0.18)', color: '#f59e0b',
                  borderRadius: 20, padding: '1px 7px', fontSize: 9, fontWeight: 800,
                }}>
                  NEW
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Market status */}
      <div style={{
        marginTop: 16, padding: 14, borderRadius: 14,
        background: 'rgba(0,212,170,0.06)', border: '1px solid rgba(0,212,170,0.18)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 5 }}>
          <div className="animate-pulse-dot" style={{
            width: 7, height: 7, borderRadius: '50%', background: '#00d4aa',
          }} />
          <span style={{ fontSize: 11, fontWeight: 800, color: '#00d4aa', letterSpacing: '0.08em' }}>
            LIVE
          </span>
        </div>
        <div style={{ fontSize: 11, color: '#5c6680', marginBottom: 3 }}>NYSE · NASDAQ · NSE</div>
        <div className="font-mono" style={{ fontSize: 13, fontWeight: 600 }}>
          {liveTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </div>
      </div>
    </aside>
  )
}
