import { useState, useEffect, useCallback } from 'react'
import { clamp, genSpark, genCandles } from '../utils/helpers'
import { INDICES_INIT, STOCKS_INIT, TIME_PTS, TIME_VOL } from '../data/mockData'

export function useMarketData() {
  const [indices, setIndices] = useState(() =>
    INDICES_INIT.map(c => ({ ...c, spark: genSpark(c.price) }))
  )
  const [stocks, setStocks] = useState(STOCKS_INIT)
  const [liveEnabled, setLiveEnabled] = useState(true)

  // Fake real-time price updates
  useEffect(() => {
    if (!liveEnabled) return
    const interval = setInterval(() => {
      setIndices(prev =>
        prev.map(c => {
          const np = +(c.price * (1 + (Math.random() - 0.49) * 0.06)).toFixed(2)
          return {
            ...c,
            price:  np,
            change: clamp(+(c.change + (Math.random() - 0.49) * 0.04).toFixed(2), -9.99, 9.99),
            spark:  [...c.spark.slice(1), { v: np }],
          }
        })
      )
      setStocks(prev =>
        prev.map(s => ({
          ...s,
          price:  +(s.price  * (1 + (Math.random() - 0.49) * 0.04)).toFixed(2),
          change: clamp(+(s.change + (Math.random() - 0.49) * 0.03).toFixed(2), -9.99, 9.99),
        }))
      )
    }, 2400)
    return () => clearInterval(interval)
  }, [liveEnabled])

  return { indices, stocks, liveEnabled, setLiveEnabled }
}

export function useChartData(stocks, symbol, timeRange) {
  const [chartData, setChartData] = useState(() => genCandles(189.30, 30))

  useEffect(() => {
    const s = stocks.find(x => x.symbol === symbol)
    if (!s) return
    setChartData(genCandles(s.price, TIME_PTS[timeRange] ?? 30, TIME_VOL[timeRange] ?? 0.013))
  }, [symbol, timeRange, stocks])

  return chartData
}
