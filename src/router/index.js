import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '../components/login.vue'
import HomeView from '../components/home.vue'

const routes = [
    { path: '/home', component: HomeView, name: 'home' },
    { path: '/login', component: LoginView },
    {
        path: '/chart',
        name: 'chart',
        component: () => import('../components/chart/index.vue'),
        children: [
            { path: 'line', component: () => import('../components/chart/lineChart.vue'), name: 'line' },
            // { path: 'bar', component: () => import('../components/chart/bar.vue'), name: 'bar' },
            // { path: 'pie', component: () => import('../components/chart/pie.vue'), name: 'pie' },
            // { path: 'map', component: () => import('../components/chart/map.vue'), name: 'map' },
            // { path: 'scatter', component: () => import('../components/chart/scatter.vue'), name: 'scatter' },
            // { path: 'radar', component: () => import('../components/chart/radar.vue'), name: 'radar' }
        ]
    }
    // { path: '/404', redirect: '/login' },
    // { path: '/:pathMatch(.*)*', redirect: '/404' }
]

const router = createRouter({
    // history: createMemoryHistory(),
    history: createWebHistory(),
    routes,
})

export default router