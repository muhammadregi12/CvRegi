<template>
  <section 
    :class="[
      'min-h-screen flex items-center justify-center px-4 pt-16 pb-20 md:pt-25 md:pb-5',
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
    
    <!-- Floating particles animation -->
    <div class="absolute inset-0 overflow-hidden">
      <div v-for="i in 30" :key="i" 
           :class="[
             'absolute rounded-full',
             activeTheme === 'dark' 
               ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20'
               : 'bg-gradient-to-r from-cyan-400/30 to-purple-400/30'
           ]"
           :style="{
             width: `${Math.random() * 10 + 5}px`,
             height: `${Math.random() * 10 + 5}px`,
             left: `${Math.random() * 100}%`,
             top: `${Math.random() * 100}%`,
             animation: `float ${Math.random() * 10 + 10}s linear infinite`,
             animationDelay: `${Math.random() * 5}s`
           }">
      </div>
    </div>

    <!-- Glowing orb animation -->
    <div 
      :class="[
        'absolute top-1/4 right-1/4 w-72 h-72 rounded-full blur-3xl animate-pulse-slow',
        activeTheme === 'dark' 
          ? 'bg-purple-500/5' 
          : 'bg-purple-400/10'
      ]"
    ></div>
    <div 
      :class="[
        'absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl animate-pulse-slow',
        activeTheme === 'dark' 
          ? 'bg-cyan-500/5' 
          : 'bg-cyan-400/10'
      ]"
      style="animation-delay: 1s;"
    ></div>

    <div 
      :class="[
        'relative w-full max-w-6xl rounded-3xl backdrop-blur-sm border shadow-3xl p-6 md:p-10 flex flex-col gap-10 z-10',
        activeTheme === 'dark' 
          ? 'bg-gradient-to-br from-slate-900/90 to-slate-900/90 border-white/5' 
          : 'bg-gradient-to-br from-white/90 to-gray-50/90 border-gray-200/50'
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
      
      <!-- Header Section -->
      <div class="text-center mb-2 z-20">
        <h1 
          :class="[
            'text-2xl md:text-5xl font-bold leading-normal mb-4 bg-clip-text text-transparent',
            activeTheme === 'dark' 
              ? 'bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400' 
              : 'bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600'
          ]"
        >
          Skill & Teknologi
        </h1>

        <p 
          :class="[
            'max-w-2xl mx-auto mb-8',
            activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          ]"
        >
          Berikut adalah keterampilan dan teknologi yang saya kuasai dalam pengembangan perangkat lunak. Klik kategori untuk melihat spesialisasi tertentu.
        </p>
        
        <!-- Filter Buttons -->
        <div class="flex flex-wrap justify-center gap-3 md:gap-4 mb-8">
          <button 
            v-for="category in categories" 
            :key="category.id"
            @click="setActiveCategory(category.id)"
            :class="[
              'px-4 md:px-6 py-2 md:py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 relative overflow-hidden group',
              activeCategory === category.id 
                ? activeTheme === 'dark'
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/25' 
                  : 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/30'
                : activeTheme === 'dark'
                  ? 'bg-gray-800/50 text-gray-300 hover:bg-gray-800/80 border border-white/5'
                  : 'bg-white/70 text-gray-700 hover:bg-white border border-gray-200 shadow-sm'
            ]"
          >
            <!-- Button shine effect -->
            <div 
              :class="[
                'absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000',
                activeTheme === 'dark' ? 'via-white/10' : 'via-gray-200/50'
              ]"
            ></div>
            <span class="flex items-center gap-2 relative z-10">
              <span class="text-lg">  <font-awesome-icon :icon="['fas', category.icon]" class="text-base" /></span>
              {{ category.name }}
            </span>
          </button>
        </div>
      </div>
      
      <!-- Skills Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 z-20">
        
        <!-- Skill Card -->
        <div 
          v-for="skill in filteredSkills" 
          :key="skill.id"
          class="skill-card group relative"
          @mouseenter="hoveredSkill = skill.id"
          @mouseleave="hoveredSkill = null"
          :data-category="skill.category"
        >
          <!-- Card glow effect -->
          <div 
            :class="[
              'absolute -inset-1 bg-gradient-to-r rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500',
              activeTheme === 'dark'
                ? 'from-cyan-500/20 to-purple-500/20'
                : 'from-cyan-400/20 to-purple-400/20'
            ]"
          ></div>
          
          <!-- Card content -->
          <div 
            :class="[
              'relative backdrop-blur-sm border rounded-xl p-5 h-full flex flex-col transition-all duration-300 group-hover:scale-[1.02]',
              activeTheme === 'dark'
                ? 'bg-gray-900/90 border-white/10 group-hover:border-cyan-500/30'
                : 'bg-white/90 border-gray-200 group-hover:border-cyan-500/50'
            ]"
          >
            
            <!-- Skill Logo/Badge -->
            <div class="skill-logo mb-4 relative">
              <div 
                :class="[
                  'absolute inset-0 bg-gradient-to-br rounded-xl blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-300',
                  activeTheme === 'dark'
                    ? 'from-cyan-500/10 to-purple-500/10'
                    : 'from-cyan-400/10 to-purple-400/10'
                ]"
              ></div>
              <div 
                :class="[
                  'relative flex items-center justify-center w-16 h-16 mx-auto rounded-xl border transition-colors duration-300',
                  activeTheme === 'dark'
                    ? 'bg-gray-800/50 border-white/10 group-hover:border-cyan-500/30'
                    : 'bg-gray-100/50 border-gray-200 group-hover:border-cyan-500/50'
                ]"
              >
                <img
                  :src="skill.logo"
                  :alt="skill.name"
                  class="w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-110"
                  :class="{ 
                    'filter invert': skill.logoNeedsInvert && activeTheme === 'dark',
                    'filter grayscale': skill.logoNeedsInvert && activeTheme === 'light'
                  }"
                />
              </div>
            </div>
            
            <!-- Skill Title -->
            <h3 
              :class="[
                'text-xl font-bold mb-3 text-center transition-colors duration-300',
                activeTheme === 'dark'
                  ? 'text-white group-hover:text-cyan-300'
                  : 'text-gray-900 group-hover:text-cyan-600'
              ]"
            >
              {{ skill.name }}
            </h3>
            
            <!-- Skill Level Description -->
            <div class="mb-4">
              <span 
                class="inline-block px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide shadow-md"
                :class="[
                  activeTheme === 'dark' 
                    ? skill.levelClassDark 
                    : skill.levelClassLight
                ]"
              >
                {{ skill.levelText }}
              </span>
            </div>
            
            <!-- Skill Description -->
            <p 
              :class="[
                'text-sm text-center mb-4 flex-grow leading-relaxed',
                activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              ]"
            >
              {{ skill.description }}
            </p>
            
            <!-- Skill Category -->
            <div class="mt-auto pt-4" :class="activeTheme === 'dark' ? 'border-t border-white/10' : 'border-t border-gray-200'">
              <div class="flex items-center justify-center">
                <span 
                  class="text-xs font-medium px-3 py-1.5 rounded-md shadow"
                  :class="[
                    activeTheme === 'dark' 
                      ? skill.categoryClassDark 
                      : skill.categoryClassLight
                  ]"
                >
                  {{ getCategoryName(skill.category) }}
                </span>
              </div>
            </div>
            
            <!-- Hover indicator dots -->
            <div 
              :class="[
                'absolute -top-2 -right-2 w-4 h-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300',
                activeTheme === 'dark' ? 'bg-cyan-500' : 'bg-cyan-400'
              ]"
            ></div>
            <div 
              :class="[
                'absolute -bottom-2 -left-2 w-4 h-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300',
                activeTheme === 'dark' ? 'bg-purple-500' : 'bg-purple-400'
              ]"
            ></div>
          </div>
        </div>
        
      </div>
      
      <!-- Empty State -->
      <div v-if="filteredSkills.length === 0" class="text-center py-12 z-20">
        <div class="text-5xl mb-4 animate-bounce">🔍</div>
        <h3 
          :class="[
            'text-2xl font-bold mb-2',
            activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          ]"
        >
          Tidak ada skill ditemukan
        </h3>
        <p :class="activeTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'">
          Coba pilih kategori yang berbeda
        </p>
      </div>
      
      <!-- Legend/Notes -->
      <div 
        :class="[
          'mt-8 text-center text-sm z-20',
          activeTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
        ]"
      >
        
        <p 
          :class="[
            'max-w-2xl mx-auto animate-fade-in',
            activeTheme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          ]"
          style="animation-delay: 0.4s"
        >
          Setiap skill memiliki pengalaman implementasi dalam proyek nyata. Saya terus mengembangkan kemampuan di bidang-bidang ini.
        </p>
      </div>
      
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import { useThemeStore } from '../stores/theme'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { 
  faGlobe, 
  faCode, 
  faPalette, 
  faGears, 
  faDatabase, 
  faScrewdriverWrench, 
  faBook, 
  faMagnifyingGlass 
} from '@fortawesome/free-solid-svg-icons'

