import { FiMoon, FiSun } from 'react-icons/fi'
import useTheme, { accents } from '../hooks/useTheme'

// Theme toggle + accent colour swatches. Used in the navbar.
export default function Controls() {
  const { theme, toggleTheme, accent, setAccent } = useTheme()

  return (
    <div className="flex items-center gap-3">
      {/* Accent swatches */}
      <div className="flex items-center gap-1.5">
        {Object.entries(accents).map(([key, val]) => (
          <button
            key={key}
            onClick={() => setAccent(key)}
            aria-label={`${val.label} accent`}
            title={val.label}
            className={`h-4 w-4 rounded-full transition-transform hover:scale-125 ${
              accent === key ? 'ring-2 ring-offset-2 ring-offset-page ring-line/60' : ''
            }`}
            style={{
              background: `linear-gradient(135deg, rgb(${val.a1}), rgb(${val.a2}))`,
            }}
          />
        ))}
      </div>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        aria-label="Toggle light/dark theme"
        title="Toggle theme"
        className="grid h-9 w-9 place-items-center rounded-lg border border-line/15 text-heading
                   transition-colors hover:border-accent-cyan/60 hover:text-accent-cyan"
      >
        {theme === 'light' ? <FiMoon /> : <FiSun />}
      </button>
    </div>
  )
}
