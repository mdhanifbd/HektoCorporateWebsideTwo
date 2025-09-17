import React from 'react'

import Logo from "../assets/logo.png"
import Container from './Container'

const Footer = () => {
  return (
   <footer className='bg-[#E7E4F8] py-[50px]' >
    <Container>
       <div className='lg:grid grid-cols-[2fr_1fr_1fr_1fr]' >
        <div className='' >
          <img src={Logo} alt=''/>
          <div className='flex items-center pt-8 ' >
          <div className='bg-[#fff] rounded-l-[7px] w-[60%]' >
            <input type='search' placeholder='Enter Email Address '
              className='h-[35px] outline-0 placeholder:test[12px] pl-4'/>
          </div>
          <div className='bg-[#FB2E86]  rounded -r-[5px] text-[12px] w-[20%] h-[35px] flex items-center justify-center cursor-pointer' >
            <p className='text-white text-[12px]'>Sign Up</p> 
          </div>
          </div>
          <div className='' >
          <p className='text-[#8A8FB9] font-lato text-[16px] pt-6 pb-2'><a href='#' >Contact Info</a></p>
          <p className='text-[#8A8FB9] font-lato pb-2 text-[16px]'>17 Princess Road, London, Greater London NW1 8JR, UK</p>
          </div>
          </div>
        <div className='' >
          <h2 className='text-black text-2xl font-josefen  font-bold pb-6'>Catagories</h2> 
          <ul >
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Laptops & Computers</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Cameras & Photography</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Smart Phones & Tablets</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Video Games & Consoles</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Waterproof Headphones</a></li>
          </ul>
        </div>
        <div className='' >
           <h2 className='text-black text-2xl font-josefen  font-bold pb-6'>Customer Care</h2> 
          <ul>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >My Account</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Discount</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Returns</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Orders History</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Order Tracking</a></li>
          </ul>
        </div>
        <div className='' >
           <h2 className='text-black text-2xl font-josefen  font-bold pb-6'>Pages</h2> 
          <ul>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Blog</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Browse the Shop</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Category</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Pre-Built Pages</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Visual Composer Elements</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >Visual Composer Elements</a></li>
            <li className='mb-2' ><a href='#' className='font-lato text-[16px] text-[#8A8FB9] font-normal' >WooCommerce Pages</a></li>
          </ul>
        </div>
       </div>
      </Container>
   </footer>
  
  )
}

export default Footer
