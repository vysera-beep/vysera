'use client'

import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { trackWaitlistSignup } from '../lib/analytics'

interface HeroProps {
  onWaitlistClick: () => void
}

export default function Hero({ onWaitlistClick }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [emailOpen, setEmailOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'hero' }),
      })
      if (res.ok) {
        setSubmitted(true)
        trackWaitlistSignup('hero')
      } else {
        setError('Something went wrong. Try again.')
      }
    } catch {
      setError('Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="relative w-full h-screen overflow-hidden" aria-label="Hero">
      {/* Video background */}
      <video
        ref={videoRef}
        className="video-fill"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src="/videos/cinematic-mobile.mp4" media="(max-width: 768px)" type="video/mp4" />
        <source src="/videos/cinematic.mp4" type="video/mp4" />
      </video>

      {/* Subtle gradient — bottom edge only, keeps video dominant */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, transparent 50%, rgba(10,10,10,0.7) 100%)',
        }}
      />

      {/* ─── Center — VYSERA wordmark + tagline + CTA ─── */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col items-center gap-6 md:gap-8"
        >
          {/* VYSERA wordmark — centered, mix-blend-mode: difference */}
          <span
            className="font-display font-light text-white select-none leading-none"
            style={{
              fontSize: 'clamp(3rem, 8vw, 7rem)',
              letterSpacing: '0.1em',
              mixBlendMode: 'difference',
            }}
            aria-label="VYSERA"
          >
            VYSERA
          </span>

          {/* Tagline */}
          <p className="font-sans-brand text-[13px] md:text-[15px] tracking-widest-brand uppercase text-[#f5f3ee]/60">
            Curated.&nbsp;&nbsp;Limited.&nbsp;&nbsp;Collectible.
          </p>

          {/* CTA area */}
          <div className="mt-2 flex flex-col items-center gap-4">
            <AnimatePresence mode="wait">
              {!emailOpen && !submitted && (
                <motion.button
                  key="cta"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setEmailOpen(true)}
                  className="font-sans-brand text-[13px] tracking-widest-brand uppercase px-10 py-4 border border-[#f5f3ee]/40 text-[#f5f3ee] hover:bg-[#f5f3ee] hover:text-[#0a0a0a] transition-all duration-500"
                >
                  Get Early Access
                </motion.button>
              )}

              {emailOpen && !submitted && (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  onSubmit={handleHeroSubmit}
                  className="flex flex-col sm:flex-row items-stretch gap-0 w-full max-w-sm"
                  noValidate
                >
                  <input
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setError('') }}
                    placeholder="Your email"
                    required
                    aria-label="Email address"
                    className="flex-1 bg-transparent border border-[#f5f3ee]/30 px-4 py-3 font-sans-brand text-[12px] text-[#f5f3ee] placeholder-[#f5f3ee]/30 focus:outline-none focus:border-[#f5f3ee]/70 transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="font-sans-brand text-[11px] tracking-widest-brand uppercase px-6 py-3 bg-[#f5f3ee] text-[#0a0a0a] hover:bg-[#f5f3ee]/90 transition-colors disabled:opacity-50"
                  >
                    {loading ? '...' : 'Join'}
                  </button>
                </motion.form>
              )}

              {submitted && (
                <motion.p
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="font-sans-brand text-[12px] tracking-wider-brand text-[#f5f3ee]/80"
                >
                  You&apos;re on the list.
                </motion.p>
              )}
            </AnimatePresence>

            {error && (
              <p className="font-sans-brand text-[11px] text-[#f5f3ee]/50 tracking-wider-brand">
                {error}
              </p>
            )}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-sans-brand text-[9px] tracking-widest-brand uppercase text-[#f5f3ee]/30">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-[#f5f3ee]/30 to-transparent"
        />
      </motion.div>
    </section>
  )
}
