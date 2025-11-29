<template>
  <div class="bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl border border-white/30 overflow-hidden">
    <!-- Enhanced Header -->
    <div class="bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 p-6">
      <div class="flex items-center justify-between text-white">
        <div class="flex items-center space-x-3">
          <div class="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            <Navigation :size="24" />
          </div>
          <div>
            <h2 class="text-2xl font-bold">Interactive Store Map</h2>
            <p class="text-white/80">Navigate through our supermarket layout</p>
          </div>
        </div>
        
        <!-- Enhanced Controls -->
        <div class="flex items-center space-x-2">
          <button
            @click="showLabels = !showLabels"
            :class="[
              'p-3 rounded-xl transition-all duration-300',
              showLabels 
                ? 'bg-white/30 text-white' 
                : 'bg-white/10 text-white/60 hover:bg-white/20'
            ]"
            title="Toggle Labels"
          >
            <Layers :size="20" />
          </button>
          
          <button
            @click="handleZoom('out')"
            class="p-3 bg-white/20 hover:bg-white/30 rounded-xl transition-all duration-300"
            title="Zoom Out"
          >
            <ZoomOut :size="20" />
          </button>
          
          <button
            @click="handleZoom('in')"
            class="p-3 bg-white/20 hover:bg-white/30 rounded-xl transition-all duration-300"
            title="Zoom In"
          >
            <ZoomIn :size="20" />
          </button>
          
          <button
            @click="resetView"
            class="p-3 bg-white/20 hover:bg-white/30 rounded-xl transition-all duration-300"
            title="Reset View"
          >
            <RotateCcw :size="20" />
          </button>
        </div>
      </div>
    </div>

    <!-- Enhanced Map Container -->
    <div class="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 h-[600px]">
      <div
        ref="mapRef"
        class="relative w-full h-full cursor-move select-none"
        @mousedown="handleMouseDown"
        @mousemove="handleMouseMove"
        @mouseup="handleMouseUp"
        @mouseleave="handleMouseUp"
        :style="{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: 'center center',
          transition: isDragging ? 'none' : 'transform 0.3s ease-out'
        }"
      >
        <!-- Store Floor -->
        <div
          class="absolute bg-gradient-to-br from-white to-gray-50 shadow-2xl rounded-3xl border-4 border-gray-300"
          :style="{
            width: `${storeLayout.width}px`,
            height: `${storeLayout.height}px`,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)'
          }"
        >
          <!-- Store Departments -->
          <div
            v-for="dept in storeLayout.departments"
            :key="dept.id"
            :class="[
              'absolute border-2 rounded-2xl shadow-lg backdrop-blur-sm hover:shadow-xl transition-all duration-300 cursor-pointer',
              dept.color,
              dept.textColor
            ]"
            :style="{
              left: `${dept.x}px`,
              top: `${dept.y}px`,
              width: `${dept.width}px`,
              height: `${dept.height}px`
            }"
            @click="handleLocationClick({ aisle: dept.id, section: dept.label, shelf: 'A1' })"
          >
            <div class="p-4 h-full flex flex-col justify-center items-center text-center">
              <div class="text-2xl mb-2">{{ dept.label.split(' ')[0] }}</div>
              <div v-if="showLabels" class="font-bold text-sm">{{ dept.label.substring(2) }}</div>
            </div>
          </div>

          <!-- Store Aisles - Enhanced Produce Areas -->
          <div
            v-for="aisle in storeLayout.aisles"
            :key="aisle.id"
            :class="[
              'absolute backdrop-blur-sm border-2 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer group hover:scale-105 transform',
              `bg-gradient-to-br ${getAisleGradient(aisle.section)}`,
              getBorderColor(aisle.section)
            ]"
            :style="{
              left: `${aisle.x}px`,
              top: `${aisle.y}px`,
              width: `${aisle.width}px`,
              height: `${aisle.height}px`
            }"
            @click="handleLocationClick({ aisle: aisle.id, section: aisle.label, shelf: 'A1' })"
          >
            <!-- Background pattern overlay -->
            <div class="absolute inset-0 bg-white/20 rounded-2xl" />
            
            <!-- Content -->
            <div class="relative p-3 h-full flex flex-col justify-center items-center text-center">
              <!-- Icon with glow effect -->
              <div class="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg">
                {{ aisle.icon }}
              </div>
              
              <!-- Aisle ID -->
              <div class="font-bold text-sm text-white bg-black/20 rounded-full px-3 py-1 mb-1 backdrop-blur-sm">
                {{ aisle.id }}
              </div>
              
              <!-- Label -->
              <div v-if="showLabels" class="text-xs font-semibold text-white/90 bg-white/10 rounded-full px-2 py-1 backdrop-blur-sm">
                {{ aisle.label }}
              </div>
              
              <!-- Hover effect - animated border -->
              <div class="absolute inset-0 border-2 border-white/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>

          <!-- Store Entrance -->
          <div
            class="absolute bg-gradient-to-t from-green-400 to-green-500 border-2 border-green-600 rounded-t-2xl shadow-lg flex items-center justify-center"
            :style="{
              left: `${storeLayout.entrance.x}px`,
              top: `${storeLayout.entrance.y}px`,
              width: `${storeLayout.entrance.width}px`,
              height: `${storeLayout.entrance.height}px`
            }"
          >
            <div class="text-white font-bold text-xs">🚪 ENTRANCE</div>
          </div>

          <!-- Checkout Area -->
          <div
            class="absolute bg-gradient-to-r from-blue-400 to-purple-500 border-2 border-blue-600 rounded-2xl shadow-lg flex items-center justify-center"
            :style="{
              left: `${storeLayout.checkout.x}px`,
              top: `${storeLayout.checkout.y}px`,
              width: `${storeLayout.checkout.width}px`,
              height: `${storeLayout.checkout.height}px`
            }"
          >
            <div class="text-white font-bold flex items-center space-x-2">
              <ShoppingCart :size="20" />
              <span>CHECKOUT COUNTERS</span>
            </div>
          </div>

          <!-- Enhanced Produce Items -->
          <div
            v-for="item in produceItems"
            :key="item._id"
            :class="[
              'absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300',
              selectedItem?._id === item._id 
                ? 'z-30 scale-150' 
                : hoveredItem?._id === item._id
                ? 'z-20 scale-125'
                : 'hover:scale-110 hover:z-20'
            ]"
            :style="{
              left: `${getItemPosition(item).x}px`,
              top: `${getItemPosition(item).y}px`
            }"
            @mouseenter="hoveredItem = item"
            @mouseleave="hoveredItem = null"
            :title="`${item.name} - ${item.location.aisle}, ${item.location.section}`"
          >
            <!-- Enhanced Item Marker -->
            <div
              :class="[
                'relative p-3 rounded-2xl shadow-2xl border-2 transition-all duration-300',
                selectedItem?._id === item._id 
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 border-yellow-300 animate-pulse' 
                  : item.stock > 0
                  ? `bg-gradient-to-r ${getCategoryColor(item)} border-white shadow-lg`
                  : 'bg-gradient-to-r from-gray-400 to-gray-500 border-gray-300'
              ]"
            >
              <div class="text-white font-bold text-lg">
                {{ getCategoryIcon(item) }}
              </div>
              
              <!-- Stock indicator -->
              <div
                :class="[
                  'absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white',
                  item.stock > 20 ? 'bg-green-500' : item.stock > 5 ? 'bg-yellow-500' : 'bg-red-500'
                ]"
              />
              
              <!-- Enhanced Item info tooltip -->
              <div
                :class="[
                  'absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 transition-all duration-300 z-40',
                  (hoveredItem?._id === item._id || selectedItem?._id === item._id) 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-2 pointer-events-none'
                ]"
              >
                <div class="bg-white/95 backdrop-blur-md text-gray-800 text-sm rounded-xl p-4 shadow-2xl border border-white/30 min-w-[200px]">
                  <div class="flex items-center space-x-2 mb-2">
                    <span class="text-2xl">{{ getCategoryIcon(item) }}</span>
                    <div>
                      <div class="font-bold text-gray-900">{{ item.name }}</div>
                      <div class="text-xs text-gray-600">{{ item.brand || 'Store Brand' }}</div>
                    </div>
                  </div>
                  
                  <div class="space-y-1 text-xs">
                    <div class="flex justify-between">
                      <span class="text-gray-600">Location:</span>
                      <span class="font-medium">{{ item.location.aisle }}, {{ item.location.section }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Price:</span>
                      <span class="font-bold text-green-600">${{ item.price.toFixed(2) }}/{{ item.unit }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Stock:</span>
                      <span
                        :class="[
                          'font-medium',
                          item.stock > 10 ? 'text-green-600' : item.stock > 0 ? 'text-yellow-600' : 'text-red-600'
                        ]"
                      >
                        {{ item.stock > 0 ? `${item.stock} available` : 'Out of stock' }}
                      </span>
                    </div>
                    <div v-if="item.isOrganic" class="flex items-center space-x-1 text-green-600">
                      <span>🌱</span>
                      <span class="font-medium">Organic</span>
                    </div>
                    <div v-if="item.isLocal" class="flex items-center space-x-1 text-blue-600">
                      <span>🏠</span>
                      <span class="font-medium">Local</span>
                    </div>
                  </div>
                  
                  <!-- Tooltip arrow -->
                  <div class="absolute top-full left-1/2 transform -translate-x-1/2 border-8 border-transparent border-t-white/95" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Enhanced Legend -->
    <div class="bg-gradient-to-r from-gray-50 to-white p-6 border-t border-gray-200">
      <div class="flex flex-wrap items-center justify-between gap-6">
        <div class="flex flex-wrap items-center gap-6 text-sm">
          <div class="flex items-center space-x-2">
            <div class="w-5 h-5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full shadow-sm" />
            <span class="font-medium text-gray-700">🍎 Fruits</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-5 h-5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full shadow-sm" />
            <span class="font-medium text-gray-700">🥕 Vegetables</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-5 h-5 bg-gradient-to-r from-green-600 to-teal-500 rounded-full shadow-sm" />
            <span class="font-medium text-gray-700">🌿 Herbs</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-5 h-5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full shadow-sm" />
            <span class="font-medium text-gray-700">🌱 Organic</span>
          </div>
        </div>
        
        <div class="flex items-center gap-4 text-sm">
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 bg-green-500 rounded-full" />
            <span class="text-gray-600">High Stock</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 bg-yellow-500 rounded-full" />
            <span class="text-gray-600">Low Stock</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 bg-red-500 rounded-full" />
            <span class="text-gray-600">Out of Stock</span>
          </div>
        </div>
      </div>
      
      <div class="mt-4 text-center text-gray-500 text-sm">
        💡 <strong>Tip:</strong> Drag to pan • Zoom buttons to navigate • Hover items for details • Click aisles to filter
      </div>
    </div>

    <!-- Enhanced Selected Item Info -->
    <div
      v-if="selectedItem"
      class="m-6 p-6 bg-gradient-to-r from-blue-50 via-purple-50 to-green-50 rounded-2xl border-2 border-blue-200 shadow-lg"
    >
      <div class="flex items-start justify-between">
        <div class="flex items-center space-x-4">
          <div class="p-4 bg-white rounded-2xl shadow-md">
            <span class="text-4xl">{{ getCategoryIcon(selectedItem) }}</span>
          </div>
          <div>
            <h3 class="text-2xl font-bold text-gray-900 mb-1">
              {{ selectedItem.name }}
            </h3>
            <p class="text-gray-600 mb-3">{{ selectedItem.brand || 'Store Brand' }}</p>
            <div class="flex items-center space-x-4 text-sm">
              <span
                v-if="selectedItem.isOrganic"
                class="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium"
              >
                🌱 Organic
              </span>
              <span
                v-if="selectedItem.isLocal"
                class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium"
              >
                🏠 Local
              </span>
            </div>
          </div>
        </div>
        
        <div class="text-right">
          <div class="text-3xl font-bold text-green-600 mb-1">
            ${{ selectedItem.price.toFixed(2) }}
          </div>
          <div class="text-gray-500">per {{ selectedItem.unit }}</div>
        </div>
      </div>
      
      <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/30">
          <div class="text-sm text-gray-600 mb-1">📍 Location</div>
          <div class="font-bold text-gray-900">
            {{ selectedItem.location.aisle }}, {{ selectedItem.location.section }}
          </div>
          <div class="text-sm text-gray-600">Shelf {{ selectedItem.location.shelf }}</div>
        </div>
        
        <div class="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/30">
          <div class="text-sm text-gray-600 mb-1">📦 Stock Level</div>
          <div
            :class="[
              'font-bold text-lg',
              selectedItem.stock > 20 ? 'text-green-600' : 
              selectedItem.stock > 5 ? 'text-yellow-600' : 'text-red-600'
            ]"
          >
            {{ selectedItem.stock > 0 ? `${selectedItem.stock} available` : 'Out of stock' }}
          </div>
        </div>
        
        <div class="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/30">
          <div class="text-sm text-gray-600 mb-1">🏷️ Category</div>
          <div class="font-bold text-gray-900 capitalize">
            {{ selectedItem.category.replace('_', ' ') }}
          </div>
          <div v-if="selectedItem.subcategory" class="text-sm text-gray-600 capitalize">
            {{ selectedItem.subcategory }}
          </div>
        </div>
      </div>
      
      <div v-if="selectedItem.description" class="mt-4 p-4 bg-white/40 rounded-xl">
        <div class="text-sm text-gray-600 mb-1">📝 Description</div>
        <div class="text-gray-800">{{ selectedItem.description }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MapPin, ZoomIn, ZoomOut, RotateCcw, Navigation, ShoppingCart, Layers } from 'lucide-vue-next'
