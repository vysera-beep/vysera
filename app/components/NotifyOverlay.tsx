'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Cap } from '../data/caps'

interface NotifyOverlayProps {
  cap: Cap | null
  onClose: () => void
}

export default function NotifyOverlay({ cap, onClose }: NotifyOverlayProps) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = cap ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [cap])

  // ESC to close
  useEffect(() => {
    const handle = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [onClose])

  // Reset on new cap
  useEffect(() => {
    setEmail('')
    setSubmitted(false)
    setError('')
  }, [cap?.slug])

  const handleSubmit = async (e: React.FormEvent) => {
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
        body: JSON.stringify({
          email,
          source: 'cap-notify',
          capSlug: cap?.slug,
          capName: cap?.name,
        }),
      })
      if (res.ok) {
        setSubmitted(true)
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
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100]"
            style={{ backgroundColor: 'rgba(8,8,8,0.92)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 z-[101] flex items-end md:items-center justify-center p-0 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Notify me — ${cap.name}`}
          >
            <div
              className="relative w-full md:max-w-md px-8 md:px-12 py-12 md:py-14"
              style={{ backgroundColor: '#0d0c0b', borderTop: '1px solid rgba(245,243,238,0.08)' }}
            >
              {/* Close */}
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-5 right-6 font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 hover:text-[#f5f3ee] transition-colors duration-300"
              >
                Close ✕
              </button>

              {/* Drop number */}
              <p className="font-sans-brand text-[9px] tracking-widest-brand uppercase text-[#f5f3ee]/25 mb-4">
                {cap.dropNumber}
              </p>

              {/* Cap name */}
              <h2 className="font-display text-3xl md:text-4xl font-light text-[#f5f3ee] leading-tight mb-2">
                {cap.name}
              </h2>
              <p className="font-display italic text-base text-[#f5f3ee]/35 mb-8">
                {cap.tagline}
              </p>

              {/* Status */}
              <span className="inline-block font-sans-brand text-[9px] tracking-widest-brand uppercase text-[#f5f3ee]/30 border border-[#f5f3ee]/12 px-3 py-1 mb-10">
                Coming Soon
              </span>

              {/* Form / Success */}
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <p className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 mb-4">
                      Notify me when this drops
                    </p>
                    <form onSubmit={handleSubmit} noValidate className="flex gap-0">
                      <input
                        type="email"
                        value={email}
                        onChange={e => { setEmail(e.target.value); setError('') }}
                        placeholder="your@email.com"
                        required
                        aria-label="Email address"
                        className="flex-1 bg-transparent border border-[#f5f3ee]/20 px-4 py-3 font-sans-brand text-[12px] text-[#f5f3ee] placeholder-[#f5f3ee]/20 focus:outline-none focus:border-[#f5f3ee]/50 transition-colors"
                      />
                      <button
                        type="submit"
                        disabled={loading}
                        className="font-sans-brand text-[10px] tracking-widest-brand uppercase px-5 py-3 bg-[#f5f3ee] text-[#0a0a0a] hover:bg-[#f5f3ee]/90 transition-colors disabled:opacity-40 whitespace-nowrap"
                      >
                        {loading ? '...' : 'Notify Me'}
                      </button>
                    </form>
                    {error && (
                      <p className="font-sans-brand text-[10px] text-[#f5f3ee]/35 mt-2 tracking-wide">
                        {error}
                      </p>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <p className="font-display text-2xl font-light text-[#f5f3ee] mb-2">
                      You&apos;ll be the first to know.
                    </p>
                    <p className="font-sans-brand text-[11px] text-[#f5f3ee]/35 tracking-wide">
                      We&apos;ll notify you when {cap.name} drops.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
