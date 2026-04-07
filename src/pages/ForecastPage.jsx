// src/pages/ForecastPage.jsx
// ============================================
// Extended forecast page showing 7-day view,
// wind & humidity detail, and day expansion
// ============================================

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWeather } from '../context/WeatherContext'
import { useWeatherData } from '../hooks/useWeatherData'
import { useEffect } from 'react'
import DailyForecast from '../components/DailyForecast'
import SearchBar from '../components/SearchBar'
import { formatTemp, weatherIcon, shortDay, formatWind } from '../utils/weatherUtils'
import './ForecastPage.css'

// Detail card that expands on day click
function DayDetail({ day, unit, onClose }) {
  const icon = weatherIcon(day.icon)
  return (
    <motion.div
      className="day-detail-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.22 }}
    >
      <div className="detail-header">
        <span className="detail-day">
          {shortDay(day.date)} · {new Date(day.date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}
        </span>
        <button className="detail-close" onClick={onClose}>✕</button>
      </div>
      <div className="detail-body">
        <span className="detail-icon">{icon.emoji}</span>
        <div className="detail-temps">
          <span className="detail-max">{formatTemp(day.tempMax, unit)}</span>
          <span className="detail-sep">/</span>
          <span className="detail-min">{formatTemp(day.tempMin, unit)}</span>
        </div>
        <p className="detail-desc" style={{ textTransform: 'capitalize' }}>{day.description}</p>
      </div>
      <div className="detail-stats">
        <div className="detail-stat">
          <span>💧</span>
          <span>Humidity</span>
          <strong>{day.humidity}%</strong>
        </div>
        <div className="detail-stat">
          <span>💨</span>
          <span>Wind</span>
          <strong>{formatWind(day.wind, unit)}</strong>
        </div>
      </div>
    </motion.div>
  )
}

export default function ForecastPage() {
  const { state } = useWeather()
  const { fetchByCity } = useWeatherData()
  const { forecast, weather, unit, loading } = state
  const [selectedDay, setSelectedDay] = useState(null)

  useEffect(() => {
    if (!weather) fetchByCity(state.city)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="forecast-page">
      <div className="search-section">
        <SearchBar />
      </div>

      {weather && (
        <motion.div
          className="forecast-location"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h1 className="forecast-title">
            {weather.name} <span className="forecast-country">{weather.sys.country}</span>
          </h1>
          <p className="forecast-sub">7-day extended forecast</p>
        </motion.div>
      )}

      {loading && (
        <div className="skeleton-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[...Array(3)].map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 60, borderRadius: 14 }} />
          ))}
        </div>
      )}

      {!loading && forecast.length > 0 && (
        <>
          {/* Clickable forecast rows */}
          <motion.div
            className="forecast-cards"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {forecast.map((day, i) => {
              const icon = weatherIcon(day.icon)
              const isSelected = selectedDay?.date === day.date
              return (
                <motion.button
                  key={day.date}
                  className={`forecast-row ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedDay(isSelected ? null : day)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ x: 4 }}
                >
                  <span className="frow-day">
                    {i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : shortDay(day.date)}
                  </span>
                  <span className="frow-icon">{icon.emoji}</span>
                  <span className="frow-desc">{day.description}</span>
                  <span className="frow-range">
                    <span className="frow-max">{formatTemp(day.tempMax, unit)}</span>
                    <span className="frow-divider">/</span>
                    <span className="frow-min">{formatTemp(day.tempMin, unit)}</span>
                  </span>
                  <span className="frow-arrow">{isSelected ? '▲' : '▼'}</span>
                </motion.button>
              )
            })}
          </motion.div>

          {/* Expanded day detail */}
          <AnimatePresence>
            {selectedDay && (
              <DayDetail
                day={selectedDay}
                unit={unit}
                onClose={() => setSelectedDay(null)}
              />
            )}
          </AnimatePresence>
        </>
      )}

      {/* Full visual chart from DailyForecast */}
      {!loading && <DailyForecast />}
    </div>
  )
}