import type { Produce, Location } from '~/types'

interface Props {
  produceItems: Produce[]
  selectedItem?: Produce | null
  onLocationClick?: (location: Location) => void
}

const props = withDefaults(defineProps<Props>(), {
  selectedItem: null,
  onLocationClick: undefined
})

const zoom = ref(0.8)
const pan = ref({ x: 0, y: 0 })
const isDragging = ref(false)
const dragStart = ref({ x: 0, y: 0 })
const showLabels = ref(true)
const hoveredItem = ref<Produce | null>(null)
const mapRef = ref<HTMLDivElement | null>(null)

// Enhanced Store layout configuration with realistic supermarket design
const storeLayout = {
  width: 1200,
  height: 800,
  entrance: { x: 580, y: 750, width: 40, height: 30 },
  checkout: { x: 400, y: 680, width: 400, height: 60 },
  departments: [
    { id: 'PRODUCE', x: 50, y: 50, width: 300, height: 200, label: '🥬 Fresh Produce', color: 'bg-green-100 border-green-300', textColor: 'text-green-800' },
    { id: 'BAKERY', x: 370, y: 50, width: 200, height: 120, label: '🍞 Bakery', color: 'bg-yellow-100 border-yellow-300', textColor: 'text-yellow-800' },
    { id: 'DELI', x: 590, y: 50, width: 200, height: 120, label: '🥪 Deli', color: 'bg-orange-100 border-orange-300', textColor: 'text-orange-800' },
    { id: 'MEAT', x: 810, y: 50, width: 200, height: 200, label: '🥩 Meat & Seafood', color: 'bg-red-100 border-red-300', textColor: 'text-red-800' },
    { id: 'DAIRY', x: 1030, y: 50, width: 120, height: 300, label: '🥛 Dairy & Eggs', color: 'bg-blue-100 border-blue-300', textColor: 'text-blue-800' },
    { id: 'FROZEN', x: 1030, y: 370, width: 120, height: 200, label: '🧊 Frozen Foods', color: 'bg-cyan-100 border-cyan-300', textColor: 'text-cyan-800' },
    { id: 'BEVERAGES', x: 810, y: 270, width: 200, height: 150, label: '🥤 Beverages', color: 'bg-purple-100 border-purple-300', textColor: 'text-purple-800' },
    { id: 'SNACKS', x: 810, y: 440, width: 200, height: 130, label: '🍿 Snacks & Candy', color: 'bg-pink-100 border-pink-300', textColor: 'text-pink-800' },
  ],
  aisles: [
    { id: 'A1', x: 80, y: 80, width: 120, height: 60, label: 'Fruits', section: 'fruits', icon: '🍎' },
    { id: 'A2', x: 210, y: 80, width: 120, height: 60, label: 'Vegetables', section: 'vegetables', icon: '🥕' },
    { id: 'A3', x: 80, y: 150, width: 120, height: 60, label: 'Herbs', section: 'herbs', icon: '🌿' },
    { id: 'A4', x: 210, y: 150, width: 120, height: 60, label: 'Organic', section: 'organic', icon: '🌱' },
    { id: 'B1', x: 100, y: 300, width: 80, height: 200, label: 'Aisle 1', section: 'pantry', icon: '🥫' },
    { id: 'B2', x: 200, y: 300, width: 80, height: 200, label: 'Aisle 2', section: 'cereal', icon: '🥣' },
    { id: 'B3', x: 300, y: 300, width: 80, height: 200, label: 'Aisle 3', section: 'pasta', icon: '🍝' },
    { id: 'B4', x: 400, y: 300, width: 80, height: 200, label: 'Aisle 4', section: 'international', icon: '🌍' },
    { id: 'B5', x: 500, y: 300, width: 80, height: 200, label: 'Aisle 5', section: 'baking', icon: '🧁' },
    { id: 'B6', x: 600, y: 300, width: 80, height: 200, label: 'Aisle 6', section: 'health', icon: '💊' },
    { id: 'B7', x: 700, y: 300, width: 80, height: 200, label: 'Aisle 7', section: 'household', icon: '🧽' },
  ]
}

