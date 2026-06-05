import { motion } from 'framer-motion'

// Reusable animated section wrapper with a numbered kicker + title.
export default function Section({ id, kicker, title, children }) {
  return (
    <section id={id} className="section">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
      >
        {kicker && <span className="section-kicker">{kicker}</span>}
        {title && <h2 className="section-title">{title}</h2>}
        <div className="mt-8">{children}</div>
      </motion.div>
    </section>
  )
}
