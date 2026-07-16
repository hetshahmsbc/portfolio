import {
  SiBootstrap,
  SiDotnet,
  SiFastapi,
  SiFigma,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiPython,
  SiReact,
  SiSharp,
  SiTailwindcss,
} from 'react-icons/si'

// Tech stack icons that scroll across the bottom of the hero.
const stack = [
  { Icon: SiSharp, name: 'C#' },
  { Icon: SiDotnet, name: '.NET' },
  { Icon: SiReact, name: 'React' },
  { Icon: SiJavascript, name: 'JavaScript' },
  { Icon: SiPython, name: 'Python' },
  { Icon: SiFastapi, name: 'FastAPI' },
  { Icon: SiTailwindcss, name: 'Tailwind' },
  { Icon: SiBootstrap, name: 'Bootstrap' },
  { Icon: SiJquery, name: 'jQuery' },
  { Icon: SiHtml5, name: 'HTML5' },
  { Icon: SiGit, name: 'Git' },
  { Icon: SiFigma, name: 'Figma' },
]

export default function TechMarquee() {
  // Render the list twice so the -50% translate loops seamlessly.
  const items = [...stack, ...stack]

  return (
    <div className="group relative w-full overflow-hidden py-4">
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-page to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-page to-transparent" />

      <div className="flex w-max animate-marquee items-center gap-12 group-hover:[animation-play-state:paused]">
        {items.map(({ Icon, name }, i) => (
          <div
            key={`${name}-${i}`}
            className="flex items-center gap-2 text-muted transition-colors hover:text-accent-cyan"
            title={name}
          >
            <Icon className="text-3xl" />
            <span className="text-sm font-medium">{name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
