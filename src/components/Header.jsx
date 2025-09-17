import React from 'react'
import Container from "../components/Container"
import { CiMail } from "react-icons/ci"
import { CiPhone } from "react-icons/ci";
import { IoPersonOutline } from "react-icons/io5";
import { Link } from 'react-router';
import { CiHeart } from "react-icons/ci";
import { FiShoppingCart } from "react-icons/fi";

const Header = () => {
  return (
   <header className='bg-[#7E33E0] border-4 border-[#00000019] shadow-sm'>
    <Container>
     <div className='grid md:grid-cols-[190px_1fr_1fr_80px_80px_80px_80px_auto] xl:grid-cols-[180px_1fr_1fr_80px_80px_80px_80px_auto] items-center justify-center py-[10px]' >
        <div className='flex items-center gap-2 cursor-pointer text-white' >
             <CiMail />
            <p className='text-[14px]'>mdhanif@gmail.com</p>
         </div>

         <div className='flex items-center gap-2 cursor-pointer  text-white' >
               <CiPhone />
               <p className='text-[14px]'>(8800)01813286277</p>
         </div>
         <div></div>  
         <div className=' text-white cursor-pointer' >
             <select name="language" id="language">
              <option value="english" className='bg-[#FB2E86] font-josefin font-normal'>English</option>
              <option value="bangla" className='bg-[#FB2E86] font-josefin font-normal'>Bangla</option>
             </select>
         </div>

         <div className='text-white cursor-pointer' >
             <select name="language" id="language">
             <option value="english" className='bg-[#FB2E86] font-josefin font-normal'>Taka</option>
             <option value="bangla" className='bg-[#FB2E86] font-josefin font-normal'>Usd</option>
            </select>
         </div>

         <div className=' flex text-white cursor-pointer' >
              <Link className='font-josefin font-normal pr-1 text-[14px]'>Login</Link>
               <IoPersonOutline />
         </div>

         <div className=' flex text-white cursor-pointer' >
              <Link className='font-josefin font-normal pr-1 text-[14px]'>Wishlist</Link> 
              <CiHeart />
         </div>

         <div className='cursor-pointer text-white' >
             <FiShoppingCart />
         </div>

      </div>
       </Container>
   </header>
  )
}

export default Header
