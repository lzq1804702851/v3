// ============================================
// 主题 Composable（预留扩展）
// ============================================

import { ref } from 'vue'

type ThemeMode = 'dark' | 'light'

const currentTheme = ref<ThemeMode>('dark')

export function useTheme() {
  function setTheme(mode: ThemeMode) {
    currentTheme.value = mode
    document.documentElement.setAttribute('data-theme', mode)
  }

  function toggleTheme() {
    setTheme(currentTheme.value === 'dark' ? 'light' : 'dark')
  }

  return {
    currentTheme,
    setTheme,
    toggleTheme,
  }
}
