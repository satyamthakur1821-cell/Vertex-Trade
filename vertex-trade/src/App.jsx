import { useState, useEffect, useCallback } from 'react'
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom'

import Login      from './pages/Login.jsx'
import Dashboard  from './pages/Dashboard.jsx'
import Watchlist  from './pages/Watchlist.jsx'
import Markets    from './pages/Markets.jsx'
import Portfolio  from './pages/Portfolio.jsx'
import Settings   from './pages/Settings.jsx'

import Sidebar        from './components/Sidebar.jsx'
import Navbar         from './components/Navbar.jsx'
import SearchOverlay  from './components/SearchOverlay.jsx'
import ToastStack     from './components/ui/ToastStack.jsx'

import { useMarketData, useChartData } from './hooks/useMarketData.js'
import { useWatchlist }  from './hooks/useWatchlist.js'
import { useTheme }      from './hooks/useTheme.js'
import { useToast }      from './hooks/useToast.js'
import { TIME_RANGES }   from './data/mockData.js'

export default function App() {
  const [user,    setUser]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [searchOpen, setSearchOpen] = useState(false)
  const [liveTime,   setLiveTime]   = useState(new Date())
  const [selStock,   setSelStock]   = useState('AAPL')
  const [timeRange,  setTimeRange]  = useState('1D')
  const [notifs,     setNotifs]     = useState(true)
  const [appLoading, setAppLoading] = useState(true)

  const navigate = useNavigate()
  const { theme, toggleTheme, isDark } = useTheme()
  const { toasts, toast }              = useToast()
  const { indices, stocks, liveEnabled, setLiveEnabled } = useMarketData()
  const { watchlist, toggleWatch, isWatched } = useWatchlist(toast)
  const chartData = useChartData(stocks, selStock, timeRange)

  // Simulate initial app loading
  useEffect(() => {
    const t = setTimeout(() => setAppLoading(false), 1400)
    return () => clearTimeout(t)
  }, [])

  // Clock
  useEffect(() => {
    const t = setInterval(() => setLiveTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  // Keyboard shortcut ⌘K
  useEffect(() => {
    const handler = e => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(v => !v)
      }
      if (e.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const handleLogin = useCallback((userData) => {
    setUser(userData)
    toast(`Welcome back, ${userData.name}! 🚀`, 'success')
    navigate('/')
  }, [navigate, toast])

  const handleSignOut = useCallback(() => {
    setUser(null)
    toast('Signed out successfully', 'info')
    navigate('/login')
  }, [navigate, toast])

  const handleSelectStock = useCallback((sym) => {
    setSelStock(sym)
    setSearchOpen(false)
    navigate('/')
  }, [navigate])

  // Shared props passed to all pages
  const sharedProps = {
    stocks, indices, loading: appLoading, liveTime,
    selStock, setSelStock,
    timeRange, setTimeRange,
    chartData,
    watchlist, toggleWatch, isWatched,
    onOpenSearch: () => setSearchOpen(true),
    toast,
  }

  // App-level CSS overrides for dark/light surface vars
  const surfaceCSS = `
    body {
      background: ${isDark ? '#040711' : '#f0f2fa'};
      color:       ${isDark ? '#e8eaf6' : '#1a1d2e'};
    }
    .idx-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 14px; }
    @media (max-width: 1100px) { .idx-grid { grid-template-columns: repeat(2,1fr); } }
    @media (max-width: 620px)  { .idx-grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 900px)  { .mob-hide { display: none !important; } }
  `

  return (
    <>
      <style>{surfaceCSS}</style>
      <ToastStack toasts={toasts} />

      {searchOpen && user && (
        <SearchOverlay
          stocks={stocks}
          onClose={() => setSearchOpen(false)}
          onSelect={handleSelectStock}
          isDark={isDark}
        />
      )}

      <Routes>
        {/* Public route */}
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />}
        />

        {/* Protected routes */}
        <Route
          path="/*"
          element={
            !user ? <Navigate to="/login" replace /> : (
              <div style={{ display: 'flex', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
                {/* Background decorations */}
                <div className="grid-bg" />
                <div className="orb orb-1" />
                <div className="orb orb-2" />

                {/* Sidebar */}
                <div className="mob-hide">
                  <Sidebar
                    watchCount={watchlist.length}
                    liveTime={liveTime}
                    isDark={isDark}
                  />
                </div>

                {/* Main */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0, position: 'relative', zIndex: 1 }}>
                  <Navbar
                    onSearch={() => setSearchOpen(true)}
                    onTheme={toggleTheme}
                    isDark={isDark}
                    user={user}
                    onSignOut={handleSignOut}
                  />

                  <main style={{ flex: 1, overflowY: 'auto', padding: '28px 28px 48px' }}>
                    <Routes>
                      <Route path="/"          element={<Dashboard  {...sharedProps} />} />
                      <Route path="/watchlist" element={<Watchlist  stocks={stocks} watchlist={watchlist} toggleWatch={toggleWatch} onOpenSearch={() => setSearchOpen(true)} onSelectStock={handleSelectStock} />} />
                      <Route path="/markets"   element={<Markets    stocks={stocks} onSelectStock={handleSelectStock} />} />
                      <Route path="/portfolio" element={<Portfolio  stocks={stocks} />} />
                      <Route path="/settings"  element={<Settings   isDark={isDark} toggleTheme={toggleTheme} liveEnabled={liveEnabled} setLiveEnabled={setLiveEnabled} notifs={notifs} setNotifs={setNotifs} toast={toast} />} />
                      <Route path="*"          element={<Navigate to="/" replace />} />
                    </Routes>
                  </main>
                </div>
              </div>
            )
          }
        />
      </Routes>
    </>
  )
}
