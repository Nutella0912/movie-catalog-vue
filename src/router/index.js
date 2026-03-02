import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

import Home from '../pages/Home.vue'
import Movies from '../pages/Movies.vue'
import MovieDetail from '../pages/MovieDetail.vue'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'
import AdminDashboard from '../pages/AdminDashboard.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/movies', component: Movies },
  { path: '/movies/:id', component: MovieDetail },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  {
    path: '/admin',
    component: AdminDashboard,
    meta: { requiresAdmin: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAdmin && !auth.isAdmin) {
    return { path: '/login' }
  }
})

export default router