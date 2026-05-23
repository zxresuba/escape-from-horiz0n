'use client'

import { useEffect, useRef } from 'react'
import HeroSection from './components/HeroSection'
import LoreReveal from './components/LoreReveal'
import ThreatLevel from './components/ThreatLevel'
import SignalFragment from './components/SignalFragment'
import WishlistCTA from './components/WishlistCTA'

export default function Home() {
  const containerRef = useRef(null)

  return (
    <main ref={containerRef} className="relative bg-void">
      <HeroSection />
      <LoreReveal />
      <ThreatLevel />
      <SignalFragment />
      <WishlistCTA />
      
      {/* Bottom warning line */}
      <div className="fixed bottom-0 left-0 w-full bg-emergency/10 border-t border-emergency/30 p-2 text-center text-xs text-emergency font-mono z-50">
        [SYS.WARN] // STATION HORIZ0N :: ATMOSPHERIC FAILURE IMMINENT :: EVACUATE
      </div>
    </main>
  )
}