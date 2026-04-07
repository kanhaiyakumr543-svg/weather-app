// src/components/SearchBar.jsx
// ============================================
// Animated search bar with city autocomplete,
// history dropdown, and geolocation button
// ============================================

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWeather } from '../context/WeatherContext'
import { useWeatherData } from '../hooks/useWeatherData'
import './SearchBar.css'

export default function SearchBar() {
  const { state } = useWeather()
  const { fetchByCity, fetchCurrentLocation, fetchSuggestions } = useWeatherData()

  const [query,        setQuery]        = useState('')
  const [suggestions,  setSuggestions]  = useState([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [activeIdx,    setActiveIdx]    = useState(-1)
  const [locating,     setLocating]     = useState(false)

  const inputRef    = useRef(null)
  const debounceRef = useRef(null)

  // Debounced autocomplete
  const handleChange = useCallback((e) => {
    const val = e.target.value
    setQuery(val)
    setActiveIdx(-1)

    clearTimeout(debounceRef.current)
    if (val.length < 2) {
      setSuggestions([])
      setShowDropdown(val === '' && state.history.length > 0)
      return
    }

    debounceRef.current = setTimeout(async () => {
      const results = await fetchSuggestions(val)
      setSuggestions(results)
      setShowDropdown(results.length > 0 || state.history.length > 0)
    }, 300)
  }, [fetchSuggestions, state.history])

  // Submit search
  const handleSubmit = (cityName) => {
    const name = cityName || query
    if (!name.trim()) return
    fetchByCity(name)
    setQuery(name)
    setShowDropdown(false)
    setSuggestions([])
    inputRef.current?.blur()
  }

  // Keyboard navigation
  const handleKeyDown = (e) => {
    const items = suggestions.length ? suggestions.map(s => s.label) : state.history
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx(i => Math.min(i + 1, items.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx(i => Math.max(i - 1, -1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (activeIdx >= 0) {
        handleSubmit(suggestions.length ? suggestions[activeIdx].label : items[activeIdx])
      } else {
        handleSubmit()
      }
    } else if (e.key === 'Escape') {
      setShowDropdown(false)
      inputRef.current?.blur()
    }
  }

  // Geolocation
  const handleLocate = async () => {
    setLocating(true)
    fetchCurrentLocation()
    setTimeout(() => setLocating(false), 2000)
  }

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest('.search-wrapper')) setShowDropdown(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const displayItems = suggestions.length > 0 ? suggestions : []
  const historyItems = suggestions.length === 0 ? state.history : []

  return (
    <div className="search-wrapper">
      <motion.div
        className="search-bar"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        {/* Search icon */}
        <span className="search-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </span>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowDropdown(state.history.length > 0 || query.length >= 2)}
          placeholder="Search city…"
          autoComplete="off"
          spellCheck="false"
          className="search-input"
          aria-label="Search for a city"
        />

        {/* Clear button */}
        <AnimatePresence>
          {query && (
            <motion.button
              className="search-clear"
              onClick={() => { setQuery(''); setSuggestions([]); inputRef.current?.focus() }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              aria-label="Clear search"
            >
              ✕
            </motion.button>
          )}
        </AnimatePresence>

        {/* Locate me button */}
        <motion.button
          className={`search-locate ${locating ? 'locating' : ''}`}
          onClick={handleLocate}
          whileTap={{ scale: 0.9 }}
          title="Use my location"
          aria-label="Use my location"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
          </svg>
        </motion.button>
      </motion.div>

      {/* Dropdown */}
      <AnimatePresence>
        {showDropdown && (
          <motion.div
            className="search-dropdown"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {/* Autocomplete suggestions */}
            {displayItems.length > 0 && (
              <div className="dropdown-section">
                <span className="dropdown-label">Suggestions</span>
                {displayItems.map((s, i) => (
                  <button
                    key={s.label}
                    className={`dropdown-item ${activeIdx === i ? 'active' : ''}`}
                    onMouseDown={() => handleSubmit(s.label)}
                    onMouseEnter={() => setActiveIdx(i)}
                  >
                    <span className="item-icon">📍</span>
                    {s.label}
                  </button>
                ))}
              </div>
            )}

            {/* Recent searches */}
            {historyItems.length > 0 && (
              <div className="dropdown-section">
                <span className="dropdown-label">Recent</span>
                {historyItems.map((h, i) => (
                  <button
                    key={h}
                    className={`dropdown-item ${activeIdx === i ? 'active' : ''}`}
                    onMouseDown={() => handleSubmit(h)}
                    onMouseEnter={() => setActiveIdx(i)}
                  >
                    <span className="item-icon">🕐</span>
                    {h}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
