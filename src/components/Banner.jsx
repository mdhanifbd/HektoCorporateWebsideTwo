import React from 'react'
import Ban from "../assets/banner.png"
import { Link } from 'react-router'
import Slider from 'react-slick';


const Banner = () => {
 var setting = {
    arrows: false,
    dots: true,
    infinite: true,
    speed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1000
  };

  return (
   <section>
   <Slider {...setting} className='ban_slick' > 
   <div>
    <Link to={""}>
    <img src={Ban} alt=''/>
    </Link>
   </div>
    <div>
    <Link to={""}>
    <img src={Ban} alt=''/>
    </Link>
   </div>
    <div>
    <Link to={""}>
    <img src={Ban} alt=''/>
    </Link>
   </div>
    </Slider>
   </section>
   
  )
}

export default Banner
