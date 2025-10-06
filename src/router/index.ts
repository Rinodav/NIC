import { createRouter, createWebHistory } from 'vue-router'
import Nic from '@/pagegs/Nic.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'nic',
      component: Nic,
    },
  ],
})

export default router
