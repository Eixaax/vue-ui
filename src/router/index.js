import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [

    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/Dashboard.vue'),
    },
    {
      path: '/processes',
      name: 'processes',
      component: () => import('../views/Processes.vue'),
    },
    {
      path: '/employees',
      name: 'employees',
      component: () => import('../views/Employees.vue'),
    },
  ],
})

export default router
