// src/main.jsx
// ============================================
// React app bootstrap: sets up providers,
// router, and page-level animated transitions
// ============================================

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { WeatherProvider } from './context/WeatherContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ForecastPage from './pages/ForecastPage'
import FavoritesPage from './pages/FavoritesPage'

// Page transition wrapper
const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0,  transition: { duration: 0.28, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.18, ease: 'easeIn'  } },
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} {...pageVariants}>
        <Routes location={location}>
          <Route path="/"          element={<Home />} />
          <Route path="/forecast"  element={<ForecastPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          {/* 404 fallback */}
          <Route path="*" element={
            <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🌫️</div>
              <p style={{ fontSize: 18, color: 'var(--text-secondary)' }}>Page not found</p>
            </div>
          } />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function App() {
  return (
    <WeatherProvider>
      <BrowserRouter>
        <Navbar />
        <main>
          <AnimatedRoutes />
        </main>
      </BrowserRouter>
    </WeatherProvider>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
