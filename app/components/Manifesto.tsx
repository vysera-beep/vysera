'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section
      ref={ref}
      className="relative w-full"
      style={{ backgroundColor: '#0a0a0a' }}
      aria-label="Brand statement"
    >
      <div className="flex flex-col md:flex-row min-h-[60vh]">

        {/* ── Left column: text ── */}
        <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-24 md:py-0">
          <motion.p
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-[1.1] text-[#f5f3ee]"
          >
            Not a store.
            <br />
            <em className="italic text-[#f5f3ee]/55">A collection.</em>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-8 md:mt-10 font-sans-brand text-[13px] md:text-[14px] leading-relaxed text-[#f5f3ee]/45 max-w-sm tracking-wide"
          >
            Each piece in the VYSERA collection is designed once,
            produced in a defined quantity, and never restocked.
            When it is gone, it is gone. This is not a policy —
            it is the point.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-12 origin-left h-px bg-[#f5f3ee]/10 max-w-[120px]"
          />
        </div>

        {/* ── Right column: rotating cap video ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="w-full md:w-[45%] lg:w-[42%] flex-shrink-0 flex items-center justify-center py-12 md:py-0"
          style={{ backgroundColor: '#0a0a0a' }}
        >
          {/* True 1:1 square — constrained to a readable size */}
          <div
            className="w-[70vw] md:w-[32vw] lg:w-[28vw] max-w-[420px]"
            style={{ aspectRatio: '1 / 1' }}
          >
            <video
              src="/videos/rotating.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-contain"
              aria-hidden="true"
            />
          </div>
        </motion.div>

      </div>
    </section>
  )
}
