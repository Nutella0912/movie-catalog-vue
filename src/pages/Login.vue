<template>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-header">
        <div class="auth-brand">◈ CINELOG</div>
        <h1 class="auth-title">Sign In</h1>
        <p class="auth-sub">Welcome back. Enter your credentials below.</p>
      </div>

      <form class="auth-form" @submit.prevent="handleLogin">
        <div v-if="error" class="alert alert-error">{{ error }}</div>

        <div class="form-group">
          <label class="form-label">Email</label>
          <input
            v-model="email"
            type="email"
            class="form-input"
            placeholder="you@example.com"
            autocomplete="email"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label">Password</label>
          <input
            v-model="password"
            type="password"
            class="form-input"
            placeholder="••••••••••"
            autocomplete="current-password"
            required
          />
        </div>

        <button type="submit" class="btn btn-primary btn-full" :disabled="loading">
          {{ loading ? 'Signing in...' : 'Sign In' }}
        </button>
      </form>

      <p class="auth-footer">
        Don't have an account?
        <RouterLink to="/register" class="auth-link">Register here</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { loginUser } from '../utils/api'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  error.value = ''
  loading.value = true
  try {
    const result = await loginUser(email.value, password.value)
    if (result.access) {
      auth.login(result.access)
      router.push('/movies')
    } else {
      error.value = result.message || 'Login failed. Check your credentials.'
    }
  } catch {
    error.value = 'Network error. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 60px);
  padding: 2rem 1rem;
}

.auth-card {
  width: 100%;
  max-width: 400px;
  padding: 2.5rem;
  background: var(--bg-2);
  border: 1px solid var(--border-2);
  border-radius: 10px;
}

.auth-header {
  margin-bottom: 1.75rem;
}

.auth-brand {
  margin-bottom: 1rem;
  color: var(--accent);
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1rem;
  letter-spacing: 0.15em;
}

.auth-title {
  margin-bottom: 0.3rem;
  font-size: 2.5rem;
}

.auth-sub {
  color: var(--text-muted);
  font-size: 0.875rem;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.btn-full {
  width: 100%;
  margin-top: 0.25rem;
}

.auth-footer {
  color: var(--text-muted);
  font-size: 0.85rem;
  text-align: center;
}

.auth-link {
  color: var(--accent);
  font-weight: 500;
}

.auth-link:hover {
  text-decoration: underline;
}
</style>