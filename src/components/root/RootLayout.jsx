import React, { useEffect, useState } from 'react'
import Header from "../Header"
import Menu from "../Menu"
import Footer from "../Footer"
import {Outlet} from "react-router-dom"
import { FaAnglesUp } from "react-icons/fa6";
import Footer2 from '../Footer2'


const RootLayout = () => {
 let [showArrow, setShowArrow] = useState(false)
    useEffect(()=>{
     let handleScrollTo = ()=>{
      if(window.scrollY > 130){
        setShowArrow(true)
      }else{
        setShowArrow(false)
      }
     }
     window.addEventListener("scroll", handleScrollTo)
     return () => window.removeEventListener("scroll", handleScrollTo)
    },[])
  let handleScroll = ()=>{
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

 return (
 <>
 <Header />
 <Menu />
 <Outlet />
 <Footer />
 <Footer2 />
 {showArrow && (
      <div className='fixed bottom-6 right-[4px]'>
        <FaAnglesUp onClick={handleScroll} className='bg-[#f66db4] p-2 rounded-full cursor-pointer text-4xl text-white hover:scale-110 hover:bg-[#00C1FE] transition-transform duration-300 ease-in-out' />
      </div>
 )}

 </>
  )
}

export default RootLayout
