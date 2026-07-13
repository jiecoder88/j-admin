import { computed, ref } from 'vue'
import { useSettingStore } from '@/stores/modules/setting'
import { createThemeManager, type ThemeMode } from '@j-admin/ui'

const THEME_STORAGE_KEY = 'j-admin-theme-mode'

const themeManager = createThemeManager({
  storageKey: THEME_STORAGE_KEY
})

/**
 * 初始化主题：读取本地设置，并监听系统主题变化。
 * 应在 Pinia 初始化后、应用挂载前调用一次。
 */
export function initializeTheme(): void {
  const settingStore = useSettingStore()
  const mode = themeManager.getMode()
  settingStore.setThemeMode(mode)
  themeManager.applyTheme(mode)
  themeManager.subscribeSystemThemeChange((theme) => {
    if (settingStore.themeMode === 'system') {
      themeManager.applyTheme(theme)
    }
  })
}

export function useTheme() {
  const settingStore = useSettingStore()

  function setThemeMode(mode: ThemeMode) {
    themeManager.setMode(mode)
    settingStore.setThemeMode(mode)
  }

  function toggleTheme() {
    const current = themeManager.resolve(settingStore.themeMode)
    setThemeMode(current === 'dark' ? 'light' : 'dark')
  }

  return {
    themeMode: computed(() => settingStore.themeMode),
    resolvedTheme: computed(() => themeManager.resolve(settingStore.themeMode)),
    setThemeMode,
    toggleTheme,
  }
}
