'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Cap } from '../data/caps'
import { trackViewCap, trackWaitlistSignup } from '../lib/analytics'

interface CapOverlayProps {
  cap: Cap | null
  onClose: () => void
}

export default function CapOverlay({ cap, onClose }: CapOverlayProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Lock body scroll when open
  useEffect(() => {
    if (cap) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [cap])

  // ESC to close
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  // Reset form + fire ViewCap on new cap
  useEffect(() => {
    setEmail('')
    setSubmitted(false)
    setError('')
    if (cap) trackViewCap(cap.name, cap.slug)
  }, [cap?.slug, cap])

  const handleNotify = async (e: React.FormEvent) => {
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
        body: JSON.stringify({ email, source: 'cap-overlay', capSlug: cap?.slug, capName: cap?.name }),
      })
      if (res.ok) {
        setSubmitted(true)
        trackWaitlistSignup('cap-overlay')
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
    <AnimatePresence>
      {cap && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100]"
            style={{ backgroundColor: 'rgba(8, 8, 8, 0.97)' }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 z-[101] flex items-stretch md:items-center justify-center p-0 md:p-8 lg:p-16"
            role="dialog"
            aria-modal="true"
            aria-label={cap.name}
          >
            <div className="relative w-full max-w-5xl mx-auto flex flex-col md:flex-row h-full md:h-auto md:max-h-[90vh] overflow-hidden md:overflow-visible">

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-5 right-5 z-10 font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/40 hover:text-[#f5f3ee] transition-colors duration-300 flex items-center gap-2"
                aria-label="Close"
              >
                <span>Close</span>
                <span className="text-base leading-none">✕</span>
              </button>

              {/* Left — video */}
              <div className="relative w-full md:w-[42%] bg-[#0d0c0b] flex-shrink-0 overflow-hidden"
                style={{ aspectRatio: '9/16', maxHeight: '100%' }}
              >
                <video
                  ref={videoRef}
                  key={cap.video}
                  src={cap.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                  aria-hidden="true"
                />
                {/* Drop number overlay */}
                <div className="absolute top-5 left-5">
                  <span className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/40">
                    {cap.dropNumber}
                  </span>
                </div>
              </div>

              {/* Right — details */}
              <div className="flex-1 flex flex-col justify-between px-8 md:px-10 lg:px-14 py-10 md:py-12 overflow-y-auto"
                style={{ backgroundColor: '#0a0a0a' }}
              >
                <div>
                  {/* Status badge */}
                  <span className="inline-block font-sans-brand text-[9px] tracking-widest-brand uppercase text-[#f5f3ee]/30 border border-[#f5f3ee]/15 px-3 py-1 mb-6">
                    Coming Soon
                  </span>

                  {/* Name */}
                  <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] text-[#f5f3ee] mb-2">
                    {cap.name}
                  </h2>

                  {/* Tagline */}
                  <p className="font-display italic text-lg md:text-xl text-[#f5f3ee]/40 mb-8">
                    {cap.tagline}
                  </p>

                  {/* Story */}
                  <p className="font-sans-brand text-[13px] leading-[1.8] text-[#f5f3ee]/60 mb-10 max-w-sm">
                    {cap.story}
                  </p>

                  {/* Details */}
                  <div className="border-t border-[#f5f3ee]/10 pt-6 mb-10 space-y-3">
                    {cap.details.map((d) => (
                      <div key={d.label} className="flex items-baseline justify-between gap-4">
                        <span className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30">
                          {d.label}
                        </span>
                        <span className="font-sans-brand text-[12px] text-[#f5f3ee]/70 text-right">
                          {d.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notify Me form */}
                <div>
                  <p className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 mb-4">
                    Notify me when this drops
                  </p>

                  <AnimatePresence mode="wait">
                    {!submitted ? (
                      <motion.form
                        key="notify-form"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleNotify}
                        className="flex flex-col sm:flex-row gap-0"
                        noValidate
                      >
                        <input
                          type="email"
                          value={email}
                          onChange={e => { setEmail(e.target.value); setError('') }}
                          placeholder="Your email"
                          required
                          aria-label="Email address for drop notification"
                          className="flex-1 bg-transparent border border-[#f5f3ee]/20 px-4 py-3 font-sans-brand text-[12px] text-[#f5f3ee] placeholder-[#f5f3ee]/25 focus:outline-none focus:border-[#f5f3ee]/50 transition-colors"
                        />
                        <button
                          type="submit"
                          disabled={loading}
                          className="font-sans-brand text-[10px] tracking-widest-brand uppercase px-6 py-3 bg-[#f5f3ee] text-[#0a0a0a] hover:bg-[#f5f3ee]/90 transition-colors disabled:opacity-50 whitespace-nowrap"
                        >
                          {loading ? '...' : 'Notify Me'}
                        </button>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="notify-success"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="py-3"
                      >
                        <p className="font-sans-brand text-[12px] tracking-wider-brand text-[#f5f3ee]/70">
                          You&apos;ll be the first to know.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {error && (
                    <p className="font-sans-brand text-[10px] text-[#f5f3ee]/40 tracking-wide mt-2">
                      {error}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
