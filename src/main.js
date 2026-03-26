import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { VueFire, VueFireFirestoreOptionsAPI} from 'vuefire'
import { firebaseApp } from './firebase/firebase'
import store from './store'
//css de bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'
//js de bootstrap
import 'bootstrap'
app.use(store)

app.use(VueFire, {
    firebaseApp,
    modules: [
        VueFireFirestoreOptionsAPI()
    ]
})

const app = createApp(App)

app.use(router)

app.mount('#app')
