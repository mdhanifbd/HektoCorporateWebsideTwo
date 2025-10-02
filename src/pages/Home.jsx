import React from 'react'
import Container from '../components/Container'
import Banner from '../components/Banner'
import FeaturePro from '../components/FeaturePro'
import LatestPro from "../components/LetestPro"
import ShopOffer from '../components/ShopOffer'
import UniqFeature from '../components/UniqFeature'
import DiscountIteam from '../components/DiscountIteam'
import TrendingPro from '../components/TrendingPro'

const Home = () => {
  return (
   <>
   <Banner />
   <FeaturePro />
   <LatestPro />
   <ShopOffer />
   <UniqFeature />
   <TrendingPro />
   <DiscountIteam />
   </>
  
  )
}

export default Home
