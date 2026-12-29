'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useHydrated } from '@/lib/use-hydrated'

export function ThemeSwitcher() {
  const { setTheme, theme } = useTheme()
  const hydrated = useHydrated()

  // Render a placeholder during SSR to prevent hydration mismatch
  if (!hydrated) {
    return (
      <button
        className="pixel-button flex items-center gap-2 text-xs sm:text-sm"
        disabled
      >
        <Sun size={16} />
        <span>LOADING...</span>
      </button>
    )
  }

  return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className="pixel-button flex items-center gap-2 text-xs sm:text-sm"
      aria-label={
        theme === 'light'
          ? 'Make the site a little dimmer'
          : 'Make the site a little brighter'
      }
    >
      {theme === 'light' ? <Sun size={16} /> : <Moon size={16} />}
      <span>{theme === 'light' ? 'A LITTLE DIMMER' : 'A LITTLE BRIGHTER'}</span>
    </button>
  )
}
