// src/components/HourlyForecast.jsx
// Horizontal scrolling 24-hour forecast strip

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useWeather } from '../context/WeatherContext'
import { formatTemp, formatTime, weatherIcon } from '../utils/weatherUtils'
import './HourlyForecast.css'

export default function HourlyForecast() {
  const { state } = useWeather()
  const { hourly, unit, weather } = state
  const scrollRef = useRef(null)

  if (!hourly?.length) return null

  const timezone = weather?.timezone ?? 0

  return (
    <motion.div
      className="hourly-section"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
    >
      <h2 className="section-title">Hourly Forecast</h2>

      <div className="hourly-scroll" ref={scrollRef}>
        {hourly.map((item, i) => {
          const icon = weatherIcon(item.weather[0].icon)
          const isNow = i === 0
          return (
            <motion.div
              key={item.dt}
              className={`hourly-item ${isNow ? 'now' : ''}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -3, scale: 1.03 }}
            >
              <span className="hour-time">
                {isNow ? 'Now' : formatTime(item.dt, timezone)}
              </span>
              <span className="hour-icon">{icon.emoji}</span>
              <span className="hour-temp">
                {formatTemp(item.main.temp, unit)}
              </span>
              {/* Pop probability */}
              {item.pop > 0 && (
                <span className="hour-pop" title="Chance of precipitation">
                  💧 {Math.round(item.pop * 100)}%
                </span>
              )}
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
