/**
 * About Page
 * Mess introduction with anime-style scroll animations
 */
import { motion } from 'framer-motion'
import messData from '../data/messData.json'
import { AnimatedSection, AnimatedStagger, AnimatedItem } from '../components/AnimatedSection'

export default function About() {
  const { business } = messData

  return (
    <div>
      {/* Page Header */}
      <section className="relative bg-stone-50 py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(5,150,105,0.04)_0%,transparent_50%)]" />
        <AnimatedSection className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
            About Us
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
            {business.name}
          </h1>
          <p className="mt-5 text-lg text-stone-600 max-w-2xl">
            Your trusted partner in comfortable, affordable living since day one.
          </p>
        </AnimatedSection>
      </section>

      {/* Introduction */}
      <section className="py-20 lg:py-28 bg-white">
        <AnimatedSection className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
            Our Story
          </p>
          <h2 className="font-display text-2xl font-bold text-stone-900 mb-8">
            Creating a Homely Experience
          </h2>
          <div className="max-w-3xl space-y-6 text-stone-600 leading-relaxed">
            <p>{business.description}</p>
            <p>
              Nestled in the peaceful locality of Nabinpally, Desoprio, Belgharia, we have been serving students and working professionals with dedication. Our focus has always been on creating a homely atmosphere where residents can relax, study, and thrive.
            </p>
          </div>
        </AnimatedSection>
      </section>

      {/* Owner & CEO Cards */}
      <section className="py-20 lg:py-28 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 text-center mb-4">
            Leadership
          </p>
          <h2 className="font-display text-2xl font-bold text-stone-900 text-center mb-16">
            Meet Our Team
          </h2>
          <AnimatedStagger className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto" staggerDelay={0.15}>
            <AnimatedItem>
            <motion.div whileHover={{ y: -4 }} className="bg-white rounded-2xl p-8 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-stone-100 text-center hover:shadow-lg hover:border-emerald-50 transition-shadow duration-300">
              <div className="w-20 h-20 rounded-2xl bg-emerald-100 flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-emerald-700">
                  {business.owner.name.charAt(0)}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-stone-900">
                {business.owner.name}
              </h3>
              <p className="text-emerald-600 font-medium mt-1">{business.owner.role}</p>
              <p className="mt-4 text-sm text-stone-500 leading-relaxed">
                Leading with vision and commitment to quality accommodation.
              </p>
            </motion.div>
            </AnimatedItem>
            <AnimatedItem>
            <motion.div whileHover={{ y: -4 }} className="bg-white rounded-2xl p-8 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-stone-100 text-center hover:shadow-lg hover:border-emerald-50 transition-shadow duration-300">
              <div className="w-20 h-20 rounded-2xl bg-amber-100 flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-amber-700">
                  {business.ceo.name.charAt(0)}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-stone-900">
                {business.ceo.name}
              </h3>
              <p className="text-emerald-600 font-medium mt-1">{business.ceo.role}</p>
              <p className="mt-4 text-sm text-stone-500 leading-relaxed">
                Ensuring smooth operations and a welcoming experience for all residents.
              </p>
            </motion.div>
            </AnimatedItem>
          </AnimatedStagger>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedStagger className="grid grid-cols-1 lg:grid-cols-2 gap-8" staggerDelay={0.1}>
            <AnimatedItem>
            <motion.div whileHover={{ scale: 1.01 }} className="rounded-2xl bg-emerald-50/80 p-8 lg:p-10 border border-emerald-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-emerald-200/80 flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h2 className="font-display text-xl font-bold text-stone-900">Our Vision</h2>
              </div>
              <p className="text-stone-600 leading-relaxed">{business.vision}</p>
            </motion.div>
            </AnimatedItem>
            <AnimatedItem>
            <motion.div whileHover={{ scale: 1.01 }} className="rounded-2xl bg-amber-50/80 p-8 lg:p-10 border border-amber-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-amber-200/80 flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="font-display text-xl font-bold text-stone-900">Our Mission</h2>
              </div>
              <p className="text-stone-600 leading-relaxed">{business.mission}</p>
            </motion.div>
            </AnimatedItem>
          </AnimatedStagger>
        </div>
      </section>
    </div>
  )
}
