// src/components/DailyForecast.jsx
// 7-day forecast with animated temp bars

import { motion } from 'framer-motion'
import { useWeather } from '../context/WeatherContext'
import { formatTemp, shortDay, weatherIcon } from '../utils/weatherUtils'
import './DailyForecast.css'

export default function DailyForecast() {
  const { state } = useWeather()
  const { forecast, unit } = state

  if (!forecast?.length) return null

  // Find global min/max for temp bar scaling
  const allMins = forecast.map(d => d.tempMin)
  const allMaxs = forecast.map(d => d.tempMax)
  const globalMin = Math.min(...allMins)
  const globalMax = Math.max(...allMaxs)
  const range = globalMax - globalMin || 1

  return (
    <motion.div
      className="daily-section"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
    >
      <h2 className="section-title">7-Day Forecast</h2>

      <div className="daily-list">
        {forecast.map((day, i) => {
          const icon      = weatherIcon(day.icon)
          const barLeft   = ((day.tempMin - globalMin) / range) * 100
          const barRight  = ((globalMax - day.tempMax) / range) * 100

          return (
            <motion.div
              key={day.date}
              className="daily-row"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
            >
              <span className="day-name">
                {i === 0 ? 'Today' : shortDay(day.date)}
              </span>

              <span className="day-icon" title={day.description}>
                {icon.emoji}
              </span>

              <div className="day-pop">
                {day.humidity > 60 && (
                  <span className="pop-badge">💧 {day.humidity}%</span>
                )}
              </div>

              <div className="day-bar-wrap">
                <span className="day-min">{formatTemp(day.tempMin, unit)}</span>
                <div className="bar-track">
                  <motion.div
                    className="bar-fill"
                    style={{
                      marginLeft: `${barLeft}%`,
                      marginRight: `${barRight}%`,
                    }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.07, ease: 'easeOut' }}
                  />
                </div>
                <span className="day-max">{formatTemp(day.tempMax, unit)}</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
