import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const isActive = (path) => location.pathname === path
  const closeMenu = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src="/assets/Logo-full.png.jpg" alt="AL Raheem Placements" className="navbar-logo-img" />
        </Link>

        <nav className={`navbar-links ${open ? 'mobile-open' : ''}`}>
          <Link to="/" className={isActive('/') ? 'active' : ''} onClick={closeMenu}>Home</Link>
          <Link to="/hire-developers" className={isActive('/hire-developers') ? 'active' : ''} onClick={closeMenu}>Find Talent</Link>
          <Link to="/register-company" className={isActive('/register-company') ? 'active' : ''} onClick={closeMenu}>Post a Requirement</Link>
          <Link to="/find-jobs" className={isActive('/find-jobs') ? 'active' : ''} onClick={closeMenu}>Browse Jobs</Link>
          <Link to="/hiring-packages" className={isActive('/hiring-packages') ? 'active' : ''} onClick={closeMenu}>Our Packages</Link>
        </nav>

        <div className="navbar-actions">
          <Link to="/register-employee" className="btn btn-outline btn-sm">Join as Talent</Link>
          <Link to="/register-company" className="btn btn-primary btn-sm">Hire Talent</Link>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
