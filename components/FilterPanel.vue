<template>
  <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-gray-900">Filters</h3>
      <button
        @click="clearFilters"
        class="text-sm text-gray-500 hover:text-gray-700 flex items-center space-x-1"
      >
        <X :size="16" />
        <span>Clear All</span>
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <!-- Categories -->
      <div>
        <h4 class="font-medium text-gray-900 mb-3">Category</h4>
        <div class="space-y-2 max-h-40 overflow-y-auto">
          <label
            v-for="category in categories"
            :key="category"
            class="flex items-center space-x-2 cursor-pointer"
          >
            <input
              type="checkbox"
              :checked="filters.category === category"
              @change="handleCategoryChange(category)"
              class="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
            <span class="text-sm text-gray-700 capitalize">
              {{ category.replace('_', ' ') }}
            </span>
          </label>
        </div>
      </div>

      <!-- Aisles -->
      <div>
        <h4 class="font-medium text-gray-900 mb-3">Aisle</h4>
        <div class="space-y-2 max-h-40 overflow-y-auto">
          <label
            v-for="aisle in aisles"
            :key="aisle"
            class="flex items-center space-x-2 cursor-pointer"
          >
            <input
              type="checkbox"
              :checked="filters.aisle === aisle"
              @change="handleAisleChange(aisle)"
              class="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
            <span class="text-sm text-gray-700">{{ aisle }}</span>
          </label>
        </div>
      </div>

      <!-- Availability -->
      <div>
        <h4 class="font-medium text-gray-900 mb-3">Availability</h4>
        <div class="space-y-2">
          <label class="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              :checked="!!filters.inStock"
              @change="handleToggleFilter('inStock')"
              class="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
            <span class="text-sm text-gray-700">In Stock Only</span>
          </label>
        </div>
      </div>

      <!-- Special Types -->
      <div>
        <h4 class="font-medium text-gray-900 mb-3">Special</h4>
        <div class="space-y-2">
          <label class="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              :checked="!!filters.organic"
              @change="handleToggleFilter('organic')"
              class="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
            <span class="text-sm text-gray-700">Organic</span>
          </label>
          <label class="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              :checked="!!filters.local"
              @change="handleToggleFilter('local')"
              class="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
            <span class="text-sm text-gray-700">Local</span>
          </label>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { X } from 'lucide-vue-next'
import type { SearchFilters } from '~/types'

const props = defineProps<{
  categories: string[]
  aisles: string[]
  filters: SearchFilters
  onFiltersChange: (filters: SearchFilters) => void
}>()

const handleCategoryChange = (category: string) => {
  props.onFiltersChange({
    ...props.filters,
    category: props.filters.category === category ? undefined : category
  })
}

const handleAisleChange = (aisle: string) => {
  props.onFiltersChange({
    ...props.filters,
    aisle: props.filters.aisle === aisle ? undefined : aisle
  })
}

const handleToggleFilter = (filterKey: keyof SearchFilters) => {
  props.onFiltersChange({
    ...props.filters,
    [filterKey]: !props.filters[filterKey]
  })
}

const clearFilters = () => {
  props.onFiltersChange({})
}
</script>
