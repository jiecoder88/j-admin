import { createApp } from 'vue'
import App from './App.vue'
import '@/styles/index.css'
import { setupRouter } from '@/router'
import { setupStore } from '@/stores'
import { initializeTheme } from '@/hooks/useTheme'

const app = createApp(App)
setupRouter(app)
setupStore(app)
initializeTheme()
app.mount('#app')
