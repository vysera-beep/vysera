'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import type { Cap } from '../data/caps'

interface SocialSectionProps {
  caps: Cap[]
}

function SocialVideoCard({ src, index }: { src: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const inView = useInView(ref, { once: false, margin: '-5%' })

  useEffect(() => {
    if (inView) {
      videoRef.current?.play().catch(() => {})
    } else {
      videoRef.current?.pause()
    }
  }, [inView])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative flex-shrink-0"
      style={{ width: 'clamp(200px, 28vw, 320px)', aspectRatio: '9/16' }}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover"
        aria-hidden="true"
      />
    </motion.div>
  )
}

export default function SocialSection({ caps }: SocialSectionProps) {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-10%' })

  // Use first 4 caps for social display
  const socialCaps = caps.slice(0, 4)

  return (
    <section
      className="relative w-full py-24 md:py-36 overflow-hidden"
      style={{ backgroundColor: '#0a0a0a' }}
      aria-label="Community"
    >
      {/* Header */}
      <div ref={headerRef} className="px-6 md:px-16 lg:px-24 mb-14 md:mb-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <p className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 mb-3">
              The World of Vysera
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-[#f5f3ee] leading-tight">
              Follow the drops.
            </h2>
          </motion.div>

          <motion.a
            href="https://www.instagram.com/vysera.ro"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-sans-brand text-[11px] tracking-widest-brand uppercase text-[#f5f3ee]/40 hover:text-[#f5f3ee] transition-colors duration-300 self-start md:self-auto"
          >
            @vysera
          </motion.a>
        </div>
      </div>

      {/* Horizontal scroll strip — no scrollbar, drag to scroll */}
      <div
        className="flex gap-4 md:gap-6 px-6 md:px-16 lg:px-24 overflow-x-auto"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {socialCaps.map((cap, i) => (
          <SocialVideoCard key={cap.id} src={cap.video} index={i} />
        ))}

        {/* End spacer with CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={headerInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex-shrink-0 flex items-center justify-center pr-6 md:pr-16"
          style={{ width: 'clamp(160px, 20vw, 240px)' }}
        >
          <a
            href="https://www.instagram.com/vysera.ro"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 hover:text-[#f5f3ee] transition-colors duration-300 text-center leading-loose"
          >
            View all<br />on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  )
}
