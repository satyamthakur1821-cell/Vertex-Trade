import { Star, TrendingUp, TrendingDown } from 'lucide-react'
import {
  ResponsiveContainer, ComposedChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts'
import { fmt, pct } from '../utils/helpers'
import { TIME_RANGES } from '../data/mockData'
import Badge from './ui/Badge'
import ChartTooltip from './ui/ChartTooltip'

export default function MainChart({
  stock, chartData, timeRange, setTimeRange,
  isWatched, onToggleWatch,
}) {
  if (!stock) return null
  const up = stock.change >= 0
  const cc = up ? '#00d4aa' : '#ef4444'

  return (
    <div style={{
      padding: 24, borderRadius: 16,
      background: 'rgba(11,15,30,0.9)',
      border: '1px solid rgba(255,255,255,0.065)',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 14, marginBottom: 22,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 46, height: 46, borderRadius: 13, flexShrink: 0,
            background: up ? 'rgba(0,212,170,0.1)' : 'rgba(239,68,68,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 800, color: cc,
          }}>
            {stock.symbol.slice(0, 2)}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 800, fontSize: 17 }}>{stock.symbol}</span>
              <Badge label={stock.sector} />
              {stock.pe && <Badge label={`P/E ${stock.pe}`} color="#f59e0b" />}
            </div>
            <div style={{ fontSize: 12, color: '#5c6680', marginTop: 3 }}>{stock.name}</div>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div className="font-mono" style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em' }}>
            ${fmt(stock.price)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'flex-end', marginTop: 5 }}>
            <div style={{
              padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700,
              background: up ? 'rgba(0,212,170,0.1)' : 'rgba(239,68,68,0.1)',
              color: cc, display: 'flex', alignItems: 'center', gap: 4,
            }}>
              {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {pct(stock.change)}
            </div>
            <button
              onClick={() => onToggleWatch(stock.symbol)}
              style={{
                width: 34, height: 34, borderRadius: 9,
                border: '1px solid rgba(255,255,255,0.065)',
                background: 'rgba(17,23,44,0.8)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <Star
                size={14}
                fill={isWatched ? '#f59e0b' : 'none'}
                color={isWatched ? '#f59e0b' : '#5c6680'}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Time range tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
        {TIME_RANGES.map(r => (
          <button
            key={r}
            onClick={() => setTimeRange(r)}
            style={{
              padding: '6px 14px', borderRadius: 9, border: '1px solid',
              fontSize: 12, fontWeight: 700, cursor: 'pointer', transition: 'all 0.15s',
              fontFamily: "'Syne', sans-serif",
              background: timeRange === r ? 'rgba(99,102,241,0.15)' : 'rgba(17,23,44,0.8)',
              borderColor: timeRange === r ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.065)',
              color: timeRange === r ? '#818cf8' : '#5c6680',
            }}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Area chart */}
      <ResponsiveContainer width="100%" height={240}>
        <ComposedChart data={chartData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={cc} stopOpacity={0.22} />
              <stop offset="95%" stopColor={cc} stopOpacity={0}    />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.035)" />
          <XAxis
            dataKey="time"
            tick={{ fill: '#5c6680', fontSize: 9, fontFamily: 'JetBrains Mono' }}
            interval={Math.floor(chartData.length / 6)}
            axisLine={false} tickLine={false}
          />
          <YAxis
            domain={['auto', 'auto']}
            tick={{ fill: '#5c6680', fontSize: 9, fontFamily: 'JetBrains Mono' }}
            axisLine={false} tickLine={false} width={62}
            tickFormatter={v => `$${fmt(v, 0)}`}
          />
          <Tooltip content={<ChartTooltip />} />
          <Area
            type="monotone" dataKey="price" stroke={cc} strokeWidth={2}
            fill="url(#areaGradient)" dot={false}
            activeDot={{ r: 5, strokeWidth: 0, fill: cc, filter: `drop-shadow(0 0 6px ${cc})` }}
          />
        </ComposedChart>
      </ResponsiveContainer>

      {/* Volume bars */}
      <div style={{ marginTop: 4 }}>
        <ResponsiveContainer width="100%" height={36}>
          <BarChart data={chartData} margin={{ top: 0, right: 5, left: 0, bottom: 0 }} barSize={3}>
            <Bar
              dataKey="volume"
              fill={up ? 'rgba(0,212,170,0.32)' : 'rgba(239,68,68,0.32)'}
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Stats row */}
      <div style={{
        display: 'flex', gap: 0, marginTop: 18, paddingTop: 18,
        borderTop: '1px solid rgba(255,255,255,0.065)',
        flexWrap: 'wrap', rowGap: 14,
      }}>
        {[
          { l: 'Mkt Cap',  v: stock.mktCap },
          { l: 'Volume',   v: stock.vol },
          { l: '52W High', v: `$${fmt(stock.price * 1.27)}` },
          { l: '52W Low',  v: `$${fmt(stock.price * 0.73)}` },
          { l: 'P/E',      v: stock.pe ? `${stock.pe}x` : 'N/A' },
          { l: 'Sector',   v: stock.sector },
        ].map((stat, i, arr) => (
          <div key={stat.l} style={{
            flex: '1 1 80px', padding: '0 16px',
            borderRight: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.065)' : 'none',
          }}>
            <div style={{ fontSize: 10, color: '#5c6680', fontWeight: 700, letterSpacing: '0.08em', marginBottom: 5 }}>
              {stat.l}
            </div>
            <div className="font-mono" style={{ fontSize: 13, fontWeight: 700 }}>{stat.v}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
