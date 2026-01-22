import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView
        },
        {
            path: '/servicios',
            name: 'services',
            component: () => import('../views/ServicesView.vue')
        },
        {
            path: '/contacto',
            name: 'contact',
            component: () => import('../views/ContactView.vue')
        },
        {
            path: '/reservar',
            name: 'reservations',
            component: () => import('../views/ReservasView.vue')
        },
        {
            path: '/nosotros',
            name: 'about',
            component: () => import('../views/AboutView.vue')
        }
    ],
    scrollBehavior(_to, _from, savedPosition) {
        if (savedPosition) {
            return savedPosition
        } else {
            return { top: 0 }
        }
    }
})

export default router
