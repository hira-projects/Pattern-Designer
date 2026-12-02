

import React from 'react'
import './Navbar.css'

function Navbar() {
  return (
    <header className="header">

      {/* Logo */}
      <a href="/" className="logo" aria-label="Pattern Master Home">
        <div className="logo-icon" aria-hidden="true">P</div>
        <span className="logo-text">
          Pattern<span>Master</span>
        </span>
      </a>

      {/* Navigation */}
      <nav className="nav-links" aria-label="Main navigation">
        <a
          href="tel:+923241942681"
          className="active"
          aria-label="Call Pattern Master"
        >
          Contact
        </a>
      </nav>

    </header>
  )
}

export default Navbar
