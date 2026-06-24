'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

interface NavbarProps {
  onWaitlistClick: () => void
  onDropsClick: () => void
}

export default function Navbar({ onWaitlistClick, onDropsClick }: NavbarProps) {
  const [visible, setVisible] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12"
          style={{
            background: 'linear-gradient(to bottom, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0) 100%)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(245,243,238,0.06)',
          }}
        >
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center"
              aria-label="VYSERA — Back to top"
            >
              <Image
                src="/images/small-logo.png"
                alt="VYSERA"
                width={36}
                height={36}
                className="object-contain"
                priority
              />
            </button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-10">
              <button
                onClick={onDropsClick}
                className="font-sans-brand text-[11px] tracking-widest-brand uppercase text-[#f5f3ee]/70 hover:text-[#f5f3ee] transition-colors duration-300"
              >
                Drops
              </button>
              <button
                onClick={onWaitlistClick}
                className="font-sans-brand text-[11px] tracking-widest-brand uppercase text-[#f5f3ee]/70 hover:text-[#f5f3ee] transition-colors duration-300"
              >
                Waitlist
              </button>
              <a
                href="https://www.instagram.com/vysera.ro"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans-brand text-[11px] tracking-widest-brand uppercase text-[#f5f3ee]/70 hover:text-[#f5f3ee] transition-colors duration-300"
              >
                Instagram
              </a>
            </nav>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <motion.span
                animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }}
                className="block w-5 h-px bg-[#f5f3ee]"
              />
              <motion.span
                animate={{ opacity: menuOpen ? 0 : 1 }}
                className="block w-5 h-px bg-[#f5f3ee]"
              />
              <motion.span
                animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }}
                className="block w-5 h-px bg-[#f5f3ee]"
              />
            </button>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="md:hidden overflow-hidden"
              >
                <div className="flex flex-col gap-6 py-8 border-t border-[#f5f3ee]/10">
                  <button
                    onClick={() => { onDropsClick(); setMenuOpen(false) }}
                    className="font-sans-brand text-[11px] tracking-widest-brand uppercase text-[#f5f3ee]/70 text-left"
                  >
                    Drops
                  </button>
                  <button
                    onClick={() => { onWaitlistClick(); setMenuOpen(false) }}
                    className="font-sans-brand text-[11px] tracking-widest-brand uppercase text-[#f5f3ee]/70 text-left"
                  >
                    Waitlist
                  </button>
                  <a
                    href="https://www.instagram.com/vysera.ro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans-brand text-[11px] tracking-widest-brand uppercase text-[#f5f3ee]/70 text-left"
                  >
                    Instagram
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  )
}
