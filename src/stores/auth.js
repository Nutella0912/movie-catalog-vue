import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { jwtDecode } from 'jwt-decode'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || null)
  const user = ref(null)

  // Decode token on init
  if (token.value) {
    try {
      user.value = jwtDecode(token.value)
    } catch {
      token.value = null
      localStorage.removeItem('token')
    }
  }

  const isLoggedIn = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.isAdmin === true)

  function login(accessToken) {
    token.value = accessToken
    localStorage.setItem('token', accessToken)
    user.value = jwtDecode(accessToken)
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('token')
  }

  return { token, user, isLoggedIn, isAdmin, login, logout }
})