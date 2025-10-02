import React from 'react'
import Container from './Container'
import discountItem from "../assets/DiscountItem.png"
import { AiOutlineCheck } from "react-icons/ai";

const DiscountIteam = () => {
  return (
    <section>
        <Container>
        <h2 className='text-center font-josefen font-bold text-[42px] text-[#151875] mb-5 mt-9' >Discount Item</h2> 
        
         <ul className='flex mx-auto justify-center gap-6 mb-5' >
            <li className='font-lato text-[18px] font-normal text-[#151875] hover:text-[#FB2E86] hover:underline cursor-pointer' >Wood Chair</li>
            <li className='font-lato text-[18px] font-normal text-[#151875] hover:text-[#FB2E86] hover:underline cursor-pointer' >Plastic Chair</li>
            <li className='font-lato text-[18px] font-normal text-[#151875] hover:text-[#FB2E86] hover:underline cursor-pointer' >Sofa Colletion</li>
          </ul>
          <div className='grid grid-cols-2'>
          <div className='mt-[90px]' >  
          <h3 className='font-josefen font-bold text-[35px] text-[#151875] mb-3' >20% Discount Of All Products</h3>
          <h4 className='font-josefen font-normal text-[21px] text-[#FB2E86] mb-6' >Eams Sofa Compact</h4>
          <p className='font-lato text-[17px] font-normal text-[#B7BACB] mb-6' >Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu eget <br/>feugiat habitasse nec, bibendum condimentum.</p>
          <div className='flex gap-9 mb-3' >
          <div className='flex items-center gap-3' >
           <AiOutlineCheck />
           <h5 className='font-lato text-[17px] font-normal text-[#B8B8DC]' >Material expose like metals</h5>
          </div>
          <div className='flex items-center gap-3' >
           <AiOutlineCheck  className='ml-7' />
           <h5 className='font-lato text-[17px] font-normal text-[#B8B8DC]' >Simple neutral colours.</h5>
          </div>
          </div>
          <div className='flex gap-5' >
          <div className='flex items-center gap-3' >
           <AiOutlineCheck />
           <h5 className='font-lato text-[17px] font-normal text-[#B8B8DC]' >Clear lines and geomatric figures</h5>
          </div>
          <div className='flex items-center gap-3' >
           <AiOutlineCheck />
           <h5 className='font-lato text-[17px] font-normal text-[#B8B8DC]' >Material expose like metals</h5>
          </div>
       </div>
       <button className='bg-[#FB2E86] border border-[#FB2E86] text-white py-1 px-7 rounded mt-5' ><a href='#'>Shop Now</a></button>
     </div>
        <div className='' >
        <img src={discountItem} alt='#'/>
        </div>
     </div>
        </Container>
    </section>
  )
}

export default DiscountIteam