import React from 'react'
import Container from './Container'
import Feapro1 from "../assets/feapro1.png"
import Feapro2 from "../assets/feapro2.png"
import Feapro3 from "../assets/feapro3.png"
import Feapro4 from "../assets/feapro4.png"
import Trend1 from "../assets/trend1.png"
import Trend2 from "../assets/trend2.png"
import Trend3 from "../assets/trend3.png"
import Trend4 from "../assets/trend4.png"
import Slider from 'react-slick'
import { MdNavigateNext } from "react-icons/md";
import { GrFormPrevious } from "react-icons/gr";
import { AiOutlineShoppingCart } from 'react-icons/ai'
import { FaRegHeart, FaSearchPlus } from 'react-icons/fa'




function SampleNextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className="absolute right-5 top-[50%] z-[1] bg-green-400 border-r-5 h-[40px] w-[40px] text-center leading-[40px]  text-[#fff] translate-y-[-50%] cursor-pointer"
      onClick={onClick}
    >
     <MdNavigateNext className='inline-block' /> 
    </div>
  );
}

function SamplePrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className="absolute left-5 top-[50%] z-[2] bg-green-400 border-r-5 h-[40px] w-[40px] text-center leading-[40px]  text-[#fff] translate-y-[-50%] cursor-pointer"
         onClick={onClick}
    >
      < GrFormPrevious className='inline-block' />
    </div>
  );
}



