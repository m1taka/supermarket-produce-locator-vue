import type { User } from '~/types'

export const useAuth = () => {
  const user = useState<User | null>('auth-user', () => null)
  const isLoading = useState<boolean>('auth-loading', () => false)

  const isAuthenticated = computed(() => !!user.value)

  // Load user from localStorage on init
  const initAuth = () => {
    if (process.client) {
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        try {
          user.value = JSON.parse(storedUser)
        } catch (e) {
          console.error('Failed to parse stored user:', e)
          localStorage.removeItem('user')
        }
      }
    }
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    isLoading.value = true

    try {
      // Mock authentication - in real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API delay

      if (email === 'admin@supermarket.com' && password === 'admin123') {
        const newUser: User = {
          id: '1',
          email: 'admin@supermarket.com',
          role: 'super_admin',
          name: 'Super Admin'
        }

        user.value = newUser
        if (process.client) {
          localStorage.setItem('user', JSON.stringify(newUser))
        }
        return true
      }

      return false
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    user.value = null
    if (process.client) {
      localStorage.removeItem('user')
    }
  }

  // Initialize on composable creation
  if (process.client && !user.value) {
    initAuth()
  }

  return {
    user: readonly(user),
    isAuthenticated,
    isLoading: readonly(isLoading),
    login,
    logout,
    initAuth
  }
}
