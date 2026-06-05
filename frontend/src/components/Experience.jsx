import Section from './Section'
import { experience } from '../data/resume'

export default function Experience() {
  return (
    <Section id="experience" kicker="02. Experience" title="Where I've worked">
      <div className="relative border-l border-white/10 pl-8">
        {experience.map((job, i) => (
          <div key={i} className="relative mb-12 last:mb-0">
            {/* Timeline dot */}
            <span className="absolute -left-[2.6rem] top-1.5 grid h-4 w-4 place-items-center rounded-full bg-accent-gradient ring-4 ring-ink-900" />

            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-xl font-bold text-white">{job.role}</h3>
              <span className="font-mono text-sm text-accent-cyan">{job.period}</span>
            </div>
            <p className="mt-1 text-slate-400">
              <span className="font-semibold text-slate-200">{job.company}</span> · {job.location}
            </p>

            <ul className="mt-4 space-y-3">
              {job.points.map((p, j) => (
                <li key={j} className="flex gap-3 text-slate-400">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-cyan" />
                  <span className="leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
