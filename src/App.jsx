import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Background from './components/Background.jsx'
import Landing from './pages/Landing.jsx'
import Gender from './pages/Gender.jsx'
import Services from './pages/Services.jsx'

export default function App() {
  const location = useLocation()
  return (
    <>
      <Background />
      {/* mode="wait": current page fades to black first, then the next one fades in (as in the video) */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/select" element={<Gender />} />
          <Route path="/services/:gender/:step" element={<Services />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
      <Analytics />
      <SpeedInsights />
    </>
  )
}
