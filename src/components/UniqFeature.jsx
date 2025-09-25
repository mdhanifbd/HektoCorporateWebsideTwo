import React from 'react'
import Container from "./Container"
import Sofa from "../assets/uniqFeaSofa.png"


const UniqFeature = () => {
  return (
    <section className='bg-[#F1F0FF]' >
      <Container>
        <div className='grid grid-cols-2 p-15' >
            <div>
                <img src={Sofa} alt=''/>
            </div>
            <div>
             <h2 className='text-[#151875] text-[35px] font-bold font-josefin pb-5 pt-16'>Unique Features Of leatest & <br />  Trending Poducts</h2>
             <ul>
                <div className='flex items-center gap-5 mt-9 ' >
                 <div className='h-4 w-4 rounded-full bg-[#F52B70]'></div>
                <li className='text-[#ACABC3] text-[16px] font-lato font-medium'>All frames constructed with hardwood solids and laminates</li> 
                </div>
                 <div className='flex items-center gap-5 mt-5 ' >
                 <div className='h-4 w-4 rounded-full bg-[#2B2BF5]'></div>
                <li className='text-[#ACABC3] text-[16px] font-lato font-medium'>Reinforced with double wood dowels, glue, screw - nails corner <br/>
                                 blocks and machine nails</li> 
                </div>
                 <div className='flex items-center gap-5 mt-5 ' >
                 <div className='h-4 w-4 rounded-full bg-[#2BF5CC]'></div>
                <li className='text-[#ACABC3] text-[16px] font-lato font-medium'>Arms, backs and seats are structurally reinforced</li> 
                </div>
              </ul>
              <div className='flex mt-7 gap-7' >
                <div>
                  <button className='font-josefen text-[17px] font-semibold text-white bg-[#FB2E86] px-[20px] py-[5px] rounded-[3px]'><a href=''>Add To Cart</a></button>
                </div>
                <div>
                <h2 className='text-[#151875] text-[14px] font-josefen font-semibold pb-1'>B&B Italian Sofa </h2>
                <h3 className='text-[#151875] text-[14px] font-lato font-normal'>$32.00</h3>
                </div>
              </div>
            </div>
          </div>
        </Container>
    </section>
  )
}

export default UniqFeature
