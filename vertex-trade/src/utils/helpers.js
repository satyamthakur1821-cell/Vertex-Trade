/** Random float between a and b */
export const rand = (a, b) => Math.random() * (b - a) + a

/** Format number with commas and decimals */
export const fmt = (n, d = 2) =>
  Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })

/** Format percentage with sign */
export const pct = (n) => `${n >= 0 ? '+' : ''}${fmt(n)}%`

/** Clamp value between lo and hi */
export const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi)

/** Generate sparkline data */
export function genSpark(base, pts = 22, vol = 0.015) {
  let p = base
  return Array.from({ length: pts }, () => {
    p *= 1 + (Math.random() - 0.48) * vol
    return { v: +p.toFixed(2) }
  })
}

/** Generate OHLCV candle data */
export function genCandles(base, pts = 30, vol = 0.013) {
  const out = []
  let p = base
  const now = Date.now()
  for (let i = pts; i >= 0; i--) {
    const o = p
    p = +(p * (1 + (Math.random() - 0.48) * vol)).toFixed(2)
    out.push({
      time: new Date(now - i * 3_600_000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      price: p,
      open: o,
      high: +(Math.max(o, p) * (1 + Math.random() * 0.006)).toFixed(2),
      low: +(Math.min(o, p) * (1 - Math.random() * 0.006)).toFixed(2),
      volume: Math.floor(rand(80_000, 1_200_000)),
    })
  }
  return out
}

/** Color helpers */
export const upColor   = '#00d4aa'
export const downColor = '#ef4444'
export const getColor  = (change) => (change >= 0 ? upColor : downColor)