library.add(faGlobe, faCode, faPalette, faGears, faDatabase, faScrewdriverWrench, faBook, faMagnifyingGlass)



export default {
  name: 'SkillsPage',
  
  setup() {
    const themeStore = useThemeStore()
    const activeTheme = computed(() => themeStore.activeTheme)
    
    return {
      activeTheme
    }
  },

  
  
  data() {
    return {
      activeCategory: 'all',
      hoveredSkill: null,
      categories: [
        { id: 'all', name: 'Semua Skill', icon: 'globe' },
        { id: 'language', name: 'Bahasa Pemrograman', icon: 'code' },
        { id: 'frontend', name: 'Framework Frontend', icon: 'palette' },
        { id: 'backend', name: 'Framework Backend', icon: 'gears' },
        { id: 'database', name: 'Database', icon: 'database' },
        { id: 'tool', name: 'Tools', icon: 'screwdriver-wrench' },
        { id: 'other', name: 'Lainnya', icon: 'book' }
      ],

      skills: [
        // Bahasa Pemrograman
        { 
          id: 1, 
          name: 'JavaScript', 
          category: 'language',
          logo: '/images/skills/js.png',
          description: 'Bahasa pemrograman utama untuk pengembangan web modern',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/30',
          categoryClassLight: 'bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 border border-cyan-300',
          logoNeedsInvert: false
        },
        {
          id: 24,
          name: 'TypeScript',
          category: 'language',
          logo: '/images/skills/TypeScript.png',
          description: 'JavaScript dengan sistem tipe untuk pengembangan yang lebih aman',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/30',
          categoryClassLight: 'bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 border border-cyan-300',
          logoNeedsInvert: false
        },
        { 
          id: 2, 
          name: 'Golang', 
          category: 'language',
          logo: '/images/skills/golang.png',
          description: 'Bahasa pemrograman yang efisien untuk sistem dan backend',
          levelText: 'Basic',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/30',
          categoryClassLight: 'bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 border border-cyan-300',
          logoNeedsInvert: false
        },
        { 
          id: 3, 
          name: 'Solidity', 
          category: 'language',
          logo: '/images/skills/solidity.png',
          description: 'Bahasa pemrograman untuk smart contract Ethereum',
          levelText: 'Basic',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/30',
          categoryClassLight: 'bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 border border-cyan-300',
          logoNeedsInvert: false
        },
        { 
          id: 4, 
          name: 'PHP', 
          category: 'language',
          logo: '/images/skills/php.png',
          description: 'Pengembangan web server-side tradisional',
          levelText: 'Menengah',
          levelClassDark: 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-300 border border-yellow-500/30',
          levelClassLight: 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-700 border border-yellow-300',
          categoryClassDark: 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/30',
          categoryClassLight: 'bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 border border-cyan-300',
          logoNeedsInvert: false
        },
        
        // Frontend Framework
        { 
          id: 5, 
          name: 'Vue.js', 
          category: 'frontend',
          logo: '/images/skills/vue.png',
          description: 'Framework progresif untuk UI yang interaktif',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30',
          categoryClassLight: 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border border-purple-300',
          logoNeedsInvert: false
        },
        {
          id: 25,
          name: 'React',
          category: 'frontend',
          logo: '/images/skills/React.png',
          description: 'Library untuk membangun antarmuka pengguna berbasis komponen',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30',
          categoryClassLight: 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border border-purple-300',
          logoNeedsInvert: false
        },
        {
          id: 26,
          name: 'Next.js',
          category: 'frontend',
          logo: '/images/skills/next.js.png',
          description: 'Framework React untuk aplikasi web modern dan full-stack',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30',
          categoryClassLight: 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border border-purple-300',
          logoNeedsInvert: false
        },
        { 
          id: 6, 
          name: 'Bootstrap', 
          category: 'frontend',
          logo: '/images/skills/bootstrap.png',
          description: 'Framework CSS untuk pengembangan responsif',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-300 border border-yellow-500/30',
          levelClassLight: 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-700 border border-yellow-300',
          categoryClassDark: 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30',
          categoryClassLight: 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border border-purple-300',
          logoNeedsInvert: true
        },
        { 
          id: 7, 
          name: 'Tailwind CSS', 
          category: 'frontend',
          logo: '/images/skills/tailwind.png',
          description: 'Utility-first CSS framework yang modern',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30',
          categoryClassLight: 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border border-purple-300',
          logoNeedsInvert: false
        },
        { 
          id: 8, 
          name: 'Ethers.js', 
          category: 'frontend',
          logo: '/images/skills/ethersjs.png',
          description: 'Library untuk interaksi dengan Ethereum',
          levelText: 'Basic',
          levelClassDark: 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-300 border border-yellow-500/30',
          levelClassLight: 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-700 border border-yellow-300',
          categoryClassDark: 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30',
          categoryClassLight: 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border border-purple-300',
          logoNeedsInvert: false
        },
        
        // Backend Framework
        { 
          id: 9, 
          name: 'Node.js', 
          category: 'backend',
          logo: '/images/skills/nodejs.png',
          description: 'Runtime JavaScript di server-side',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-pink-500/20 to-rose-500/20 text-pink-300 border border-pink-500/30',
          categoryClassLight: 'bg-gradient-to-r from-pink-100 to-rose-100 text-pink-700 border border-pink-300',
          logoNeedsInvert: false
        },
        { 
          id: 10, 
          name: 'Express.js', 
          category: 'backend',
          logo: '/images/skills/express.png',
          description: 'Framework web minimal untuk Node.js',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-pink-500/20 to-rose-500/20 text-pink-300 border border-pink-500/30',
          categoryClassLight: 'bg-gradient-to-r from-pink-100 to-rose-100 text-pink-700 border border-pink-300',
          logoNeedsInvert: true
        },
        { 
          id: 11, 
          name: 'Laravel', 
          category: 'backend',
          logo: '/images/skills/laravel.png',
          description: 'Framework PHP yang elegan dan ekspresif',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-300 border border-yellow-500/30',
          levelClassLight: 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-700 border border-yellow-300',
          categoryClassDark: 'bg-gradient-to-r from-pink-500/20 to-rose-500/20 text-pink-300 border border-pink-500/30',
          categoryClassLight: 'bg-gradient-to-r from-pink-100 to-rose-100 text-pink-700 border border-pink-300',
          logoNeedsInvert: false
        },
        { 
          id: 12, 
          name: 'Gin', 
          category: 'backend',
          logo: '/images/skills/gin.png',
          description: 'Framework Golang yang ringan dan cepat',
          levelText: 'Basic',
          levelClassDark: 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-300 border border-blue-500/30',
          levelClassLight: 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 border border-blue-300',
          categoryClassDark: 'bg-gradient-to-r from-pink-500/20 to-rose-500/20 text-pink-300 border border-pink-500/30',
          categoryClassLight: 'bg-gradient-to-r from-pink-100 to-rose-100 text-pink-700 border border-pink-300',
          logoNeedsInvert: false
        },
        { 
          id: 23, 
          name: 'Codeigniter', 
          category: 'backend',
          logo: '/images/skills/codeigniter.png',
          description: 'Framework PHP yang ringan dan powerful',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-300 border border-blue-500/30',
          levelClassLight: 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 border border-blue-300',
          categoryClassDark: 'bg-gradient-to-r from-pink-500/20 to-rose-500/20 text-pink-300 border border-pink-500/30',
          categoryClassLight: 'bg-gradient-to-r from-pink-100 to-rose-100 text-pink-700 border border-pink-300',
          logoNeedsInvert: false
        },
        
        // Database
        { 
          id: 13, 
          name: 'MySQL', 
          category: 'database',
          logo: '/images/skills/mysql.png',
          description: 'Database relasional open-source',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-indigo-500/20 to-violet-500/20 text-indigo-300 border border-indigo-500/30',
          categoryClassLight: 'bg-gradient-to-r from-indigo-100 to-violet-100 text-indigo-700 border border-indigo-300',
          logoNeedsInvert: false
        },
        {
          id: 27,
          name: 'PostgreSQL',
          category: 'database',
          logo: '/images/skills/PostgresSQL.png',
          description: 'Database relasional open-source dengan fitur performa tinggi',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-indigo-500/20 to-violet-500/20 text-indigo-300 border border-indigo-500/30',
          categoryClassLight: 'bg-gradient-to-r from-indigo-100 to-violet-100 text-indigo-700 border border-indigo-300',
          logoNeedsInvert: false
        },
        { 
          id: 14, 
          name: 'MongoDB', 
          category: 'database',
          logo: '/images/skills/mongodb.png',
          description: 'Database NoSQL berbasis dokumen',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-300 border border-yellow-500/30',
          levelClassLight: 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-700 border border-yellow-300',
          categoryClassDark: 'bg-gradient-to-r from-indigo-500/20 to-violet-500/20 text-indigo-300 border border-indigo-500/30',
          categoryClassLight: 'bg-gradient-to-r from-indigo-100 to-violet-100 text-indigo-700 border border-indigo-300',
          logoNeedsInvert: false
        },
        { 
          id: 16, 
          name: 'Firebase', 
          category: 'database',
          logo: '/images/skills/firebase.png',
          description: 'Platform development aplikasi lengkap',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-300 border border-yellow-500/30',
          levelClassLight: 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-700 border border-yellow-300',
          categoryClassDark: 'bg-gradient-to-r from-indigo-500/20 to-violet-500/20 text-indigo-300 border border-indigo-500/30',
          categoryClassLight: 'bg-gradient-to-r from-indigo-100 to-violet-100 text-indigo-700 border border-indigo-300',
          logoNeedsInvert: false
        },
        
        // Tools
        { 
          id: 17, 
          name: 'Git', 
          category: 'tool',
          logo: '/images/skills/git.png',
          description: 'Version control system yang powerful',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border border-emerald-500/30',
          categoryClassLight: 'bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 border border-emerald-300',
          logoNeedsInvert: true
        },
        { 
          id: 18, 
          name: 'Docker', 
          category: 'tool',
          logo: '/images/skills/docker.png',
          description: 'Platform kontainerisasi aplikasi',
          levelText: 'Basic',
          levelClassDark: 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-300 border border-yellow-500/30',
          levelClassLight: 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-700 border border-yellow-300',
          categoryClassDark: 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border border-emerald-500/30',
          categoryClassLight: 'bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 border border-emerald-300',
          logoNeedsInvert: false
        },
        { 
          id: 19, 
          name: 'MetaMask', 
          category: 'tool',
          logo: '/images/skills/metamask.png',
          description: 'Wallet untuk interaksi dengan blockchain',
          levelText: 'Basic',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border border-emerald-500/30',
          categoryClassLight: 'bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 border border-emerald-300',
          logoNeedsInvert: false
        },
        { 
          id: 20, 
          name: 'Postman', 
          category: 'tool',
          logo: '/images/skills/postman.png',
          description: 'Platform untuk testing API',
          levelText: 'Intermediate',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border border-emerald-500/30',
          categoryClassLight: 'bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 border border-emerald-300',
          logoNeedsInvert: true
        },
        
        // Lainnya
        { 
          id: 21, 
          name: 'REST API', 
          category: 'other',
          logo: '/images/skills/rest-api.png',
          description: 'Desain dan implementasi API RESTful',
          levelText: 'Basic',
          levelClassDark: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30',
          levelClassLight: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300',
          categoryClassDark: 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border border-amber-500/30',
          categoryClassLight: 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 border border-amber-300',
          logoNeedsInvert: false
        },
        { 
          id: 22, 
          name: 'Testing', 
          category: 'other',
          logo: '/images/skills/testing.png',
          description: 'Unit, integration, dan E2E testing',
          levelText: 'Basic',
          levelClassDark: 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-300 border border-yellow-500/30',
          levelClassLight: 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-700 border border-yellow-300',
          categoryClassDark: 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border border-amber-500/30',
          categoryClassLight: 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 border border-amber-300',
          logoNeedsInvert: true
        },
      ]
    }
  },
  computed: {
    filteredSkills() {
      if (this.activeCategory === 'all') {
        return this.skills
      }
      return this.skills.filter(skill => skill.category === this.activeCategory)
    }
  },
  methods: {
    setActiveCategory(categoryId) {
      this.activeCategory = categoryId
    },
    getCategoryName(categoryId) {
      const category = this.categories.find(cat => cat.id === categoryId)
      return category ? category.name : ''
    }
  }
}
</script>

