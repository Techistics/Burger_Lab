import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import OfferCards from '@/components/OfferCards'
import ProductsCard from '@/components/ProductsCard'
import Navbar from '@/components/navbar'
import React from 'react'

const page = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <ProductsCard/>
      <OfferCards/>
      <Footer/>
    </div>
  )
}

export default page
