<template>
  <div class="space-y-8">
    <!-- Loading State -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      <div
        v-for="index in 8"
        :key="index"
        class="bg-white/60 backdrop-blur-md rounded-2xl shadow-xl border border-white/30 p-6 animate-pulse"
      >
        <div class="w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl mb-4" />
        <div class="space-y-3">
          <div class="h-5 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full" />
          <div class="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full w-2/3" />
          <div class="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full w-1/2" />
        </div>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="text-center py-12">
      <div class="text-red-500 mb-4">
        <Package :size="48" class="mx-auto mb-2" />
        <p class="text-lg font-medium">Error loading produce</p>
        <p class="text-sm text-gray-600">{{ error }}</p>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="!produceItems || produceItems.length === 0" class="text-center py-12">
      <Package :size="48" class="mx-auto text-gray-400 mb-4" />
      <h3 class="text-xl font-medium text-gray-900 mb-2">
        No produce items found
      </h3>
      <p class="text-gray-500">
        Try adjusting your search or filter criteria.
      </p>
    </div>

    <!-- Content -->
    <template v-else>
      <!-- Enhanced List Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center space-x-4">
          <div class="p-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl text-white shadow-lg">
            <Package :size="28" />
          </div>
          <div>
            <h2 class="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Fresh Products
            </h2>
            <p class="text-gray-600 mt-1">Browse our premium selection</p>
          </div>
        </div>
        <div class="flex items-center space-x-2">
          <span class="text-sm font-medium text-gray-600 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 shadow-sm">
            {{ produceItems.length }} item{{ produceItems.length !== 1 ? 's' : '' }} available
          </span>
        </div>
      </div>
      
      <!-- Enhanced Product Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <div v-for="item in produceItems" :key="item._id" class="group">
          <ProduceCard
            :item="item"
            :on-click="onItemClick"
            :show-location="true"
          />
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { Package } from 'lucide-vue-next'
import type { Produce } from '~/types'
import ProduceCard from './ProduceCard.vue'

withDefaults(defineProps<{
  produceItems: Produce[]
  loading?: boolean
  error?: string
  onItemClick?: (item: Produce) => void
}>(), {
  loading: false,
  error: undefined
})
</script>
