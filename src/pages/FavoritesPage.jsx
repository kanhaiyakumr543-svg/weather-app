// src/pages/FavoritesPage.jsx
// ============================================
// Saved cities page. Clicking a card loads
// that city's weather and navigates to Home.
// ============================================

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useWeather } from '../context/WeatherContext'
import { useWeatherData } from '../hooks/useWeatherData'
import './FavoritesPage.css'

// Individual favorite city card
function FavoriteCard({ city, index, onSelect, onRemove }) {
  return (
    <motion.div
      className="fav-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ delay: index * 0.06 }}
      layout
    >
      <button className="fav-card-body" onClick={() => onSelect(city)}>
        <span className="fav-city-icon">📍</span>
        <div className="fav-city-info">
          <span className="fav-city-name">{city}</span>
          <span className="fav-city-hint">Tap to load weather</span>
        </div>
        <span className="fav-arrow">→</span>
      </button>
      <button
        className="fav-remove"
        onClick={() => onRemove(city)}
        title="Remove from saved"
      >
        ✕
      </button>
    </motion.div>
  )
}

export default function FavoritesPage() {
  const { state, dispatch, ACTIONS } = useWeather()
  const { fetchByCity } = useWeatherData()
  const navigate = useNavigate()
  const [removing, setRemoving] = useState(null)

  const handleSelect = (city) => {
    fetchByCity(city)
    navigate('/')
  }

  const handleRemove = (city) => {
    setRemoving(city)
    setTimeout(() => {
      dispatch({ type: ACTIONS.REMOVE_FAVORITE, payload: city })
      setRemoving(null)
    }, 200)
  }

  return (
    <div className="favorites-page">
      <motion.div
        className="favorites-header"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="favorites-title">Saved Cities</h1>
        <p className="favorites-sub">
          {state.favorites.length === 0
            ? 'Star a city on the home page to save it here'
            : `${state.favorites.length} saved location${state.favorites.length > 1 ? 's' : ''}`}
        </p>
      </motion.div>

      <AnimatePresence mode="popLayout">
        {state.favorites.length > 0 ? (
          <motion.div className="favorites-list" layout>
            {state.favorites.map((city, i) => (
              <FavoriteCard
                key={city}
                city={city}
                index={i}
                onSelect={handleSelect}
                onRemove={handleRemove}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            className="empty-state"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="empty-icon">⭐</div>
            <p className="empty-text">No saved cities yet</p>
            <p className="empty-hint">
              Search for a city and tap the ☆ star icon to save it here.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recent search history */}
      {state.history.length > 0 && (
        <motion.div
          className="history-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="history-title">Recent Searches</h2>
          <div className="history-chips">
            {state.history.map((city) => (
              <motion.button
                key={city}
                className="history-chip"
                onClick={() => handleSelect(city)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                🕐 {city}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
