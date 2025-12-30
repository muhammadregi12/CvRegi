<template>
  <!-- Desktop Sidebar (Right) -->
  <div class="fixed top-1/2 right-4 lg:right-6 -translate-y-1/2 z-40 hidden md:block">
    <div 
      :class="[
        'backdrop-blur-xl rounded-2xl p-3 flex flex-col gap-3 border shadow-2xl',
        theme === 'dark' 
          ? 'bg-slate-900/80 border-cyan-500/20 shadow-cyan-500/10' 
          : 'bg-white/90 border-cyan-400/20 shadow-cyan-400/5'
      ]"
    >
      <!-- Active indicator line -->
      <div 
        class="absolute left-0 w-1 rounded-full transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-0 shadow-lg"
        :class="theme === 'dark' ? 'bg-gradient-to-b from-cyan-500 via-purple-500 to-pink-500 shadow-cyan-500/30' : 'bg-gradient-to-b from-cyan-400 via-purple-400 to-pink-400 shadow-cyan-400/20'"
        :style="{
          top: `${12 + activeIndex * 60}px`,
          height: '48px'
        }"
      ></div>

      <button
        v-for="(item, index) in menus"
        :key="item.name"
        @click="changePage(item.name)"
        class="group relative w-12 h-12 flex items-center justify-center rounded-xl
               transition-all duration-300"
        :class="[
          activeIndex === index 
            ? theme === 'dark'
              ? 'bg-gradient-to-br from-cyan-500/20 to-purple-500/20 text-white scale-110'
              : 'bg-gradient-to-br from-cyan-400/20 to-purple-400/20 text-gray-900 scale-110'
            : theme === 'dark'
              ? 'bg-slate-800/50 text-gray-400 hover:bg-gradient-to-br hover:from-cyan-500/10 hover:to-purple-500/10'
              : 'bg-gray-100/50 text-gray-500 hover:bg-gradient-to-br hover:from-cyan-400/10 hover:to-purple-400/10'
        ]"
      >
        <!-- Glow effect for active/hover -->
        <div
          class="absolute inset-0 rounded-xl blur-md transition-opacity duration-300"
          :class="[
            theme === 'dark'
              ? 'bg-gradient-to-br from-cyan-500/30 to-purple-500/30'
              : 'bg-gradient-to-br from-cyan-400/20 to-purple-400/20',
            {
              'opacity-100': activeIndex === index,
              'opacity-0': activeIndex !== index,
              'group-hover:opacity-50': activeIndex !== index
            }
          ]"
        ></div>


        <!-- Icon -->
        <component 
          :is="item.icon" 
          class="w-5 h-5 relative z-10 transition-transform duration-300"
          :class="{
            'scale-110': activeIndex === index,
            'group-hover:scale-110': activeIndex !== index
          }"
        />

        <!-- Tooltip -->
        <div 
          class="absolute right-full mr-3 px-3 py-2 text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none"
          :class="theme === 'dark' 
            ? 'bg-slate-800 text-cyan-300' 
            : 'bg-white text-cyan-600 shadow-lg'"
        >
          {{ item.label }}
          <div 
            class="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-2 h-2 rotate-45"
            :class="theme === 'dark' ? 'bg-slate-800' : 'bg-white'"
          ></div>
        </div>

        <!-- Active indicator dot -->
        <div 
          v-if="activeIndex === index"
          class="absolute -top-1 -right-1 w-3 h-3 rounded-full animate-pulse"
          :class="theme === 'dark' 
            ? 'bg-gradient-to-r from-cyan-400 to-purple-400' 
            : 'bg-gradient-to-r from-cyan-500 to-purple-500'"
        ></div>
      </button>
    </div>
  </div>

  <!-- Mobile Bottom Navigation -->
  <div class="fixed bottom-6 inset-x-4 z-40 md:hidden">
    <!-- Tambahkan margin bottom dan buat lebih transparan -->
    <div 
      :class="[
        'backdrop-blur-xl rounded-2xl px-3 py-2.5 flex items-center justify-around border shadow-xl',
        theme === 'dark' 
          ? 'bg-slate-900/80 border-cyan-500/15 shadow-cyan-500/5' 
          : 'bg-white/95 border-cyan-400/15 shadow-cyan-400/5'
      ]"
    >
      <!-- Active indicator line - lebih kecil -->
      <div 
        class="absolute top-0 w-10 h-0.5 rounded-full transition-all duration-500 ease-out"
        :class="theme === 'dark' 
          ? 'bg-gradient-to-r from-cyan-500 to-purple-500' 
          : 'bg-gradient-to-r from-cyan-400 to-purple-400'"
        :style="{
          left: `${activeIndex * (100 / menus.length) + 8}%`,
          transform: 'translateX(-50%)'
        }"
      ></div>

      <button
        v-for="(item, index) in menus"
        :key="`mobile-${item.name}`"
        @click="changePage(item.name)"
        class="group relative flex flex-col items-center justify-center px-2 py-1.5 rounded-lg
               transition-all duration-300 flex-1"
        :class="[
          activeIndex === index 
            ? theme === 'dark'
              ? 'text-white'
              : 'text-gray-900'
            : theme === 'dark'
              ? 'text-gray-400 hover:text-cyan-300'
              : 'text-gray-500 hover:text-cyan-500'
        ]"
      >
        <!-- Background glow for active -->
        <div 
          v-if="activeIndex === index"
          class="absolute inset-0 bg-gradient-to-r rounded-lg blur-sm"
          :class="theme === 'dark' 
            ? 'from-cyan-500/5 to-purple-500/5' 
            : 'from-cyan-400/10 to-purple-400/10'"
        ></div>

        <!-- Icon - lebih kecil -->
        <component 
          :is="item.icon" 
          class="w-5 h-5 mb-0.5 transition-transform duration-300"
          :class="{
            'scale-110': activeIndex === index,
            'group-hover:scale-110': activeIndex !== index
          }"
        />

        <!-- Label - lebih kecil -->
        <span class="text-[10px] font-medium transition-all duration-300"
              :class="theme === 'dark'
                ? {
                    'text-cyan-300': activeIndex === index,
                    'text-gray-400 group-hover:text-cyan-300': activeIndex !== index
                  }
                : {
                    'text-cyan-600': activeIndex === index,
                    'text-gray-500 group-hover:text-cyan-500': activeIndex !== index
                  }">
          {{ item.label }}
        </span>

        <!-- Active indicator dot - lebih kecil -->
        <div 
          v-if="activeIndex === index"
          class="absolute -top-1 w-1.5 h-1.5 rounded-full animate-pulse"
          :class="theme === 'dark' 
            ? 'bg-gradient-to-r from-cyan-400 to-purple-400' 
            : 'bg-gradient-to-r from-cyan-500 to-purple-500'"
        ></div>
      </button>
  </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, ref, watch, onMounted } from 'vue'
