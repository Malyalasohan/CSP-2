import React from 'react'
import './Navbar.css'
import logo from '../Assets/logo.png'
import cart_icon from '../Assets/cart_icon.png'
const Navbar = () => {
  return (
    <div className='navbar'>
      <div className='navbar__logo'>
        <img src={logo} alt='' />
        <p>KL</p>
      </div>

        
    </div>
  )
}

export default Navbar