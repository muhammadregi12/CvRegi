<template>
  <header 
    class="fixed top-0 inset-x-0 z-50 transition-all duration-500"
    :class="[
      scrolled ? 'backdrop-blur-xl shadow-2xl border-b' : 'backdrop-blur-lg border-b',
      theme === 'dark' 
        ? scrolled 
          ? 'bg-slate-900/90 border-cyan-500/20 shadow-cyan-500/10' 
          : 'bg-slate-900/70 border-cyan-500/10'
        : scrolled 
          ? 'bg-white/95 border-cyan-400/30 shadow-cyan-400/10' 
          : 'bg-white/90 border-cyan-400/20'
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
      <div class="flex items-center justify-between">

        <!-- Logo dengan animasi -->
        <div 
          class="flex items-center gap-3 sm:gap-4 group cursor-pointer"
          @click="scrollToTop"
        >
          <!-- Animated logo container -->
          <div 
            class="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden group-hover:scale-110 transition-transform duration-300"
          >
            <!-- Gradient background dengan animasi -->
            <div 
              class="absolute inset-0 bg-gradient-to-br rounded-full opacity-80 animate-gradient-rotate"
              :class="theme === 'dark' 
                ? 'from-cyan-500 via-purple-500 to-pink-500' 
                : 'from-cyan-400 via-purple-400 to-pink-400'"
            ></div>
            
            <!-- Inner glow effect -->
            <div 
              class="absolute inset-1 rounded-full"
              :class="theme === 'dark' ? 'bg-slate-900' : 'bg-white'"
            ></div>
            
            <!-- Letter with glow -->
            <div class="absolute inset-0 flex items-center justify-center">
              <span 
                class="font-bold text-lg sm:text-xl relative z-10 drop-shadow-lg"
                :class="theme === 'dark' ? 'text-white' : 'text-slate-900'"
              >
                MR
              </span>
              <div 
                class="absolute inset-0 bg-gradient-to-r blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                :class="theme === 'dark' 
                  ? 'from-cyan-400/30 to-purple-400/30' 
                  : 'from-cyan-300/40 to-purple-300/40'"
              ></div>
            </div>
            
            <!-- Outer ring animation -->
            <div 
              class="absolute -inset-1 border-2 rounded-full animate-ping-slow opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              :class="theme === 'dark' ? 'border-cyan-400/30' : 'border-cyan-400/40'"
            ></div>
          </div>

          <!-- Text dengan animasi slide-in -->
          <div class="overflow-hidden">
            <div class="space-y-1 animate-slide-in">
              <h1 
                class="font-bold text-base sm:text-lg md:text-xl bg-gradient-to-r bg-clip-text text-transparent"
                :class="theme === 'dark' 
                  ? 'from-cyan-400 to-purple-400' 
                  : 'from-cyan-500 to-purple-600'"
              >
                Muhammad Regi
              </h1>
              <p 
                class="text-xs sm:text-sm font-medium"
                :class="theme === 'dark' ? 'text-cyan-300/80' : 'text-cyan-600/80'"
              >
                Software Engineering
              </p>
            </div>
          </div>
        </div>

        <!-- Theme Toggle Button dan Download CV -->
        <div class="flex items-center gap-3 sm:gap-4">
          <!-- Theme Toggle Button -->
          <button
            @click="toggleTheme"
            class="relative group p-2 rounded-lg transition-all duration-300"
            :class="theme === 'dark' 
              ? 'hover:bg-white/10 text-white' 
              : 'hover:bg-slate-900/10 text-slate-700'"
            aria-label="Toggle theme"
          >
            <div 
              class="absolute -inset-1 bg-gradient-to-r rounded-lg blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"
              :class="theme === 'dark' 
                ? 'from-cyan-500 to-purple-500' 
                : 'from-cyan-400 to-purple-400'"
            ></div>
            <div class="relative">
              <!-- Sun icon (light mode) -->
              <svg v-if="theme === 'dark'" class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"/>
              </svg>
              <!-- Moon icon (dark mode) -->
              <svg v-else class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
              </svg>
            </div>
          </button>

          <!-- Action Button dengan animasi -->
          <div class="relative group">
            <!-- Background glow effect -->
            <div 
              class="absolute -inset-1 bg-gradient-to-r rounded-xl blur opacity-30 group-hover:opacity-70 transition-all duration-500 animate-pulse-slow"
              :class="theme === 'dark' 
                ? 'from-cyan-500 via-purple-500 to-pink-500' 
                : 'from-cyan-400 via-purple-400 to-pink-400'"
            ></div>
            
            <!-- Main button -->
            <button
              @click="downloadCV"
              class="relative px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl text-white font-semibold
                     hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5
                     flex items-center gap-2 group"
              :class="theme === 'dark' 
                ? 'bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 hover:shadow-cyan-500/30' 
                : 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 hover:shadow-cyan-400/30'"
            >
              <!-- Download icon dengan animasi -->
              <svg 
                class="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:scale-110 group-hover:translate-y-0.5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  stroke-linecap="round" 
                  stroke-linejoin="round" 
                  stroke-width="2" 
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              
              <span class="text-sm sm:text-base">Download CV</span>
              
              <!-- Hover effect line -->
              <span 
                class="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r transition-all duration-300 group-hover:w-full"
                :class="theme === 'dark' 
                  ? 'from-cyan-400 to-purple-400' 
                  : 'from-cyan-300 to-purple-500'"
              ></span>
            </button>
            
            <!-- Tooltip -->
            <div 
              class="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap z-50"
              :class="theme === 'dark' 
                ? 'bg-slate-800 text-cyan-300' 
                : 'bg-white text-cyan-600 shadow-lg'"
            >
              Download Resume & Portfolio
              <div 
                class="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 rotate-45"
                :class="theme === 'dark' ? 'bg-slate-800' : 'bg-white'"
              ></div>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Progress bar indicator -->
    <div 
      class="h-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 origin-left transition-transform duration-300"
      :style="{ transform: `scaleX(${scrollProgress})` }"
    ></div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const scrollProgress = ref(0)