import {
  HomeIcon,
  UserIcon,
  PhotoIcon,
  DocumentTextIcon,
  PhoneIcon,
  ComputerDesktopIcon
} from '@heroicons/vue/24/solid'

// Props dan Emits
const props = defineProps({
  activePage: {
    type: String,
    default: 'home'
  }
})

const emit = defineEmits(['change-page'])

// Theme state
const theme = ref('dark')

// Load theme from localStorage atau deteksi sistem
const loadTheme = () => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    theme.value = savedTheme
  } else {
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')
    theme.value = prefersDark.matches ? 'dark' : 'light'
  }
}

// Listen for theme changes from header/other components
const setupThemeListener = () => {
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.attributeName === 'class') {
        const htmlClass = document.documentElement.className
        if (htmlClass.includes('light')) {
          theme.value = 'light'
        } else if (htmlClass.includes('dark')) {
          theme.value = 'dark'
        }
      }
    })
  })

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class']
  })

  return observer
}

// Menu items
const menus = [
  { name: 'home', icon: HomeIcon, label: 'Home' },
  { name: 'skils', icon: ComputerDesktopIcon, label: 'Skils' },
  { name: 'portfolio', icon: PhotoIcon, label: 'Portfolio' },
  { name: 'experience', icon: DocumentTextIcon, label: 'Experience' },
  { name: 'contact', icon: PhoneIcon, label: 'Contact' },
]

// Active index berdasarkan props
const activeIndex = ref(menus.findIndex(item => item.name === props.activePage))

// Watch untuk update activeIndex jika activePage berubah
watch(() => props.activePage, (newPage) => {
  updateActiveIndex(newPage)
})

// Watch untuk theme changes
watch(theme, (newTheme) => {
  // Update localStorage
  localStorage.setItem('theme', newTheme)
})

// Fungsi untuk update active index
const updateActiveIndex = (pageName) => {
  activeIndex.value = menus.findIndex(item => item.name === pageName)
}

// Fungsi untuk ganti halaman
const changePage = (pageName) => {
  // Update active index
  updateActiveIndex(pageName)
  
  // Emit event ke parent (App.vue)
  emit('change-page', pageName)
  
  // Scroll ke atas saat ganti halaman
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Initialize theme
onMounted(() => {
  loadTheme()
  setupThemeListener()
})
</script>

<style scoped>
/* Animations */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.7;
    transform: scale(0.95);
  }
}

/* Animation classes */
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Smooth transitions */
button {
  will-change: transform, background-color, color;
}

/* Responsive adjustments untuk mobile */
@media (max-width: 768px) {
  .fixed {
    bottom: 1rem !important;
    backdrop-filter: blur(10px) !important;
  }
  
  .dark .bg-slate-900\/80 {
    background-color: rgba(15, 23, 42, 0.9) !important;
  }
  
  .light .bg-white\/95 {
    background-color: rgba(255, 255, 255, 0.95) !important;
  }
}

/* Touch-friendly buttons untuk mobile */
@media (max-width: 768px) {
  button {
    min-height: 44px;
    min-width: 44px;
  }
}
</style>