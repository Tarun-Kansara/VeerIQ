export type ThemePreference = 'dark' | 'light'

const THEME_STORAGE_KEY = 'veeriq:theme'

export function readThemePreference(): ThemePreference {
  return localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark'
}

export function applyThemePreference(theme: ThemePreference) {
  document.documentElement.dataset.theme = theme
  localStorage.setItem(THEME_STORAGE_KEY, theme)
}
