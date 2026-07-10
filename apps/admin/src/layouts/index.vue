<script setup lang="ts">
import Menu from './menu/index.vue'
</script>

<template>
  <a-layout class="app-layout">
    <a-layout-sider width="220px" class="app-layout-sider">
      <Menu />
    </a-layout-sider>
    <a-layout>
      <a-layout-header class="app-layout-header">
        Header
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
}
.app-layout-sider {
}
</style>