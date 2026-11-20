import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

// Target date: October 31, 2026, 11:00 AM IST
const TARGET_DATE = new Date('2026-10-31T11:00:00+05:30').getTime()

export default function CountdownWatch() {
  const [timeLeft, setTimeLeft] = useState(() => calculateTime())

  function calculateTime() {
    const now = Date.now()
    const diff = Math.max(0, TARGET_DATE - now)

    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((diff / (1000 * 60)) % 60)
    const seconds = Math.floor((diff / 1000) % 60)
    const ms = Math.floor((diff % 1000) / 10)

    return { diff, days, hours, minutes, seconds, ms }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTime())
    }, 50)
    return () => clearInterval(timer)
  }, [])

  const blocks = [
    { label: 'DAYS', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'HOURS', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'MINS', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'SECS', value: String(timeLeft.seconds).padStart(2, '0') },
  ]

  return (
    <div className="countdown-watch" data-crosshair-target>
      <div className="countdown-header">
        <div className="countdown-badge">
          <span className="countdown-dot" />
          <span className="countdown-tag">REVERSE TICK // PROTOCOL T-MINUS</span>
        </div>
        <span className="countdown-ms">.{String(timeLeft.ms).padStart(2, '0')}s</span>
      </div>

      <div className="countdown-grid">
        {blocks.map((b, idx) => (
          <div key={b.label} className="countdown-card">
            <span className="countdown-val">{b.value}</span>
            <span className="countdown-label">{b.label}</span>
            {idx < blocks.length - 1 && <span className="countdown-sep">:</span>}
          </div>
        ))}
      </div>

      <div className="countdown-footer">
        <span className="countdown-info">KICKOFF · 31 OCTOBER 2026 · 11:00 AM IST</span>
        <div className="countdown-bar">
          <div className="countdown-bar-fill" style={{ width: `${(timeLeft.seconds / 60) * 100}%` }} />
        </div>
      </div>
    </div>
  )
}

