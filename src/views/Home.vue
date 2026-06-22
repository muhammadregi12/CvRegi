<template>
  <section 
    :class="[
      'min-h-screen flex items-center justify-center px-4 py-8 pt-16 md:pt-20',
      activeTheme === 'dark' 
        ? 'bg-gradient-to-br from-black via-neutral-900 to-black' 
        : 'bg-gradient-to-br from-blue-50 via-gray-50 to-purple-50'
    ]"
  >
    <!-- Background Elements -->
    <div 
      :class="[
        'absolute top-5 left-5 w-40 h-40 md:w-50 md:h-50 rounded-full blur-2xl',
        activeTheme === 'dark' 
          ? 'bg-cyan-500/10' 
          : 'bg-cyan-400/20'
      ]"
    ></div>
    <div 
      :class="[
        'absolute bottom-5 right-5 w-40 h-40 md:w-50 md:h-50 rounded-full blur-2xl',
        activeTheme === 'dark' 
          ? 'bg-purple-500/10' 
          : 'bg-purple-400/20'
      ]"
    ></div>
    
    <!-- Floating particles - kurangi jumlah di mobile -->
    <div
      v-for="i in (isMobile ? 8 : 15)"
      :key="`particle-${i}`"
      class="absolute rounded-full"
      :class="[
        i % 3 === 0 ? (activeTheme === 'dark' ? 'bg-cyan-500/20' : 'bg-cyan-400/30') :
        i % 3 === 1 ? (activeTheme === 'dark' ? 'bg-purple-500/20' : 'bg-purple-400/30') :
        (activeTheme === 'dark' ? 'bg-pink-500/20' : 'bg-pink-400/30'),
        `particle-${i % 5}`
      ]"
      :style="{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        width: `${Math.random() * (isMobile ? 4 : 6) + 2}px`,
        height: `${Math.random() * (isMobile ? 4 : 6) + 2}px`,
        animationDelay: `${i * 0.2}s`
      }"
    ></div>

    <!-- Main Container dengan padding aman untuk mobile -->
    <div 
      :class="[
        'relative w-full max-w-4xl lg:max-w-6xl rounded-2xl lg:rounded-3xl backdrop-blur-sm border shadow-2xl lg:shadow-3xl p-4 md:p-6 lg:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-8 z-10 my-8 md:my-0',
        activeTheme === 'dark' 
          ? 'bg-gradient-to-br from-slate-900/90 to-slate-900/90 border-white/5' 
          : 'bg-gradient-to-br from-white/90 to-gray-100/90 border-gray-200/50'
      ]"
    >
      
      <!-- Animated border effect -->
      <div 
        :class="[
          'absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-xl lg:rounded-2xl blur-sm',
          activeTheme === 'dark' 
            ? 'opacity-15 lg:opacity-20' 
            : 'opacity-10 lg:opacity-15'
        ]"
      ></div>
      
      <!-- Image - lebih kecil di mobile -->
      <div class="flex justify-center relative z-20 w-full md:w-auto">
        <div class="relative">
          <!-- Outer glow ring -->
          <div 
            :class="[
              'absolute -inset-2 md:-inset-3 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-xl lg:rounded-2xl blur-lg',
              activeTheme === 'dark' 
                ? 'lg:from-cyan-500/30 lg:via-purple-500/30 lg:to-pink-500/30' 
                : 'lg:from-cyan-400/20 lg:via-purple-400/20 lg:to-pink-400/20'
            ]"
          ></div>
          
          <!-- Image container with hover effect -->
          <div class="relative group cursor-pointer">
            <!-- Image shadow effect -->
            <div 
              :class="[
                'absolute inset-0 bg-gradient-to-r rounded-lg lg:rounded-xl blur-md lg:blur-lg group-hover:blur-xl transition-all duration-500',
                activeTheme === 'dark' 
                  ? 'from-cyan-500/10 to-purple-500/10 lg:from-cyan-500/20 lg:to-purple-500/20' 
                  : 'from-cyan-400/5 to-purple-400/5 lg:from-cyan-400/10 lg:to-purple-400/10'
              ]"
            ></div>
            
            <!-- Main image - ukuran responsive -->
            <img
              src="/src/assets/images/profile/regi1.jpeg"
              :class="[
                'relative w-48 h-64 sm:w-56 sm:h-72 md:w-60 md:h-80 object-cover rounded-lg lg:rounded-xl border shadow-lg lg:shadow-xl group-hover:scale-102 transition-all duration-300 z-10',
                activeTheme === 'dark' 
                  ? 'border-white/10 group-hover:border-cyan-400/30' 
                  : 'border-gray-300 group-hover:border-cyan-500/40'
              ]"
              alt="Profile Photo"
            />
            
            <!-- Hover overlay -->
            <div 
              :class="[
                'absolute inset-0 bg-gradient-to-t to-transparent rounded-lg lg:rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20',
                activeTheme === 'dark' 
                  ? 'from-purple-600/10 lg:from-purple-600/20' 
                  : 'from-purple-500/5 lg:from-purple-500/10'
              ]"
            ></div>
          </div>
          
          <!-- Floating badge - position adjust untuk mobile -->
          <!-- <div 
            :class="[
              'absolute -bottom-2 right-2 md:right-4 bg-gradient-to-r text-white px-2 md:px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-float-slow z-30',
              activeTheme === 'dark' 
                ? 'from-cyan-500 to-purple-500' 
                : 'from-cyan-400 to-purple-500'
            ]"
          >
            Engineering
          </div> -->
        </div>
      </div>

      <!-- Content dengan spacing yang aman -->
      <div class="text-center md:text-left relative z-20 flex-1 w-full">
        <!-- Greeting text -->
        <div class="overflow-hidden mb-2">
          <p 
            :class="[
              'text-sm md:text-base font-medium animate-slide-up',
              activeTheme === 'dark' ? 'text-slate-300' : 'text-gray-600'
            ]"
            style="animation-delay: 0.1s;"
          >
            <span class="inline-block mr-2">👋</span>Halo, saya
          </p>
        </div>

        <!-- Name - font size lebih kecil di mobile -->
        <div class="overflow-hidden mb-1">
          <h1 
            :class="[
              'text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight animate-slide-up',
              activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
            ]"
            style="animation-delay: 0.2s;"
          >
            MUHAMMAD
            <span class="text-gradient ml-1 sm:ml-2">REGI</span>
          </h1>
        </div>

        <!-- Animated divider -->
        <div 
          class="w-12 md:w-16 h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 my-3 md:my-4 mx-auto md:mx-0 rounded-full animate-expand" 
          style="animation-delay: 0.3s;"
        ></div>

        <!-- Title -->
        <div class="overflow-hidden mb-4 md:mb-6">
          <h2 
            class="text-lg sm:text-xl md:text-2xl font-semibold animate-slide-up" 
            style="animation-delay: 0.4s;"
          >
            <span class="text-gradient-2">Software Engineering</span>
          </h2>
        </div>

        <!-- Short description -->
        <div class="overflow-hidden mb-4 md:mb-6">
          <p 
            :class="[
              'text-xs sm:text-sm leading-relaxed animate-slide-up',
              activeTheme === 'dark' ? 'text-slate-300' : 'text-gray-600'
            ]"
            style="animation-delay: 0.5s;"
          >
            Junior Software Engineering yang berfokus pada pengembangan web dan mobile dengan bahasa pemrograman modern.
            Berpengalaman membangun fitur frontend, integrasi backend, serta menjaga kualitas dan performa aplikasi.
          </p>
        </div>

        <!-- Skills tags - compact
        <div 
          :class="[
            'flex flex-wrap gap-1.5 md:gap-2 mb-4 md:mb-6 justify-center md:justify-start animate-fade-in',
            activeTheme === 'dark' ? 'skill-tag-dark' : 'skill-tag-light'
          ]"
          style="animation-delay: 0.6s;"
        >
          <span class="skill-tag text-xs">Vue.js</span>
          <span class="skill-tag text-xs">React</span>
          <span class="skill-tag text-xs">Tailwind</span>
          <span class="skill-tag text-xs">JavaScript</span>
          <span class="skill-tag text-xs">TypeScript</span>
          <span class="skill-tag text-xs">UI/UX</span>
        </div> -->

        <!-- Buttons - lebih compact di mobile -->
        <div class="flex flex-wrap gap-2 md:gap-3 justify-center md:justify-start animate-fade-in" style="animation-delay: 0.7s;">
          <!-- Tombol Hubungi - Menggunakan inject untuk mendapatkan changePage -->
          <button 
            @click="goToContact"
            :class="[
              'btn-primary group px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm',
              activeTheme === 'dark' ? 'btn-primary-dark' : 'btn-primary-light'
            ]"
          >
            <span class="flex items-center justify-center gap-1 md:gap-2">
              <span>📞 Kontak Saya</span>
            </span>
          </button>

          <button 
            @click="goToProfile"
            :class="[
              'btn-outline group px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm',
              activeTheme === 'dark' ? 'btn-outline-dark' : 'btn-outline-light'
            ]"
          >
            <span class="flex items-center justify-center gap-1 md:gap-2">
              <span>💻 Skills</span>
            </span>
          </button>
          
          <button 
            @click="goToPortfolio"
            :class="[
              'btn-secondary group px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm',
              activeTheme === 'dark' ? 'btn-secondary-dark' : 'btn-secondary-light'
            ]"
          >
            <span class="flex items-center justify-center gap-1 md:gap-2">
              <span>💼 Portfolio</span>
            </span>
          </button>
        </div>
        
        <!-- Social links - compact -->
        <div class="flex gap-2 md:gap-3 mt-4 md:mt-6 justify-center md:justify-start animate-fade-in" style="animation-delay: 0.8s;">
          <a 
            href="https://github.com/muhammadregi12" 
            :class="[
              'social-icon w-8 h-8 md:w-9 md:h-9',
              activeTheme === 'dark' ? 'social-icon-dark' : 'social-icon-light'
            ]"
            aria-label="GitHub"
          >
            <svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
          <a 
            href="https://www.linkedin.com/in/muhammad-regi-b45bb62a0?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank"
            :class="[
              'social-icon w-8 h-8 md:w-9 md:h-9',
              activeTheme === 'dark' ? 'social-icon-dark' : 'social-icon-light'
            ]"
            aria-label="LinkedIn"
          >
            <svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
          <a 
            href="https://www.instagram.com/giegi_t?igsh=eWp5dXZvaWdva3hl" target="_blank"
            :class="[
              'social-icon w-8 h-8 md:w-9 md:h-9',
              activeTheme === 'dark' ? 'social-icon-dark' : 'social-icon-light'
            ]"
            aria-label="Instagram"
          >
            <svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          <a 
            href="mailto:regiworkofficial@gmail.com" target="_blank"
            :class="[
              'social-icon w-8 h-8 md:w-9 md:h-9',
              activeTheme === 'dark' ? 'social-icon-dark' : 'social-icon-light'
            ]"
            aria-label="Email"
          >
            <svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>


