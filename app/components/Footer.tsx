'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface FooterProps {
  onWaitlistClick: () => void
}

export default function Footer({ onWaitlistClick }: FooterProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <footer
      ref={ref}
      className="relative w-full px-6 md:px-16 lg:px-24 pt-24 md:pt-36 pb-12 border-t"
      style={{ backgroundColor: '#0a0a0a', borderColor: 'rgba(245,243,238,0.06)' }}
      aria-label="Footer"
    >
      {/* Big logo — centered, final brand impression */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        className="flex justify-center mb-20 md:mb-28"
      >
        <Image
          src="/images/big-logo.png"
          alt="VYSERA"
          width={400}
          height={134}
          className="object-contain w-[55vw] max-w-[400px] md:w-[30vw] opacity-80"
        />
      </motion.div>

      {/* Footer bottom row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        className="flex flex-col md:flex-row items-center md:items-end justify-between gap-8 md:gap-4"
      >
        {/* Copyright */}
        <p className="font-sans-brand text-[10px] tracking-wider-brand uppercase text-[#f5f3ee]/20">
          © 2026 VYSERA. All rights reserved.
        </p>

        {/* Quick links */}
        <nav className="flex items-center gap-8" aria-label="Footer navigation">
          <a
            href="https://www.instagram.com/vysera.ro"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 hover:text-[#f5f3ee] transition-colors duration-300"
          >
            Instagram
          </a>
          <button
            onClick={onWaitlistClick}
            className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 hover:text-[#f5f3ee] transition-colors duration-300"
          >
            Waitlist
          </button>
          <a
            href="#"
            className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 hover:text-[#f5f3ee] transition-colors duration-300"
          >
            Privacy
          </a>
        </nav>

        {/* Inline email re-entry */}
        <button
          onClick={onWaitlistClick}
          className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/20 hover:text-[#f5f3ee]/50 transition-colors duration-300 underline underline-offset-4"
        >
          Join the waitlist ↑
        </button>
      </motion.div>
    </footer>
  )
}
