
import React from 'react'
import "./Navbar.css"

function Navbar() {
  return (
    <header className='header'>

      {/* Logo */}
      <div className='logo'>
        <div className='logo-icon'>P</div>
        <h2>Pattern<span>Master</span></h2>
      </div>

      {/* Only One Navigation Link */}
      <nav className='nav-links'>
       <a href="tel:+923241942681" className='active'>
          Contact
          
        </a>
      </nav>

    </header>
  )
}

export default Navbar;