import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import { MotionPlugin } from '@vueuse/motion'
import { createHead } from '@unhead/vue/client'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(MotionPlugin)
app.use(createHead())

app.mount('#app')