<script>
import { ref, onMounted, onUnmounted, computed, inject } from 'vue'
import { useThemeStore } from '../stores/theme'

export default {
  name: 'HomePage',
  
  setup() {
    const isMobile = ref(false)
    const themeStore = useThemeStore()
    
    // Inject fungsi changePage dari App.vue
    const changePage = inject('changePage')
    
    const checkMobile = () => {
      isMobile.value = window.innerWidth < 768
    }
    
    const activeTheme = computed(() => themeStore.activeTheme)
    
    // Fungsi untuk navigasi
    const goToContact = () => {
      console.log('Navigating to contact page')
      if (changePage) {
        changePage('contact')
      }
    }
    
    const goToProfile = () => {
      console.log('Navigating to profile/skills page')
      if (changePage) {
        changePage('skils')
      }
    }
    
    const goToPortfolio = () => {
      console.log('Navigating to portfolio page')
      if (changePage) {
        changePage('portfolio')
      }
    }
    
    onMounted(() => {
      checkMobile()
      window.addEventListener('resize', checkMobile)
      themeStore.initTheme()
    })
    
    onUnmounted(() => {
      window.removeEventListener('resize', checkMobile)
    })
    
    return {
      isMobile,
      activeTheme,
      goToContact,
      goToProfile,
      goToPortfolio
    }
  }
}
</script>

