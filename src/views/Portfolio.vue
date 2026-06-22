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
      <div 
        class="text-center mb-6 md:mb-12 z-20 transform transition-all duration-1000"
        :class="{'opacity-100 translate-y-0': headerVisible, 'opacity-0 translate-y-10': !headerVisible}"
      >
        <h1 
          :class="[
            'text-2xl md:text-4xl lg:text-5xl font-bold leading-tight md:leading-normal bg-clip-text text-transparent mb-3 md:mb-4',
            activeTheme === 'dark' 
              ? 'bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400' 
              : 'bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600'
          ]"
        >
          Portfolio Projects
        </h1>
        <p 
          :class="[
            'max-w-2xl mx-auto mb-4 md:mb-8 text-sm md:text-base lg:text-lg px-2',
            activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          ]"
        >
          Kumpulan proyek yang telah saya kerjakan, menampilkan berbagai teknologi dan solusi inovatif.
        </p>
        
        <!-- Filter Buttons - Mobile Optimized -->
        <div 
          class="flex flex-wrap justify-center gap-2 md:gap-3 lg:gap-4 mb-6 md:mb-8 transform transition-all duration-1000 delay-300"
          :class="{'opacity-100 translate-y-0': filtersVisible, 'opacity-0 translate-y-10': !filtersVisible}"
        >
          <button 
            v-for="filter in filters" 
            :key="filter.id"
            @click="setActiveFilter(filter.id)"
            :class="[
              'px-3 md:px-4 lg:px-6 py-1.5 md:py-2 lg:py-3 rounded-lg md:rounded-xl font-medium text-sm md:text-base transition-all duration-300 transform hover:scale-105 active:scale-95 relative overflow-hidden group',
              activeFilter === filter.id 
                ? activeTheme === 'dark'
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-md md:shadow-lg shadow-cyan-500/20' 
                  : 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-md md:shadow-lg shadow-cyan-500/25'
                : activeTheme === 'dark'
                  ? 'bg-gray-800/50 text-gray-300 hover:bg-gray-800/80 border border-white/5'
                  : 'bg-white/70 text-gray-700 hover:bg-white border border-gray-200 shadow-sm'
            ]"
          >
            <!-- Shine effect -->
            <div 
              :class="[
                'absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000',
                activeTheme === 'dark' ? 'via-white/20' : 'via-gray-200/50'
              ]"
            ></div>
            <span class="flex items-center gap-1 md:gap-2 relative z-10 whitespace-nowrap">
              <span class="text-sm md:text-lg">  <font-awesome-icon :icon="['fas', filter.icon]" /></span>
              {{ filter.name }}
            </span>
          </button>
        </div>
      </div>
      
      <!-- Projects Grid - Mobile Optimized -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8 z-20">
        
        <!-- Project Card -->
        <div 
          v-for="(project, index) in filteredProjects" 
          :key="project.id"
          :class="[
            'project-card group relative rounded-lg md:rounded-xl lg:rounded-2xl backdrop-blur-sm border p-4 md:p-6 transform transition-all duration-500 hover:scale-[1.02] active:scale-[0.99]',
            activeTheme === 'dark'
              ? 'bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-white/10 hover:border-cyan-500/30 hover:shadow-lg md:hover:shadow-2xl hover:shadow-cyan-500/10'
              : 'bg-gradient-to-br from-white/90 to-gray-50/90 border-gray-200 hover:border-cyan-500/50 hover:shadow-lg md:hover:shadow-2xl hover:shadow-cyan-500/20',
            projectsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          ]"
          :style="{ transitionDelay: `${index * 100}ms` }"
        >

          <!-- Hover Glow Effect -->
          <div 
            class="absolute inset-0 rounded-lg md:rounded-xl lg:rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"
            :style="`background: radial-gradient(circle at center, ${activeTheme === 'dark' ? project.color + '10' : project.color + '15'}, transparent 70%);`"
          ></div>
          
          <!-- Project Image with Hover Effect -->
          <div class="relative h-48 sm:h-56 md:h-64 lg:h-72 rounded-lg md:rounded-xl overflow-hidden mb-4 md:mb-6">
            <div 
              :class="[
                'absolute inset-0 bg-gradient-to-br z-0',
                activeTheme === 'dark' 
                  ? 'from-cyan-500/10 to-purple-500/10' 
                  : 'from-cyan-400/10 to-purple-400/10'
              ]"
            ></div>
            <img 
              :src="project.image" 
              :alt="project.title"
              class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              loading="lazy"
            />
            <div 
              :class="[
                'absolute inset-0 bg-gradient-to-t opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end',
                activeTheme === 'dark' ? 'from-black/80 via-transparent to-transparent' : 'from-black/60 via-transparent to-transparent'
              ]"
            >
              <div class="p-3 md:p-4 lg:p-6">
                <div class="flex flex-wrap gap-1 md:gap-2">
                  <span v-for="tag in project.tags.slice(0, 3)" :key="tag" 
                        :class="[
                          'px-2 md:px-3 py-0.5 md:py-1.5 backdrop-blur-sm rounded-full text-xs font-medium border whitespace-nowrap',
                          activeTheme === 'dark' 
                            ? 'bg-black/60 text-white border-white/10' 
                            : 'bg-white/80 text-gray-800 border-gray-300/50'
                        ]">
                    {{ tag }}
                  </span>
                </div>
              </div>
            </div>
            
            <!-- Project Status Badge -->
            <div class="absolute top-2 md:top-3 lg:top-4 right-2 md:right-3 lg:right-4 z-10">
              <span :class="[
                'px-2 md:px-3 py-0.5 md:py-1 rounded-full text-xs font-bold backdrop-blur-sm border',
                project.status === 'Selesai' 
                  ? activeTheme === 'dark'
                    ? 'bg-green-500/20 text-green-300 border-green-500/30'
                    : 'bg-green-100 text-green-700 border-green-300'
                  : project.status === 'In Development' 
                    ? activeTheme === 'dark'
                      ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
                      : 'bg-yellow-100 text-yellow-700 border-yellow-300'
                    : activeTheme === 'dark'
                      ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                      : 'bg-blue-100 text-blue-700 border-blue-300'
              ]">
                {{ project.status === 'In Development' ? 'Dev' : project.status }}
              </span>
            </div>
          </div>
          
          <!-- Project Content -->
          <div class="px-1 md:px-2">
            <!-- Project Title -->
            <h3 
              :class="[
                'text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3 group-hover:text-cyan-600 transition-colors duration-300 line-clamp-1',
                activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
              ]"
            >
              {{ project.title }}
            </h3>
            
            <!-- Project Description -->
            <p 
              :class="[
                'mb-3 md:mb-4 lg:mb-6 text-xs md:text-sm lg:text-base leading-relaxed line-clamp-2 md:line-clamp-3',
                activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              ]"
            >
              {{ project.description }}
            </p>
            
            <!-- Technologies Used - Mobile Optimized -->
            <div class="mb-4 md:mb-6">
              <h4 
                :class="[
                  'text-xs md:text-sm font-semibold mb-2 md:mb-3 flex items-center gap-1 md:gap-2',
                  activeTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                ]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 md:h-4 md:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Teknologi:
              </h4>
              <div class="flex flex-wrap gap-1.5 md:gap-2 lg:gap-3">
                <div v-for="tech in project.technologies.slice(0, 4)" :key="tech.name" 
                     :class="[
                       'flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1 md:py-2 rounded-md md:rounded-lg border transition-all duration-300 group/tech',
                       activeTheme === 'dark' 
                         ? 'bg-gray-800/30 border-white/5 hover:border-cyan-500/30' 
                         : 'bg-gray-100/50 border-gray-200 hover:border-cyan-500/30'
                     ]">
                  <span class="text-sm md:text-base group-hover/tech:scale-110 transition-transform duration-300">  <font-awesome-icon :icon="getTechIcon(tech.name)" /></span>
                  <span :class="[
                    'text-xs md:text-sm whitespace-nowrap',
                    activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  ]">{{ tech.name }}</span>
                </div>
                <div v-if="project.technologies.length" 
                     :class="[
                       'flex items-center gap-1 px-2 md:px-3 py-1 md:py-2 rounded-md md:rounded-lg border',
                       activeTheme === 'dark' 
                         ? 'bg-gray-800/30 border-white/5 text-gray-400' 
                         : 'bg-gray-100/50 border-gray-200 text-gray-600'
                     ]">
                  <span class="text-xs md:text-sm">+{{ project.technologies.length }}</span>
                </div>
              </div>
            </div>
            
            <!-- Action Buttons - Mobile Optimized -->
            <div class="flex flex-col sm:flex-row gap-2 md:gap-3 pt-3 md:pt-4" 
                 :class="activeTheme === 'dark' ? 'border-t border-white/10' : 'border-t border-gray-200'">
              <a 
                :href="project.liveUrl" 
                target="_blank"
                class="flex-1 px-3 md:px-4 py-2 md:py-3 text-white rounded-lg font-medium flex items-center justify-center gap-1 md:gap-2 transition-all duration-300 transform hover:scale-105 active:scale-95 group/btn relative overflow-hidden"
                :class="activeTheme === 'dark' 
                  ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700' 
                  : 'bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700'"
              >
                <div :class="[
                  'absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000',
                  activeTheme === 'dark' ? 'via-white/10' : 'via-white/20'
                ]"></div>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 md:h-4 md:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span class="text-xs md:text-sm lg:text-base whitespace-nowrap">Live Preview</span>
                <span class="group-hover/btn:translate-x-0.5 md:group-hover/btn:translate-x-1 transition-transform duration-300 hidden sm:inline">→</span>
              </a>
              
              <a 
                :href="project.codeUrl" 
                target="_blank"
                :class="[
                  'flex-1 px-3 md:px-4 py-2 md:py-3 rounded-lg font-medium flex items-center justify-center gap-1 md:gap-2 transition-all duration-300 transform hover:scale-105 active:scale-95 group/btn relative overflow-hidden',
                  activeTheme === 'dark' 
                    ? 'bg-gray-800/50 text-white hover:bg-gray-800/80 border border-white/5' 
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                ]"
              >
                <div :class="[
                  'absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000',
                  activeTheme === 'dark' ? 'via-white/5' : 'via-gray-200/30'
                ]"></div>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 md:h-4 md:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                <span class="text-xs md:text-sm lg:text-base whitespace-nowrap">View Code</span>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 md:h-4 md:w-4 group-hover/btn:rotate-12 transition-transform duration-300 hidden sm:inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        
      </div>
      
      <!-- Empty State -->
      <div 
        v-if="filteredProjects.length === 0" 
        class="text-center py-8 md:py-16 z-20 transform transition-all duration-1000"
        :class="{'opacity-100 scale-100': emptyStateVisible, 'opacity-0 scale-95': !emptyStateVisible}"
      >
        <div class="text-4xl md:text-6xl mb-3 md:mb-4 animate-bounce">  <font-awesome-icon :icon="['fas', 'rocket']" />
        </div>
        <h3 
          :class="[
            'text-lg md:text-xl lg:text-2xl font-bold mb-1 md:mb-2',
            activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          ]"
        >
          Tidak ada proyek ditemukan
        </h3>
        <p :class="[
          'text-sm md:text-base',
          activeTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
        ]">
          Coba pilih kategori yang berbeda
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
  faLaravel, faVuejs, faReact, faNodeJs, faBootstrap, 
  faPhp, faDocker, faGithub, faEthereum 
} from '@fortawesome/free-brands-svg-icons'
import { 
  faFolder, faRocket, faDatabase, faServer, faPalette, faLink, faCubes, faGears 
} from '@fortawesome/free-solid-svg-icons'

