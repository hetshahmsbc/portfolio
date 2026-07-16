import { motion } from 'framer-motion'
import Section from './Section'
import { skills } from '../data/resume'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.03 },
  },
}

const chip = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0 },
}

export default function Skills() {
  return (
    <Section id="skills" kicker="04. Skills" title="My toolkit">
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.category} className="card">
            <h3 className="mb-4 font-mono text-sm font-semibold uppercase tracking-wider text-accent-cyan">
              {group.category}
            </h3>
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-40px' }}
              className="flex flex-wrap gap-2"
            >
              {group.items.map((item) => (
                <motion.span key={item} variants={chip} className="chip">
                  {item}
                </motion.span>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </Section>
  )
}
