<<<<<<< HEAD
# ⛅ Nimbus — Advanced Weather App

A production-grade weather application built with **React 18**, **Context API**, **React Router v6**, **Framer Motion animations**, and **OpenWeatherMap API**.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Add your API key
Open `src/hooks/useWeatherData.js` and replace:
```js
const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'
```
Get a **free** key at → https://openweathermap.org/api  
(Free tier supports current weather + 5-day forecast)

### 3. Run the dev server
```bash
npm run dev
```
Open http://localhost:5173

### 4. Build for production
```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
nimbus-weather-app/
├── index.html                     HTML entry point
├── package.json                   Dependencies
├── vite.config.js                 Vite bundler config
└── src/
    ├── main.jsx                   App root — Router, Provider, page transitions
    ├── styles/
    │   └── global.css             CSS variables, resets, keyframe animations
    ├── context/
    │   └── WeatherContext.jsx     Context API + useReducer — global state
    ├── hooks/
    │   └── useWeatherData.js      Custom hook — API calls, geolocation, autocomplete
    ├── utils/
    │   └── weatherUtils.js        Pure helpers — formatting, icons, colors
    ├── components/
    │   ├── Navbar.jsx             Sticky navbar, unit toggle, nav links
    │   ├── SearchBar.jsx          Debounced search with autocomplete dropdown
    │   ├── WeatherCard.jsx        Hero card — animated sun/rain/snow visuals
    │   ├── HourlyForecast.jsx     24-hour horizontal scrollable strip
    │   └── DailyForecast.jsx      7-day forecast with animated temp bars
    └── pages/
        ├── Home.jsx               Dashboard — search + current weather
        ├── ForecastPage.jsx       Expanded 7-day view with expandable rows
        └── FavoritesPage.jsx      Saved cities + recent search history
```

---

## ✨ Features

| Feature | Details |
|---|---|
| 🔍 Smart Search | Debounced city autocomplete via OpenWeatherMap Geocoding API |
| 📍 Geolocation | One-click "use my location" with browser Geolocation API |
| 🌡️ Unit Toggle | Switch between °C / °F globally with a single button |
| ⭐ Favorites | Save cities; persists across sessions via `localStorage` |
| 🕐 History | Last 8 searches saved and shown in dropdown |
| 📅 7-Day Forecast | Daily highs/lows with animated proportional temperature bars |
| ⏱️ Hourly Forecast | 24-hour scrollable strip with precipitation probability |
| 🎞️ Animations | Framer Motion page transitions, staggered list reveals, weather visuals |
| 🌧️ Weather Visuals | Animated SVG-style sun (rotating rays), rain drops, snowflakes, clouds |
| 💾 Persistence | `localStorage` saves: unit, favorites, history, last city |
| 📱 Responsive | Mobile-first layout, works on all screen sizes |

---

## 🛠️ Tech Stack

- **React 18** — UI library
- **Vite** — Lightning-fast dev server & bundler
- **React Router v6** — Client-side routing with animated transitions
- **Framer Motion** — Declarative animations and page transitions
- **Context API + useReducer** — Global state management (no Redux needed)
- **OpenWeatherMap API** — Weather data (free tier)
- **CSS Custom Properties** — Design tokens, theming, animations

---

## 🎨 Design

Dark luxury atmospheric theme:
- **Background**: Deep navy `#0a0e1a` with subtle radial gradients
- **Typography**: Playfair Display (display) + DM Sans (body)
- **Cards**: Layered surface depths with thin borders
- **Animations**: Physics-based spring animations, float/pulse effects

---

## 📡 API Endpoints Used

| Endpoint | Purpose |
|---|---|
| `/data/2.5/weather` | Current weather by city or coords |
| `/data/2.5/forecast` | 5-day / 3-hour forecast |
| `/geo/1.0/direct` | City name → coordinates (autocomplete) |

All are available on the **free tier** (1,000 calls/day).
=======
# WEATHER-APP
>>>>>>> 226022771d723e1a68dfb5e5d6b195edc7e03d6f
