import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { vReveal } from './lib/reveal'
import '@/assets/css/paper.css'

const app = createApp(App)

app.use(router)
app.directive('reveal', vReveal)

app.mount('#app')
