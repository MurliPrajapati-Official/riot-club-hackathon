import { useEffect, useLayoutEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Intro from './components/Intro.jsx'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Crosshair from './components/Crosshair.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Event from './pages/Event.jsx'
import Tracks from './pages/Tracks.jsx'
import Involved from './pages/Involved.jsx'
import Faq from './pages/Faq.jsx'
import Register from './pages/Register.jsx'
import NotFound from './pages/NotFound.jsx'

gsap.registerPlugin(ScrollTrigger, useGSAP)
window.history.scrollRestoration = 'manual'

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const TITLES = {
  '/': 'HackKnights 1.0 · The R!OT Club',
  '/about': 'About · The R!OT Club',
  '/event': 'The Event · HackKnights 1.0',
  '/tracks': 'Tracks · HackKnights 1.0',
  '/get-involved': 'Get Involved · The R!OT Club',
  '/faq': 'FAQ · HackKnights 1.0',
  '/register': 'Register · HackKnights 1.0',
}

function Shell() {
  const location = useLocation()
  // The intro only plays when someone lands on the home page.
  const [ready, setReady] = useState(prefersReduced || location.pathname !== '/')

  useEffect(() => {
    document.body.classList.toggle('locked', !ready)
    if (ready) ScrollTrigger.refresh()
  }, [ready])

  useLayoutEffect(() => {
    document.title = TITLES[location.pathname] || 'The R!OT Club'
  }, [location.pathname])

  return (
    <>
      <Crosshair
        color="#00ffa3"
        targetEffect="lock"
        thickness={1}
        opacity={0.85}
        smoothing={0.25}
        showCoordinates
        clickPulse
      />
      {!ready && <Intro onDone={() => setReady(true)} />}
      <Nav ready={ready} />
      <AnimatePresence
        mode="wait"
        onExitComplete={() => {
          window.scrollTo(0, 0)
        }}
      >
        {/* Opacity only: a transform here would break GSAP pinning. */}
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } }}
          exit={{ opacity: 0, transition: { duration: 0.3, ease: 'easeIn' } }}
          onAnimationStart={() => requestAnimationFrame(() => ScrollTrigger.refresh())}
        >
          <main>
            <Routes location={location}>
              <Route path="/" element={<Home ready={ready} />} />
              <Route path="/about" element={<About />} />
              <Route path="/event" element={<Event />} />
              <Route path="/tracks" element={<Tracks />} />
              <Route path="/get-involved" element={<Involved />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  )
}
