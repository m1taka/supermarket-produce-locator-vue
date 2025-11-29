<template>
  <div class="flex flex-col items-center justify-center p-8 bg-red-50 rounded-lg border border-red-200">
    <AlertCircle class="w-12 h-12 text-red-500 mb-4" />
    <h3 class="text-lg font-semibold text-red-800 mb-2">
      Something went wrong
    </h3>
    <p class="text-red-600 text-center mb-4 max-w-md">
      {{ message }}
    </p>
    <button
      v-if="onRetry"
      @click="onRetry"
      class="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
    >
      <RefreshCw :size="16" />
      <span>Try Again</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { AlertCircle, RefreshCw } from 'lucide-vue-next'

defineProps<{
  message: string
  onRetry?: () => void
}>()
</script>
