import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// Cycles through a list of phrases with a smooth fade/slide transition.
export default function RotatingText({ items, interval = 2600, className = '' }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, interval)
    return () => clearInterval(id)
  }, [items.length, interval])

  return (
    <span className={`relative inline-block align-bottom ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
          className="inline-block gradient-text"
        >
          {items[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
