import { useState, useRef } from 'react'

export default function HackerPass() {
  const cardRef = useRef(null)
  const [rotate, setRotate] = useState({ x: 0, y: 0 })
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 })

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotX = ((y - centerY) / centerY) * -12
    const rotY = ((x - centerX) / centerX) * 12

    setRotate({ x: rotX, y: rotY })
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.35,
    })
  }

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 })
    setGlare((g) => ({ ...g, opacity: 0 }))
  }

  return (
    <div className="hacker-pass-wrapper" data-crosshair-target>
      {/* Lanyard Top Slot */}
      <div className="pass-lanyard-hanger">
        <div className="pass-clip" />
        <div className="pass-slot" />
      </div>

      <div
        ref={cardRef}
        className="hacker-pass"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        }}
      >
        {/* Dynamic Glare Reflection */}
        <div
          className="pass-glare"
          style={{
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.25) 0%, rgba(0,255,163,0.15) 35%, transparent 70%)`,
            opacity: glare.opacity,
          }}
        />

        {/* Card Header */}
        <div className="pass-header">
          <div className="pass-brand">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00ffa3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <span className="pass-title">HACKKNIGHTS 1.0</span>
          </div>
          <span className="pass-chip-type">ACCESS PASS</span>
        </div>

        {/* Smart Chip & Status */}
        <div className="pass-mid">
          <div className="pass-chip" aria-hidden="true">
            <span className="chip-line" />
            <span className="chip-line" />
            <span className="chip-line" />
          </div>
          <div className="pass-status">
            <span className="status-indicator" />
            <span className="status-text">STATUS: VERIFIED</span>
          </div>
        </div>

        {/* Hacker Details */}
        <div className="pass-identity">
          <div className="pass-avatar">
            <svg viewBox="0 0 40 40" width="36" height="36" fill="none">
              <rect width="40" height="40" rx="8" fill="#13161c" />
              <circle cx="20" cy="15" r="7" stroke="#00ffa3" strokeWidth="1.8" />
              <path d="M7 34c0-6 5.8-10 13-10s13 4 13 10" stroke="#00ffa3" strokeWidth="1.8" />
            </svg>
          </div>
          <div className="pass-details">
            <p className="pass-label">HACKER ID</p>
            <p className="pass-id">HK-2026-042</p>
            <p className="pass-meta">ROLE: BUILDER / 24H SPRINT</p>
          </div>
        </div>

        {/* Event Meta */}
        <div className="pass-event-info">
          <div>
            <span className="pass-meta-label">DATE</span>
            <span className="pass-meta-val">31.10 — 01.11</span>
          </div>
          <div>
            <span className="pass-meta-label">VENUE</span>
            <span className="pass-meta-val">DELHI, NCR</span>
          </div>
          <div>
            <span className="pass-meta-label">TEAM</span>
            <span className="pass-meta-val">SOLO / 3 MAX</span>
          </div>
        </div>

        {/* Barcode & Security Strip */}
        <div className="pass-footer">
          <div className="pass-barcode">
            {Array.from({ length: 32 }).map((_, i) => (
              <span
                key={i}
                className="barcode-bar"
                style={{
                  width: (i * 7) % 3 === 0 ? '3px' : (i * 3) % 2 === 0 ? '2px' : '1px',
                  opacity: i % 5 === 0 ? 0.35 : 0.85,
                }}
              />
            ))}
          </div>
          <span className="pass-code">HK-042-AUTH</span>
        </div>
      </div>
    </div>
  )
}