<style scoped>
/* Animations */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes float-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes expand {
  from {
    width: 0;
    opacity: 0;
  }
  to {
    width: 4rem;
    opacity: 1;
  }
}

@keyframes particle-float-1 {
  0%, 100% { transform: translateY(0) translateX(0); }
  33% { transform: translateY(-15px) translateX(10px); }
  66% { transform: translateY(10px) translateX(-5px); }
}

@keyframes particle-float-2 {
  0%, 100% { transform: translateY(0) translateX(0); }
  33% { transform: translateY(-10px) translateX(-8px); }
  66% { transform: translateY(15px) translateX(5px); }
}

@keyframes particle-float-3 {
  0%, 100% { transform: translateY(0) translateX(0); }
  33% { transform: translateY(-12px) translateX(3px); }
  66% { transform: translateY(8px) translateX(-10px); }
}

/* Particle animations */
.particle-0 {
  animation: particle-float-1 12s ease-in-out infinite;
}
.particle-1 {
  animation: particle-float-2 16s ease-in-out infinite;
  animation-delay: 1s;
}
.particle-2 {
  animation: particle-float-3 14s ease-in-out infinite;
  animation-delay: 2s;
}
.particle-3 {
  animation: particle-float-1 18s ease-in-out infinite;
  animation-delay: 3s;
}
.particle-4 {
  animation: particle-float-2 13s ease-in-out infinite;
  animation-delay: 4s;
}

/* Animation classes */
.animate-float-slow {
  animation: float-slow 6s ease-in-out infinite;
}

.animate-slide-up {
  animation: slide-up 0.6s ease forwards;
  opacity: 0;
}

.animate-fade-in {
  animation: fade-in 0.8s ease forwards;
  opacity: 0;
}

.animate-expand {
  animation: expand 0.8s ease forwards;
  opacity: 0;
}

