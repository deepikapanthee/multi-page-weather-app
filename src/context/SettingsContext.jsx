import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'skycast-settings'

const DEFAULT_SETTINGS = { unit: 'celsius', theme: 'light' }

/**
 * Read persisted preferences once, on first render.
 * Using a lazy useState initialiser guarantees a single synchronous
 * read and avoids render -> effect -> render loops.
 */
function readStoredSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    const parsed = JSON.parse(raw)
    return {
      unit: parsed.unit === 'fahrenheit' ? 'fahrenheit' : 'celsius',
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    }
  } catch {
    // Corrupted or unavailable storage must never crash the app.
    return DEFAULT_SETTINGS
  }
}

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(readStoredSettings)

  // Persist every preference change straight to Local Storage.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      /* storage may be blocked; the app keeps working in-memory */
    }
  }, [settings])

  // Reflect the theme on the document so CSS variables can react.
  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme
  }, [settings.theme])

  const toggleUnit = () =>
    setSettings((prev) => ({
      ...prev,
      unit: prev.unit === 'celsius' ? 'fahrenheit' : 'celsius',
    }))

  const toggleTheme = () =>
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }))

  const value = {
    unit: settings.unit,
    theme: settings.theme,
    toggleUnit,
    toggleTheme,
  }

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (!context) {
    throw new Error('useSettings must be used inside a <SettingsProvider>')
  }
  return context
}
