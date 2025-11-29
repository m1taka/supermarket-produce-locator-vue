<template>
  <div class="min-h-screen flex flex-col">
    <header class="bg-white shadow-sm border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div class="flex items-center">
            <NuxtLink to="/" class="text-2xl font-bold text-gray-900">
              🛒 Supermarket Locator
            </NuxtLink>
          </div>
          <nav class="flex space-x-8">
            <NuxtLink to="/" class="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              Home
            </NuxtLink>
            <NuxtLink to="/supermarkets" class="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              Stores
            </NuxtLink>
            <NuxtLink to="/admin" class="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              Admin
            </NuxtLink>
            <NuxtLink to="/login" class="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              {{ user ? 'Logout' : 'Login' }}
            </NuxtLink>
          </nav>
        </div>
      </div>
    </header>
    
    <main class="flex-1">
      <slot />
    </main>
    
    <footer class="bg-white border-t">
      <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center">
          <p class="text-gray-500 text-sm">
            © 2025 Supermarket Produce Locator. All rights reserved.
          </p>
          <div class="flex space-x-6">
            <a href="#" class="text-gray-400 hover:text-gray-500">
              Privacy Policy
            </a>
            <a href="#" class="text-gray-400 hover:text-gray-500">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const { user } = useAuth()
</script>
