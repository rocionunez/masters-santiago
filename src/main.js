import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
//css de bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'
//js de bootstrap
import 'bootstrap'
const app = createApp(App)

app.use(router)

app.mount('#app')
