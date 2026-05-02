import { useState } from 'react'
import { Search, Bell, Sun, Moon, Radio, LogOut, User, ChevronDown } from 'lucide-react'

export default function Navbar({ onSearch, onTheme, isDark, user, onSignOut }) {
  const [userMenu, setUserMenu] = useState(false)
  const border = isDark ? 'rgba(255,255,255,0.065)' : 'rgba(0,0,0,0.08)'
  const bg     = isDark ? 'rgba(4,7,17,0.92)'       : 'rgba(250,251,255,0.92)'
  const bg2    = isDark ? 'rgba(17,23,44,0.8)'       : 'rgba(238,241,252,0.9)'
  const text   = isDark ? '#e8eaf6'                  : '#1a1d2e'

  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : 'V'

  return (
    <header style={{
      display: 'flex', alignItems: 'center', gap: 14, padding: '13px 24px',
      background: bg, backdropFilter: 'blur(24px)',
      borderBottom: `1px solid ${border}`,
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      <div onClick={onSearch} style={{
        display: 'flex', alignItems: 'center', gap: 10, flex: 1, maxWidth: 420,
        background: bg2, border: `1px solid ${border}`, borderRadius: 12,
        padding: '9px 16px', cursor: 'pointer', transition: 'border-color 0.2s',
      }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = border}
      >
        <Search size={13} color="#5c6680" />
        <span style={{ fontSize: 13, color: '#5c6680', flex: 1 }}>Search stocks, crypto…</span>
        <kbd style={{ padding: '2px 7px', borderRadius: 6, fontSize: 9, fontWeight: 700, background: bg, color: '#5c6680', border: `1px solid ${border}` }}>⌘K</kbd>
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', background: 'rgba(0,212,170,0.07)', border: '1px solid rgba(0,212,170,0.2)', borderRadius: 10, fontSize: 11, color: '#00d4aa', fontWeight: 700 }}>
          <Radio size={11} /> LIVE
          <div className="animate-pulse-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: '#00d4aa' }} />
        </div>

        <button onClick={onTheme} style={{ width: 38, height: 38, borderRadius: 10, border: `1px solid ${border}`, background: bg2, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5c6680', transition: 'all 0.2s' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'; e.currentTarget.style.color = '#818cf8' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = border; e.currentTarget.style.color = '#5c6680' }}>
          {isDark ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        <button style={{ width: 38, height: 38, borderRadius: 10, border: `1px solid ${border}`, background: bg2, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5c6680', position: 'relative' }}>
          <Bell size={15} />
          <div style={{ position: 'absolute', top: 8, right: 8, width: 6, height: 6, borderRadius: '50%', background: '#f59e0b', border: `2px solid ${isDark ? '#040711' : '#f0f2fa'}` }} />
        </button>

        {/* User dropdown */}
        <div style={{ position: 'relative' }}>
          <button onClick={() => setUserMenu(v => !v)} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 10px 5px 5px', borderRadius: 12, border: `1px solid ${border}`, background: bg2, cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = border}>
            <div style={{ width: 30, height: 30, borderRadius: 9, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, color: '#fff' }}>{initials}</div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: text, whiteSpace: 'nowrap' }}>{user?.name || 'Satyam Singh'}</div>
              <div style={{ fontSize: 10, color: '#5c6680' }}>{user?.plan || 'FREE'} Plan</div>
            </div>
            <ChevronDown size={13} color="#5c6680" style={{ transition: 'transform 0.2s', transform: userMenu ? 'rotate(180deg)' : 'none' }} />
          </button>

          {userMenu && (
            <>
              {/* Backdrop */}
              <div onClick={() => setUserMenu(false)} style={{ position: 'fixed', inset: 0, zIndex: 150 }} />
              <div style={{
                position: 'absolute', top: '110%', right: 0, minWidth: 190, zIndex: 200,
                background: isDark ? 'rgba(11,15,30,0.98)' : 'rgba(255,255,255,0.98)',
                border: `1px solid ${border}`, borderRadius: 14,
                boxShadow: '0 16px 48px rgba(0,0,0,0.4)',
                backdropFilter: 'blur(20px)', animation: 'fadeIn 0.15s ease', overflow: 'hidden',
              }}>
                <div style={{ padding: '14px 16px', borderBottom: `1px solid ${border}` }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: text }}>{user?.name}</div>
                  <div style={{ fontSize: 11, color: '#5c6680', marginTop: 2 }}>{user?.email}</div>
                </div>
                {[{ icon: <User size={14} />, label: 'Profile' }, { icon: <Bell size={14} />, label: 'Notifications' }].map(item => (
                  <button key={item.label} onClick={() => setUserMenu(false)} style={{ width: '100%', padding: '11px 16px', border: 'none', cursor: 'pointer', background: 'transparent', color: text, fontSize: 13, fontWeight: 600, fontFamily: "'Syne',sans-serif", display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left', transition: 'background 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,102,241,0.07)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <span style={{ color: '#5c6680' }}>{item.icon}</span>{item.label}
                  </button>
                ))}
                <div style={{ borderTop: `1px solid ${border}` }}>
                  <button onClick={() => { setUserMenu(false); onSignOut() }} style={{ width: '100%', padding: '11px 16px', border: 'none', cursor: 'pointer', background: 'transparent', color: '#ef4444', fontSize: 13, fontWeight: 700, fontFamily: "'Syne',sans-serif", display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left', transition: 'background 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.07)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <LogOut size={14} />Sign Out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
