<template>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-header">
        <div class="auth-brand">◈ CINELOG</div>
        <h1 class="auth-title">Create Account</h1>
        <p class="auth-sub">Join the community. Takes 10 seconds.</p>
      </div>

      <form class="auth-form" @submit.prevent="handleRegister">
        <div v-if="error" class="alert alert-error">{{ error }}</div>
        <div v-if="success" class="alert alert-success">{{ success }}</div>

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
            placeholder="Min. 10 characters"
            autocomplete="new-password"
            required
          />
          <span class="form-hint">Must be at least 10 characters</span>
        </div>

        <button type="submit" class="btn btn-primary btn-full" :disabled="loading">
          {{ loading ? 'Creating account...' : 'Create Account' }}
        </button>
      </form>

      <p class="auth-footer">
        Already have an account?
        <RouterLink to="/login" class="auth-link">Sign in</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { registerUser } from '../utils/api'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const success = ref('')

const handleRegister = async () => {
  error.value = ''
  success.value = ''
  if (password.value.length < 10) {
    error.value = 'Password must be at least 10 characters long.'
    return
  }
  loading.value = true
  try {
    const result = await registerUser(email.value, password.value)
    if (result.message?.toLowerCase().includes('success') || result.message?.toLowerCase().includes('registered')) {
      success.value = 'Account created! Redirecting to login...'
      setTimeout(() => router.push('/login'), 1500)
    } else {
      error.value = result.message || 'Registration failed.'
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

.form-hint {
  color: var(--text-muted);
  font-size: 0.75rem;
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