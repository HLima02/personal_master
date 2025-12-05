import React from 'react'
import Header from './components/Header'
import HeroBanner from './sections/HeroBanner'
import Presentation from './sections/Presentation'
import Mentoring from './sections/mentoring'
import Learnings from './sections/Learnings'
import Transformation from './sections/Transformation'
import Avaliation from './sections/Avaliation'
import Diagnostic from './sections/diagnostic'
import VideoBanners from './sections/video_banners'

export default function Home() {
  return (
    <main>
      <Header />
      <HeroBanner />
      <Presentation />
      <Mentoring />
      <Learnings />
      {/* <Transformation /> */}
      <Diagnostic />
      <Avaliation />
      <VideoBanners />
    </main>
  )
}
