import { genSpark } from '../utils/helpers'

export const INDICES_INIT = [
  { id: 'nifty',  label: 'NIFTY 50', price: 22_450.75, change:  1.23, flag: '🇮🇳' },
  { id: 'sensex', label: 'SENSEX',   price: 73_828.10, change: -0.87, flag: '🇮🇳' },
  { id: 'nasdaq', label: 'NASDAQ',   price: 18_190.30, change:  2.14, flag: '🇺🇸' },
  { id: 'btc',    label: 'BTC/USD',  price: 67_432.00, change: -1.55, flag: '₿'   },
]

export const STOCKS_INIT = [
  { symbol: 'AAPL',     name: 'Apple Inc.',        price: 189.30,    change:  1.42, mktCap: '2.93T', vol: '58.2M',  sector: 'Tech',    pe: 28.4 },
  { symbol: 'NVDA',     name: 'NVIDIA Corp.',       price: 874.15,    change:  4.62, mktCap: '2.16T', vol: '41.8M',  sector: 'Semicon', pe: 65.2 },
  { symbol: 'MSFT',     name: 'Microsoft Corp.',    price: 415.20,    change:  0.93, mktCap: '3.08T', vol: '22.1M',  sector: 'Tech',    pe: 34.1 },
  { symbol: 'GOOGL',    name: 'Alphabet Inc.',      price: 173.45,    change:  1.78, mktCap: '2.17T', vol: '25.4M',  sector: 'Tech',    pe: 26.8 },
  { symbol: 'TSLA',     name: 'Tesla Inc.',         price: 177.80,    change: -2.81, mktCap: '564B',  vol: '112M',   sector: 'EV',      pe: 55.3 },
  { symbol: 'AMZN',     name: 'Amazon.com Inc.',    price: 192.60,    change: -0.44, mktCap: '2.02T', vol: '34.9M',  sector: 'E-comm',  pe: 58.7 },
  { symbol: 'META',     name: 'Meta Platforms',     price: 504.90,    change:  3.21, mktCap: '1.29T', vol: '19.7M',  sector: 'Social',  pe: 24.6 },
  { symbol: 'NFLX',     name: 'Netflix Inc.',       price: 628.75,    change: -1.19, mktCap: '272B',  vol: '8.3M',   sector: 'Media',   pe: 44.2 },
  { symbol: 'AMD',      name: 'AMD Inc.',           price: 156.30,    change:  2.87, mktCap: '252B',  vol: '47.1M',  sector: 'Semicon', pe: 48.0 },
  { symbol: 'RELIANCE', name: 'Reliance Inds.',     price: 2_930.40,  change:  0.67, mktCap: '19.8T', vol: '8.1M',   sector: 'Conglom', pe: 27.3 },
  { symbol: 'TCS',      name: 'TCS Ltd.',           price: 3_850.60,  change: -0.23, mktCap: '14.2T', vol: '2.3M',   sector: 'IT',      pe: 30.1 },
  { symbol: 'INFY',     name: 'Infosys Ltd.',       price: 1_520.30,  change:  1.55, mktCap: '6.3T',  vol: '5.7M',   sector: 'IT',      pe: 23.5 },
  { symbol: 'BTC',      name: 'Bitcoin',            price: 67_432.00, change: -1.55, mktCap: '1.32T', vol: '28.9B',  sector: 'Crypto',  pe: null },
  { symbol: 'ETH',      name: 'Ethereum',           price: 3_512.40,  change:  2.33, mktCap: '421B',  vol: '14.2B',  sector: 'Crypto',  pe: null },
]

export const SECTORS = [
  { name: 'Technology', change:  2.14 },
  { name: 'Healthcare', change: -0.78 },
  { name: 'Finance',    change:  1.03 },
  { name: 'Energy',     change: -1.55 },
  { name: 'Consumer',   change:  0.44 },
  { name: 'Crypto',     change: -2.11 },
  { name: 'Semicon',    change:  3.82 },
  { name: 'E-Commerce', change:  0.91 },
]

export const NEWS = [
  { h: 'Fed signals pause in rate hikes amid cooling inflation data',  t: '2m',  tag: 'Macro',    up: true  },
  { h: 'NVIDIA smashes earnings estimates on AI chip demand surge',    t: '14m', tag: 'Earnings', up: true  },
  { h: 'Tesla deliveries miss Q1 forecasts; shares slide pre-market', t: '31m', tag: 'EV',       up: false },
  { h: 'Apple eyes OpenAI partnership to power next-gen Siri',        t: '1h',  tag: 'Tech',     up: true  },
  { h: 'Crypto markets reel as Bitcoin drops below $67K support',     t: '2h',  tag: 'Crypto',   up: false },
]

export const PORTFOLIO_HOLDINGS = [
  { symbol: 'AAPL', shares: 15, avgCost: 158.40 },
  { symbol: 'NVDA', shares:  5, avgCost: 620.00 },
  { symbol: 'MSFT', shares:  8, avgCost: 380.00 },
  { symbol: 'META', shares:  6, avgCost: 460.00 },
  { symbol: 'TSLA', shares: 12, avgCost: 210.00 },
]

export const PORTFOLIO_COLORS = ['#6366f1', '#00d4aa', '#f59e0b', '#ef4444', '#8b5cf6']

export const INDEX_STOCK_MAP = {
  nifty:  'RELIANCE',
  sensex: 'TCS',
  nasdaq: 'AAPL',
  btc:    'BTC',
}

export const TIME_RANGES = ['1D', '1W', '1M', '3M', '1Y']
export const TIME_PTS    = { '1D': 30, '1W': 48, '1M': 60, '3M': 72, '1Y': 90 }
export const TIME_VOL    = { '1D': .012, '1W': .016, '1M': .022, '3M': .028, '1Y': .038 }
