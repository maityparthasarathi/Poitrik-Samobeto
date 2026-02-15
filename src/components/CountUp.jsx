/**
 * CountUp - Anime-style number counting animation
 * Counts from 0 to target when in viewport
 */
import { useState, useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'

export default function CountUp({ end, suffix = '', duration = 1.5, decimals = 0 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!isInView) return

    const startTime = Date.now()
    const endNum = typeof end === 'string' ? parseInt(end.replace(/\D/g, ''), 10) : end

    const updateCount = () => {
      const elapsed = (Date.now() - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic - anime style
      const easeOut = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(easeOut * endNum)
      setCount(current)

      if (progress < 1) {
        requestAnimationFrame(updateCount)
      }
    }

    requestAnimationFrame(updateCount)
  }, [isInView, end, duration])

  const displayValue = decimals > 0 ? count.toFixed(decimals) : count

  return (
    <span ref={ref}>
      {displayValue}{suffix}
    </span>
  )
}
