<script setup lang="ts">
import { computed } from 'vue'
import { theme } from 'antdv-next'
import { useTheme } from '@/hooks/useTheme'

const { resolvedTheme } = useTheme()
const antdTheme = computed(() => ({
  algorithm: resolvedTheme.value === 'dark'
    ? theme.darkAlgorithm
    : theme.defaultAlgorithm,
}))
</script>

<template>
  <a-config-provider :theme="antdTheme">
    <router-view />
  </a-config-provider>
</template>
