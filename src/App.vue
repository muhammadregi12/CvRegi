<template>
  <div id="app" :class="themeClass" class="min-h-screen bg-bg-primary">
    <!-- Loading Overlay Global -->
    <LoadingOverlay :show="isAppLoading" />

    <!-- Header dengan tombol theme toggle -->
    <Header
      :active-page="activePage"
      @change-page="changePage"
    />

    <!-- Main Content dengan Dynamic Component -->
    <main v-if="!isAppLoading">
      <component 
        :is="currentComponent" 
        :key="activePage"
      />
    </main>

    <!-- Sidebar dengan tombol theme toggle -->
    <Sidebar 
      v-if="!isAppLoading"
      :active-page="activePage" 
      @change-page="changePage"
    />
    
    <!-- Theme Toggle Floating Button (mobile) -->
    <button
      v-if="!isAppLoading"
      @click="toggleTheme"
      class="fixed bottom-24 right-4 md:hidden z-50 w-12 h-12 rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
      aria-label="Toggle theme"
    >
      <svg v-if="activeTheme === 'dark'" class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"/>
      </svg>
      <svg v-else class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, computed, markRaw, onMounted } from 'vue'
import { useThemeStore } from './stores/theme'
import Sidebar from './components/Sidebar.vue'
import Header from './components/Header.vue'
import LoadingOverlay from './components/LoadingOverlay.vue'

// Import semua halaman
import HomePage from './views/Home.vue'
import SkilsPage from './views/Skils.vue'
import PortfolioPage from './views/Portfolio.vue'
import ExperiencePage from './views/Experience.vue'
import ContactPage from './views/Contact.vue'

// Setup theme store
const themeStore = useThemeStore()
const { themeClass, activeTheme, toggleTheme, initTheme } = themeStore

// State untuk loading global
const isAppLoading = ref(true)

// State untuk routing tanpa Vue Router
const activePage = ref('home')
const STORAGE_KEY = 'portfolio_preferred_page' // Untuk preferensi pengguna
const SESSION_KEY = 'portfolio_current_session_page' // Untuk sesi berpindah halaman

// Mendapatkan halaman awal
const getInitialPage = () => {
  // 1. Cek apakah ini refresh (ada session storage)
  const sessionPage = sessionStorage.getItem(SESSION_KEY)
  
  // 2. Jika ada session page (berarti refresh), gunakan itu
  if (sessionPage) {
    return sessionPage
  }
  
  // 3. Jika tidak ada session (pertama kali buka), cek preferensi pengguna
  const preferredPage = localStorage.getItem(STORAGE_KEY)
  const availablePages = ['home', 'skils', 'portfolio', 'experience', 'contact'] 
  
  // 4. Jika ada preferensi dan valid, gunakan preferensi
  if (preferredPage && availablePages.includes(preferredPage)) {
    return preferredPage
  }
  
  // 5. Default ke home
  return 'home'
}

// Menyimpan preferensi halaman (saat user memilih halaman)
const savePreferredPage = (pageName) => {
  localStorage.setItem(STORAGE_KEY, pageName)
}

// Menyimpan halaman sesi (saat berpindah halaman)
const saveSessionPage = (pageName) => {
  sessionStorage.setItem(SESSION_KEY, pageName)
}

// Menghapus halaman sesi (saat aplikasi baru dibuka)
const clearSessionPage = () => {
  sessionStorage.removeItem(SESSION_KEY)
}

// Inisialisasi theme dan halaman
onMounted(() => {
  initTheme()
  
  // Hapus session page jika ini adalah pembukaan baru
  // Cek apakah ada flag bahwa aplikasi baru dibuka
  const isNewSession = !sessionStorage.getItem('app_initialized')
  
  if (isNewSession) {
    // Tandai bahwa aplikasi sudah diinisialisasi dalam sesi ini
    sessionStorage.setItem('app_initialized', 'true')
    // Hapus halaman sesi sebelumnya
    clearSessionPage()
  }
  
  activePage.value = getInitialPage()
  
  // Simulasi loading untuk pertama kali
  setTimeout(() => {
    isAppLoading.value = false
  }, 1500)
})

// Mapping komponen halaman
const pageComponents = {
  home: markRaw(HomePage),
  skils: markRaw(SkilsPage),
  portfolio: markRaw(PortfolioPage),
  experience: markRaw(ExperiencePage),
  contact: markRaw(ContactPage)
}

// Komponen saat ini berdasarkan halaman aktif
const currentComponent = computed(() => {
  return pageComponents[activePage.value] || pageComponents.home
})

// Fungsi untuk mengganti halaman
const changePage = (pageName) => {
  console.log(`Changing page to: ${pageName}`)
  activePage.value = pageName
  
  // Simpan sebagai preferensi pengguna (untuk pembukaan berikutnya)
  savePreferredPage(pageName)
  
  // Simpan juga untuk sesi (untuk refresh)
  saveSessionPage(pageName)
  
  // Scroll ke atas saat ganti halaman
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Menyediakan fungsi changePage ke komponen anak melalui provide
import { provide } from 'vue'
provide('changePage', changePage)
</script>

<style>
/* CSS Variables untuk tema */
:root {
  --color-bg-primary: #0f172a;
  --color-bg-secondary: #1e293b;
  --color-text-primary: #f1f5f9;
  --color-text-secondary: #cbd5e1;
  --color-border: #334155;
  --color-accent-cyan: #22d3ee;
  --color-accent-purple: #a855f7;
  --color-accent-pink: #ec4899;
  --color-shadow: rgba(0, 0, 0, 0.3);
}

/* Global styles dengan CSS Variables */
#app {
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  transition: background-color 0.3s ease, color 0.3s ease;
}

/* Custom scrollbar dengan CSS Variables */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, var(--color-accent-cyan), var(--color-accent-purple));
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #06b6d4, #9333ea);
}

/* Utility classes dengan CSS Variables */
.bg-bg-primary {
  background-color: var(--color-bg-primary);
}

.bg-bg-secondary {
  background-color: var(--color-bg-secondary);
}

.text-text-primary {
  color: var(--color-text-primary);
}

.text-text-secondary {
  color: var(--color-text-secondary);
}

.border-border {
  border-color: var(--color-border);
}

.text-accent-cyan {
  color: var(--color-accent-cyan);
}

.text-accent-purple {
  color: var(--color-accent-purple);
}

.bg-accent-cyan {
  background-color: var(--color-accent-cyan);
}

.bg-accent-purple {
  background-color: var(--color-accent-purple);
}

/* Smooth transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Page transition */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>