<template>
  <form @submit.prevent="handleSubmit" class="relative">
    <div class="relative flex items-center group">
      <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
        <Search 
          :class="[
            'h-6 w-6 transition-all duration-300',
            loading ? 'animate-pulse text-blue-500' : 
            query ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'
          ]" 
        />
      </div>
      
      <input
        v-model="query"
        type="text"
        :placeholder="placeholder"
        :disabled="loading"
        class="block w-full pl-12 pr-14 py-4 text-lg font-medium
               bg-white/60 backdrop-blur-md border-2 border-white/30 rounded-2xl 
               placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20
               focus:border-blue-400 focus:bg-white/80 hover:bg-white/70
               transition-all duration-300 shadow-lg hover:shadow-xl
               disabled:bg-gray-100/60 disabled:cursor-not-allowed text-gray-900"
        @input="handleInputChange"
      />
      
      <button
        v-if="query && !loading"
        type="button"
        @click="clearSearch"
        class="absolute inset-y-0 right-0 pr-4 flex items-center z-10
               text-gray-400 hover:text-red-500 transition-all duration-300
               hover:scale-110 active:scale-95"
      >
        <div class="p-1 rounded-full hover:bg-red-50 transition-colors">
          <X class="h-5 w-5" />
        </div>
      </button>
      
      <div v-if="loading" class="absolute inset-y-0 right-0 pr-4 flex items-center z-10">
        <div class="relative">
          <div class="animate-spin rounded-full h-6 w-6 border-3 border-gray-200 border-t-blue-500" />
          <div class="absolute inset-0 rounded-full border-3 border-transparent border-t-blue-300 animate-ping" />
        </div>
      </div>
      
      <!-- Animated border gradient -->
      <div :class="[
        'absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 opacity-0 transition-opacity duration-300 -z-10 blur-sm',
        query ? 'opacity-20' : 'group-hover:opacity-10'
      ]" />
    </div>
    
    <!-- Search suggestions (if needed in future) -->
    <div v-if="query" class="absolute top-full mt-2 left-0 right-0 z-50">
      <div class="bg-white/90 backdrop-blur-md rounded-xl shadow-2xl border border-white/30 p-2">
        <div class="text-sm text-gray-600 p-3">
          Press Enter to search for "{{ query }}"
        </div>
      </div>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Search, X } from 'lucide-vue-next'

const props = withDefaults(defineProps<{
  onSearch: (query: string) => void
  onFiltersChange?: (filters: any) => void
  placeholder?: string
  loading?: boolean
}>(), {
  placeholder: 'Search for produce items...',
  loading: false
})

const query = ref('')
let debounceTimeout: NodeJS.Timeout | null = null

const handleSubmit = () => {
  props.onSearch(query.value.trim())
}

const handleInputChange = () => {
  if (debounceTimeout) {
    clearTimeout(debounceTimeout)
  }
  
  debounceTimeout = setTimeout(() => {
    props.onSearch(query.value.trim())
  }, 300)
}

const clearSearch = () => {
  query.value = ''
  props.onSearch('')
}
</script>
