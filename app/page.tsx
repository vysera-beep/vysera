'use client'

import { useRef, useState, useCallback } from 'react'
import type { Cap } from './data/caps'
import { caps } from './data/caps'

import CustomCursor from './components/CustomCursor'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import DropsGrid from './components/DropsGrid'
import CapOverlay from './components/CapOverlay'
import Waitlist from './components/Waitlist'
import SocialSection from './components/SocialSection'
import Footer from './components/Footer'

export default function Home() {
  const [activeCap, setActiveCap] = useState<Cap | null>(null)
  const waitlistRef = useRef<HTMLDivElement>(null)
  const dropsRef = useRef<HTMLDivElement>(null)

  const scrollToWaitlist = useCallback(() => {
    waitlistRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const scrollToDrops = useCallback(() => {
    dropsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const openCap = useCallback((cap: Cap) => setActiveCap(cap), [])
  const closeCap = useCallback(() => setActiveCap(null), [])

  return (
    <>
      <LoadingScreen />

      <div className="hidden md:block">
        <CustomCursor />
      </div>

      <Navbar onWaitlistClick={scrollToWaitlist} onDropsClick={scrollToDrops} />

      <CapOverlay cap={activeCap} onClose={closeCap} />

      <main>
        {/* 1. Hero */}
        <Hero onWaitlistClick={scrollToWaitlist} />

        {/* 2. Manifesto — text left, rotating video right */}
        <Manifesto />

        {/* 3. Drops grid — portrait videos */}
        <div ref={dropsRef}>
          <DropsGrid caps={caps} onOpen={openCap} />
        </div>

        {/* 4. Waitlist */}
        <div ref={waitlistRef}>
          <Waitlist />
        </div>

        {/* 5. Social */}
        <SocialSection caps={caps} />

        {/* 6. Footer */}
        <Footer onWaitlistClick={scrollToWaitlist} />
      </main>
    </>
  )
}
