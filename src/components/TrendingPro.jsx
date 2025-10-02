import React from 'react'
import Container from './Container'
import Trend1 from "../assets/trend1.png"
import Trend2 from "../assets/trend2.png"
import Trend3 from "../assets/trend3.png"
import Trend4 from "../assets/trend4.png"
import Trend5 from "../assets/TrePro5.png"
import Trend6 from "../assets/TrePro6.png"
import Trend7 from "../assets/TrePro7.png"
import Trend8 from "../assets/TrePro8.png"
import Trend9 from "../assets/TrePro9.png"
import Slider from 'react-slick'
import { MdArrowBackIosNew, MdArrowForwardIos } from 'react-icons/md'
const TrendingPro = () => {
  
     function SampleNextArrow(props) {
      const { onClick } = props;
      return (
        <div
          onClick={onClick}
          className='absolute top-[50%] left-4 translate-y-[-50%] bg-blue-500 text-white p-1 text-2xl rounded-[5px] cursor-pointer'>
            <MdArrowBackIosNew />
        </div>
      );
    }
  
    function SamplePrevArrow(props) {
      const { onClick } = props;
      return (
        <div
          onClick={onClick}
          className='absolute top-[50%] right-4 translate-y-[-50%] bg-blue-500 text-white p-1 text-2xl rounded-[5px] z-[9999] cursor-pointer'>
            <MdArrowForwardIos />
        </div>
      );
    }

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };


  return (
  <section>
    <Container>
      <h2 className='font-josefen text-[42px] text-[#151875] font-bold text-center py-5' >Trending Products</h2>
    <Slider {...settings} >
     <div className='w-1/4' >
        <div className='w-full bg-[#ffffffc7] border-1 border-[#26262617] shadow rounded-[3px]'>
            <div className=' py-9' >
                <img src={Trend1} alt='#'/>
               <div className='text-center ' >
                 <h2 className='font-lato text-[16px] font-bold text-[#151875]' >Cantilever chair</h2>
                 <p className='text-[#151875]' >$26.00 <span className='text-[rgba(102,106,230,0.46)]' >$42.00</span></p>
                </div> 
            </div>
        </div>
    </div> 
     <div className='w-1/4' >
        <div className='w-full bg-[#ffffffc7] border-1 border-[#26262617] shadow rounded-[3px]'>
            <div className=' py-9' >
                <img src={Trend2} alt='#'/>
               <div className='text-center ' >
                 <h2 className='font-lato text-[16px] font-bold text-[#151875]' >Cantilever chair</h2>
                 <p className='text-[#151875]' >$26.00 <span className='text-[rgba(102,106,230,0.46)]' >$42.00</span></p>
                </div> 
            </div>
        </div>
    </div> 
     <div className='w-1/4' >
        <div className='w-full bg-[#ffffffc7] border-1 border-[#26262617] shadow rounded-[3px]'>
            <div className=' py-9' >
                <img src={Trend3} alt='#'/>
               <div className='text-center ' >
                 <h2 className='font-lato text-[16px] font-bold text-[#151875]' >Cantilever chair</h2>
                 <p className='text-[#151875]' >$26.00 <span className='text-[rgba(102,106,230,0.46)]' >$42.00</span></p>
                </div> 
            </div>
        </div>
    </div> 
     <div className='w-1/4' >
        <div className='w-full bg-[#ffffffc7] border-1 border-[#26262617] shadow rounded-[3px]'>
            <div className=' py-9' >
                <img src={Trend4} alt='#'/>
               <div className='text-center ' >
                 <h2 className='font-lato text-[16px] font-bold text-[#151875]' >Cantilever chair</h2>
                 <p className='text-[#151875]' >$26.00 <span className='text-[rgba(102,106,230,0.46)]' >$42.00</span></p>
                </div> 
            </div>
        </div>
    </div> 
     <div className='w-1/4' >
        <div className='w-full bg-[#ffffffc7] border-1 border-[#26262617] shadow rounded-[3px]'>
            <div className=' py-9' >
                <img src={Trend2} alt='#'/>
               <div className='text-center ' >
                 <h2 className='font-lato text-[16px] font-bold text-[#151875]' >Cantilever chair</h2>
                 <p className='text-[#151875]' >$26.00 <span className='text-[rgba(102,106,230,0.46)]' >$42.00</span></p>
                </div> 
            </div>
        </div>
    </div> 
  </Slider>
  <div className='flex' >
  <div className='w-3/9' >
  <div className='w-full bg-[#ffffffc7] border-1 border-[#26262617] shadow rounded-[3px] py-2 mt-9' >
    <div className='' >
     <h2 className='font-josefen text-[26px] font-semibold text-[#151875]' >23% off in all products</h2> 
     <button className='font-lato text-[16px] text-[#FB2E86] font-semibold underline cursor-pointer' >Shop Now</button>
     <div className='flex justify-end' >
      <img src={Trend5} alt='#'/>
     </div>
    </div>
  </div>
</div>
  <div className='w-3/9' >
   <div className='w-full bg-[#ffffffc7] border-1 border-[#26262617] shadow rounded-[3px] py-2 mt-9' >
    <div className='' >
     <h2 className='font-josefen text-[26px] font-semibold text-[#151875]' >23% off in all products</h2> 
     <button className='font-lato text-[16px] text-[#FB2E86] font-semibold underline cursor-pointer mb-9' >Shop Now</button>
     <div className='flex justify-end' >
      <img src={Trend6} alt='#'/>
     </div>
    </div>
  </div>
  </div>
  <div className='w-3/9' >
  <div className='flex  mt-9 ml-3' >
    <div>
      <img  className='bg-[#ffffffc7] border-1 border-[#26262617] shadow rounded-[3px]' src={Trend7}alt='#'/>
    </div>
    <div className='ml-5' >
      <h2 className='font-josefen text-[16px] font-semibold text-[#151875]' >Executive Seat chair</h2>
      <p className='font-josefen text-[12px] font-normal text-[#151875] line-through' >$32.00</p>
    </div>
  </div>
    <div className='flex  mt-9 ml-3' >
    <div>
      <img  className='bg-[#ffffffc7] border-1 border-[#26262617] shadow rounded-[3px]' src={Trend8}alt='#'/>
    </div>
    <div className='ml-5' >
      <h2 className='font-josefen text-[16px] font-semibold text-[#151875]' >Executive Seat chair</h2>
      <p className='font-josefen text-[12px] font-normal text-[#151875] line-through' >$32.00</p>
    </div>
  </div>
    <div className='flex  mt-9 ml-3' >
    <div>
      <img  className='bg-[#ffffffc7] border-1 border-[#26262617] shadow rounded-[3px]' src={Trend9}alt='#'/>
    </div>
    <div className='ml-5' >
      <h2 className='font-josefen text-[16px] font-semibold text-[#151875]' >Executive Seat chair</h2>
      <p className='font-josefen text-[12px] font-normal text-[#151875] line-through' >$32.00</p>
    </div>
  </div>
  </div>
  </div>
    </Container>
  </section>
  )
}

export default TrendingPro
