/**
 * Facilities Page
 * Premium grid with anime-style staggered animations
 */
import { motion } from 'framer-motion'
import messData from '../data/messData.json'
import FacilityIcon from '../components/FacilityIcon'
import { AnimatedSection, AnimatedStagger, AnimatedItem } from '../components/AnimatedSection'

export default function Facilities() {
  const { facilities } = messData

  return (
    <div>
      {/* Page Header */}
      <section className="relative bg-stone-50 py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(5,150,105,0.04)_0%,transparent_50%)]" />
        <div className="absolute bottom-10 left-1/4 w-28 h-28 rounded-full bg-amber-200/20 blur-2xl animate-float" />
        <AnimatedSection className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
            Amenities
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
            Facilities & Amenities
          </h1>
          <p className="mt-5 text-lg text-stone-600 max-w-2xl mx-auto">
            Everything you need for a comfortable stay. We take pride in providing quality amenities to our residents.
          </p>
        </AnimatedSection>
      </section>

      {/* Facilities Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.06}>
            {facilities.map((facility) => (
              <AnimatedItem key={facility.id}>
              <motion.div
                whileHover={{ scale: 1.02, y: -4 }}
                className="bg-white rounded-2xl p-6 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-stone-100 hover:shadow-lg hover:border-emerald-50 transition-shadow duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-emerald-50 flex items-center justify-center mb-5">
                  <FacilityIcon icon={facility.icon} className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-semibold text-stone-900">
                  {facility.name}
                </h3>
                <p className="mt-2 text-sm text-stone-500 leading-relaxed">
                  {facility.description}
                </p>
              </motion.div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>
      </section>
    </div>
  )
}
