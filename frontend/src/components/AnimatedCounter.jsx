import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

// Counts up to a target number when scrolled into view.
// Handles values like "20+", "9.20", "9+", "3+" by splitting digits from suffix.
export default function AnimatedCounter({ value, duration = 1400 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [display, setDisplay] = useState('0')

  // Split the numeric part from any trailing characters (e.g. "+").
  const match = String(value).match(/^([\d.]+)(.*)$/)
  const target = match ? parseFloat(match[1]) : 0
  const suffix = match ? match[2] : ''
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0

  useEffect(() => {
    if (!inView) return
    let raf
    let start

    const step = (ts) => {
      if (start === undefined) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      // easeOutCubic for a nice deceleration
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = target * eased
      setDisplay(current.toFixed(decimals))
      if (progress < 1) raf = requestAnimationFrame(step)
      else setDisplay(target.toFixed(decimals))
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration, decimals])

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}
