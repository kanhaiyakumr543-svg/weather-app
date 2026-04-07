// src/components/Navbar.jsx
// Top navigation bar with logo, nav links, unit toggle

import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useWeather } from '../context/WeatherContext'
import './Navbar.css'

export default function Navbar() {
  const { state, dispatch, ACTIONS } = useWeather()

  return (
    <motion.nav
      className="navbar"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="navbar-inner">
        {/* Logo */}
        <NavLink to="/" className="nav-logo">
          <span className="logo-icon">⛅</span>
          <span className="logo-text">Nimbus</span>
        </NavLink>

        {/* Nav links */}
        <div className="nav-links">
          <NavLink
            to="/"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            end
          >
            Today
          </NavLink>
          <NavLink
            to="/forecast"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Forecast
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Saved
            {state.favorites.length > 0 && (
              <span className="nav-badge">{state.favorites.length}</span>
            )}
          </NavLink>
        </div>

        {/* Unit toggle */}
        <motion.button
          className="unit-toggle"
          onClick={() => dispatch({ type: ACTIONS.TOGGLE_UNIT })}
          whileTap={{ scale: 0.92 }}
          title="Toggle temperature unit"
        >
          <motion.span
            key={state.unit}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
          >
            {state.unit === 'metric' ? '°C' : '°F'}
          </motion.span>
        </motion.button>
      </div>
    </motion.nav>
  )
}
