import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import HeroCarousel from '@/components/Hero_Items'
import Navbar from '@/components/navbar'
import React from 'react'

const page = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <HeroCarousel/>
      <Footer/>
    </div>
  )
}

export default page
