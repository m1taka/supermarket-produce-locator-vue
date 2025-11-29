export default defineNuxtPlugin((nuxtApp) => {
  // Initialize authentication on app start
  if (process.client) {
    const { initAuth } = useAuth()
    initAuth()
  }
})
