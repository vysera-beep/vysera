'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import type { Cap } from '../data/caps'

interface CapsGridProps {
  caps: Cap[]
  onOpen: (cap: Cap) => void
}

interface CapCellProps {
  cap: Cap
  index: number
  onOpen: (cap: Cap) => void
}

function CapCell({ cap, index, onOpen }: CapCellProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative"
      style={{ aspectRatio: '1 / 1' }}
      data-cursor-hover
    >
      <button
        onClick={() => onOpen(cap)}
        className="relative block w-full h-full overflow-hidden"
        aria-label={`${cap.name} — notify me`}
      >
        {/* Cap image — fills the square */}
        <Image
          src={cap.image}
          alt={cap.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          priority={index < 3}
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[#0a0a0a]/0 group-hover:bg-[#0a0a0a]/55 transition-colors duration-400 flex flex-col items-center justify-center gap-2">
          <span className="font-display text-lg md:text-xl font-light text-[#f5f3ee] opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-tight text-center px-3">
            {cap.name}
          </span>
          <span className="font-sans-brand text-[9px] tracking-widest-brand uppercase text-[#f5f3ee]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Notify Me
          </span>
        </div>

        {/* Drop number — always visible, top left */}
        <div className="absolute top-3 left-3">
          <span className="font-sans-brand text-[8px] tracking-widest-brand uppercase text-[#f5f3ee]/50">
            {cap.dropNumber}
          </span>
        </div>
      </button>
    </motion.div>
  )
}

export default function CapsGrid({ caps, onOpen }: CapsGridProps) {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-10%' })

  return (
    <section
      id="drops"
      className="w-full"
      style={{ backgroundColor: '#0a0a0a' }}
      aria-label="The collection"
    >
      {/* Section label */}
      <div ref={headerRef} className="px-6 md:px-12 lg:px-16 pt-16 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex items-baseline justify-between"
        >
          <div>
            <p className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 mb-2">
              The Collection
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-[#f5f3ee]">
              Upcoming Drops
            </h2>
          </div>
          <p className="font-sans-brand text-[10px] tracking-wider-brand uppercase text-[#f5f3ee]/20 text-right">
            {caps.length} pieces
            <br />
            Each limited
          </p>
        </motion.div>
      </div>

      {/* Grid — 6 squares, 3 per row on desktop, 2 on mobile */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px"
        style={{ backgroundColor: 'rgba(245,243,238,0.06)' }}
      >
        {caps.map((cap, i) => (
          <CapCell key={cap.id} cap={cap} index={i} onOpen={onOpen} />
        ))}
      </div>
    </section>
  )
}
