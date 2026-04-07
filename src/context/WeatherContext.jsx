// src/context/WeatherContext.jsx
// ============================================
// Global state using React Context + useReducer
// Manages: current weather, forecasts, favorites,
//           unit preference, search history
// ============================================

import { createContext, useContext, useReducer, useEffect } from 'react'

const WeatherContext = createContext(null)

// ── Action Types ──────────────────────────────
const ACTIONS = {
  SET_WEATHER:    'SET_WEATHER',
  SET_FORECAST:   'SET_FORECAST',
  SET_HOURLY:     'SET_HOURLY',
  SET_LOADING:    'SET_LOADING',
  SET_ERROR:      'SET_ERROR',
  SET_CITY:       'SET_CITY',
  TOGGLE_UNIT:    'TOGGLE_UNIT',
  ADD_FAVORITE:   'ADD_FAVORITE',
  REMOVE_FAVORITE:'REMOVE_FAVORITE',
  ADD_HISTORY:    'ADD_HISTORY',
  CLEAR_ERROR:    'CLEAR_ERROR',
}

// ── Initial State ─────────────────────────────
const initialState = {
  city:       'London',
  weather:    null,
  forecast:   [],
  hourly:     [],
  loading:    false,
  error:      null,
  unit:       'metric',        // 'metric' | 'imperial'
  favorites:  [],
  history:    [],
}

// ── Reducer ───────────────────────────────────
function weatherReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_WEATHER:
      return { ...state, weather: action.payload, loading: false, error: null }

    case ACTIONS.SET_FORECAST:
      return { ...state, forecast: action.payload }

    case ACTIONS.SET_HOURLY:
      return { ...state, hourly: action.payload }

    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload }

    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false }

    case ACTIONS.SET_CITY:
      return { ...state, city: action.payload }

    case ACTIONS.TOGGLE_UNIT:
      return { ...state, unit: state.unit === 'metric' ? 'imperial' : 'metric' }

    case ACTIONS.ADD_FAVORITE:
      if (state.favorites.includes(action.payload)) return state
      return { ...state, favorites: [...state.favorites, action.payload] }

    case ACTIONS.REMOVE_FAVORITE:
      return { ...state, favorites: state.favorites.filter(f => f !== action.payload) }

    case ACTIONS.ADD_HISTORY: {
      const filtered = state.history.filter(h => h !== action.payload)
      return { ...state, history: [action.payload, ...filtered].slice(0, 8) }
    }

    case ACTIONS.CLEAR_ERROR:
      return { ...state, error: null }

    default:
      return state
  }
}

// ── Provider ──────────────────────────────────
export function WeatherProvider({ children }) {
  const [state, dispatch] = useReducer(weatherReducer, initialState, (init) => {
    // Rehydrate persisted data from localStorage
    try {
      const saved = localStorage.getItem('nimbus_state')
      if (saved) {
        const parsed = JSON.parse(saved)
        return {
          ...init,
          unit:      parsed.unit      ?? init.unit,
          favorites: parsed.favorites ?? init.favorites,
          history:   parsed.history   ?? init.history,
          city:      parsed.city      ?? init.city,
        }
      }
    } catch {}
    return init
  })

  // Persist selective state to localStorage
  useEffect(() => {
    localStorage.setItem('nimbus_state', JSON.stringify({
      unit:      state.unit,
      favorites: state.favorites,
      history:   state.history,
      city:      state.city,
    }))
  }, [state.unit, state.favorites, state.history, state.city])

  const value = { state, dispatch, ACTIONS }

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  )
}

// ── Custom hook ───────────────────────────────
export function useWeather() {
  const ctx = useContext(WeatherContext)
  if (!ctx) throw new Error('useWeather must be used within WeatherProvider')
  return ctx
}
