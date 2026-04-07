// src/hooks/useWeatherData.js
// ============================================
// Custom hook that fetches weather data from
// OpenWeatherMap API and populates context.
//
// API Key: Replace API_KEY below with your own
// free key from https://openweathermap.org/api
// ============================================

import { useCallback } from 'react'
import { useWeather } from '../context/WeatherContext'

// ── IMPORTANT: Replace with your API key ─────
const API_KEY = '5d4f7ad9570e9b5505bdf41bda235d3b'
const BASE    = 'https://api.openweathermap.org/data/2.5'
const GEO     = 'https://api.openweathermap.org/geo/1.0'

// ─────────────────────────────────────────────

export function useWeatherData() {
  const { state, dispatch, ACTIONS } = useWeather()
  const { unit } = state

  // Convert raw API forecast list → grouped by day
  const groupForecastByDay = (list) => {
    const map = {}
    list.forEach(item => {
      const date = item.dt_txt.split(' ')[0]
      if (!map[date]) {
        map[date] = {
          date,
          temps:       [],
          icons:       [],
          description: item.weather[0].description,
          humidity:    item.main.humidity,
          wind:        item.wind.speed,
        }
      }
      map[date].temps.push(item.main.temp)
      map[date].icons.push(item.weather[0].icon)
    })

    return Object.values(map).slice(0, 7).map(day => ({
      ...day,
      tempMin: Math.min(...day.temps),
      tempMax: Math.max(...day.temps),
      icon:    day.icons[Math.floor(day.icons.length / 2)],
    }))
  }

  // Fetch weather for a city name
  const fetchByCity = useCallback(async (cityName) => {
    if (!cityName.trim()) return

    dispatch({ type: ACTIONS.SET_LOADING, payload: true })
    dispatch({ type: ACTIONS.CLEAR_ERROR })

    try {
      // 1. Current weather
      const weatherRes = await fetch(
        `${BASE}/weather?q=${encodeURIComponent(cityName)}&units=${unit}&appid=${API_KEY}`
      )
      if (!weatherRes.ok) throw new Error('City not found')
      const weatherData = await weatherRes.json()

      // 2. 5-day / 3-hour forecast
      const forecastRes = await fetch(
        `${BASE}/forecast?q=${encodeURIComponent(cityName)}&units=${unit}&appid=${API_KEY}`
      )
      const forecastData = await forecastRes.json()

      dispatch({ type: ACTIONS.SET_WEATHER, payload: weatherData })
      dispatch({ type: ACTIONS.SET_FORECAST, payload: groupForecastByDay(forecastData.list) })
      dispatch({ type: ACTIONS.SET_HOURLY,   payload: forecastData.list.slice(0, 8) })
      dispatch({ type: ACTIONS.SET_CITY,     payload: weatherData.name })
      dispatch({ type: ACTIONS.ADD_HISTORY,  payload: weatherData.name })

    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message || 'Failed to fetch weather' })
    }
  }, [unit, dispatch, ACTIONS])

  // Fetch weather by geolocation coordinates
  const fetchByCoords = useCallback(async (lat, lon) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true })

    try {
      const [weatherRes, forecastRes] = await Promise.all([
        fetch(`${BASE}/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`),
        fetch(`${BASE}/forecast?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`),
      ])

      if (!weatherRes.ok) throw new Error('Location not available')

      const weatherData  = await weatherRes.json()
      const forecastData = await forecastRes.json()

      dispatch({ type: ACTIONS.SET_WEATHER, payload: weatherData })
      dispatch({ type: ACTIONS.SET_FORECAST, payload: groupForecastByDay(forecastData.list) })
      dispatch({ type: ACTIONS.SET_HOURLY,   payload: forecastData.list.slice(0, 8) })
      dispatch({ type: ACTIONS.SET_CITY,     payload: weatherData.name })
      dispatch({ type: ACTIONS.ADD_HISTORY,  payload: weatherData.name })

    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message })
    }
  }, [unit, dispatch, ACTIONS])

  // Get user's current location via browser Geolocation API
  const fetchCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: 'Geolocation not supported' })
      return
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => fetchByCoords(coords.latitude, coords.longitude),
      () => dispatch({ type: ACTIONS.SET_ERROR, payload: 'Location permission denied' })
    )
  }, [fetchByCoords, dispatch, ACTIONS])

  // Autocomplete city suggestions
  const fetchSuggestions = useCallback(async (query) => {
    if (query.length < 2) return []
    try {
      const res  = await fetch(`${GEO}/direct?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`)
      const data = await res.json()
      return data.map(c => ({
        label: [c.name, c.state, c.country].filter(Boolean).join(', '),
        lat:   c.lat,
        lon:   c.lon,
      }))
    } catch {
      return []
    }
  }, [])

  return { fetchByCity, fetchByCoords, fetchCurrentLocation, fetchSuggestions }
}
