/**
 * Rooms Page
 * Premium room cards with anime-style animations
 */
import { motion } from 'framer-motion'
import messData from '../data/messData.json'
import { Link } from 'react-router-dom'
import { AnimatedSection, AnimatedStagger, AnimatedItem } from '../components/AnimatedSection'

export default function Rooms() {
  const { rooms } = messData

  return (
    <div>
      {/* Page Header */}
      <section className="relative bg-stone-50 py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(5,150,105,0.04)_0%,transparent_50%)]" />
        <div className="absolute top-1/4 right-0 w-40 h-40 rounded-full bg-emerald-200/20 blur-3xl animate-float-slow" />
        <AnimatedSection className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
            Accommodation
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
            Our Rooms
          </h1>
          <p className="mt-5 text-lg text-stone-600 max-w-2xl mx-auto">
            Choose the accommodation that suits your needs and budget. All rooms include daily meals and full facilities.
          </p>
        </AnimatedSection>
      </section>

      {/* Room Cards */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedStagger className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.1}>
            {rooms.map((room) => (
              <AnimatedItem key={room.id}>
              <motion.div
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-stone-100 hover:shadow-xl hover:border-emerald-50 transition-shadow duration-300 flex flex-col"
              >
                {/* Image placeholder */}
                <div className="aspect-[4/3] bg-gradient-to-br from-emerald-100 to-emerald-200/80 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(255,255,255,0.3)_100%)]" />
                  <div className="text-center p-6 relative z-10">
                    <svg
                      className="w-14 h-14 mx-auto text-emerald-400/80"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      />
                    </svg>
                    <p className="mt-3 text-sm font-semibold text-emerald-700">
                      {room.name}
                    </p>
                  </div>
                </div>

                <div className="p-6 lg:p-7 flex flex-col flex-1">
                  <h3 className="font-display text-xl font-bold text-stone-900">{room.name}</h3>
                  <p className="mt-4 text-stone-600 leading-relaxed flex-1 text-[15px]">
                    {room.description}
                  </p>

                  {/* Features */}
                  <ul className="mt-5 space-y-2.5">
                    {room.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-stone-600">
                        <svg
                          className="w-4 h-4 text-emerald-500 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  <div className="mt-6 pt-6 border-t border-stone-100">
                    <p className="text-2xl font-bold text-emerald-700">
                      ₹{room.price.toLocaleString('en-IN')}
                      <span className="text-sm font-normal text-stone-500 ml-1">/month</span>
                    </p>
                  </div>

                  <Link
                    to="/contact"
                    className="mt-5 block w-full text-center px-4 py-3 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 shadow-sm hover:shadow-md transition-all hover-scale"
                  >
                    Enquire Now
                  </Link>
                </div>
              </motion.div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>
      </section>
    </div>
  )
}
