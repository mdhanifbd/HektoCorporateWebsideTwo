import React, { useEffect, useState } from 'react'
import Container from '../components/Container'
import Logo from "../assets/logo.png"
import { NavLink } from 'react-router-dom'
//import { IoIosSearch } from 'react-icons/io'
import { FiSearch } from 'react-icons/fi'


const Menu = () => {

let [isScroll, setIsScroll]= useState(false)

useEffect(() => {
  const handleScroll = () =>{
    if (window.scrollY > 130){
      setIsScroll(true)
    } else {
      setIsScroll(false)
    }
  }

  window.addEventListener("scroll",handleScroll)
  return () => window.removeEventListener("scroll",handleScroll)
},[])

  return (
    <>
   <nav className={`${isScroll ? "bg-[#f5b9d3] fixed top-0 left-0 w-full z-[99999] transition-all duration-200 ease-in-out py-3" : "bg-white w-full py-4"}`} >
    <Container>
     <div className='flex justify-between items-center' >
       <div>
        <img src={Logo} alt=''/>
       </div>
       <div >
        <ul>
            <li className='flex items-center sm:gap-2 xl:gap-5' >
                <NavLink to={"/"} className={({isActive})=> `font-lato text-[16px] font-medium ${isActive ? "text-red-500"  : "text-[#262626]"  }`} >Home</NavLink>
                <NavLink to={"/pages"} className={({isActive})=> `font-lato text-[16px] font-medium ${isActive ? "text-red-500"  : "text-[#262626]"  }`} >Pages</NavLink>
                <NavLink to={"/products"} className={({isActive})=> `font-lato text-[16px] font-medium ${isActive ? "text-red-500"  : "text-[#262626]"  }`} >Products</NavLink>
                <NavLink to={"/blog"} className={({isActive})=> `font-lato text-[16px] font-medium ${isActive ? "text-red-500"  : "text-[#262626]"  }`} >Blog</NavLink>
                <NavLink to={"/shop"} className={({isActive})=> `font-lato text-[16px] font-medium ${isActive ? "text-red-500"  : "text-[#262626]"  }`} >Shop</NavLink>
                <NavLink to={"/contact"} className={({isActive})=> `font-lato text-[16px] font-medium ${isActive ? "text-red-500"  : "text-[#262626]"  }`} >Contact</NavLink>
            </li>
        </ul>
       </div>
       <div className='flex items-center'>
            <div className='bg-[#D9D9D9] rounded-l-[7px]'>
              <input type="search" 
                className='h-[35px] outline-0 px-5' />
            </div>
            <div className='bg-[#FB2E86] h-[35px] px-2 rounded-r-[5px] flex items-center cursor-pointer'>
              <FiSearch className='text-white'/>
            </div>
          </div>
       </div>
    </Container>
   </nav>
   </>
  )
}

export default Menu