const FeaturePro = () => {


var settings = {
    dots: false,
    infinite: true,
    // arrows: false,
    // autoplay: true,
    speed: 500,
    // autoplaySpeed: 2000,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
  };
     
  return (
      <section className='bg-white  py-10' >
          <Container>
              <div className='flex justify-center' >
                  <h2 className='text-[42px] font-josefen font-bold mb-10' >Featured Products</h2>
              </div>
          <Slider {...settings}  className='fea_slick '>
        <div className='w-1/4 min-h-[259px] px-2 -b-2'>
          <div className='w-full  bg-[#F6F7FB] border-1 border-[#00000013] shadow-md rounded-[5px] mr-6'>
            <div className='bg-[#F6F7FB] flex  justify-center relative group py-10' >
               <img className='' src={Feapro1} alt=''/>
                 <div className='absolute flex gap-8 top-2 left-6 opacity-0 group-hover:opacity-100' >
                  <div><AiOutlineShoppingCart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaRegHeart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaSearchPlus className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                 </div>
          <div className='absolute left-[40%] bottom-2  bg-[#2efb94] h-[35px] w-[80px] border-radious-[20px] flex justify-center cursor-pointer opacity-0 group-hover:opacity-100' >
             <h2 className='font-josefen text-[12px] font-medium text-white mt-2 ' ><a href='#'>View Details</a></h2>
            </div>
           </div>
           <div className='bg-white text-center hover:bg-[#2F1AC4] py-3 shadow-2xl' >
           <h2 className='font-lato text-[18px] font-bold text-[#FB2E86] group hover:text-white' >Cantilever chair</h2>
           <div className='flex gap-2 justify-center mt-3 ' >
          <div className='h-[4px] w-[20px] bg-[#05E6B7]'></div>
          <div className='h-[4px] w-[20px] bg-[#F701A8]'></div>
          <div className='h-[4px] w-[20px] bg-[#00009D] group-hover:bg-[#fff]'></div> 
          </div>
          <h3 className='font-josefen text-[14px] font-normal text-[#7779f7] mt-2  hover:text-white' >Code - Y523201</h3>
          <h4 className='font-lato text-[14px] font-normal text-[#7779f7] group hover:text-white' >$42.00</h4>
          </div> 
          </div>
          </div> 
         <div className='w-1/4 min-h-[259px] px-2 -b-2'>
          <div className='w-full bg-[#F6F7FB] border-1 border-[#00000013] shadow-md rounded-[5px] mr-6'>
            <div className='bg-[#F6F7FB] flex  justify-center relative group py-10' >
               <img className='' src={Trend1} alt=''/>
                 <div className='absolute flex gap-8 top-2 left-6 opacity-0 group-hover:opacity-100' >
                  <div><AiOutlineShoppingCart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaRegHeart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaSearchPlus className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                 </div>
          <div className='absolute left-[40%] bottom-2  bg-[#2efb94] h-[35px] w-[80px] border-radious-[20px] flex justify-center cursor-pointer opacity-0 group-hover:opacity-100' >
             <h2 className='font-josefen text-[12px] font-medium text-white mt-2 ' ><a href='#'>View Details</a></h2>
            </div>
           </div>
           <div className='bg-white min-h-[100px] text-center hover:bg-[#2F1AC4] py-3 shadow-2xl' >
           <h2 className='font-lato text-[18px] font-bold text-[#FB2E86] group hover:text-white' >Cantilever chair</h2>
           <div className='flex gap-2 justify-center mt-3 ' >
          <div className='h-[4px] w-[20px] bg-[#05E6B7]'></div>
          <div className='h-[4px] w-[20px] bg-[#F701A8]'></div>
          <div className='h-[4px] w-[20px] bg-[#00009D] group-hover:bg-[#fff]'></div> 
          </div>
          <h3 className='font-josefen text-[14px] font-normal text-[#7779f7] mt-2  hover:text-white' >Code - Y523201</h3>
          <h4 className='font-lato text-[14px] font-normal text-[#7779f7] group hover:text-white' >$42.00</h4>
          </div> 
      </div>
         </div> 
         <div className='w-1/4 min-h-[259px] px-2 -b-2'>
          <div className='w-full bg-[#F6F7FB] border-1 border-[#00000013] shadow-md rounded-[5px] mr-6'>
            <div className='bg-[#F6F7FB] flex  justify-center relative group py-10' >
               <img className='' src={Feapro2} alt=''/>
                 <div className='absolute flex gap-8 top-2 left-6 opacity-0 group-hover:opacity-100' >
                  <div><AiOutlineShoppingCart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaRegHeart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaSearchPlus className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                 </div>
          <div className='absolute left-[40%] bottom-2  bg-[#2efb94] h-[35px] w-[80px] border-radious-[20px] flex justify-center cursor-pointer opacity-0 group-hover:opacity-100' >
             <h2 className='font-josefen text-[12px] font-medium text-white mt-2 ' ><a href='#'>View Details</a></h2>
            </div>
           </div>
           <div className='bg-white min-h-[100px] text-center hover:bg-[#2F1AC4] py-3 shadow-2xl' >
           <h2 className='font-lato text-[18px] font-bold text-[#FB2E86] group hover:text-white' >Cantilever chair</h2>
           <div className='flex gap-2 justify-center mt-3 ' >
          <div className='h-[4px] w-[20px] bg-[#05E6B7]'></div>
          <div className='h-[4px] w-[20px] bg-[#F701A8]'></div>
          <div className='h-[4px] w-[20px] bg-[#00009D] group-hover:bg-[#fff]'></div> 
          </div>
          <h3 className='font-josefen text-[14px] font-normal text-[#7779f7] mt-2  hover:text-white' >Code - Y523201</h3>
          <h4 className='font-lato text-[14px] font-normal text-[#7779f7] group hover:text-white' >$42.00</h4>
          </div> 
         </div>
          </div> 
         <div className='w-1/4 min-h-[259px] px-2 -b-2'>
          <div className='w-full  bg-[#F6F7FB] border-1 border-[#00000013] shadow-md rounded-[5px] mr-6'>
            <div className='bg-[#F6F7FB] flex  justify-center relative group py-10' >
               <img className='' src={Feapro3} alt=''/>
                 <div className='absolute flex gap-8 top-2 left-6 opacity-0 group-hover:opacity-100' >
                  <div><AiOutlineShoppingCart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaRegHeart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaSearchPlus className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                 </div>
          <div className='absolute left-[40%] bottom-2  bg-[#2efb94] h-[35px] w-[80px] border-radious-[20px] flex justify-center cursor-pointer opacity-0 group-hover:opacity-100' >
             <h2 className='font-josefen text-[12px] font-medium text-white mt-2 ' ><a href='#'>View Details</a></h2>
            </div>
           </div>
           <div className='bg-white min-h-[100px] text-center hover:bg-[#2F1AC4] py-3 shadow-2xl' >
           <h2 className='font-lato text-[18px] font-bold text-[#FB2E86] group hover:text-white' >Cantilever chair</h2>
           <div className='flex gap-2 justify-center mt-3 ' >
          <div className='h-[4px] w-[20px] bg-[#05E6B7]'></div>
          <div className='h-[4px] w-[20px] bg-[#F701A8]'></div>
          <div className='h-[4px] w-[20px] bg-[#00009D] group-hover:bg-[#fff]'></div> 
          </div>
          <h3 className='font-josefen text-[14px] font-normal text-[#7779f7] mt-2  hover:text-white' >Code - Y523201</h3>
          <h4 className='font-lato text-[14px] font-normal text-[#7779f7] group hover:text-white' >$42.00</h4>
          </div> 
      </div>
          </div> 
         <div className='w-1/4 min-h-[259px] px-2 -b-2'>
          <div className='w-full  bg-[#F6F7FB] border-1 border-[#00000013] shadow-md rounded-[5px] mr-6'>
            <div className='bg-[#F6F7FB] flex  justify-center relative group py-10' >
               <img className='' src={Feapro4} alt=''/>
                 <div className='absolute flex gap-8 top-2 left-6 opacity-0 group-hover:opacity-100' >
                  <div><AiOutlineShoppingCart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaRegHeart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaSearchPlus className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                 </div>
          <div className='absolute left-[40%] bottom-2  bg-[#2efb94] h-[35px] w-[80px] border-radious-[20px] flex justify-center cursor-pointer opacity-0 group-hover:opacity-100' >
             <h2 className='font-josefen text-[12px] font-medium text-white mt-2 ' ><a href='#'>View Details</a></h2>
            </div>
           </div>
           <div className='bg-white text-center hover:bg-[#2F1AC4] py-3 shadow-2xl' >
           <h2 className='font-lato text-[18px] font-bold text-[#FB2E86] group hover:text-white' >Cantilever chair</h2>
           <div className='flex gap-2 justify-center mt-3 ' >
          <div className='h-[4px] w-[20px] bg-[#05E6B7]'></div>
          <div className='h-[4px] w-[20px] bg-[#F701A8]'></div>
          <div className='h-[4px] w-[20px] bg-[#00009D] group-hover:bg-[#fff]'></div> 
          </div>
          <h3 className='font-josefen text-[14px] font-normal text-[#7779f7] mt-2  hover:text-white' >Code - Y523201</h3>
          <h4 className='font-lato text-[14px] font-normal text-[#7779f7] group hover:text-white' >$42.00</h4>
          </div> 
          </div>
          </div> 
          <div className='w-1/4 min-h-[259px] px-2 -b-2'>
          <div className='w-full  bg-[#F6F7FB] border-1 border-[#00000013] shadow-md rounded-[5px] mr-6'>
            <div className='bg-[#F6F7FB] flex  justify-center relative group py-10' >
               <img className='' src={Feapro4} alt=''/>
                 <div className='absolute flex gap-8 top-2 left-6 opacity-0 group-hover:opacity-100' >
                  <div><AiOutlineShoppingCart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaRegHeart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaSearchPlus className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                 </div>
          <div className='absolute left-[40%] bottom-2  bg-[#2efb94] h-[35px] w-[80px] border-radious-[20px] flex justify-center cursor-pointer opacity-0 group-hover:opacity-100' >
             <h2 className='font-josefen text-[12px] font-medium text-white mt-2 ' ><a href='#'>View Details</a></h2>
            </div>
           </div>
           <div className='bg-white text-center hover:bg-[#2F1AC4] py-3 shadow-2xl' >
           <h2 className='font-lato text-[18px] font-bold text-[#FB2E86] group hover:text-white' >Cantilever chair</h2>
           <div className='flex gap-2 justify-center mt-3 ' >
          <div className='h-[4px] w-[20px] bg-[#05E6B7]'></div>
          <div className='h-[4px] w-[20px] bg-[#F701A8]'></div>
          <div className='h-[4px] w-[20px] bg-[#00009D] group-hover:bg-[#fff]'></div> 
          </div>
          <h3 className='font-josefen text-[14px] font-normal text-[#7779f7] mt-2  hover:text-white' >Code - Y523201</h3>
          <h4 className='font-lato text-[14px] font-normal text-[#7779f7] group hover:text-white' >$42.00</h4>
          </div> 
          </div>
          </div>
          <div className='w-1/4 min-h-[259px] px-2 -b-2'>
          <div className='w-full  bg-[#F6F7FB] border-1 border-[#00000013] shadow-md rounded-[5px] mr-6'>
            <div className='bg-[#F6F7FB] flex  justify-center relative group py-10' >
               <img className='' src={Trend2} alt=''/>
                 <div className='absolute flex gap-8 top-2 left-6 opacity-0 group-hover:opacity-100' >
                  <div><AiOutlineShoppingCart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaRegHeart className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                  <div><FaSearchPlus className='text-[#1389FF] cursor-pointer hover:text-[#2F1AC4] mb-7'/></div>
                 </div>
          <div className='absolute left-[40%] bottom-2  bg-[#2efb94] h-[35px] w-[80px] border-radious-[20px] flex justify-center cursor-pointer opacity-0 group-hover:opacity-100' >
             <h2 className='font-josefen text-[12px] font-medium text-white mt-2 ' ><a href='#'>View Details</a></h2>
            </div>
           </div>
           <div className='bg-white text-center hover:bg-[#2F1AC4] py-3 shadow-2xl' >
           <h2 className='font-lato text-[18px] font-bold text-[#FB2E86] group hover:text-white' >Cantilever chair</h2>
           <div className='flex gap-2 justify-center mt-3 ' >
          <div className='h-[4px] w-[20px] bg-[#05E6B7]'></div>
          <div className='h-[4px] w-[20px] bg-[#F701A8]'></div>
          <div className='h-[4px] w-[20px] bg-[#00009D] group-hover:bg-[#fff]'></div> 
          </div>
          <h3 className='font-josefen text-[14px] font-normal text-[#7779f7] mt-2  hover:text-white' >Code - Y523201</h3>
          <h4 className='font-lato text-[14px] font-normal text-[#7779f7] group hover:text-white' >$42.00</h4>
          </div> 
          </div>
          </div> 
         
          </Slider>
        </Container>
      </section>
  )
}

export default FeaturePro
