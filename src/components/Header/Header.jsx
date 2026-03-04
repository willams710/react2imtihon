import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom'
import { CiSearch } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { CgShoppingCart } from "react-icons/cg";


function Header() {
  return (
   <header>
      <div className="logo"><h1>Exclusive</h1></div>
      <nav>
        <ul className='header_link'>
        <li><Link to="/">Home</Link></li>
        <li><Link nk to="/contact">Contact</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/signup">Sign Up</Link></li>
        </ul>
      </nav>
      <div className="btns_head">
     <div className="btnhead1"><input placeholder='What are you looking for?' type="text" /> <CiSearch className='search' /></div>
     <div className="btnhead"><CiHeart className='heart' /></div>
     <div className="btnhead"><CgShoppingCart className='cart' /></div>
      </div>
   </header>
  )
}

export default Header
