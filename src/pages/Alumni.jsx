/**
 * Alumni Page
 * Alumni messages (testimonials) and alumni members grid
 */
import { motion } from 'framer-motion'
import messData from '../data/messData.json'
import { AnimatedSection, AnimatedStagger, AnimatedItem } from '../components/AnimatedSection'

export default function Alumni() {
  const { alumniMessages = [], alumniMembers = [] } = messData

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()
  }

  const avatarColors = ['bg-emerald-500', 'bg-amber-500', 'bg-sky-500', 'bg-violet-500', 'bg-rose-500']

  const getAvatarColor = (id) => avatarColors[id % avatarColors.length]

  return (
    <div>
      {/* Page Header */}
      <section className="relative bg-stone-50 py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(5,150,105,0.04)_0%,transparent_50%)]" />
        <div className="absolute top-1/4 right-0 w-40 h-40 rounded-full bg-emerald-200/20 blur-3xl animate-float-slow" />
        <AnimatedSection className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
            Our Alumni
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
            Voices of Our Alumni
          </h1>
          <p className="mt-5 text-lg text-stone-600 max-w-2xl mx-auto">
            Hear from former residents who made Potirik Somabeto Mess their home.
          </p>
        </AnimatedSection>
      </section>

      {/* Alumni Messages / Testimonials */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="font-display text-2xl font-bold text-stone-900 text-center mb-12">
              Alumni Messages
            </h2>
          </AnimatedSection>
          <AnimatedStagger className="space-y-8" staggerDelay={0.1}>
            {alumniMessages.map((alum) => (
              <AnimatedItem key={alum.id}>
                <motion.div
                  whileHover={{ y: -2 }}
                  className="flex flex-col sm:flex-row gap-6 p-6 rounded-2xl bg-stone-50 border border-stone-100 hover:border-emerald-100 hover:shadow-lg transition-all"
                >
                  {/* Photo placeholder - initials in circle */}
                  <div className="flex-shrink-0">
                    <div
                      className={`w-20 h-20 rounded-full ${getAvatarColor(alum.id)} flex items-center justify-center text-white text-xl font-bold shadow-md`}
                    >
                      {getInitials(alum.name)}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-stone-900">{alum.name}</h3>
                    <p className="text-sm text-emerald-600 font-medium mt-0.5">{alum.batch}</p>
                    <p className="mt-4 text-stone-600 leading-relaxed italic">&ldquo;{alum.message}&rdquo;</p>
                  </div>
                </motion.div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>
      </section>

      {/* Alumni Members Grid */}
      <section className="py-20 lg:py-28 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="font-display text-2xl font-bold text-stone-900 text-center mb-4">
              Alumni Members
            </h2>
            <p className="text-stone-600 text-center max-w-xl mx-auto mb-16">
              Our proud alumni across different batches and professions
            </p>
          </AnimatedSection>
          <AnimatedStagger className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6" staggerDelay={0.05}>
            {alumniMembers.map((member) => (
              <AnimatedItem key={member.id}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center text-center p-4 rounded-2xl bg-white border border-stone-100 hover:shadow-lg hover:border-emerald-50 transition-all"
                >
                  <div
                    className={`w-16 h-16 rounded-full ${getAvatarColor(member.id)} flex items-center justify-center text-white font-bold text-lg shadow-md`}
                  >
                    {getInitials(member.name)}
                  </div>
                  <h3 className="mt-3 font-semibold text-stone-900 text-sm">{member.name}</h3>
                  <p className="text-xs text-emerald-600 font-medium mt-0.5">Batch {member.batch}</p>
                  <p className="text-xs text-stone-500 mt-1">{member.role}</p>
                </motion.div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>
      </section>
    </div>
  )
}
