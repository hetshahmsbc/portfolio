import { motion } from 'framer-motion'
import { FiExternalLink, FiStar } from 'react-icons/fi'
import Section from './Section'
import { projects } from '../data/resume'

export default function Projects() {
  return (
    <Section id="projects" kicker="03. Projects" title="Things I've built">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: (i % 2) * 0.1 }}
            className="card group flex flex-col overflow-hidden"
          >
            {/* Accent top bar on featured projects (and on hover for all) */}
            <span
              className={`absolute inset-x-0 top-0 h-1 bg-accent-gradient transition-opacity duration-300 ${
                p.featured ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              }`}
            />
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-bold text-heading">{p.name}</h3>
              {p.featured && (
                <span className="flex items-center gap-1 rounded-full bg-accent-cyan/10 px-2 py-0.5 text-xs font-medium text-accent-cyan">
                  <FiStar className="h-3 w-3" /> Featured
                </span>
              )}
            </div>
            <p className="mt-1 font-mono text-xs text-faint">{p.period}</p>

            <p className="mt-3 flex-1 leading-relaxed text-muted">{p.description}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="font-mono text-xs text-accent-cyan/80">
                  {t}
                </span>
              ))}
            </div>

            {p.link && (
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-heading transition-colors hover:text-accent-cyan"
              >
                View project <FiExternalLink />
              </a>
            )}
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
