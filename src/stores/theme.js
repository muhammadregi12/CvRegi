import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  // State untuk tema
  const theme = ref('dark')
  const systemTheme = ref('dark')
  
  // Computed untuk menentukan tema aktif
  const activeTheme = computed(() => {
    return theme.value === 'system' ? systemTheme.value : theme.value
  })
  
  // Computed untuk class CSS
  const themeClass = computed(() => `theme-${activeTheme.value}`)
  
  // Setup system theme detection
  const setupSystemTheme = () => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')
    systemTheme.value = prefersDark.matches ? 'dark' : 'light'
    
    prefersDark.addEventListener('change', (e) => {
      systemTheme.value = e.matches ? 'dark' : 'light'
      if (theme.value === 'system') {
        applyTheme(activeTheme.value)
      }
    })
  }
  
  // Fungsi untuk mengubah tema
  const setTheme = (newTheme) => {
    theme.value = newTheme
    localStorage.setItem('portfolio_theme', newTheme)
    applyTheme(activeTheme.value)
  }
  
  // Fungsi untuk toggle tema
  const toggleTheme = () => {
    const newTheme = activeTheme.value === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
  }
  
  // Fungsi untuk menerapkan tema ke DOM
  const applyTheme = (themeToApply) => {
    const html = document.documentElement
    
    // Remove existing theme classes
    html.classList.remove('theme-light', 'theme-dark')
    
    // Add new theme class
    html.classList.add(`theme-${themeToApply}`)
    
    // Update CSS variables
    updateCSSVariables(themeToApply)
  }
  
  // Fungsi untuk update CSS Variables berdasarkan tema
  const updateCSSVariables = (theme) => {
    const root = document.documentElement
    const isDark = theme === 'dark'
    
    if (isDark) {
      // Dark theme variables
      root.style.setProperty('--color-bg-primary', '#010708')
      root.style.setProperty('--color-bg-secondary', '#1e293b')
      root.style.setProperty('--color-text-primary', '#f1f5f9')
      root.style.setProperty('--color-text-secondary', '#cbd5e1')
      root.style.setProperty('--color-border', '#334155')
      root.style.setProperty('--color-accent-cyan', '#22d3ee')
      root.style.setProperty('--color-accent-purple', '#a855f7')
      root.style.setProperty('--color-accent-pink', '#ec4899')
      root.style.setProperty('--color-shadow', 'rgba(0, 0, 0, 0.3)')
    } else {
      // Light theme variables
      root.style.setProperty('--color-bg-primary', '#ffffff')
      root.style.setProperty('--color-bg-secondary', '#f8fafc')
      root.style.setProperty('--color-text-primary', '#1e293b')
      root.style.setProperty('--color-text-secondary', '#64748b')
      root.style.setProperty('--color-border', '#e2e8f0')
      root.style.setProperty('--color-accent-cyan', '#0891b2')
      root.style.setProperty('--color-accent-purple', '#7c3aed')
      root.style.setProperty('--color-accent-pink', '#db2777')
      root.style.setProperty('--color-shadow', 'rgba(0, 0, 0, 0.1)')
    }
  }
  
  // Initialize theme
  const initTheme = () => {
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('portfolio_theme')
    if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
      theme.value = savedTheme
    }
    
    // Setup system theme detection
    setupSystemTheme()
    
    // Apply initial theme
    applyTheme(activeTheme.value)
  }
  
  return {
    theme,
    activeTheme,
    themeClass,
    setTheme,
    toggleTheme,
    initTheme
  }
})