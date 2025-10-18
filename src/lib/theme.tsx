import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type Theme = 'light' | 'dark' | 'system'

interface ThemeContextValue {
  theme: Theme
  setTheme: (t: Theme) => void
  resolvedTheme: 'light' | 'dark'
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

const STORAGE_KEY = 'theme'

function getInitialTheme(): Theme {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === 'light' || raw === 'dark' || raw === 'system') return raw
  } catch (e) {
    // ignore
  }
  // Default to light as requested
  return 'light'
}

export const ThemeProvider: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => getInitialTheme())
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  // apply theme to document.documentElement
  useEffect(() => {
    const apply = (t: Theme) => {
      if (t === 'system') {
        const isDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        document.documentElement.classList.toggle('dark', !!isDark)
        setResolvedTheme(isDark ? 'dark' : 'light')
      } else {
        document.documentElement.classList.toggle('dark', t === 'dark')
        setResolvedTheme(t === 'dark' ? 'dark' : 'light')
      }
    }

    apply(theme)

    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch (e) {
      // ignore
    }

    const mql = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
      // only update resolved theme when following system
      if (theme === 'system') {
        const isDark = 'matches' in e ? e.matches : mql.matches
        document.documentElement.classList.toggle('dark', !!isDark)
        setResolvedTheme(isDark ? 'dark' : 'light')
      }
    }

    if (mql) {
      if (mql.addEventListener) {
        mql.addEventListener('change', handleChange)
      } else if ((mql as any).addListener) {
        ;(mql as any).addListener(handleChange)
      }
    }

    return () => {
      if (mql) {
        if (mql.removeEventListener) {
          mql.removeEventListener('change', handleChange)
        } else if ((mql as any).removeListener) {
          ;(mql as any).removeListener(handleChange)
        }
      }
    }
  }, [theme])

  const setTheme = (t: Theme) => {
    setThemeState(t)
  }

  const value = useMemo(() => ({ theme, setTheme, resolvedTheme }), [theme, resolvedTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}

export default ThemeProvider
