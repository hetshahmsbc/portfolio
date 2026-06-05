import { FiAward, FiBookOpen, FiCheckCircle } from 'react-icons/fi'
import Section from './Section'
import { achievements, certifications, education } from '../data/resume'

export default function EducationAndCerts() {
  return (
    <Section id="education" kicker="05. Background" title="Education & credentials">
      <div className="grid gap-6 md:grid-cols-2">
        {/* Education */}
        <div className="card">
          <div className="mb-3 flex items-center gap-2 text-accent-cyan">
            <FiBookOpen /> <span className="font-mono text-sm uppercase tracking-wider">Education</span>
          </div>
          <h3 className="text-lg font-bold text-white">{education.degree}</h3>
          <p className="mt-1 text-slate-300">{education.institution}</p>
          <p className="mt-1 font-mono text-sm text-slate-500">
            {education.period} · {education.grade}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">{education.details}</p>
        </div>

        {/* Achievements */}
        <div className="card">
          <div className="mb-3 flex items-center gap-2 text-accent-cyan">
            <FiAward /> <span className="font-mono text-sm uppercase tracking-wider">Honors</span>
          </div>
          <ul className="space-y-3">
            {achievements.map((a, i) => (
              <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-400">
                <FiCheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-violet" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Certifications */}
      <div className="card mt-6">
        <div className="mb-4 flex items-center gap-2 text-accent-cyan">
          <FiCheckCircle /> <span className="font-mono text-sm uppercase tracking-wider">Certifications</span>
        </div>
        <div className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {certifications.map((c) => (
            <div key={c} className="flex gap-2 text-sm text-slate-400">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-cyan" />
              <span>{c}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
