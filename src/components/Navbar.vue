<template>
  <nav class="navbar">
    <RouterLink to="/" class="navbar-brand">
      <span class="brand-icon">◈</span>
      <span class="brand-text">CINELOG</span>
    </RouterLink>

    <div class="navbar-links">
      <RouterLink to="/movies" class="nav-link" active-class="active">Catalog</RouterLink>

      <RouterLink v-if="auth.isAdmin" to="/admin" class="nav-link admin-link" active-class="active">
        Dashboard
      </RouterLink>

      <template v-if="auth.isLoggedIn">
        <div class="nav-user">
          <span class="user-email">{{ auth.user?.email }}</span>
          <button class="btn-logout" @click="handleLogout">Sign Out</button>
        </div>
      </template>

      <template v-else>
        <div class="nav-auth">
          <RouterLink to="/login" class="nav-link" active-class="active">Login</RouterLink>
          <RouterLink to="/register" class="btn-register">Register</RouterLink>
        </div>
      </template>
    </div>
  </nav>
</template>

<script setup>
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  auth.logout()
  router.push('/')
}
</script>