const handleMouseDown = (e: MouseEvent) => {
  isDragging.value = true
  dragStart.value = { 
    x: e.clientX - pan.value.x, 
    y: e.clientY - pan.value.y 
  }
}

const handleMouseMove = (e: MouseEvent) => {
  if (!isDragging.value) return
  
  pan.value = {
    x: e.clientX - dragStart.value.x,
    y: e.clientY - dragStart.value.y
  }
}

const handleMouseUp = () => {
  isDragging.value = false
}

const handleZoom = (direction: 'in' | 'out') => {
  const factor = direction === 'in' ? 1.2 : 0.8
  zoom.value = Math.max(0.5, Math.min(3, zoom.value * factor))
}

const resetView = () => {
  zoom.value = 1
  pan.value = { x: 0, y: 0 }
}

const handleLocationClick = (location: Location) => {
  if (props.onLocationClick) {
    props.onLocationClick(location)
  }
}

const getItemPosition = (item: Produce) => {
  let targetAisle
  
  if (item.category === 'fruits') {
    targetAisle = storeLayout.aisles.find(a => a.section === 'fruits')
  } else if (item.category === 'vegetables') {
    targetAisle = storeLayout.aisles.find(a => a.section === 'vegetables')
  } else if (item.category === 'herbs') {
    targetAisle = storeLayout.aisles.find(a => a.section === 'herbs')
  } else if (item.isOrganic) {
    targetAisle = storeLayout.aisles.find(a => a.section === 'organic')
  } else {
    targetAisle = storeLayout.aisles.find(a => a.id === item.location.aisle)
  }
  
  if (!targetAisle) {
    targetAisle = storeLayout.aisles[0]
  }
  
  const itemIndex = item.name.charCodeAt(0) + item.name.charCodeAt(1)
  const offsetX = (itemIndex % 3) * (targetAisle.width / 4)
  const offsetY = ((itemIndex / 3) % 3) * (targetAisle.height / 4)
  
  return {
    x: targetAisle.x + offsetX + 10,
    y: targetAisle.y + offsetY + 10
  }
}

