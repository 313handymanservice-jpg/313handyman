import { useState } from 'react'
import { Link } from '@tanstack/react-router'

export function SiteNav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="site-nav" role="navigation" aria-label="Main navigation">
      <div className="nav-inner">
        <Link to="/" className="nav-logo"><span>313</span>HANDYMAN<span className="logo-badge">DETROIT</span></Link>
        <button
          className="nav-toggle"
          id="nav-toggle"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          <span></span><span></span><span></span>
        </button>
        <ul className={`nav-links${open ? ' open' : ''}`} id="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/service-area">Service Area</Link></li>
          <li><Link to="/reviews">Reviews</Link></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact" className="nav-cta">Get a Quote</Link></li>
        </ul>
      </div>
    </nav>
  )
}
