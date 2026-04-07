// src/utils/weatherUtils.js
// ============================================
// Pure utility functions for weather data
// formatting, icons, and colour mapping
// ============================================

// Format Unix timestamp → "Mon, 12 Jan"
export const formatDate = (unix, opts = {}) => {
  const date = new Date(unix * 1000)
  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    ...opts,
  })
}

// Format Unix timestamp → "14:30"
export const formatTime = (unix, timezone = 0) => {
  const localMs   = (unix + timezone) * 1000
  const utcDate   = new Date(localMs)
  const hh        = String(utcDate.getUTCHours()).padStart(2, '0')
  const mm        = String(utcDate.getUTCMinutes()).padStart(2, '0')
  return `${hh}:${mm}`
}

// Round temperature and add unit symbol
export const formatTemp = (temp, unit = 'metric') => {
  const symbol = unit === 'metric' ? '°C' : '°F'
  return `${Math.round(temp)}${symbol}`
}

// Beaufort / descriptive wind speed label
export const formatWind = (speed, unit = 'metric') => {
  const s      = Math.round(speed)
  const suffix = unit === 'metric' ? ' m/s' : ' mph'
  return `${s}${suffix}`
}

// Map OpenWeatherMap icon code → emoji + label
export const weatherIcon = (code = '') => {
  const map = {
    '01d': { emoji: '☀️',  label: 'Clear sky' },
    '01n': { emoji: '🌙',  label: 'Clear night' },
    '02d': { emoji: '⛅',  label: 'Few clouds' },
    '02n': { emoji: '⛅',  label: 'Few clouds' },
    '03d': { emoji: '🌥️', label: 'Scattered clouds' },
    '03n': { emoji: '🌥️', label: 'Scattered clouds' },
    '04d': { emoji: '☁️',  label: 'Overcast' },
    '04n': { emoji: '☁️',  label: 'Overcast' },
    '09d': { emoji: '🌧️', label: 'Shower rain' },
    '09n': { emoji: '🌧️', label: 'Shower rain' },
    '10d': { emoji: '🌦️', label: 'Rain' },
    '10n': { emoji: '🌧️', label: 'Rain night' },
    '11d': { emoji: '⛈️', label: 'Thunderstorm' },
    '11n': { emoji: '⛈️', label: 'Thunderstorm' },
    '13d': { emoji: '❄️',  label: 'Snow' },
    '13n': { emoji: '❄️',  label: 'Snow' },
    '50d': { emoji: '🌫️', label: 'Mist' },
    '50n': { emoji: '🌫️', label: 'Mist' },
  }
  return map[code] ?? { emoji: '🌡️', label: 'Unknown' }
}

// Map condition ID → background colour accent
export const conditionAccent = (id) => {
  if (!id) return 'var(--sky)'
  if (id >= 200 && id < 300) return '#7a6fff' // thunderstorm
  if (id >= 300 && id < 400) return '#6699ff' // drizzle
  if (id >= 500 && id < 600) return '#4488ee' // rain
  if (id >= 600 && id < 700) return '#aaddff' // snow
  if (id >= 700 && id < 800) return '#88aacc' // mist
  if (id === 800)             return '#ffcc44' // clear
  if (id >= 801 && id < 900) return '#7799cc' // cloudy
  return 'var(--sky)'
}

// UV Index label
export const uvLabel = (uvi) => {
  if (uvi <= 2)  return { label: 'Low',       color: '#4caf50' }
  if (uvi <= 5)  return { label: 'Moderate',  color: '#ffcc44' }
  if (uvi <= 7)  return { label: 'High',      color: '#ff9800' }
  if (uvi <= 10) return { label: 'Very High', color: '#f44336' }
  return           { label: 'Extreme',        color: '#9c27b0' }
}

// Compass direction from wind degrees
export const windDirection = (deg) => {
  const dirs = ['N','NE','E','SE','S','SW','W','NW']
  return dirs[Math.round(deg / 45) % 8]
}

// Feels-like comfort label
export const feelsLikeLabel = (feels, actual) => {
  const diff = feels - actual
  if (diff > 3)  return 'Warmer than actual'
  if (diff < -3) return 'Colder than actual'
  return 'Similar to actual'
}

// Short day name from date string "2024-01-15"
export const shortDay = (dateStr) => {
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
  return days[new Date(dateStr + 'T12:00:00').getDay()]
}