const getCategoryColor = (item: Produce) => {
  if (item.category === 'fruits') return 'from-red-500 to-orange-500'
  if (item.category === 'vegetables') return 'from-green-500 to-emerald-500'
  if (item.category === 'herbs') return 'from-green-600 to-teal-500'
  if (item.isOrganic) return 'from-purple-500 to-indigo-500'
  return 'from-blue-500 to-cyan-500'
}

const getCategoryIcon = (item: Produce) => {
  if (item.category === 'fruits') return '🍎'
  if (item.category === 'vegetables') return '🥕'
  if (item.category === 'herbs') return '🌿'
  if (item.isOrganic) return '🌱'
  return '📦'
}

const getAisleGradient = (section: string) => {
  switch (section) {
    case 'fruits': return 'from-red-400/90 via-pink-400/90 to-orange-400/90'
    case 'vegetables': return 'from-green-400/90 via-emerald-400/90 to-teal-400/90'
    case 'herbs': return 'from-green-500/90 via-teal-500/90 to-cyan-500/90'
    case 'organic': return 'from-purple-400/90 via-violet-400/90 to-indigo-400/90'
    default: return 'from-blue-400/90 via-indigo-400/90 to-purple-400/90'
  }
}

const getBorderColor = (section: string) => {
  switch (section) {
    case 'fruits': return 'border-red-300/60'
    case 'vegetables': return 'border-green-300/60'
    case 'herbs': return 'border-teal-300/60'
    case 'organic': return 'border-purple-300/60'
    default: return 'border-blue-300/60'
  }
}
</script>
