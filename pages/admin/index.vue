<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
        <p class="text-gray-600 mt-2">Manage products, stores, and inventory</p>
      </div>

      <div v-if="!isAuthenticated" class="bg-white rounded-2xl shadow-lg p-8 text-center">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Authentication Required</h2>
        <p class="text-gray-600 mb-6">Please sign in to access the admin dashboard</p>
        <NuxtLink
          to="/login"
          class="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium py-3 px-6 rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
        >
          Go to Login
        </NuxtLink>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Dashboard Cards -->
        <div class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-gray-900">Products</h3>
            <div class="p-3 bg-blue-100 rounded-xl">
              <Package :size="24" class="text-blue-600" />
            </div>
          </div>
          <p class="text-3xl font-bold text-gray-900 mb-2">8</p>
          <p class="text-sm text-gray-600">Total products in inventory</p>
        </div>

        <div class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-gray-900">Stores</h3>
            <div class="p-3 bg-green-100 rounded-xl">
              <MapPin :size="24" class="text-green-600" />
            </div>
          </div>
          <p class="text-3xl font-bold text-gray-900 mb-2">1</p>
          <p class="text-sm text-gray-600">Active store locations</p>
        </div>

        <div class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-gray-900">Categories</h3>
            <div class="p-3 bg-purple-100 rounded-xl">
              <Layers :size="24" class="text-purple-600" />
            </div>
          </div>
          <p class="text-3xl font-bold text-gray-900 mb-2">4</p>
          <p class="text-sm text-gray-600">Product categories</p>
        </div>
      </div>

      <div v-if="isAuthenticated" class="mt-8 bg-white rounded-2xl shadow-lg p-6">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button class="flex items-center justify-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200">
            <Plus :size="20" />
            <span>Add Product</span>
          </button>
          <button class="flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200">
            <MapPin :size="20" />
            <span>Add Store</span>
          </button>
          <button class="flex items-center justify-center space-x-2 bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200">
            <Layers :size="20" />
            <span>Manage Categories</span>
          </button>
          <button 
            @click="handleLogout"
            class="flex items-center justify-center space-x-2 bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200"
          >
            <LogOut :size="20" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Package, MapPin, Layers, Plus, LogOut } from 'lucide-vue-next'

const { user, isAuthenticated, logout } = useAuth()
const router = useRouter()

const handleLogout = () => {
  logout()
  router.push('/login')
}
</script>
