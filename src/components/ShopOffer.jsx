import React from 'react'
import Container from './Container'
import So24 from "../assets/so24support.png"
import SoCash from "../assets/soCashback.png"
import SoFree from "../assets/soFreeDelevery.png"
import SoPremiumquality from "../assets/soPremiumquality.png"

const ShopOffer = () => {
  return (
    <section className='py-10' >
        <Container>
         <div className='flex justify-center py-3' >
           <h2 className='text-[42px]  text-[#151875] font-josefen font-bold pb-5' >What Shopex Offer!</h2>
         </div>
         <div className='grid grid-cols-4 gap-3' >
             <div className='border-2 border-[#00000012] rounded-[5px] text-center shadow-2xl' >
                <div className='flex justify-center' >
                <img  className='pt-5 pb-5' src={SoFree} alt=''/>
                </div>
                <h2 className=' text[22px] font-josefen font-semibold text-[#151875] mb-5' >24/7 Support</h2>
                <p className='text-16px font-lato font-bold text-[#1A0B5B]'  >Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.</p>
             </div>
              <div className='border-2 border-[#00000012] rounded-[5px] text-center shadow-2xl' >
                <div className='flex justify-center' >
                <img  className='pt-5 pb-5' src={SoCash} alt=''/>
                </div>
                <h2 className=' text[22px] font-josefen font-semibold text-[#151875] mb-5' >24/7 Support</h2>
                <p className='text-16px font-lato font-bold text-[#1A0B5B]'  >Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.</p>
             </div>
              <div className='border-2 border-[#00000012] rounded-[5px] text-center shadow-2xl' >
                <div className='flex justify-center' >
                <img  className='pt-5 pb-5' src={SoPremiumquality} alt=''/>
                </div>
                <h2 className=' text[22px] font-josefen font-semibold text-[#151875] mb-5' >24/7 Support</h2>
                <p className='text-16px font-lato font-bold text-[#1A0B5B]'  >Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.</p>
             </div>
              <div className='border-2 border-[#00000012] rounded-[5px] text-center shadow-2xl' >
                <div className='flex justify-center' >
                <img  className='pt-5 pb-5' src={So24} alt=''/>
                </div>
                <h2 className=' text[22px] font-josefen font-semibold text-[#151875] mb-5' >24/7 Support</h2>
                <p className='text-16px font-lato font-bold text-[#1A0B5B]'  >Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.</p>
             </div>
             
         </div>




        </Container>
    </section>
  )
}

export default ShopOffer
