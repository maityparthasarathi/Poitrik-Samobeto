/**
 * Gallery Page
 * Premium gallery with photos from src/assets
 */
import { motion } from 'framer-motion'
import messData from '../data/messData.json'
import { galleryImages } from '../assets/gallery'
import { AnimatedSection, AnimatedStagger, AnimatedItem } from '../components/AnimatedSection'

export default function Gallery() {
  const { gallery } = messData

  return (
    <div>
      {/* Page Header */}
      <section className="relative bg-stone-50 py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(5,150,105,0.04)_0%,transparent_50%)]" />
        <AnimatedSection className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
            Gallery
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
            Take a Virtual Tour
          </h1>
          <p className="mt-5 text-lg text-stone-600 max-w-2xl mx-auto">
            Comfortable rooms, clean facilities, and a welcoming atmosphere.
          </p>
        </AnimatedSection>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.07}>
            {gallery.map((item) => (
              <AnimatedItem key={item.id}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 border border-stone-100 hover:border-emerald-100 transition-colors"
              >
                <img
                  src={galleryImages[item.image]}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>
      </section>
    </div>
  )
}