// Use reactive theme from global state
import { useThemeStore } from '../stores/theme'
const themeStore = useThemeStore()

// Theme management - now using the store
const theme = ref(themeStore.theme)

// Watch for theme changes from store
import { watch } from 'vue'
watch(() => themeStore.theme, (newTheme) => {
  theme.value = newTheme
  applyTheme()
})

// Load and apply theme
const loadTheme = () => {
  themeStore.initTheme()
  theme.value = themeStore.theme
  applyTheme()
}

// Apply theme to document
const applyTheme = () => {
  document.documentElement.classList.remove('light', 'dark')
  document.documentElement.classList.add(theme.value)
  
  // Update CSS variables
  const root = document.documentElement
  if (theme.value === 'dark') {
    // Dark theme colors
    root.style.setProperty('--color-bg-primary', '#010708')
    root.style.setProperty('--color-bg-secondary', '#1e293b')
    root.style.setProperty('--color-bg-card', '#0f172a')
    root.style.setProperty('--color-text-primary', '#f1f5f9')
    root.style.setProperty('--color-text-secondary', '#cbd5e1')
    root.style.setProperty('--color-border', '#334155')
    root.style.setProperty('--color-accent-cyan', '#22d3ee')
    root.style.setProperty('--color-accent-purple', '#a855f7')
    root.style.setProperty('--color-accent-pink', '#ec4899')
  } else {
    // Light theme colors
    root.style.setProperty('--color-bg-primary', '#ffffff')
    root.style.setProperty('--color-bg-secondary', '#f8fafc')
    root.style.setProperty('--color-bg-card', '#ffffff')
    root.style.setProperty('--color-text-primary', '#1e293b')
    root.style.setProperty('--color-text-secondary', '#64748b')
    root.style.setProperty('--color-border', '#e2e8f0')
    root.style.setProperty('--color-accent-cyan', '#0891b2')
    root.style.setProperty('--color-accent-purple', '#7c3aed')
    root.style.setProperty('--color-accent-pink', '#db2777')
  }
}

// Toggle theme function
const toggleTheme = () => {
  themeStore.toggleTheme()
}

// Initialize theme on mount
onMounted(() => {
  loadTheme()
})

// Scroll functions
const handleScroll = () => {
  scrolled.value = window.scrollY > 50
  
  // Calculate scroll progress
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
  scrollProgress.value = height > 0 ? winScroll / height : 0
}

const downloadCV = (event) => {
  // Create download animation effect
  const button = event?.currentTarget
  if (button) {
    button.classList.add('animate-press')
    setTimeout(() => {
      button.classList.remove('animate-press')
    }, 300)
  }
  
  // Download CV file
  try {
    // Path ke file CV di folder public
    const cvPath = '/images/porto/cv.png'
    const cvFileName = 'CV_Muhammad_Regi.png'
    
    // Buat elemen link untuk download
    const link = document.createElement('a')
    link.href = cvPath
    
    // Tambahkan timestamp untuk menghindari caching
    link.href += `?t=${Date.now()}`
    
    // Set atribut download dengan nama file
    link.download = cvFileName
    link.target = '_blank'
    
    // Tambahkan ke body dan klik
    document.body.appendChild(link)
    link.click()
    
    // Hapus link dari body
    document.body.removeChild(link)
    
    // Optional: Tampilkan notifikasi sukses
    showDownloadNotification()
    
  } catch (error) {
    console.error('Error downloading CV:', error)
    alert('Sorry, there was an error downloading the CV. Please try again.')
  }
}

// Function untuk menampilkan notifikasi download
const showDownloadNotification = () => {
  // Buat elemen notifikasi
  const notification = document.createElement('div')
  notification.className = `fixed top-20 right-4 sm:right-6 px-4 py-3 rounded-lg shadow-xl transform transition-all duration-300 z-[100] ${
    theme.value === 'dark' 
      ? 'bg-slate-800 text-cyan-300 border border-cyan-500/20' 
      : 'bg-white text-cyan-600 border border-cyan-400/30'
  }`
  notification.innerHTML = `
    <div class="flex items-center gap-3">
      <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
      </svg>
      <div>
        <p class="font-semibold">CV Downloaded!</p>
        <p class="text-sm opacity-80">Check your downloads folder</p>
      </div>
    </div>
  `
  
  // Tambahkan ke body
  document.body.appendChild(notification)
  
  // Auto remove setelah 3 detik
  setTimeout(() => {
    notification.style.opacity = '0'
    notification.style.transform = 'translateX(100%)'
    setTimeout(() => {
      if (notification.parentNode) {
        document.body.removeChild(notification)
      }
    }, 300)
  }, 3000)
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
/* Animations */
@keyframes gradient-rotate {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

@keyframes slide-in {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes ping-slow {
  0% {
    transform: scale(1);
    opacity: 0.7;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.6;
  }
}

@keyframes press {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(0.95);
  }
  100% {
    transform: scale(1);
  }
}

/* Animation classes */
.animate-gradient-rotate {
  background-size: 200% 200%;
  animation: gradient-rotate 3s ease-in-out infinite;
}

.animate-slide-in {
  animation: slide-in 0.8s ease-out forwards;
}

.animate-ping-slow {
  animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.animate-pulse-slow {
  animation: pulse-slow 2s ease-in-out infinite;
}

.animate-press {
  animation: press 0.3s ease-in-out;
}
</style>