import { useCallback, useEffect, useState } from 'react'

// Accent presets — each is a pair of "R G B" strings for the gradient stops.
export const accents = {
  cyan: { label: 'Cyan', a1: '34 211 238', a2: '168 85 247' },
  emerald: { label: 'Emerald', a1: '16 185 129', a2: '45 212 191' },
  blue: { label: 'Blue', a1: '59 130 246', a2: '99 102 241' },
  sunset: { label: 'Sunset', a1: '251 146 60', a2: '244 114 182' },
}

function applyAccent(key) {
  const a = accents[key] || accents.cyan
  const root = document.documentElement
  root.style.setProperty('--accent-1', a.a1)
  root.style.setProperty('--accent-2', a.a2)
}

function applyTheme(theme) {
  document.documentElement.classList.toggle('light', theme === 'light')
}

// Manages light/dark theme + accent colour, persisted to localStorage.
export default function useTheme() {
  const [theme, setTheme] = useState(
    () => (typeof localStorage !== 'undefined' && localStorage.getItem('theme')) || 'dark',
  )
  const [accent, setAccent] = useState(
    () => (typeof localStorage !== 'undefined' && localStorage.getItem('accent')) || 'cyan',
  )

  useEffect(() => {
    applyTheme(theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    applyAccent(accent)
    localStorage.setItem('accent', accent)
  }, [accent])

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === 'light' ? 'dark' : 'light')),
    [],
  )

  return { theme, toggleTheme, accent, setAccent }
}
