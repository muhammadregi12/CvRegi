<template>
  <section 
    ref="portfolioSection"
    :class="[
      'min-h-screen flex items-center justify-center px-4 pt-16 pb-10 md:pt-25 md:pb-5 overflow-hidden',
      activeTheme === 'dark' 
        ? 'bg-gradient-to-br from-black via-neutral-900 to-black' 
        : 'bg-gradient-to-br from-blue-50 via-gray-50 to-purple-50'
    ]"
  >
    <!-- Background Elements - Mobile Optimization -->
    <div 
      :class="[
        'absolute top-2 left-2 w-24 h-24 md:w-50 md:h-50 rounded-full blur-xl',
        activeTheme === 'dark' 
          ? 'bg-cyan-500/10' 
          : 'bg-cyan-400/20'
      ]"
    ></div>
    <div 
      :class="[
        'absolute bottom-2 right-2 w-24 h-24 md:w-50 md:h-50 rounded-full blur-xl',
        activeTheme === 'dark' 
          ? 'bg-purple-500/10' 
          : 'bg-purple-400/20'
      ]"
      style="animation-delay: 1s;"
    ></div>
    
    <!-- Floating particles animation - Reduced on mobile -->
    <div class="absolute inset-0 overflow-hidden">
      <div v-for="i in 15" :key="i" 
           :class="[
             'absolute rounded-full hidden sm:block',
             activeTheme === 'dark' 
               ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20'
               : 'bg-gradient-to-r from-cyan-400/30 to-purple-400/30'
           ]"
           :style="{
             width: `${Math.random() * 8 + 3}px`,
             height: `${Math.random() * 8 + 3}px`,
             left: `${Math.random() * 100}%`,
             top: `${Math.random() * 100}%`,
             animation: `float ${Math.random() * 10 + 10}s linear infinite`,
             animationDelay: `${Math.random() * 5}s`
           }">
      </div>
    </div>

    <!-- Glow Effects - Smaller on mobile -->
    <div 
      :class="[
        'absolute top-1/4 left-1/4 w-48 h-48 md:w-96 md:h-96 rounded-full blur-xl md:blur-3xl',
        activeTheme === 'dark' 
          ? 'bg-purple-500/5' 
          : 'bg-purple-400/10'
      ]"
    ></div>
    <div 
      :class="[
        'absolute bottom-1/4 right-1/4 w-48 h-48 md:w-96 md:h-96 rounded-full blur-xl md:blur-3xl',
        activeTheme === 'dark' 
          ? 'bg-cyan-500/5' 
          : 'bg-cyan-400/10'
      ]"
      style="animation-delay: 2s;"
    ></div>

    <!-- Main Content Container -->
    <div 
      ref="contentContainer"
      :class="[
        'relative w-full max-w-6xl mx-auto rounded-xl md:rounded-3xl backdrop-blur-sm border shadow-lg md:shadow-3xl p-4 md:p-10 z-10 transform transition-all duration-1000',
        activeTheme === 'dark' 
          ? 'bg-gradient-to-br from-slate-900/90 to-slate-900/90 border-white/5' 
          : 'bg-gradient-to-br from-white/90 to-gray-50/90 border-gray-200/50',
        {'opacity-100 translate-y-0': contentVisible, 'opacity-0 translate-y-10': !contentVisible}
      ]"
    >
      
      <!-- Animated border effect -->
      <div 
        :class="[
          'absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-lg md:rounded-xl lg:rounded-2xl blur-xs md:blur-sm',
          activeTheme === 'dark' 
            ? 'opacity-10 md:opacity-15 lg:opacity-20' 
            : 'opacity-5 md:opacity-10 lg:opacity-15'
        ]"
      ></div>
      
      <!-- Header Section -->
      <PortfolioHeader
        :active-theme="activeTheme"
        :filters="filters"
        :active-filter="activeFilter"
        :header-visible="headerVisible"
        :filters-visible="filtersVisible"
        @set-active-filter="setActiveFilter"
      />
      
      <!-- Projects Grid - Mobile Optimized -->
      <ProjectGrid
        :projects="filteredProjects"
        :active-theme="activeTheme"
        :projects-visible="projectsVisible"
        :empty-state-visible="emptyStateVisible"
      />
      
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import { useThemeStore } from '../stores/theme'
import PortfolioHeader from './portfolio/PortfolioHeader.vue'
import ProjectGrid from './portfolio/ProjectGrid.vue'
import { filters, projects } from './portfolio/portfolioData'

