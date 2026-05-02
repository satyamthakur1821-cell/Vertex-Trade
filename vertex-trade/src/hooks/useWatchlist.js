import { useState, useCallback } from 'react'

const DEFAULT_WATCHLIST = ['AAPL', 'NVDA', 'TSLA', 'META']

export function useWatchlist(toast) {
  const [watchlist, setWatchlist] = useState(DEFAULT_WATCHLIST)

  const toggleWatch = useCallback(
    (symbol) => {
      setWatchlist(prev => {
        if (prev.includes(symbol)) {
          toast?.(`${symbol} removed from watchlist`, 'error')
          return prev.filter(x => x !== symbol)
        }
        toast?.(`${symbol} added to watchlist ✦`, 'success')
        return [...prev, symbol]
      })
    },
    [toast]
  )

  const isWatched = useCallback(
    (symbol) => watchlist.includes(symbol),
    [watchlist]
  )

  return { watchlist, toggleWatch, isWatched }
}
