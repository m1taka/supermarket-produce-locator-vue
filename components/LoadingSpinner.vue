<template>
  <div :class="['flex items-center justify-center', props.className]">
    <div
      :class="[
        'animate-spin rounded-full border-2 border-gray-300 border-t-primary-500',
        sizeClasses[props.size]
      ]"
    />
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  size?: 'sm' | 'md' | 'lg'
  className?: string
}>(), {
  size: 'md'
})

const sizeClasses: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-4 h-4',
  md: 'w-8 h-8',
  lg: 'w-12 h-12'
}
</script>
