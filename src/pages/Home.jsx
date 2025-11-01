import React from 'react'
import assets from '../assets/assets'
import Hero from './Hero'
import Feature from '../components/Feature'
import GptInsight from '../components/GptInsight'
import Works from '../components/Works'
import Pricing from './Pricing'
import Client from '../components/Client'
import Faq from '../components/Faq'

const Home = () => {
  return (
    <div>
      <Hero/>
      <Feature/>
      <GptInsight/>
      <Works/>
      <Pricing/>
      <Client/>
      <Faq/>
    
    </div>
  )
}

export default Home