<script setup lang="ts">
import Menu from './menu/index.vue'
import { useTheme } from '@/hooks/useTheme'
import type { ThemeMode } from '@j-admin/ui'

const { themeMode, setThemeMode } = useTheme()

function changeTheme(event: Event): void {
  setThemeMode((event.target as HTMLSelectElement).value as ThemeMode)
}
</script>

<template>
  <a-layout class="app-layout">
    <a-layout-sider width="220px" class="app-layout-sider">
      <Menu />
    </a-layout-sider>
    <a-layout>
      <a-layout-header class="app-layout-header">
        <span>Header</span>
        <label class="theme-switcher">
          <span>主题</span>
          <select :value="themeMode" @change="changeTheme">
            <option value="light">浅色</option>
            <option value="dark">暗色</option>
            <option value="system">跟随系统</option>
          </select>
        </label>
      </a-layout-header>
      <a-layout-content class="app-layout-content">
        Content
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<style scoped lang="scss">
.app-layout {
  min-height: 100vh;
  width: 100%;
  color: var(--app-color-text);
}
</style>