export default {
  name: 'PortfolioPage',
  components: {
    PortfolioHeader,
    ProjectGrid,
  },
  
  setup() {
    const themeStore = useThemeStore()
    const activeTheme = computed(() => themeStore.activeTheme)
    
    return {
      activeTheme
    }
  },
  
  data() {
    return {
      activeFilter: 'all',
      contentVisible: false,
      headerVisible: false,
      filtersVisible: false,
      projectsVisible: false,
      emptyStateVisible: false,
      indicatorVisible: false,
      observer: null,
      filters,
      projects,
    }
  },
  computed: {
    filteredProjects() {
      if (this.activeFilter === 'all') {
        return this.projects
      }
      return this.projects.filter(project => project.category === this.activeFilter)
    }
  },
  methods: {

    setActiveFilter(filterId) {
      this.activeFilter = filterId
      this.animateFilterChange()
    },
    animateFilterChange() {
      this.projectsVisible = false
      this.emptyStateVisible = false
      
      setTimeout(() => {
        this.projectsVisible = true
        if (this.filteredProjects.length === 0) {
          this.emptyStateVisible = true
        }
      }, 300)
    },
    initAnimations() {
      setTimeout(() => {
        this.contentVisible = true
        
        setTimeout(() => {
          this.headerVisible = true
          
          setTimeout(() => {
            this.filtersVisible = true
            
            setTimeout(() => {
              this.projectsVisible = true
              this.indicatorVisible = true
              
              if (this.filteredProjects.length === 0) {
                this.emptyStateVisible = true
              }
            }, 300)
          }, 200)
        }, 200)
      }, 100)
    },
    setupIntersectionObserver() {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (!this.contentVisible) {
                this.initAnimations()
              }
            }
          })
        },
        {
          threshold: 0.1,
          rootMargin: '50px'
        }
      )
      
      if (this.$refs.portfolioSection) {
        this.observer.observe(this.$refs.portfolioSection)
      }
    }
  },
  mounted() {
    this.setupIntersectionObserver()
    this.initAnimations()
  },
  beforeUnmount() {
    if (this.observer) {
      this.observer.disconnect()
    }
  }
}
</script>

<style>
@keyframes float {
  0%, 100% {
    transform: translateY(0) translateX(0);
    opacity: 0.3;
  }
  25% {
    transform: translateY(-20px) translateX(10px);
    opacity: 0.5;
  }
  50% {
    transform: translateY(10px) translateX(-10px);
    opacity: 0.3;
  }
  75% {
    transform: translateY(-10px) translateX(-20px);
    opacity: 0.5;
  }
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 0.05;
    transform: scale(1);
  }
  50% {
    opacity: 0.1;
    transform: scale(1.05);
  }
}

@keyframes gradient {
  0%, 100% {
    opacity: 0.15;
  }
  50% {
    opacity: 0.25;
  }
}

@keyframes gradient-text {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-pulse-slow {
  animation: pulse-slow 4s ease-in-out infinite;
}

.animate-gradient {
  animation: gradient 3s ease-in-out infinite;
}

.animate-gradient-text {
  background-size: 200% 200%;
  animation: gradient-text 3s ease infinite;
}

/* Line clamp utilities */
.line-clamp-1 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  /* -webkit-line-clamp: 1; */
}

.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  /* -webkit-line-clamp: 2; */
}

