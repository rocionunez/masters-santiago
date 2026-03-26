import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../Views/Home.vue'
import Equipos from '../Views/Equipos.vue'
import Detalle from '../Views/Detalle.vue'
import Brackets from '../Views/Brackets.vue'
import Partidos from '@/Views/Partidos.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/equipos',
      name: 'equipos',
      component: Equipos
    },
    {
      path: '/equipos/:id',
      name: 'detalle',
      component: Detalle,
      props: true
    },
    {
      path: '/brackets',
      name: 'brackets',
      component: Brackets,
      props: true
    },
    {
      path: '/partidos',
      name: 'partidos',
      component: Partidos,
      props: true
    }
  ],
})

export default router
