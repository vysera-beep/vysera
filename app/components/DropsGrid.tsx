'use client'

import { useRef, useCallback, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import type { Cap } from '../data/caps'

interface CapCardProps {
  cap: Cap
  index: number
  onOpen: (cap: Cap) => void
}

function CapCard({ cap, index, onOpen }: CapCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const inView = useInView(cardRef, { once: false, margin: '-10%' })

  // Autoplay/pause based on visibility
  const handleMouseEnter = useCallback(() => {
    if (videoRef.current) videoRef.current.play().catch(() => {})
  }, [])

  const handleMouseLeave = useCallback(() => {
    // Keep playing — pause only when out of view
  }, [])

  // Play when in view, pause when not
  useEffect(() => {
    if (inView) {
      videoRef.current?.play().catch(() => {})
    } else {
      videoRef.current?.pause()
    }
  }, [inView])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative"
      data-cursor-hover
    >
      <button
        onClick={() => onOpen(cap)}
        className="w-full text-left"
        aria-label={`View ${cap.name}`}
      >
        {/* Video container — portrait 9:16 */}
        <div
          className="relative overflow-hidden bg-[#0d0c0b]"
          style={{ aspectRatio: '9 / 16' }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <video
            ref={videoRef}
            src={cap.video}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            aria-hidden="true"
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-[#0a0a0a]/0 group-hover:bg-[#0a0a0a]/30 transition-colors duration-500 flex items-center justify-center">
            <span className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee] opacity-0 group-hover:opacity-100 transition-opacity duration-400 border border-[#f5f3ee]/50 px-5 py-2.5">
              View Drop
            </span>
          </div>

          {/* Drop number — top left */}
          <div className="absolute top-4 left-4">
            <span className="font-sans-brand text-[9px] tracking-widest-brand uppercase text-[#f5f3ee]/35">
              {cap.dropNumber}
            </span>
          </div>

          {/* Featured badge */}
          {cap.featured && (
            <div className="absolute top-4 right-4">
              <span className="font-sans-brand text-[9px] tracking-widest-brand uppercase text-[#f5f3ee]/50 border border-[#f5f3ee]/20 px-2 py-1">
                Feature Drop
              </span>
            </div>
          )}
        </div>

      </button>
    </motion.div>
  )
}

interface DropsGridProps {
  caps: Cap[]
  onOpen: (cap: Cap) => void
}

export default function DropsGrid({ caps, onOpen }: DropsGridProps) {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-10%' })

  // Split into featured (last, larger) and regular
  const featured = caps.find(c => c.featured)
  const regular = caps.filter(c => !c.featured)

  return (
    <section
      id="drops"
      className="relative w-full px-6 md:px-12 lg:px-16 py-12 md:py-16"
      style={{ backgroundColor: '#0a0a0a' }}
      aria-label="Upcoming drops"
    >
      {/* Section header */}
      <div ref={headerRef} className="mb-14 md:mb-20 flex items-end justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 mb-3">
            The Collection
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-[#f5f3ee] leading-tight">
            Upcoming Drops
          </h2>
        </motion.div>

      </div>

      {/* Editorial grid — asymmetric layout */}
      {/* Row 1: 3 equal portrait cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
        {regular.slice(0, 3).map((cap, i) => (
          <CapCard key={cap.id} cap={cap} index={i} onOpen={onOpen} />
        ))}
      </div>

      {/* Row 2: 2 narrower + 1 featured wide */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        {/* Two smaller cards */}
        <div className="md:col-span-4">
          {regular[3] && (
            <CapCard key={regular[3].id} cap={regular[3]} index={3} onOpen={onOpen} />
          )}
        </div>
        <div className="md:col-span-4">
          {regular[4] && (
            <CapCard key={regular[4].id} cap={regular[4]} index={4} onOpen={onOpen} />
          )}
        </div>

        {/* Featured cap — offset and larger presence */}
        {featured && (
          <div className="md:col-span-4 md:mt-[-15%]">
            <CapCard cap={featured} index={5} onOpen={onOpen} />
          </div>
        )}
      </div>

      {/* More models teaser */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className="mt-16 md:mt-20 pt-10 border-t border-[#f5f3ee]/08 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
      >
        <div>
          <p className="font-display text-2xl md:text-3xl font-light text-[#f5f3ee]/40 leading-tight">
            + 50 more models dropping at launch.
          </p>
          <p className="font-sans-brand text-[12px] text-[#f5f3ee]/25 tracking-wide mt-2">
            Every piece 1–5 units. None will be restocked.
          </p>
        </div>
        <span className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/20 border border-[#f5f3ee]/10 px-4 py-2 shrink-0">
          Join the Waitlist
        </span>
      </motion.div>
    </section>
  )
}
