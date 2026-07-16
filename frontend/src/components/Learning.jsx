import { motion } from 'framer-motion'
import { FaPython, FaReact } from 'react-icons/fa'
import { learning } from '../data/resume'

// Map skill names to an icon + brand colour.
const icons = {
  Python: { Icon: FaPython, color: '#3b82f6' },
  React: { Icon: FaReact, color: '#22d3ee' },
}

export default function Learning() {
  return (
    <div className="card mt-6">
      <div className="mb-5 flex items-center gap-2">
        {/* pulsing live dot */}
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-cyan opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-cyan" />
        </span>
        <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-accent-cyan">
          Currently Learning
        </h3>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {learning.map((skill) => {
          const { Icon, color } = icons[skill.name] || {}
          return (
            <div key={skill.name}>
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  {Icon && <Icon className="text-2xl" style={{ color }} />}
                  <span className="font-semibold text-heading">{skill.name}</span>
                </div>
                <span className="font-mono text-sm text-muted">{skill.level}%</span>
              </div>

              {/* Progress track */}
              <div className="h-2 w-full overflow-hidden rounded-full bg-elevated">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  className="h-full rounded-full bg-accent-gradient"
                />
              </div>

              <p className="mt-2 text-sm text-faint">{skill.note}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
