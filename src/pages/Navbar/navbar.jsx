import React from 'react'
import './navbar.css'
import { CgProfile } from "react-icons/cg"; 
import { IoSearch } from "react-icons/io5";
import { PiBagSimpleBold } from "react-icons/pi";


const Navbar = () => {
  return (
    <div className='navbar'>
        <nav className='nav-items'>
            <a href="">Shop</a>
            <a href="">Explore</a>
            <span className='head'>NEW ZEALAND HONEY CO.</span>
            <a href="">About</a>
            <a href="">Rewards</a>
            <a href="">Contact</a>
            <CgProfile className='icon1'/>
            <IoSearch className='icon1'/>
            <PiBagSimpleBold className='icon1'/>
        </nav>
    </div>
  )
}

export default Navbar