import { useState } from 'react'
import { Zap, Eye, EyeOff, TrendingUp, TrendingDown, ArrowRight, Lock, Mail, User } from 'lucide-react'

const DEMO = { email: 'satyam@vertex.io', password: 'satyam123' }

const TICKER = [
  { sym: 'AAPL', price: '189.30', change: '+1.42%', up: true },
  { sym: 'NVDA', price: '874.15', change: '+4.62%', up: true },
  { sym: 'TSLA', price: '177.80', change: '-2.81%', up: false },
  { sym: 'BTC',  price: '67,432', change: '-1.55%', up: false },
  { sym: 'META', price: '504.90', change: '+3.21%', up: true },
  { sym: 'GOOGL',price: '173.45', change: '+1.78%', up: true },
  { sym: 'AMZN', price: '192.60', change: '-0.44%', up: false },
  { sym: 'ETH',  price: '3,512',  change: '+2.33%', up: true },
]

export default function Login({ onLogin }) {
  const [mode,     setMode]     = useState('login') // 'login' | 'signup'
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [name,     setName]     = useState('')
  const [showPw,   setShowPw]   = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')
  const [shake,    setShake]    = useState(false)

  const triggerShake = () => {
    setShake(true)
    setTimeout(() => setShake(false), 600)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please fill in all fields.')
      triggerShake()
      return
    }
    if (mode === 'signup' && !name) {
      setError('Please enter your name.')
      triggerShake()
      return
    }
    if (mode === 'signup' && password.length < 8) {
      setError('Password must be at least 8 characters.')
      triggerShake()
      return
    }

    setLoading(true)
    // Simulate async auth call
    await new Promise(r => setTimeout(r, 1200))

    if (mode === 'login') {
      if (email === DEMO.email && password === DEMO.password) {
        onLogin({ name: 'Satyam Singh', email, plan: 'PRO' })
      } else {
        setError('Invalid credentials. Try satyam@vertex.io / satyam123')
        triggerShake()
        setLoading(false)
      }
    } else {
      // Signup always succeeds in demo
      onLogin({ name, email, plan: 'FREE' })
    }
  }

  const handleDemo = async () => {
    setLoading(true)
    setEmail(DEMO.email)
    setPassword(DEMO.password)
    await new Promise(r => setTimeout(r, 800))
    onLogin({ name: 'Satyam Singh', email: DEMO.email, plan: 'PRO' })
  }

  const inputStyle = {
    width: '100%', padding: '12px 16px 12px 44px',
    borderRadius: 12, fontSize: 14, fontFamily: "'Syne', sans-serif",
    background: 'rgba(17,23,44,0.8)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#e8eaf6', outline: 'none', transition: 'border-color 0.2s',
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      background: '#040711', color: '#e8eaf6',
      fontFamily: "'Syne', sans-serif",
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Animated grid bg */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(99,102,241,0.027) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99,102,241,0.027) 1px, transparent 1px)`,
        backgroundSize: '48px 48px',
      }} />
      <div style={{ position: 'fixed', top: '-15%', left: '-10%', width: 600, height: 600, borderRadius: '50%', pointerEvents: 'none', zIndex: 0, background: 'radial-gradient(circle,rgba(99,102,241,0.09) 0%,transparent 70%)' }} />
      <div style={{ position: 'fixed', bottom: '-20%', right: '-10%', width: 500, height: 500, borderRadius: '50%', pointerEvents: 'none', zIndex: 0, background: 'radial-gradient(circle,rgba(0,212,170,0.07) 0%,transparent 70%)' }} />

      {/* Left panel — branding */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        padding: '48px 56px', position: 'relative', zIndex: 1,
        borderRight: '1px solid rgba(255,255,255,0.06)',
      }}
        className="mob-hide"
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="animate-float" style={{
            width: 44, height: 44, borderRadius: 13,
            background: 'linear-gradient(135deg,#6366f1,#00d4aa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(99,102,241,0.5)',
          }}>
            <Zap size={20} fill="#fff" color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, background: 'linear-gradient(90deg,#818cf8,#00d4aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Vertex</div>
            <div style={{ fontSize: 10, color: '#5c6680', letterSpacing: '0.15em', fontWeight: 700 }}>TRADE</div>
          </div>
        </div>

        {/* Headline */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#00d4aa', letterSpacing: '0.1em', marginBottom: 20 }}>
            ◆ PREMIUM TRADING PLATFORM
          </div>
          <h2 style={{ fontSize: 42, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1, marginBottom: 20 }}>
            Trade smarter,<br />
            <span style={{ background: 'linear-gradient(90deg,#818cf8,#00d4aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              not harder.
            </span>
          </h2>
          <p style={{ fontSize: 15, color: '#5c6680', lineHeight: 1.7, maxWidth: 360 }}>
            Real-time market data, AI-powered insights, and a portfolio tracker — all in one premium dashboard.
          </p>

          {/* Feature list */}
          <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { icon: '📈', text: 'Live prices with sparklines & charts' },
              { icon: '🔔', text: 'Smart alerts for your watchlist' },
              { icon: '💼', text: 'Portfolio P&L tracking' },
              { icon: '🌐', text: 'Global markets — NYSE, NASDAQ, NSE, Crypto' },
            ].map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10, fontSize: 16,
                  background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{f.icon}</div>
                <span style={{ fontSize: 14, color: '#8892b0' }}>{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live ticker strip */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#5c6680', letterSpacing: '0.08em', marginBottom: 12 }}>LIVE PRICES</div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {TICKER.map(t => (
              <div key={t.sym} style={{
                padding: '8px 14px', borderRadius: 10,
                background: t.up ? 'rgba(0,212,170,0.08)' : 'rgba(239,68,68,0.08)',
                border: `1px solid ${t.up ? 'rgba(0,212,170,0.2)' : 'rgba(239,68,68,0.2)'}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{t.sym}</span>
                  {t.up ? <TrendingUp size={11} color="#00d4aa" /> : <TrendingDown size={11} color="#ef4444" />}
                </div>
                <div style={{ fontFamily: 'monospace', fontSize: 13, fontWeight: 700, marginTop: 2 }}>${t.price}</div>
                <div style={{ fontSize: 11, color: t.up ? '#00d4aa' : '#ef4444', fontWeight: 700 }}>{t.change}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div style={{
        width: 480, flexShrink: 0, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '48px 48px',
        position: 'relative', zIndex: 1,
      }}>
        {/* Mobile logo */}
        <div style={{ display: 'none', alignItems: 'center', gap: 10, marginBottom: 32 }} className="mob-logo">
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#6366f1,#00d4aa)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={17} fill="#fff" color="#fff" />
          </div>
          <span style={{ fontSize: 18, fontWeight: 800 }}>Vertex Trade</span>
        </div>

        {/* Card */}
        <div style={{
          background: 'rgba(11,15,30,0.95)', borderRadius: 20,
          border: '1px solid rgba(255,255,255,0.08)',
          padding: '36px 36px',
          boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
          animation: shake ? 'shakeCard 0.5s ease' : 'none',
        }}>
          {/* Tab switcher */}
          <div style={{
            display: 'flex', background: 'rgba(255,255,255,0.04)',
            borderRadius: 12, padding: 4, marginBottom: 28,
          }}>
            {['login', 'signup'].map(m => (
              <button key={m} onClick={() => { setMode(m); setError('') }} style={{
                flex: 1, padding: '9px 0', borderRadius: 9, border: 'none', cursor: 'pointer',
                fontSize: 13, fontWeight: 700, fontFamily: "'Syne', sans-serif",
                transition: 'all 0.2s',
                background: mode === m ? 'linear-gradient(135deg,#6366f1,#8b5cf6)' : 'transparent',
                color: mode === m ? '#fff' : '#5c6680',
                boxShadow: mode === m ? '0 4px 12px rgba(99,102,241,0.4)' : 'none',
              }}>
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>
            {mode === 'login' ? 'Welcome back 👋' : 'Create account 🚀'}
          </h2>
          <p style={{ fontSize: 13, color: '#5c6680', marginBottom: 24 }}>
            {mode === 'login' ? 'Sign in to your Vertex account' : 'Start trading smarter today'}
          </p>

          {/* Error */}
          {error && (
            <div style={{
              padding: '10px 14px', borderRadius: 10, marginBottom: 18,
              background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
              color: '#ef4444', fontSize: 13, fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              ⚠ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Name (signup only) */}
            {mode === 'signup' && (
              <div style={{ position: 'relative' }}>
                <User size={16} color="#5c6680" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text" placeholder="Full Name" value={name}
                  onChange={e => setName(e.target.value)}
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(99,102,241,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>
            )}

            {/* Email */}
            <div style={{ position: 'relative' }}>
              <Mail size={16} color="#5c6680" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="email" placeholder="Email address" value={email}
                onChange={e => setEmail(e.target.value)}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(99,102,241,0.5)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>

            {/* Password */}
            <div style={{ position: 'relative' }}>
              <Lock size={16} color="#5c6680" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type={showPw ? 'text' : 'password'}
                placeholder="Password" value={password}
                onChange={e => setPassword(e.target.value)}
                style={{ ...inputStyle, paddingRight: 44 }}
                onFocus={e => e.target.style.borderColor = 'rgba(99,102,241,0.5)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
              <button type="button" onClick={() => setShowPw(v => !v)} style={{
                position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer', color: '#5c6680',
              }}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {mode === 'login' && (
              <div style={{ textAlign: 'right', marginTop: -6 }}>
                <span style={{ fontSize: 12, color: '#818cf8', cursor: 'pointer' }}>Forgot password?</span>
              </div>
            )}

            {/* Submit */}
            <button type="submit" disabled={loading} style={{
              padding: '13px', borderRadius: 12, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
              background: loading ? 'rgba(99,102,241,0.5)' : 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              color: '#fff', fontSize: 14, fontWeight: 700, fontFamily: "'Syne', sans-serif",
              boxShadow: '0 4px 18px rgba(99,102,241,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'all 0.2s', marginTop: 4,
            }}>
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{
                    width: 16, height: 16, borderRadius: '50%',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: '#fff',
                    animation: 'spin 0.7s linear infinite',
                    display: 'inline-block',
                  }} />
                  {mode === 'login' ? 'Signing in…' : 'Creating account…'}
                </span>
              ) : (
                <>
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
            <span style={{ fontSize: 12, color: '#5c6680' }}>or</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
          </div>

          {/* Demo login */}
          <button onClick={handleDemo} disabled={loading} style={{
            width: '100%', padding: '12px', borderRadius: 12, cursor: 'pointer',
            background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.25)',
            color: '#00d4aa', fontSize: 13, fontWeight: 700, fontFamily: "'Syne', sans-serif",
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,212,170,0.15)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,212,170,0.08)'}
          >
            ⚡ Try Demo Account
          </button>

          {/* OAuth stubs */}
          <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
            {[
              { label: 'G', name: 'Google',  bg: 'rgba(234,67,53,0.1)',  border: 'rgba(234,67,53,0.25)',  col: '#ea4335' },
              { label: 'gh', name: 'GitHub', bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.12)', col: '#e8eaf6' },
            ].map(o => (
              <button key={o.name} onClick={() => alert(`${o.name} OAuth coming soon!`)} style={{
                flex: 1, padding: '11px', borderRadius: 11, cursor: 'pointer',
                background: o.bg, border: `1px solid ${o.border}`,
                color: o.col, fontSize: 13, fontWeight: 700, fontFamily: "'Syne', sans-serif",
                transition: 'opacity 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                {o.name}
              </button>
            ))}
          </div>

          <p style={{ fontSize: 12, color: '#5c6680', textAlign: 'center', marginTop: 20 }}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <span onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError('') }}
              style={{ color: '#818cf8', cursor: 'pointer', fontWeight: 700 }}>
              {mode === 'login' ? 'Sign up free' : 'Sign in'}
            </span>
          </p>
        </div>

        <p style={{ fontSize: 11, color: '#5c6680', textAlign: 'center', marginTop: 20 }}>
          By continuing you agree to our{' '}
          <span style={{ color: '#818cf8', cursor: 'pointer' }}>Terms</span> &{' '}
          <span style={{ color: '#818cf8', cursor: 'pointer' }}>Privacy Policy</span>
        </p>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes shakeCard {
          0%,100% { transform: translateX(0); }
          20%      { transform: translateX(-8px); }
          40%      { transform: translateX(8px); }
          60%      { transform: translateX(-6px); }
          80%      { transform: translateX(6px); }
        }
        @media (max-width:900px) { .mob-hide { display: none !important; } }
      `}</style>
    </div>
  )
}