.line-clamp-3 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  /* -webkit-line-clamp: 3; */
}

/* Custom transition delays */
.delay-300 {
  animation-delay: 300ms;
}

.project-card {
  opacity: 0;
  animation: fade-in-up 0.8s ease-out forwards;
}

.project-card:nth-child(1) { animation-delay: 100ms; }
.project-card:nth-child(2) { animation-delay: 200ms; }
.project-card:nth-child(3) { animation-delay: 300ms; }
.project-card:nth-child(4) { animation-delay: 400ms; }
.project-card:nth-child(5) { animation-delay: 500ms; }
.project-card:nth-child(6) { animation-delay: 600ms; }
.project-card:nth-child(7) { animation-delay: 700ms; }
.project-card:nth-child(8) { animation-delay: 800ms; }
.project-card:nth-child(9) { animation-delay: 900ms; }

/* Responsive shadows */
.dark .shadow-3xl {
  box-shadow: 
    0 25px 50px -12px rgba(0, 0, 0, 0.5),
    0 0 60px rgba(6, 182, 212, 0.1),
    0 0 40px rgba(168, 85, 247, 0.1);
}

.light .shadow-3xl {
  box-shadow: 
    0 25px 50px -12px rgba(0, 0, 0, 0.1),
    0 0 60px rgba(6, 182, 212, 0.1),
    0 0 40px rgba(168, 85, 247, 0.1);
}

.dark .shadow-lg {
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
}

.light .shadow-lg {
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Performance optimizations */
img {
  will-change: transform;
}

.project-card {
  will-change: transform, opacity;
}

/* Mobile touch optimizations */
@media (max-width: 768px) {
  .project-card {
    animation-delay: 0ms !important;
    margin-bottom: 1rem;
  }
  
  /* Reduce animation complexity on mobile */
  .animate-gradient-text,
  .animate-pulse-slow {
    animation: none;
  }
  
  /* Optimize for touch */
  button, a {
    -webkit-tap-highlight-color: transparent;
  }
  
  /* Improve touch targets */
  button {
    min-height: 44px;
  }
  
  a {
    min-height: 48px;
  }
  
  /* Hide decorative elements on very small screens */
  @media (max-width: 480px) {
    .absolute > div:not(.z-10) {
      display: none;
    }
    
    .text-center h1 {
      font-size: 1.5rem;
    }
    
    .project-card .h-48 {
      height: 200px;
    }
  }
}

/* Very small mobile adjustments */
@media (max-width: 360px) {
  .px-4 {
    padding-left: 1rem;
    padding-right: 1rem;
  }
  
  .gap-2 {
    gap: 0.5rem;
  }
  
  .text-xs {
    font-size: 0.7rem;
  }
  
  .project-card {
    padding: 0.75rem;
  }
}

/* Prevent text overflow */
.whitespace-nowrap {
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Smooth transitions for mobile */
@media (hover: none) {
  .group-hover\:scale-110,
  .hover\:scale-105,
  .group-hover\:scale-105 {
    transform: none !important;
  }
  
  .group-hover\:opacity-100,
  .hover\:opacity-100 {
    opacity: 0 !important;
  }
}

/* Active state for mobile touch */
.active\:scale-95:active {
  transform: scale(0.95);
}

.active\:scale-\[0\.99\]:active {
  transform: scale(0.99);
}

/* Optimize animations for mobile */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Improve scroll performance */
* {
  backface-visibility: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Responsive font sizes */
@media (min-width: 1536px) {
  .text-5xl {
    font-size: 3.5rem;
  }
}

/* Better spacing for tablets */
@media (min-width: 768px) and (max-width: 1024px) {
  .grid {
    gap: 1.5rem;
  }
  
  .p-6 {
    padding: 1.5rem;
  }
  
  .text-xl {
    font-size: 1.25rem;
  }
  
  .text-lg {
    font-size: 1.125rem;
  }
}
</style>