library.add(
  faLaravel, faVuejs, faReact, faNodeJs, faBootstrap, faPhp, faDocker, faGithub, faEthereum,
  faFolder, faRocket, faDatabase, faServer, faPalette, faLink, faCubes, faGears
)

export default {
  name: 'PortfolioPage',
  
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
      filters: [
        { id: 'all', name: 'Semua Proyek', icon: 'folder' },
      ],
      projects: [
        {
          id: 1,
          title: 'E-Commerce Platform',
          description: 'Platform e-commerce modern dengan sistem pembayaran terintegrasi, dashboard admin, dan pengalaman pengguna yang responsif.',
          image: '/images/porto/ecommerce.jpeg',
          category: 'web',
          status: 'Selesai',
          color: '#06b6d4',
          tags: ['E-Commerce', 'Midtrans', 'Rajaongkir', 'O2AuthGoogle'],
          technologies: [
            { name: 'Laravel', icon: '🟢' },
            { name: 'Node.js', icon: '🟩' },
            { name: 'MySQL', icon: '🍃' },
            { name: 'Bootstrap', icon: '🎨' }
          ],
          liveUrl: 'https://salad-shake.victorycode.id/',
          codeUrl: 'https://lynk.id/giegi/gd5zvrygqgqr'
        },
        {
          id: 2,
          title: 'Point Of Sale (POS)',
          description: 'Aplikasi manajemen kasir dan penjualan barang kolaboratif dengan midtrans, notifikasi real-time, dan laporan penjualan.',
          image: '/images/porto/kasir.jpeg',
          category: 'web',
          status: 'Selesai',
          color: '#8b5cf6',
          tags: ['Produksi', 'Real-time', 'Pembayaran', 'Laporan'],
          technologies: [
            { name: 'Laravel', icon: '⚛️' },
            { name: 'MySQL', icon: '🔥' },
            { name: 'Livewire', icon: '🔷' },
            { name: 'Bootstrap', icon: '📱' }
          ],
          liveUrl: '#',
          codeUrl: 'https://lynk.id/giegi/gd5zvrygqgqr'
        },
        {
          id: 3,
          title: 'Mekar Budaya',
          description: 'Aplikasi company profile untuk salah satu organisasi di Lembang dengan dashboard analitik.',
          image: '/images/porto/mekarbudaya.png',
          category: 'web',
          status: 'Selesai',
          color: '#ec4899',
          tags: ['Company Profile', 'Organisasi', 'Responsive'],
          technologies: [
            { name: 'React' },
            { name: 'Laravel' },
            { name: 'MySQL' },
            { name: 'Tailwind' }
          ],
          liveUrl: 'https://mekar-budaya.com/',
          codeUrl: '#'
        },
        {
          id: 4,
          title: 'Website Perpustakaan Digital',
          description: 'Website perpustakaan digital untuk mengelola buku, peminjaman, dan pengembalian buku secara digital.',
          image: '/images/porto/perpustakaan.png',
          category: 'fullstack',
          status: 'In Development',
          color: '#10b981',
          tags: ['Digital', 'Management', 'Sistem'],
          technologies: [
            { name: 'Vue.js', icon: '⏭️' },
            { name: 'Express', icon: '🚂' },
            { name: 'PostgreSQL', icon: '🐘' },
            { name: 'Tailwind', icon: '📈' }
          ],
          liveUrl: '#',
          codeUrl: 'https://github.com/Aslamdota/BE_library'
        },
        {
          id: 5,
          title: 'Sidesa Digital',
          description: 'Sistem informasi pelayanan desa untuk pengajuan surat secara digital.',
          image: '/images/porto/suratdesa.png',
          category: 'web',
          status: 'Selesai',
          color: '#f59e0b',
          tags: ['Organisasi', 'Masyarakat', 'Digital'],
          technologies: [
            { name: 'Vue.js', icon: '🟩' },
            { name: 'Express.js', icon: '🐍' },
            { name: 'MongoDB', icon: '🔌' },
            { name: 'Tailwind', icon: '🐳' }
          ],
          liveUrl: 'https://surat-desa.vercel.app/',
          codeUrl: '#'
        },
        {
          id: 6,
          title: 'Wedding Organizer',
          description: 'Company profile untuk wedding organizer Elenio Wedding Planner dengan desain elegan.',
          image: '/images/porto/wedding.png',
          category: 'web',
          status: 'Selesai',
          color: '#3b82f6',
          tags: ['Company Profile', 'Wedding', 'Elegant'],
          technologies: [
            { name: 'Vue.js', icon: '🟢' },
            { name: 'Tailwind', icon: '🐬' },
          ],
          liveUrl: 'https://elenio-wp.vercel.app/',
          codeUrl: '#'
        },
        {
          id: 7,
          title: 'Pembayaran Listrik',
          description: 'Sistem informasi yang mengelola pembayaran token listrik dengan integrasi PLN.',
          image: '/images/porto/pln.jpeg',
          category: 'fullstack',
          status: 'Selesai',
          color: '#3b82f6',
          tags: ['Pembayaran', 'PLN', 'Digital'],
          technologies: [
            { name: 'Codeigniter', icon: '🟢' },
            { name: 'MySQL', icon: '🐬' },
            { name: 'Bootstrap', icon: '🎨' },
          ],
          liveUrl: '#',
          codeUrl: 'https://github.com/username/lms-system'
        },
        {
          id: 8,
          title: 'Film App',
          description: 'Website yang berintegrasi dengan REST API film lengkap dan detail informasi.',
          image: '/images/porto/filmap.png',
          category: 'fullstack',
          status: 'Selesai',
          color: '#3b82f6',
          tags: ['Film', 'API', 'Entertainment'],
          technologies: [
            { name: 'Laravel', icon: '🟢' },
            { name: 'Vue.js', icon: '🐬' },
            { name: 'Tailwind', icon: '🎨' },
          ],
          liveUrl: '#',
          codeUrl: 'https://github.com/muhammadregi12/film-app.git'
        },
        {
          id: 9,
          title: 'Arisan Digital',
          description: 'Sistem informasi untuk pengelolaan arisan secara digital dan transparan.',
          image: '/images/porto/arisan.png',
          category: 'web',
          status: 'In Development',
          color: '#f59e0b',
          tags: ['Organisasi', 'Masyarakat', 'Transparansi'],
          technologies: [
            { name: 'Vue.js', icon: '🟩' },
            { name: 'Laravel', icon: '🐍' },
            { name: 'Tailwind', icon: '🔌' },
            { name: 'MySQL', icon: '🐳' },
            { name: 'Blockchain', icon: '🐳' },
            { name: 'Solidity', icon: '🐳' }
          ],
          liveUrl: 'https://tubes-fe-three.vercel.app/',
          codeUrl: '#'
        },
      ]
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

    getTechIcon(techName) {
    const map = {
      'Laravel':      ['fab', 'laravel'],
      'Vue.js':       ['fab', 'vuejs'],
      'React':        ['fab', 'react'],
      'Node.js':      ['fab', 'node-js'],
      'Bootstrap':    ['fab', 'bootstrap'],
      'PHP':          ['fab', 'php'],
      'Docker':       ['fab', 'docker'],
      'Blockchain':   ['fab', 'ethereum'],
      'Solidity':     ['fab', 'ethereum'],
      // tidak ada brand icon resmi gratis → pakai icon generik sesuai jenis
      'MySQL':        ['fas', 'database'],
      'MongoDB':      ['fas', 'database'],
      'PostgreSQL':   ['fas', 'database'],
      'Express':      ['fas', 'server'],
      'Express.js':   ['fas', 'server'],
      'Codeigniter':  ['fas', 'server'],
      'Livewire':     ['fas', 'gears'],
      'Tailwind':     ['fas', 'palette'],
      'Midtrans':     ['fas', 'link'],
      'Rajaongkir':   ['fas', 'link'],
      'O2AuthGoogle': ['fas', 'link'],
    }
    return map[techName] || ['fas', 'cubes']
  },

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

<style scoped>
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

:deep(.dark) .shadow-lg {
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
}

:deep(.light) .shadow-lg {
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