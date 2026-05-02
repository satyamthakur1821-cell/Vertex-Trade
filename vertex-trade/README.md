# ⚡ Vertex Trade — Premium Stock Market Dashboard

A full-featured, production-ready stock market dashboard built with React + Vite + Tailwind CSS.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔑 Demo Login
| Email             | Password   |
|-------------------|------------|
| satyam@vertex.io  | satyam123  |

> Or click **"Try Demo Account"** on the login page — logs in as **Satyam Singh**.

## 📁 Project Structure

```
vertex-trade/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI primitives
│   │   │   ├── Badge.jsx
│   │   │   ├── ChartTooltip.jsx
│   │   │   ├── Skeleton.jsx
│   │   │   ├── Sparkline.jsx
│   │   │   ├── ToastStack.jsx
│   │   │   └── Toggle.jsx
│   │   ├── IndexCard.jsx    # Market index card with sparkline
│   │   ├── MainChart.jsx    # Interactive area chart + volume
│   │   ├── Navbar.jsx       # Top bar with search, theme, user menu
│   │   ├── NewsFeed.jsx     # Market news section
│   │   ├── SearchOverlay.jsx # ⌘K search modal
│   │   ├── Sidebar.jsx      # Left nav with live clock
│   │   └── WatchlistPanel.jsx
│   ├── data/
│   │   └── mockData.js      # All static mock data
│   ├── hooks/
│   │   ├── useMarketData.js # Live price simulation hook
│   │   ├── useTheme.js      # Dark/light mode
│   │   ├── useToast.js      # Toast notifications
│   │   └── useWatchlist.js  # Watchlist state
│   ├── pages/
│   │   ├── Dashboard.jsx    # Main overview
│   │   ├── Login.jsx        # Auth page (login + signup)
│   │   ├── Markets.jsx      # Gainers/losers/heatmap
│   │   ├── Portfolio.jsx    # Holdings + donut chart
│   │   ├── Settings.jsx     # App settings
│   │   └── Watchlist.jsx    # Watchlist management
│   ├── utils/
│   │   └── helpers.js       # Utility functions
│   ├── App.jsx              # Root with routing + auth
│   ├── index.css            # Global styles + Tailwind
│   └── main.jsx             # Entry point
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## ✨ Features

- 🔐 **Login / Signup** with demo account, form validation, shake error animation
- 🔓 **Sign Out** with user dropdown menu
- 📊 **Live Market Dashboard** — index cards, area chart, volume bars
- ⭐ **Watchlist** — add/remove with toasts, sparklines
- 📈 **Markets** — gainers, losers, most active + sector heatmap
- 💼 **Portfolio** — holdings table, P&L, donut allocation chart
- ⚙️ **Settings** — theme, live updates, notifications
- 🔍 **Search** — ⌘K overlay with trending chips
- 🌙 **Dark/Light mode**
- 📡 **Fake real-time updates** every 2.4s
- 🦴 **Loading skeletons**
- 🔔 **Toast notifications**
- 📱 **Responsive** (mobile-friendly)

## 🛠 Tech Stack

| Tool            | Purpose                      |
|-----------------|------------------------------|
| React 18        | UI framework                 |
| Vite            | Build tool                   |
| React Router 6  | Client-side routing          |
| Recharts        | Charts (area, bar)           |
| Lucide React    | Icon library                 |
| Tailwind CSS    | Utility styling              |
| JetBrains Mono  | Monospace font for numbers   |
| Syne            | Display font                 |
