
import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'
import Container from './Container'

const Footer2 = () => {
  return (
   <footer className='bg-[rgb(221,212,239)] py-3' >
    <Container>
       <div className='flex items-center justify-between' >
             <div >
              <h2 className='font-lato text-[16px] text-[#8A8FB9] font-normal' >©Webecy - All Rights Reserved</h2>
            </div>
          
              <div className='flex  gap-x-3 text-white'>
                <div className='bg-[rgb(91,96,244)] p-1 rounded-full cursor-pointer'>
                  <FaFacebook className='text-[12px] md:text-[16px]' />
                </div>
                <div className='bg-[rgb(91,96,244)]  p-1 rounded-full cursor-pointer'>
                  <FaInstagram className='text-[12px] md:text-[16px]' />
                </div>
                <div className='bg-[rgb(91,96,244)]  p-1 rounded-full cursor-pointer'>
                  <FaTwitter className='text-[12px] md:text-[16px]' />
                </div>
              </div>
            </div>
          
            </Container>
   </footer>
  )
}

export default Footer2
