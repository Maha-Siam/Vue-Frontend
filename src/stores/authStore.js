import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { getCurrentUser, login, logout } from '../services/authService'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('auth_token') || '')
  const user = ref(
    JSON.parse(localStorage.getItem('auth_user') || 'null')
  )
  const error = ref('')

  const isAuthenticated = computed(() =>
    Boolean(token.value && user.value)
  )

  const signIn = async (email, password) => {
    error.value = ''

    try {
      const data = await login(email, password)
      token.value = data.token
      user.value = data.user
      localStorage.setItem('auth_token', data.token)
      localStorage.setItem('auth_user', JSON.stringify(data.user))
      return true
    } catch (requestError) {
      error.value =
        requestError.response?.data?.message ||
        requestError.response?.data?.errors?.email?.[0] ||
        'تعذر تسجيل الدخول.'
      return false
    }
  }

  const restoreSession = async () => {
    if (!token.value) return false

    try {
      user.value = await getCurrentUser()
      localStorage.setItem('auth_user', JSON.stringify(user.value))
      return true
    } catch {
      await signOut()
      return false
    }
  }

  const signOut = async () => {
    if (token.value) {
      try {
        await logout()
      } catch {
        // Clear local state even if the server is already unavailable.
      }
    }

    token.value = ''
    user.value = null
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
  }

  return {
    token,
    user,
    error,
    isAuthenticated,
    signIn,
    restoreSession,
    signOut
  }
})