/* Text gradients - menggunakan CSS variables dari theme store */
.text-gradient {
  background: linear-gradient(90deg, 
    var(--color-accent-cyan), 
    var(--color-accent-purple), 
    var(--color-accent-pink)
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradient-shift 3s linear infinite;
}

.text-gradient-2 {
  background: linear-gradient(90deg, 
    var(--color-accent-cyan), 
    var(--color-accent-purple)
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@keyframes gradient-shift {
  0% { background-position: 0% center; }
  100% { background-position: 200% center; }
}

/* Button styles responsive */
.btn-primary {
  position: relative;
  color: white;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  overflow: hidden;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  min-width: 100px;
}

.btn-primary-dark {
  background: linear-gradient(90deg, #22d3ee, #a855f7);
  box-shadow: 0 4px 12px rgba(34, 211, 238, 0.2);
}

.btn-primary-light {
  background: linear-gradient(90deg, #0891b2, #7c3aed);
  box-shadow: 0 4px 12px rgba(8, 145, 178, 0.2);
}

.btn-primary:hover {
  transform: translateY(-2px);
}

.btn-primary-dark:hover {
  box-shadow: 0 6px 18px rgba(34, 211, 238, 0.3);
}

.btn-primary-light:hover {
  box-shadow: 0 6px 18px rgba(8, 145, 178, 0.3);
}

.btn-outline {
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  transition: all 0.3s ease;
  cursor: pointer;
  min-width: 90px;
}

.btn-outline-dark {
  background: transparent;
  color: #cbd5e1;
  border: 1px solid rgba(168, 85, 247, 0.3);
}

.btn-outline-light {
  background: transparent;
  color: #64748b;
  border: 1px solid rgba(124, 58, 237, 0.3);
}

.btn-outline:hover {
  transform: translateY(-2px);
}

.btn-outline-dark:hover {
  background: rgba(168, 85, 247, 0.1);
  border-color: #a855f7;
  color: white;
}

.btn-outline-light:hover {
  background: rgba(124, 58, 237, 0.1);
  border-color: #7c3aed;
  color: #1e293b;
}

.btn-secondary {
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  min-width: 90px;
}

.btn-secondary-dark {
  background: linear-gradient(90deg, #475569, #334155);
  color: white;
}

.btn-secondary-light {
  background: linear-gradient(90deg, #f1f5f9, #e2e8f0);
  color: #475569;
}

.btn-secondary:hover {
  transform: translateY(-2px);
}

.btn-secondary-dark:hover {
  background: linear-gradient(90deg, #334155, #475569);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.btn-secondary-light:hover {
  background: linear-gradient(90deg, #e2e8f0, #f1f5f9);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* Skill tags responsive */
.skill-tag {
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  transition: all 0.2s ease;
}

.skill-tag-dark {
  background: var(--color-skill-bg);
  color: var(--color-skill-text);
  border: 1px solid var(--color-skill-border);
}

.skill-tag-light {
  background: rgba(168, 85, 247, 0.05);
  color: #7c3aed;
  border: 1px solid rgba(124, 58, 237, 0.2);
}

@media (min-width: 640px) {
  .skill-tag {
    padding: 0.25rem 0.75rem;
  }
}

.skill-tag:hover {
  transform: translateY(-1px);
}

.skill-tag-dark:hover {
  background: rgba(168, 85, 247, 0.15);
  border-color: #a855f7;
}

.skill-tag-light:hover {
  background: rgba(124, 58, 237, 0.1);
  border-color: #7c3aed;
}

/* Social icons responsive */
.social-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.social-icon-dark {
  background: var(--color-social-bg);
  color: #94a3b8;
}

.social-icon-light {
  background: rgba(0, 0, 0, 0.02);
  color: #64748b;
}

@media (min-width: 768px) {
  .social-icon {
    width: 36px;
    height: 36px;
  }
}

.social-icon:hover {
  transform: translateY(-2px) scale(1.1);
}

.social-icon-dark:hover {
  background: var(--color-social-hover);
  color: var(--color-accent-cyan);
}

.social-icon-light:hover {
  background: linear-gradient(135deg, rgba(8, 145, 178, 0.1), rgba(124, 58, 237, 0.1));
  color: #0891b2;
}

/* Hover effect for image */
.group:hover .group-hover\:scale-102 {
  transform: scale(1.02);
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .animate-expand {
    animation: expand 0.8s ease forwards;
    opacity: 0;
    width: 3rem !important;
  }
}

@media (max-width: 768px) {
  /* Pastikan konten tidak tertutup oleh bottom navigation */
  section {
    padding-bottom: 100px !important;
  }
  
  /* Kurangi efek blur di mobile untuk performa */
  .backdrop-blur-sm {
    backdrop-filter: blur(4px);
  }
}
</style>