import AboutSection from '@/components/AboutSection'
import FirstVisitSection from '@/components/FirstVisitSection'
import HeroSection from '@/components/HeroSection'
import InfoSection from '@/components/InfoSection'
import MapSection from '@/components/MapSection'
import SermonsEventsSection from '@/components/SermonsEventsSection'
import React from 'react'

const page = () => {
  return (
    <div>
        <HeroSection />
        <InfoSection />
        <AboutSection />
        <FirstVisitSection />
        <SermonsEventsSection />
        <MapSection />
    </div>
  )
}

export default page