<style scoped>
@keyframes float {
  0%, 100% {
    transform: translateY(0) translateX(0);
  }
  25% {
    transform: translateY(-20px) translateX(10px);
  }
  50% {
    transform: translateY(10px) translateX(-10px);
  }
  75% {
    transform: translateY(-10px) translateX(-20px);
  }
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 0.1;
    transform: scale(1);
  }
  50% {
    opacity: 0.15;
    transform: scale(1.05);
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.animate-pulse-slow {
  animation: pulse-slow 4s ease-in-out infinite;
}

.animate-fade-in {
  animation: fade-in 0.5s ease-out forwards;
}

.animate-shimmer {
  animation: shimmer 2s infinite;
}

.skill-card {
  opacity: 0;
  animation: fade-in 0.5s ease-out forwards;
}

.skill-card:nth-child(1) { animation-delay: 0.1s; }
.skill-card:nth-child(2) { animation-delay: 0.2s; }
.skill-card:nth-child(3) { animation-delay: 0.3s; }
.skill-card:nth-child(4) { animation-delay: 0.4s; }
.skill-card:nth-child(5) { animation-delay: 0.5s; }
.skill-card:nth-child(6) { animation-delay: 0.6s; }
.skill-card:nth-child(7) { animation-delay: 0.7s; }
.skill-card:nth-child(8) { animation-delay: 0.8s; }

:deep(.dark) .shadow-3xl {
  box-shadow: 
    0 25px 50px -12px rgba(0, 0, 0, 0.5),
    0 0 60px rgba(6, 182, 212, 0.1),
    0 0 40px rgba(168, 85, 247, 0.1);
}

:deep(.light) .shadow-3xl {
  box-shadow: 
    0 25px 50px -12px rgba(0, 0, 0, 0.1),
    0 0 60px rgba(6, 182, 212, 0.1),
    0 0 40px rgba(168, 85, 247, 0.1);
}

/* Custom scrollbar */
:deep(.dark) ::-webkit-scrollbar {
  width: 8px;
}

:deep(.dark) ::-webkit-scrollbar-track {
  background: rgba(30, 41, 59, 0.5);
  border-radius: 4px;
}

:deep(.dark) ::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #06b6d4, #8b5cf6);
  border-radius: 4px;
}

:deep(.dark) ::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #0891b2, #7c3aed);
}

:deep(.light) ::-webkit-scrollbar {
  width: 8px;
}

:deep(.light) ::-webkit-scrollbar-track {
  background: rgba(226, 232, 240, 0.5);
  border-radius: 4px;
}

:deep(.light) ::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #0891b2, #7c3aed);
  border-radius: 4px;
}

:deep(.light) ::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #06b6d4, #8b5cf6);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .skill-card {
    padding: 1rem;
  }
  
  .grid {
    gap: 1rem;
  }
  
  h1 {
    font-size: 2.5rem;
  }
}

@media (max-width: 640px) {
  .grid {
    grid-template-columns: 1fr;
  }
  
  .flex-wrap {
    gap: 0.5rem;
  }
  
  button {
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
  }
}

/* Fix untuk logo yang perlu invert di dark mode dan normal di light mode */
.filter.brightness-0.invert {
  filter: brightness(0) invert(1);
}

.filter.brightness-0 {
  filter: brightness(0);
}
</style>