/**
 * Header Component
 * Anime-style navbar with gradient accents and glass morphism
 */
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import messData from '../data/messData.json'
import logo from '../assets/logo.png'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/rooms', label: 'Rooms' },
    { path: '/facilities', label: 'Facilities' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/alumni', label: 'Alumni' },
    { path: '/contact', label: 'Contact' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-white/60 shadow-[0_4px_30px_rgba(6,182,212,0.08)]">
      {/* Gradient accent line */}
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-400" />
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20 py-2">
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              className="relative"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <img
                src={logo}
                alt={messData.business.name}
                className="h-14 lg:h-16 w-auto object-contain"
              />
              <span className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 to-violet-400/20 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
            <span className="hidden sm:inline text-base lg:text-lg font-bold text-stone-800 tracking-tight">
              <span className="bg-gradient-to-r from-stone-800 to-stone-600 bg-clip-text text-transparent group-hover:from-cyan-600 group-hover:to-violet-600 transition-all">
                {messData.business.name}
              </span>
              {messData.business.nameBengali && (
                <span className="ml-1.5 text-xs font-normal text-stone-500">({messData.business.nameBengali})</span>
              )}
            </span>
          </Link>

          {/* Desktop Navigation - pill style with gradient active */}
          <div className="hidden md:flex items-center gap-1 p-1 rounded-2xl bg-stone-100/80">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className="relative">
                <span
                  className={`relative z-10 block px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    isActive(link.path) ? 'text-white' : 'text-stone-600 hover:text-stone-800'
                  }`}
                >
                  {link.label}
                </span>
                {isActive(link.path) ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 z-0 rounded-xl bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500 shadow-lg shadow-violet-500/30"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                  />
                ) : (
                  <span className="absolute inset-0 z-0 rounded-xl opacity-0 hover:opacity-100 hover:bg-stone-200/60 transition-opacity" />
                )}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <motion.button
            type="button"
            className="md:hidden p-2.5 rounded-xl text-stone-600 hover:bg-stone-100 hover:text-violet-600 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden py-4 border-t border-stone-200/60"
            >
              <div className="flex flex-col gap-1 pt-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive(link.path)
                        ? 'bg-gradient-to-r from-cyan-500/15 via-violet-500/15 to-pink-500/15 text-violet-700 border border-violet-200/80'
                        : 'text-stone-600 hover:bg-stone-100 hover:text-stone-800'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
