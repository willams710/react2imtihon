import React from 'react'
import FirstSection from '../FirstSection/FirstSection'
import FlashSale from '../FlashSale/FlashSale'
import Categories from '../Categories/Categories'
import ThisMonth from '../ThisMonth/ThisMonth'
import MusicPage from '../MusicPage/Music'
import Explore from '../Explore/Explore'
import Features from '../Features/Features'
import FastFree from '../FastFree/FastFree'

function Home() {
  return (
    <div>
      <FirstSection />
      <FlashSale />
      <Categories />
      <ThisMonth />
      <MusicPage />
      <Explore />
      <Features />
      <FastFree />
    </div>
  )
}

export default Home
