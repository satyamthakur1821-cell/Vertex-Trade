import { RefreshCw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import IndexCard from '../components/IndexCard'
import MainChart from '../components/MainChart'
import WatchlistPanel from '../components/WatchlistPanel'
import NewsFeed from '../components/NewsFeed'
import Skeleton from '../components/ui/Skeleton'
import { INDEX_STOCK_MAP } from '../data/mockData'

export default function Dashboard({
  indices, stocks, loading, liveTime,
  selStock, setSelStock,
  timeRange, setTimeRange,
  chartData, watchlist, toggleWatch, isWatched,
  onOpenSearch, toast,
}) {
  const navigate = useNavigate()
  const ss = stocks.find(x => x.symbol === selStock)

  const pulse = [
    { l: 'Advancing', v: stocks.filter(s => s.change > 0).length, c: '#00d4aa' },
    { l: 'Declining',  v: stocks.filter(s => s.change < 0).length, c: '#ef4444' },
    { l: '52W Highs',  v: 3,                                        c: '#f59e0b' },
    { l: '52W Lows',   v: 1,                                        c: '#818cf8' },
  ]

  return (
    <div className="animate-fade-in">
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.03em' }}>Market Overview</h1>
          <p style={{ color: '#5c6680', fontSize: 13, marginTop: 4 }}>
            {liveTime.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <button
          onClick={() => toast('Data refreshed', 'info')}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '8px 14px', borderRadius: 10,
            border: '1px solid rgba(255,255,255,0.065)',
            background: 'rgba(17,23,44,0.8)',
            color: '#5c6680', cursor: 'pointer', fontSize: 12, fontWeight: 700,
            fontFamily: "'Syne', sans-serif",
          }}
        >
          <RefreshCw size={12} /> Refresh
        </button>
      </div>

      {/* Index cards */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
        gap: 14, marginBottom: 20,
      }}
        className="idx-grid"
      >
        {loading
          ? Array(4).fill(0).map((_, i) => (
            <div key={i} style={{ padding: 20, borderRadius: 16, background: 'rgba(11,15,30,0.9)', border: '1px solid rgba(255,255,255,0.065)' }}>
              <Skeleton width="55%" height={11} /><div style={{ marginTop: 10 }}><Skeleton width="75%" height={26} /></div>
              <div style={{ marginTop: 8 }}><Skeleton width="40%" height={11} /></div>
              <div style={{ marginTop: 14 }}><Skeleton height={44} /></div>
            </div>
          ))
          : indices.map(card => (
            <IndexCard
              key={card.id}
              card={card}
              onClick={() => {
                const sym = INDEX_STOCK_MAP[card.id]
                if (sym) setSelStock(sym)
              }}
            />
          ))
        }
      </div>

      {/* Main content grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 292px', gap: 16 }}>
        {/* Left: chart + news */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {loading ? (
            <div style={{ padding: 24, borderRadius: 16, background: 'rgba(11,15,30,0.9)', border: '1px solid rgba(255,255,255,0.065)' }}>
              <Skeleton width="40%" height={20} />
              <div style={{ marginTop: 10 }}><Skeleton width="30%" height={32} /></div>
              <div style={{ marginTop: 24 }}><Skeleton height={280} /></div>
            </div>
          ) : (
            <MainChart
              stock={ss}
              chartData={chartData}
              timeRange={timeRange}
              setTimeRange={setTimeRange}
              isWatched={isWatched(selStock)}
              onToggleWatch={toggleWatch}
            />
          )}
          <NewsFeed />
        </div>

        {/* Right: watchlist + pulse */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <WatchlistPanel
            stocks={stocks}
            watchlist={watchlist}
            selected={selStock}
            onSelect={setSelStock}
            onAdd={onOpenSearch}
            loading={loading}
          />

          {/* Market pulse */}
          <div style={{
            padding: 18, borderRadius: 16,
            background: 'rgba(11,15,30,0.9)',
            border: '1px solid rgba(255,255,255,0.065)',
          }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#5c6680', letterSpacing: '0.1em', marginBottom: 14 }}>
              MARKET PULSE
            </div>
            {pulse.map((st, i, a) => (
              <div key={st.l} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '8px 0',
                borderBottom: i < a.length - 1 ? '1px solid rgba(255,255,255,0.065)' : 'none',
              }}>
                <span style={{ fontSize: 12, color: '#5c6680' }}>{st.l}</span>
                <span className="font-mono" style={{ fontSize: 14, fontWeight: 800, color: st.c }}>{st.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
