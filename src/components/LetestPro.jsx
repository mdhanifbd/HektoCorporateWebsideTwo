import React from 'react'
import Container from './Container'
import Lp1 from "../assets/lp1.png"
import Lp2 from "../assets/lp2.png"
import Lp3 from "../assets/lp3.png"
import Lp4 from "../assets/lp4.png"
import Lp5 from "../assets/lp5.png"
import Lp6 from "../assets/lp6.png"
import LpSale from "../assets/lpSale.png"
import { AiOutlineShoppingCart } from 'react-icons/ai'
import { FaRegHeart, FaSearchPlus } from 'react-icons/fa'


const LetestPro = () => {
  return (
     <section className='py[50px]' >
        <Container>
             <div className='flex justify-center' >
                  <h2 className='text-[42px]  text-[#151875] font-josefen font-bold' >Leatest Products</h2>
              </div>

             <div className='flex justify-center items-center gap-7 mt-5 ' >
              <div className='text-[18px] font-lato font-semibold  text-[#151875] hover:text-[#FB4997] cursor-pointer' >
                <h2><a>New Arrival</a></h2>
               </div> 
               <div className='text-[18px] font-lato font-semibold  text-[#151875] hover:text-[#FB4997] cursor-pointer' >
                <h2><a>Best Seller</a></h2>
               </div>  
               <div className='text-[18px] font-lato font-semibold  text-[#151875] hover:text-[#FB4997] cursor-pointer ' >
                <h2><a>Feature</a></h2>
               </div>  
               <div className='text-[18px]  text-[#151875] font-lato font-semibold  hover:text-[#FB4997] cursor-pointer' >
                <h2><a>Special Offer</a></h2>
               </div>   
            </div> 
            <div className='grid grid-cols-3 gap-3 pb-5' >
               <div className='bg-white rounded-[7px] shadow-2xl mb-10'>
                 <div className='bg-[#F7F7F7] flex justify-center relative group py-10' >
                       <img src={Lp1} alt=''/>
                  <div className='absolute  top-4 left-4 opacity-0 group-hover:opacity-100' >
                    <div className='pb-25' >
                    <img src={LpSale} alt=''/>
                   </div>
                  <div><AiOutlineShoppingCart className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaRegHeart className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaSearchPlus className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                 </div>
                    </div> 
                 <div className='flex justify-between px-3' >
                  <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#151875]' >Comfort Handy Craft</h2>
                  </div>
                   <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#151875]' >$42.00</h2>
                  </div>
                   <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#FB2448]' >$65.00</h2>
                  </div>
                  </div>   
                 </div>
                 <div className='bg-white rounded-[7px] shadow-2xl mb-10'>
                 <div className='bg-[#F7F7F7] flex justify-center relative group py-10' >
                       <img src={Lp2} alt=''/>
                  <div className='absolute  top-4 left-4 opacity-0 group-hover:opacity-100' >
                        <div className='pb-25' >
                    <img src={LpSale} alt=''/>
                   </div>
                  <div><AiOutlineShoppingCart className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaRegHeart className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaSearchPlus className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                 </div>
                    </div> 
                 <div className='flex justify-between px-3' >
                  <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#151875]' >Comfort Handy Craft</h2>
                  </div>
                   <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#151875]' >$42.00</h2>
                  </div>
                   <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#FB2448]' >$65.00</h2>
                  </div>
                  </div>   
                 </div>
                 <div className='bg-white rounded-[7px] shadow-2xl mb-10'>
                 <div className='bg-[#F7F7F7] flex justify-center relative group py-10' >
                       <img src={Lp3} alt=''/>
                  <div className='absolute  top-4 left-4 opacity-0 group-hover:opacity-100' >
                      <div className='pb-25' >
                    <img src={LpSale} alt=''/>
                   </div>
                  <div><AiOutlineShoppingCart className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7  '/></div>
                  <div><FaRegHeart className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaSearchPlus className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                 </div>
                    </div> 
                 <div className='flex justify-between px-3' >
                  <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#151875]' >Comfort Handy Craft</h2>
                  </div>
                   <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#151875]' >$42.00</h2>
                  </div>
                   <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#FB2448]' >$65.00</h2>
                  </div>
                  </div>   
                 </div>
                 <div className='bg-white rounded-[7px] shadow-2xl mb-10'>
                 <div className='bg-[#F7F7F7] flex justify-center relative group py-10' >
                       <img src={Lp4} alt=''/>
                  <div className='absolute  top-4 left-4 opacity-0 group-hover:opacity-100' >
                      <div className='pb-25' >
                    <img src={LpSale} alt=''/>
                   </div>
                  <div><AiOutlineShoppingCart className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaRegHeart className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaSearchPlus className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                 </div>
                    </div> 
                 <div className='flex justify-between px-3' >
                  <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#151875]' >Comfort Handy Craft</h2>
                  </div>
                   <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#151875]' >$42.00</h2>
                  </div>
                   <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#FB2448]' >$65.00</h2>
                  </div>
                  </div>   
                 </div>
                 <div className='bg-white rounded-[7px] shadow-2xl mb-10'>
                 <div className='bg-[#F7F7F7] flex justify-center relative group py-10' >
                       <img src={Lp5} alt=''/>
                  <div className='absolute  top-4 left-4 opacity-0 group-hover:opacity-100' >
                     <div className='pb-25' >
                    <img src={LpSale} alt=''/>
                   </div>
                  <div><AiOutlineShoppingCart className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaRegHeart className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaSearchPlus className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                 </div>
                    </div> 
                 <div className='flex justify-between px-3' >
                  <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#151875]' >Comfort Handy Craft</h2>
                  </div>
                   <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#151875]' >$42.00</h2>
                  </div>
                   <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#FB2448]' >$65.00</h2>
                  </div>
                  </div>   
                 </div>
                 <div className='bg-white rounded-[7px] shadow-2xl mb-10'>
                 <div className='bg-[#F7F7F7] flex justify-center relative group py-10' >
                       <img src={Lp6} alt=''/>
                  <div className='absolute  top-4 left-4 opacity-0 group-hover:opacity-100' >
                      <div className='pb-25' >
                    <img src={LpSale} alt=''/>
                   </div>
                  <div><AiOutlineShoppingCart className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaRegHeart className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaSearchPlus className='text-[#2F1AC4] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                 </div>
                    </div> 
                 <div className='flex justify-between px-3' >
                  <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#151875]' >Comfort Handy Craft</h2>
                  </div>
                   <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#151875]' >$42.00</h2>
                  </div>
                   <div>
                     <h2 className='font-josefen text-[16px] font-normal text-[#FB2448]' >$65.00</h2>
                  </div>
                  </div>   
                 </div>
                  </div>  
            </Container>
        </section>
  )
}

export default LetestPro
