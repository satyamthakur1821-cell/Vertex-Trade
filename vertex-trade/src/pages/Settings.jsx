import { Moon, Sun } from 'lucide-react'
import Toggle from '../components/ui/Toggle'
import Badge from '../components/ui/Badge'

export default function Settings({ isDark, toggleTheme, liveEnabled, setLiveEnabled, notifs, setNotifs, toast }) {
  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.03em' }}>Settings</h1>
        <p style={{ color: '#5c6680', fontSize: 13, marginTop: 4 }}>Customize your Vertex experience</p>
      </div>

      <div style={{ maxWidth: 580, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Appearance */}
        <Section title="APPEARANCE">
          <Row label="Theme" desc="Switch between dark & light mode">
            <button onClick={toggleTheme} style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px',
              borderRadius: 10, border: '1px solid rgba(255,255,255,0.065)',
              background: 'rgba(17,23,44,0.8)', cursor: 'pointer',
              fontSize: 12, fontWeight: 700, color: isDark ? '#e8eaf6' : '#1a1d2e',
              fontFamily: "'Syne', sans-serif",
            }}>
              {isDark ? <Moon size={13} /> : <Sun size={13} />}
              {isDark ? 'Dark' : 'Light'}
            </button>
          </Row>
          <Row label="Accent Colors" desc="UI color palette" last>
            <div style={{ display: 'flex', gap: 8 }}>
              {['#6366f1', '#00d4aa', '#f59e0b', '#ef4444', '#ec4899'].map(col => (
                <div key={col} style={{
                  width: 22, height: 22, borderRadius: 7, background: col,
                  cursor: 'pointer', boxShadow: `0 2px 8px ${col}55`, transition: 'transform .15s',
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.2)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                />
              ))}
            </div>
          </Row>
        </Section>

        {/* Data */}
        <Section title="DATA & UPDATES">
          <Row label="Live Price Updates" desc="Auto-refresh every 2.4 seconds">
            <Toggle on={liveEnabled} onToggle={() => {
              setLiveEnabled(v => !v)
              toast(`Live updates ${liveEnabled ? 'disabled' : 'enabled'}`, liveEnabled ? 'error' : 'success')
            }} />
          </Row>
          <Row label="Push Notifications" desc="Price alerts & market news" last>
            <Toggle on={notifs} onToggle={() => {
              setNotifs(v => !v)
              toast(`Notifications ${notifs ? 'disabled' : 'enabled'}`, notifs ? 'error' : 'success')
            }} />
          </Row>
        </Section>

        {/* Account */}
        <Section title="ACCOUNT">
          <Row label="Plan" desc="Your current subscription" last>
            <Badge label="PRO PLAN" color="#f59e0b" />
          </Row>
        </Section>

        {/* About */}
        <div style={{
          padding: 18, borderRadius: 16,
          background: 'rgba(99,102,241,0.05)',
          border: '1px solid rgba(99,102,241,0.18)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ fontSize: 12, color: '#5c6680' }}>Vertex Trade v2.0 · React + Vite + Recharts</div>
          <Badge label="Portfolio Ready" color="#00d4aa" />
        </div>
      </div>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div style={{
      padding: 24, borderRadius: 16,
      background: 'rgba(11,15,30,0.9)',
      border: '1px solid rgba(255,255,255,0.065)',
    }}>
      <div style={{ fontSize: 10, fontWeight: 700, color: '#5c6680', letterSpacing: '0.1em', marginBottom: 18 }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function Row({ label, desc, children, last = false }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '13px 0',
      borderBottom: last ? 'none' : '1px solid rgba(255,255,255,0.065)',
    }}>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600 }}>{label}</div>
        <div style={{ fontSize: 12, color: '#5c6680', marginTop: 2 }}>{desc}</div>
      </div>
      {children}
    </div>
  )
}
