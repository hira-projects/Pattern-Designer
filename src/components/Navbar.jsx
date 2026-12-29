

import React from 'react'
import './Navbar.css'

function Navbar() {
  return (
    <header className="header">
      <a
        href="/"
        className="logo"
        aria-label="Pattern Designer | Danish Home"
      >
        <div className="logo-icon" aria-hidden="true">P</div>

        <h2 className="logo-text">
          Pattern Designer <span>| Danish</span>
        </h2>
      </a>

      <nav className="nav-links" aria-label="Main navigation">
        <a
          href="tel:+923241942681"
          className="active"
          aria-label="Call Pattern Designer | Danish"
        >
          Contact
        </a>
      </nav>
    </header>
  )
}

export default Navbar
