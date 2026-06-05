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
            className={`card flex flex-col ${p.featured ? 'md:col-span-1' : ''}`}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-bold text-white">{p.name}</h3>
              {p.featured && (
                <span className="flex items-center gap-1 rounded-full bg-accent-cyan/10 px-2 py-0.5 text-xs font-medium text-accent-cyan">
                  <FiStar className="h-3 w-3" /> Featured
                </span>
              )}
            </div>
            <p className="mt-1 font-mono text-xs text-slate-500">{p.period}</p>

            <p className="mt-3 flex-1 leading-relaxed text-slate-400">{p.description}</p>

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
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-accent-cyan"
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
