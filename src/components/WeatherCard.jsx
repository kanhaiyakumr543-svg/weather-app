// src/components/WeatherCard.jsx
// ============================================
// Hero card showing current weather with
// animated weather icon, temp, and key stats
// ============================================

import { motion } from 'framer-motion'
import { useWeather } from '../context/WeatherContext'
import {
  formatTemp, formatDate, formatTime, formatWind,
  weatherIcon, conditionAccent, windDirection, feelsLikeLabel
} from '../utils/weatherUtils'
import './WeatherCard.css'

// Animated weather visual
function WeatherVisual({ code, conditionId }) {
  const accent = conditionAccent(conditionId)

  if (code?.startsWith('01')) {
    return (
      <motion.div
        className="weather-visual sun"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        style={{ '--accent': accent }}
      >
        <div className="sun-core" />
        {[...Array(8)].map((_, i) => (
          <div key={i} className="sun-ray" style={{ '--i': i }} />
        ))}
      </motion.div>
    )
  }

  if (code?.startsWith('09') || code?.startsWith('10')) {
    return (
      <div className="weather-visual rain-visual">
        <div className="cloud-shape" />
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="raindrop"
            style={{ '--i': i }}
            animate={{ y: [0, 50], opacity: [0, 1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.13, ease: 'linear' }}
          />
        ))}
      </div>
    )
  }

  if (code?.startsWith('13')) {
    return (
      <div className="weather-visual snow-visual">
        <div className="cloud-shape" style={{ background: '#c8dff0' }} />
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="snowflake"
            style={{ '--i': i }}
            animate={{ y: [0, 40], opacity: [0, 1, 0], rotate: [0, 180] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.25, ease: 'linear' }}
          />
        ))}
      </div>
    )
  }

  // Default cloud
  return (
    <motion.div
      className="weather-visual cloud-visual"
      animate={{ x: [-4, 4, -4] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="cloud-shape" />
      {(code?.startsWith('11')) && (
        <motion.div
          className="lightning"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 2 }}
        />
      )}
    </motion.div>
  )
}

export default function WeatherCard() {
  const { state, dispatch, ACTIONS } = useWeather()
  const { weather, unit } = state

  if (!weather) return null

  const { main, wind, sys, weather: conditions, name, timezone, visibility } = weather
  const condition   = conditions[0]
  const icon        = weatherIcon(condition.icon)
  const isFavorited = state.favorites.includes(name)

  const toggleFavorite = () => {
    dispatch({
      type: isFavorited ? ACTIONS.REMOVE_FAVORITE : ACTIONS.ADD_FAVORITE,
      payload: name,
    })
  }

  return (
    <motion.div
      className="weather-card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      key={name}
    >
      {/* Header */}
      <div className="card-header">
        <div>
          <h1 className="city-name">{name}</h1>
          <p className="city-meta">
            {weather.sys.country} · {formatDate(weather.dt)}
          </p>
        </div>
        <motion.button
          className={`fav-btn ${isFavorited ? 'active' : ''}`}
          onClick={toggleFavorite}
          whileTap={{ scale: 0.85 }}
          title={isFavorited ? 'Remove from favourites' : 'Add to favourites'}
        >
          {isFavorited ? '★' : '☆'}
        </motion.button>
      </div>

      {/* Main display */}
      <div className="card-main">
        <WeatherVisual code={condition.icon} conditionId={condition.id} />

        <div className="temp-block">
          <div className="temp-value">
            {Math.round(main.temp)}
            <span className="temp-unit">{unit === 'metric' ? '°C' : '°F'}</span>
          </div>
          <p className="condition-label">{condition.description}</p>
          <p className="feels-like">
            Feels like {formatTemp(main.feels_like, unit)}
            <span className="feels-note"> · {feelsLikeLabel(main.feels_like, main.temp)}</span>
          </p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="stats-grid">
        <Stat icon="💧" label="Humidity"   value={`${main.humidity}%`} />
        <Stat icon="💨" label="Wind"       value={`${formatWind(wind.speed, unit)} ${windDirection(wind.deg)}`} />
        <Stat icon="👁️" label="Visibility" value={`${(visibility / 1000).toFixed(1)} km`} />
        <Stat icon="📊" label="Pressure"   value={`${main.pressure} hPa`} />
        <Stat icon="🌅" label="Sunrise"    value={formatTime(sys.sunrise, timezone)} />
        <Stat icon="🌇" label="Sunset"     value={formatTime(sys.sunset, timezone)} />
      </div>
    </motion.div>
  )
}

function Stat({ icon, label, value }) {
  return (
    <motion.div
      className="stat-item"
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <span className="stat-icon">{icon}</span>
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
    </motion.div>
  )
}
