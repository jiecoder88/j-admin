import type { App } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import { staticRoutes } from '@/router/routes/staticRoutes'

//创建路由实例
const router = createRouter({
  history: createWebHashHistory(),
  routes: staticRoutes
})

export function setupRouter(app: App) {
  app.use(router)
}