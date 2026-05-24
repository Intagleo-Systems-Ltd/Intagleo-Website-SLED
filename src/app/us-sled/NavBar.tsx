'use client'
import { useState } from 'react'
import { BrandLockup } from './BrandLockup'

export function NavBar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a href="#" className="brand" aria-label="Intagleo Systems U.S. Public Sector — home">
            <BrandLockup />
            <div className="div" aria-hidden="true" />
            <div className="practice">U.S. Public Sector</div>
          </a>
          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#services">Services</a>
            <a href="#sectors">Sectors</a>
            <a href="#work">Past Performance</a>
            <a href="#teaming">Teaming</a>
            <a href="#compliance">Compliance</a>
            <a href="#contact" className="cta">Schedule a Briefing</a>
          </nav>
          <button
            className="nav-toggle"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`bar bar-1${open ? ' open' : ''}`} />
            <span className={`bar bar-2${open ? ' open' : ''}`} />
            <span className={`bar bar-3${open ? ' open' : ''}`} />
          </button>
        </div>
      </header>

      {open && (
        <nav id="mobile-nav" className="mobile-menu" aria-label="Mobile navigation">
          <a href="#services" onClick={close}>Services</a>
          <a href="#sectors" onClick={close}>Sectors</a>
          <a href="#work" onClick={close}>Past Performance</a>
          <a href="#teaming" onClick={close}>Teaming</a>
          <a href="#compliance" onClick={close}>Compliance</a>
          <a href="#contact" className="cta" onClick={close}>Schedule a Briefing</a>
        </nav>
      )}
    </>
  )
}
