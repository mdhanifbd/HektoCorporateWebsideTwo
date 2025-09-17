import React from 'react'
import Ban from "../assets/banner.png"
//import { Link } from 'react-router'
// import Slider from 'react-slick';


const Banner = () => {
 var settings = {
    arrows: false,
    dots: true,
    infinite: true,
    speed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000
  };

  return (
   <section>
   {/* <Slider{...settings} className='ban_slick' >  */}
   <div>
    {/* <Link to={"/Home"}> */}
    <img src={Ban} alt=''/>
    {/* </Link> */}
   </div>
    <div>
    {/* <Link to={"/Home"}> */}
    <img src={Ban} alt=''/>
    {/* </Link> */}
   </div>
    <div>
    {/* <Link to={"/Home"}> */}
    <img src={Ban} alt=''/>
    {/* </Link> */}
   </div>
    {/* </Slider> */}
   </section>
   
  )
}

export default Banner
