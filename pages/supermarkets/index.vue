<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-green-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-8">
        <h1 class="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Our Store Locations
        </h1>
        <p class="text-gray-600 mt-2">Find a supermarket near you</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Store Card -->
        <div class="bg-white/70 backdrop-blur-md rounded-3xl shadow-xl border border-white/30 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 transform">
          <div class="bg-gradient-to-r from-blue-500 to-purple-500 p-6">
            <div class="flex items-center space-x-3 text-white">
              <MapPin :size="32" />
              <div>
                <h2 class="text-2xl font-bold">Main Street Market</h2>
                <p class="text-white/80">Downtown Location</p>
              </div>
            </div>
          </div>
          
          <div class="p-6 space-y-4">
            <div class="flex items-start space-x-3">
              <MapPin :size="20" class="text-blue-600 mt-1" />
              <div>
                <p class="font-medium text-gray-900">Address</p>
                <p class="text-gray-600">123 Main Street</p>
                <p class="text-gray-600">New York, NY 10001</p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <Phone :size="20" class="text-green-600 mt-1" />
              <div>
                <p class="font-medium text-gray-900">Phone</p>
                <p class="text-gray-600">(555) 123-4567</p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <Clock :size="20" class="text-purple-600 mt-1" />
              <div>
                <p class="font-medium text-gray-900">Hours</p>
                <p class="text-gray-600">Mon-Sat: 8:00 AM - 10:00 PM</p>
                <p class="text-gray-600">Sunday: 9:00 AM - 9:00 PM</p>
              </div>
            </div>

            <NuxtLink
              to="/"
              class="block w-full text-center bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium py-3 px-4 rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200 mt-4"
            >
              View Store Map
            </NuxtLink>
          </div>
        </div>

        <!-- Add more stores as needed -->
        <div class="bg-white/70 backdrop-blur-md rounded-3xl shadow-xl border border-white/30 overflow-hidden hover:shadow-2xl transition-all duration-300">
          <div class="bg-gradient-to-r from-green-500 to-teal-500 p-6">
            <div class="flex items-center space-x-3 text-white">
              <MapPin :size="32" />
              <div>
                <h2 class="text-2xl font-bold">Riverside Plaza</h2>
                <p class="text-white/80">Waterfront Location</p>
              </div>
            </div>
          </div>
          
          <div class="p-6 space-y-4">
            <div class="flex items-start space-x-3">
              <MapPin :size="20" class="text-blue-600 mt-1" />
              <div>
                <p class="font-medium text-gray-900">Address</p>
                <p class="text-gray-600">456 River Road</p>
                <p class="text-gray-600">Brooklyn, NY 11201</p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <Phone :size="20" class="text-green-600 mt-1" />
              <div>
                <p class="font-medium text-gray-900">Phone</p>
                <p class="text-gray-600">(555) 987-6543</p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <Clock :size="20" class="text-purple-600 mt-1" />
              <div>
                <p class="font-medium text-gray-900">Hours</p>
                <p class="text-gray-600">Mon-Sat: 7:00 AM - 11:00 PM</p>
                <p class="text-gray-600">Sunday: 8:00 AM - 10:00 PM</p>
              </div>
            </div>

            <button
              disabled
              class="block w-full text-center bg-gray-300 text-gray-500 font-medium py-3 px-4 rounded-xl cursor-not-allowed mt-4"
            >
              Coming Soon
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { MapPin, Phone, Clock } from 'lucide-vue-next'
</script>
