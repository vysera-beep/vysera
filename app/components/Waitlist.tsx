'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { trackWaitlistSignup } from '../lib/analytics'

export default function Waitlist() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  const [form, setForm] = useState({ name: '', email: '', instagram: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = 'Name is required.'
    if (!form.email || !form.email.includes('@')) errs.email = 'Valid email required.'
    return errs
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
    setServerError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setLoading(true)
    setServerError('')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          instagram: form.instagram || null,
          source: 'waitlist',
        }),
      })
      const data = await res.json()
      if (res.ok) {
        setSubmitted(true)
        trackWaitlistSignup('waitlist')
      } else {
        setServerError(data.error ?? 'Something went wrong. Try again.')
      }
    } catch {
      setServerError('Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      ref={ref}
      id="waitlist"
      className="relative w-full px-6 md:px-16 lg:px-24 py-32 md:py-48"
      style={{ backgroundColor: '#0d0c0b' }}
      aria-label="Join the waitlist"
    >
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-14 md:mb-16"
        >
          <p className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 mb-4">
            Early Access
          </p>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-light text-[#f5f3ee] leading-[1.05] mb-6">
            First Access.
          </h2>
          <p className="font-sans-brand text-[13px] text-[#f5f3ee]/45 leading-relaxed tracking-wide max-w-sm">
            Limited quantities. Early notification.
            <br />
            No spam. Ever.
          </p>
        </motion.div>

        {/* Form / Success */}
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="waitlist-form"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-0"
              aria-label="Waitlist signup form"
            >
              {/* Name */}
              <div className="border-b border-[#f5f3ee]/12 pb-0 mb-0">
                <div className="flex items-center justify-between py-4">
                  <label
                    htmlFor="name"
                    className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 w-24 shrink-0"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    autoComplete="name"
                    className="flex-1 bg-transparent font-sans-brand text-[13px] text-[#f5f3ee] placeholder-[#f5f3ee]/20 focus:outline-none text-right"
                  />
                </div>
                {errors.name && (
                  <p className="font-sans-brand text-[10px] text-[#f5f3ee]/35 pb-2 text-right tracking-wide">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="border-b border-[#f5f3ee]/12">
                <div className="flex items-center justify-between py-4">
                  <label
                    htmlFor="email"
                    className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 w-24 shrink-0"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    autoComplete="email"
                    className="flex-1 bg-transparent font-sans-brand text-[13px] text-[#f5f3ee] placeholder-[#f5f3ee]/20 focus:outline-none text-right"
                  />
                </div>
                {errors.email && (
                  <p className="font-sans-brand text-[10px] text-[#f5f3ee]/35 pb-2 text-right tracking-wide">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Instagram */}
              <div className="border-b border-[#f5f3ee]/12">
                <div className="flex items-center justify-between py-4">
                  <label
                    htmlFor="instagram"
                    className="font-sans-brand text-[10px] tracking-widest-brand uppercase text-[#f5f3ee]/30 w-24 shrink-0"
                  >
                    Instagram
                    <span className="normal-case tracking-normal ml-1 text-[#f5f3ee]/18">opt.</span>
                  </label>
                  <input
                    id="instagram"
                    name="instagram"
                    type="text"
                    value={form.instagram}
                    onChange={handleChange}
                    placeholder="@handle"
                    autoComplete="off"
                    className="flex-1 bg-transparent font-sans-brand text-[13px] text-[#f5f3ee] placeholder-[#f5f3ee]/20 focus:outline-none text-right"
                  />
                </div>
              </div>

              {serverError && (
                <p className="font-sans-brand text-[10px] text-[#f5f3ee]/40 tracking-wide pt-3">
                  {serverError}
                </p>
              )}

              <div className="pt-10">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full md:w-auto font-sans-brand text-[11px] tracking-widest-brand uppercase px-12 py-4 border border-[#f5f3ee]/30 text-[#f5f3ee] hover:bg-[#f5f3ee] hover:text-[#0a0a0a] transition-all duration-500 disabled:opacity-40"
                >
                  {loading ? 'Joining...' : 'Join the Waitlist'}
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="waitlist-success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="py-8"
            >
              <p className="font-display text-3xl md:text-4xl font-light text-[#f5f3ee] mb-4">
                You&apos;re on the list.
              </p>
              <p className="font-sans-brand text-[12px] text-[#f5f3ee]/35 mt-3 leading-relaxed max-w-xs">
                We&apos;ll notify you when drops go live.
                Follow{' '}
                <a
                  href="https://www.instagram.com/vysera.ro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f5f3ee]/60 underline underline-offset-2"
                >
                  @vysera
                </a>{' '}
                for previews.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
