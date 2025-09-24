import React from 'react'
import Sofa from "../assets/uniqFeaSofa.png"


const UniqFeature = () => {
  return (
    <section className='bg-[#F1F0FF]' >
        <div className='grid grid-cols-2' >
            <div>
                <img src={Sofa} alt=''/>
            </div>
            <div className='' >
                <h2>Unique Features Of leatest &
Trending Poducts</h2>
            </div>
        </div>
    </section>
  )
}

export default UniqFeature
