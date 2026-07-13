import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { ThemeMode } from '@j-admin/ui'


export const useSettingStore = defineStore('setting', () => {
  const themeMode = ref<ThemeMode>('system')

  function setThemeMode(mode: ThemeMode): void {
    themeMode.value = mode
  }

  return {
    themeMode,
    setThemeMode,
  }
})
