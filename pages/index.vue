<template>
  <div class="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
    <!-- Modern Header -->
    <div class="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-4xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              🛒 SuperMarket Navigator
            </h1>
            <p class="text-gray-600 mt-2">
              Find any product instantly with our interactive store map
            </p>
          </div>
          <div class="flex items-center space-x-3">
            <NuxtLink 
              to="/supermarkets"
              class="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg px-4 py-2 hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl font-medium"
            >
              <MapPin class="w-4 h-4" />
              <span>Browse Stores</span>
            </NuxtLink>
            <div class="hidden sm:flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-white/30">
              <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span class="text-sm font-medium text-gray-700">Live Store Map</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Enhanced Search and Controls -->
      <div class="mb-8 space-y-6">
        <!-- Search Bar with Glass Effect -->
        <div class="bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-white/30 shadow-xl">
          <SearchBar
            :on-search="handleSearch"
            :on-filters-change="handleFiltersChange"
            placeholder="🔍 Search for apples, bread, or any product..."
            :loading="loading"
          />
        </div>
        
        <!-- Enhanced Controls -->
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <button
            @click="showFilters = !showFilters"
            :class="[
              'flex items-center space-x-3 px-6 py-3 rounded-xl transition-all duration-300',
              showFilters 
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25' 
                : 'bg-white/70 backdrop-blur-sm text-gray-700 hover:bg-white/90 border border-white/30'
            ]"
          >
            <Filter :size="20" />
            <span class="font-medium">Smart Filters</span>
            <div v-if="showFilters" class="w-2 h-2 bg-white rounded-full animate-pulse" />
          </button>

          <!-- View Mode Toggle -->
          <div class="flex items-center bg-white/70 backdrop-blur-sm rounded-xl p-1 border border-white/30">
            <button
              @click="viewMode = 'map'"
              :class="[
                'flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300',
                viewMode === 'map' 
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg' 
                  : 'text-gray-600 hover:bg-white/50'
              ]"
            >
              <MapPinIcon :size="18" />
              <span class="font-medium">Store Map</span>
            </button>
            <button
              @click="viewMode = 'list'"
              :class="[
                'flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300',
                viewMode === 'list' 
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg' 
                  : 'text-gray-600 hover:bg-white/50'
              ]"
            >
              <List :size="18" />
              <span class="font-medium">List View</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Enhanced Filters Panel -->
      <div v-if="showFilters" class="mb-8 animate-slide-down">
        <div class="bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-white/30 shadow-xl">
          <FilterPanel
            :categories="categories"
            :aisles="aisles"
            :filters="filters"
            :on-filters-change="handleFiltersChange"
          />
        </div>
      </div>

      <!-- Content -->
      <div class="min-h-96">
        <LoadingSpinner v-if="loading" size="lg" class="h-64" />
        
        <ErrorMessage 
          v-else-if="error"
          :message="error"
          :on-retry="handleRetry"
        />
        
        <template v-else>
          <ProduceList
            v-if="viewMode === 'list'"
            :produce-items="produceItems"
            :loading="loading"
            :error="error"
            :on-item-click="handleItemClick"
          />
          
          <ProduceMap
            v-else
            :produce-items="produceItems"
            :selected-item="selectedItem"
            :on-location-click="handleLocationClick"
          />
        </template>
      </div>

      <!-- Results Summary -->
      <div v-if="!loading && !error" class="mt-8 text-center">
        <div class="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30 shadow-lg">
          <span class="text-gray-700 font-medium">
            Found {{ produceItems.length }} item{{ produceItems.length !== 1 ? 's' : '' }}
          </span>
          <span v-if="searchQuery" class="text-blue-600 font-semibold"> for "{{ searchQuery }}"</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { MapPin, List, Filter, MapPin as MapPinIcon } from 'lucide-vue-next'
import type { Produce, SearchFilters } from '~/types'
import { sampleProduceData } from '~/data/sampleData'

const { fetchProduce, searchProduce, fetchCategories } = useProduceApi()

const produceItems = ref<Produce[]>([])
const loading = ref(true)
const error = ref<string | undefined>(undefined)
const searchQuery = ref('')
const filters = ref<SearchFilters>({})
const selectedItem = ref<Produce | null>(null)
const viewMode = ref<'map' | 'list'>('map')
const showFilters = ref(false)
const categories = ref<string[]>([])
const aisles = ref<string[]>([])

// Fetch initial data
onMounted(async () => {
  await fetchProduceItems()
  await fetchCategoriesData()
})

const fetchProduceItems = async () => {
  try {
    loading.value = true
    error.value = undefined

    // Try to fetch from API first
    try {
      const response = searchQuery.value 
        ? await searchProduce(searchQuery.value, filters.value)
        : await fetchProduce(filters.value)
      
      produceItems.value = response.items
      return
    } catch (apiError) {
      console.log('API not available, using sample data')
    }

    // Fallback to sample data with client-side filtering
    let filteredItems = [...sampleProduceData]

    // Apply search filter
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      filteredItems = filteredItems.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.brand?.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query)
      )
    }

    // Apply category filter
    if (filters.value.category) {
      filteredItems = filteredItems.filter(item => item.category === filters.value.category)
    }

    // Apply aisle filter
    if (filters.value.aisle) {
      filteredItems = filteredItems.filter(item => item.location.aisle === filters.value.aisle)
    }

    // Apply stock filter
    if (filters.value.inStock) {
      filteredItems = filteredItems.filter(item => item.stock > 0)
    }

    // Apply organic filter
    if (filters.value.organic) {
      filteredItems = filteredItems.filter(item => item.isOrganic)
    }

    // Apply local filter
    if (filters.value.local) {
      filteredItems = filteredItems.filter(item => item.isLocal)
    }

    produceItems.value = filteredItems
  } catch (err) {
    console.error('Error fetching produce items:', err)
    error.value = err instanceof Error ? err.message : 'Failed to fetch produce items'
  } finally {
    loading.value = false
  }
}

const fetchCategoriesData = async () => {
  try {
    // Try API first
    try {
      const data = await fetchCategories()
      categories.value = data.categories || []
      aisles.value = data.aisles || []
      return
    } catch (apiError) {
      console.log('Categories API not available, using sample data')
    }

    // Fallback to sample data
    const uniqueCategories = [...new Set(sampleProduceData.map(item => item.category))]
    const uniqueAisles = [...new Set(sampleProduceData.map(item => item.location.aisle))]
    
    categories.value = uniqueCategories.sort()
    aisles.value = uniqueAisles.sort()
  } catch (err) {
    console.error('Error fetching categories:', err)
  }
}

const handleSearch = (query: string) => {
  searchQuery.value = query
  fetchProduceItems()
}

const handleFiltersChange = (newFilters: SearchFilters) => {
  filters.value = newFilters
  fetchProduceItems()
}

const handleItemClick = (item: Produce) => {
  selectedItem.value = item
  viewMode.value = 'map'
}

const handleLocationClick = (location: { aisle: string; section: string; shelf: string }) => {
  console.log('Location clicked:', location)
  // Filter items by aisle when location is clicked
  filters.value = {
    ...filters.value,
    aisle: location.aisle
  }
  fetchProduceItems()
}

const handleRetry = () => {
  fetchProduceItems()
}
</script>
