/**
 * Home Page
 * Attractive anime-inspired UI with vibrant colors and extra sections
 */
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import messData from '../data/messData.json'
import FacilityIcon from '../components/FacilityIcon'
import logo from '../assets/logo.png'
import { AnimatedSection, AnimatedStagger, AnimatedItem } from '../components/AnimatedSection'
import CountUp from '../components/CountUp'

export default function Home() {
  const highlights = messData.facilities.slice(0, 6)
  const rooms = messData.rooms

  const heroVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    }),
  }

  const stats = [
    { value: 33, suffix: '+', label: 'Rooms' },
    { value: 97, suffix: '+', label: 'Capacity People' },
    { value: 4, suffix: '+', label: 'Kitchen' },
    { value: 22, suffix: '+', label: 'Bathroom' },
    { value: 727, suffix: '+', label: 'Alumni' },
  ]

  return (
    <div>
      {/* Hero Section - Anime vibrant */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Anime gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-violet-50 to-pink-50" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(6,182,212,0.1)_0%,rgba(139,92,246,0.08)_50%,rgba(236,72,153,0.1)_100%)]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%238b5cf6\' fill-opacity=\'0.06\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
        {/* Anime floating orbs - cyan, violet, pink */}
        <div className="absolute top-20 right-20 w-40 h-40 rounded-full bg-cyan-300/40 blur-3xl animate-float" />
        <div className="absolute bottom-32 left-20 w-32 h-32 rounded-full bg-violet-300/40 blur-2xl animate-float-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-pink-200/30 blur-3xl animate-pulse-glow" />
        <div className="absolute top-40 right-1/3 w-20 h-20 rounded-full bg-amber-200/50 blur-xl animate-float" style={{ animationDelay: '0.5s' }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
              hidden: {},
            }}
          >
            <motion.div variants={heroVariants} custom={0} className="mb-6">
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-cyan-400 to-violet-500 text-white shadow-lg">
                Paying Guest & Mess · Belgharia
              </span>
            </motion.div>
            <motion.div variants={heroVariants} custom={1} className="mb-6">
              <img src={logo} alt={messData.business.name} className="h-32 sm:h-40 lg:h-48 w-auto mx-auto object-contain drop-shadow-xl" />
            </motion.div>
            <motion.h1 variants={heroVariants} custom={2} className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
              <span className="text-stone-900">{messData.business.name}</span>
            </motion.h1>
            <motion.p variants={heroVariants} custom={3} className="mt-6 text-xl font-medium text-gradient-anime">
              {messData.business.tagline}
            </motion.p>
            <motion.p variants={heroVariants} custom={4} className="mt-6 text-stone-600 leading-relaxed">
              A peaceful, affordable accommodation in Belgharia for students and working professionals. Experience comfortable living with hygienic home-style meals.
            </motion.p>

            {/* Quick highlights - trust badges */}
            <motion.div variants={heroVariants} custom={4.5} className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-5">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/70 backdrop-blur-sm border border-stone-200/80 text-sm font-medium text-stone-700 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Rooms from ₹5,500/mo
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/70 backdrop-blur-sm border border-stone-200/80 text-sm font-medium text-stone-700 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-cyan-500" />
                727+ Alumni
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/70 backdrop-blur-sm border border-stone-200/80 text-sm font-medium text-stone-700 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-violet-500" />
                Meals Included
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/70 backdrop-blur-sm border border-stone-200/80 text-sm font-medium text-stone-700 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-pink-500" />
                Near Belgharia Station
              </span>
            </motion.div>

            <motion.div variants={heroVariants} custom={5} className="mt-12 flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
              <Link
                to="/rooms"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold shadow-lg hover:shadow-cyan-500/30 hover:scale-105 transition-all"
              >
                View Rooms
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl border-2 border-violet-400 text-violet-600 font-semibold hover:bg-violet-50 hover:border-violet-500 transition-all hover:scale-105"
              >
                Contact Us
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-white/80 backdrop-blur border border-stone-200 text-stone-700 font-semibold hover:bg-white hover:shadow-lg transition-all"
              >
                Gallery
              </Link>
            </motion.div>

            {/* Scroll hint */}
            <motion.div
              variants={heroVariants}
              custom={6}
              className="mt-16 flex flex-col items-center gap-2 text-stone-500"
            >
              <span className="text-xs font-medium uppercase tracking-widest">Scroll to explore</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-6 h-10 rounded-full border-2 border-stone-300 flex justify-center pt-2"
              >
                <span className="w-1.5 h-2 rounded-full bg-stone-400" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar - Animated Count Up */}
      <section className="relative py-16 bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'30\' height=\'30\' viewBox=\'0 0 30 30\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M15 0L30 15L15 30L0 15z\' fill=\'%23ffffff\' fill-opacity=\'0.05\' fill-rule=\'evenodd\'/%3E%3C/svg%3E')]" />
        <div className="absolute inset-0 shimmer-overlay opacity-30 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedStagger className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 text-center" staggerDelay={0.08}>
            {stats.map((stat, i) => (
              <AnimatedItem key={i}>
                <motion.div
                  whileHover={{ scale: 1.1, y: -4 }}
                  className="group"
                >
                  <div className="inline-block px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all">
                    <p className="text-4xl sm:text-5xl lg:text-6xl font-black text-white drop-shadow-lg tabular-nums">
                      <CountUp end={stat.value} suffix={stat.suffix} duration={1.8} />
                    </p>
                    <p className="mt-2 text-white/95 font-semibold text-sm sm:text-base">{stat.label}</p>
                  </div>
                </motion.div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 lg:py-28 bg-white">
        <AnimatedSection className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-violet-100 text-violet-600 mb-4">
              Welcome
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 mb-8">
              Your Home Away From Home
            </h2>
            <p className="text-stone-600 leading-relaxed">
              {messData.business.description}
            </p>
            <p className="mt-5 text-stone-600 leading-relaxed">
              Located in the serene neighborhood of Belgharia, we offer a perfect blend of comfort, convenience, and affordability. Whether you are a student or a working professional, we strive to make your stay feel like home.
            </p>
          </div>
        </AnimatedSection>
      </section>

      {/* Room Preview - Anime cards */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-violet-50 to-cyan-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-14">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-100 text-cyan-600 mb-4">
                Accommodation
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
                Rooms Starting from ₹5,500/month
              </h2>
              <p className="mt-4 text-stone-600 max-w-xl mx-auto">
                Choose from Single, Double, or Triple sharing. All include daily meals!
              </p>
            </div>
          </AnimatedSection>
          <AnimatedStagger className="grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.1}>
            {rooms.map((room, i) => (
              <AnimatedItem key={room.id}>
                <motion.div
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  className="group relative rounded-2xl overflow-hidden bg-white shadow-lg border border-stone-100 hover:shadow-xl hover:border-violet-200 transition-all"
                >
                  <div className={`h-2 bg-gradient-to-r ${i === 0 ? 'from-cyan-400 to-cyan-600' : i === 1 ? 'from-violet-400 to-violet-600' : 'from-pink-400 to-pink-600'}`} />
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-stone-900">{room.name}</h3>
                    <p className="mt-2 text-2xl font-bold text-violet-600">
                      ₹{room.price.toLocaleString('en-IN')}
                      <span className="text-sm font-normal text-stone-500">/month</span>
                    </p>
                    <Link
                      to="/rooms"
                      className="mt-4 inline-flex items-center text-sm font-semibold text-violet-600 hover:text-violet-700 group-hover:gap-2 gap-1 transition-all"
                    >
                      View details
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </motion.div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
          <div className="mt-10 text-center">
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold hover:shadow-lg hover:shadow-violet-500/30 transition-all"
            >
              See All Rooms
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Highlights - Anime colored cards */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-14">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-pink-100 text-pink-600 mb-4">
                Why Choose Us
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
                Everything You Need
              </h2>
              <p className="mt-4 text-stone-600 max-w-xl mx-auto">
                We provide everything you need for a comfortable stay
              </p>
            </div>
          </AnimatedSection>
          <AnimatedStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {highlights.map((facility, i) => (
              <AnimatedItem key={facility.id}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.2 } }}
                  className={`group rounded-2xl p-6 border-2 transition-all cursor-default ${
                    i % 3 === 0 ? 'bg-cyan-50/80 border-cyan-100 hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-500/10' :
                    i % 3 === 1 ? 'bg-violet-50/80 border-violet-100 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-500/10' :
                    'bg-pink-50/80 border-pink-100 hover:border-pink-300 hover:shadow-lg hover:shadow-pink-500/10'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${
                      i % 3 === 0 ? 'bg-cyan-100' : i % 3 === 1 ? 'bg-violet-100' : 'bg-pink-100'
                    }`}>
                      <FacilityIcon
                        icon={facility.icon}
                        className={`w-7 h-7 ${i % 3 === 0 ? 'text-cyan-600' : i % 3 === 1 ? 'text-violet-600' : 'text-pink-600'}`}
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-stone-800">{facility.name}</h3>
                      <p className="text-sm text-stone-500 mt-0.5">{facility.description}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
          <div className="mt-12 text-center">
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-violet-600 font-semibold hover:bg-violet-50 transition-colors"
            >
              View all facilities
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section - Anime gradient */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.08\' fill-rule=\'evenodd\'%3E%3Cpath d=\'M0 40L40 0H20L0 20M40 40V20L20 40\'/%3E%3C/g%3E%3C/svg%3E')]" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Make It Your Home?
            </h2>
            <p className="text-white/90 text-lg max-w-2xl mx-auto mb-10">
              Join hundreds of students and professionals who chose Potirik Somabeto Mess. Visit us or call today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-violet-600 font-bold shadow-xl hover:scale-105 transition-all"
              >
                Contact Us Now
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl border-2 border-white text-white font-bold hover:bg-white/10 transition-all"
              >
                View Gallery
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
