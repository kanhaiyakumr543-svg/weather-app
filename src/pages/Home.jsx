// src/pages/Home.jsx
// ============================================
// Main dashboard page: search + current weather
// + hourly forecast. Fetches on mount using
// last searched city from context.
// ============================================

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWeather } from '../context/WeatherContext'
import { useWeatherData } from '../hooks/useWeatherData'
import SearchBar from '../components/SearchBar'
import WeatherCard from '../components/WeatherCard'
import HourlyForecast from '../components/HourlyForecast'
import './Home.css'

// Loading skeleton
function Skeleton() {
  return (
    <div className="skeleton-wrap">
      <div className="skeleton" style={{ height: 220, borderRadius: 22, marginBottom: 12 }} />
      <div className="skeleton" style={{ height: 130, borderRadius: 22 }} />
    </div>
  )
}

// Error message
function ErrorBanner({ message, onDismiss }) {
  return (
    <motion.div
      className="error-banner"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <span>⚠️ {message}</span>
      <button onClick={onDismiss} className="error-dismiss">✕</button>
    </motion.div>
  )
}

export default function Home() {
  const { state, dispatch, ACTIONS } = useWeather()
  const { fetchByCity } = useWeatherData()
  const { weather, loading, error, city } = state

  // Auto-fetch on first load
  useEffect(() => {
    if (!weather) {
      fetchByCity(city)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="home-page">
      {/* Search */}
      <motion.div
        className="search-section"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <SearchBar />
      </motion.div>

      {/* Error */}
      <AnimatePresence>
        {error && (
          <ErrorBanner
            message={error}
            onDismiss={() => dispatch({ type: ACTIONS.CLEAR_ERROR })}
          />
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="content-stack">
        {loading ? (
          <Skeleton />
        ) : (
          <AnimatePresence mode="wait">
            {weather && (
              <motion.div
                key={weather.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="weather-content"
              >
                <WeatherCard />
                <HourlyForecast />
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {/* Welcome state — no search yet */}
        {!loading && !weather && !error && (
          <motion.div
            className="welcome-state"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="welcome-icon">🌍</div>
            <h2 className="welcome-heading">Where in the world?</h2>
            <p className="welcome-sub">Search a city above to see live weather</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
