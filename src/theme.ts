import { ref } from 'vue'

const storageKey = 'quasar-admin-theme'
const legacyStorageKey = 'quasar-admin-login-theme'

function initialTheme(): boolean {
  try {
    const stored = localStorage.getItem(storageKey) ?? localStorage.getItem(legacyStorageKey)
    return stored === 'dark'
  } catch {
    return false
  }
}

export const isDark = ref(initialTheme())

export function toggleTheme(): void {
  isDark.value = !isDark.value
}

export function applyTheme(dark: boolean): void {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
  try {
    localStorage.setItem(storageKey, dark ? 'dark' : 'light')
  } catch {
    // The current page still switches when storage is unavailable.
  }
}
