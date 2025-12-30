<template>
  <section 
    ref="portfolioSection"
    :class="[
      'min-h-screen flex items-center justify-center px-4 pt-16 pb-20 md:pt-25 md:pb-5 overflow-hidden',
      activeTheme === 'dark' 
        ? 'bg-gradient-to-br from-black via-neutral-900 to-black' 
        : 'bg-gradient-to-br from-blue-50 via-gray-50 to-purple-50'
    ]"
  >
    <!-- Background Elements -->
    <div 
      :class="[
        'absolute top-5 left-5 w-40 h-40 md:w-50 md:h-50 rounded-full blur-2xl animate-pulse',
        activeTheme === 'dark' 
          ? 'bg-cyan-500/10' 
          : 'bg-cyan-400/20'
      ]"
    ></div>
    <div 
      :class="[
        'absolute bottom-5 right-5 w-40 h-40 md:w-50 md:h-50 rounded-full blur-2xl animate-pulse',
        activeTheme === 'dark' 
          ? 'bg-purple-500/10' 
          : 'bg-purple-400/20'
      ]"
      style="animation-delay: 1s;"
    ></div>
    
    <!-- Floating particles animation -->
    <div class="absolute inset-0 overflow-hidden">
      <div v-for="i in 25" :key="i" 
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

    <!-- Glow Effects -->
    <div 
      :class="[
        'absolute top-1/3 left-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse-slow',
        activeTheme === 'dark' 
          ? 'bg-purple-500/5' 
          : 'bg-purple-400/10'
      ]"
    ></div>
    <div 
      :class="[
        'absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse-slow',
        activeTheme === 'dark' 
          ? 'bg-cyan-500/5' 
          : 'bg-cyan-400/10'
      ]"
      style="animation-delay: 2s;"
    ></div>

    <div 
      ref="contentContainer"
      :class="[
        'relative w-full max-w-6xl mx-auto rounded-3xl backdrop-blur-sm border shadow-3xl p-6 md:p-10 z-10 transform transition-all duration-1000',
        activeTheme === 'dark' 
          ? 'bg-gradient-to-br from-slate-900/90 to-slate-900/90 border-white/5' 
          : 'bg-gradient-to-br from-white/90 to-gray-50/90 border-gray-200/50',
        {'opacity-100 translate-y-0': contentVisible, 'opacity-0 translate-y-10': !contentVisible}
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
      <div 
        class="text-center mb-12 z-20 transform transition-all duration-1000"
        :class="{'opacity-100 translate-y-0': headerVisible, 'opacity-0 translate-y-10': !headerVisible}"
      >
        <h1 
          :class="[
            'text-2xl md:text-5xl font-bold leading-normal bg-clip-text text-transparent mb-4 animate-gradient-text',
            activeTheme === 'dark' 
              ? 'bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400' 
              : 'bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600'
          ]"
        >
          Portfolio Projects
        </h1>
        <p 
          :class="[
            'max-w-2xl mx-auto mb-8 text-lg md:text-xl',
            activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          ]"
        >
          Kumpulan proyek yang telah saya kerjakan, menampilkan berbagai teknologi dan solusi inovatif.
        </p>
        
        <!-- Filter Buttons -->
        <div 
          class="flex flex-wrap justify-center gap-3 md:gap-4 mb-8 transform transition-all duration-1000 delay-300"
          :class="{'opacity-100 translate-y-0': filtersVisible, 'opacity-0 translate-y-10': !filtersVisible}"
        >
          <button 
            v-for="filter in filters" 
            :key="filter.id"
            @click="setActiveFilter(filter.id)"
            :class="[
              'px-4 md:px-6 py-2 md:py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 relative overflow-hidden group',
              activeFilter === filter.id 
                ? activeTheme === 'dark'
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/25' 
                  : 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/30'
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
            <span class="flex items-center gap-2 relative z-10">
              <span class="text-lg">{{ filter.icon }}</span>
              {{ filter.name }}
            </span>
          </button>
        </div>
      </div>
      
      <!-- Projects Grid - Updated Design -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 z-20">
        
        <!-- Project Card -->
        <div 
          v-for="(project, index) in filteredProjects" 
          :key="project.id"
          :class="[
            'project-card group relative rounded-2xl backdrop-blur-sm border p-6 transform transition-all duration-500 hover:scale-[1.02]',
            activeTheme === 'dark'
              ? 'bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-white/10 hover:border-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/10'
              : 'bg-gradient-to-br from-white/90 to-gray-50/90 border-gray-200 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/20',
            projectsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          ]"
          :style="{ transitionDelay: `${index * 100}ms` }"
        >

          <!-- Hover Glow Effect -->
          <div 
            class="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"
            :style="`background: radial-gradient(circle at center, ${activeTheme === 'dark' ? project.color + '10' : project.color + '15'}, transparent 70%);`"
          ></div>
          
          <!-- Project Image with Hover Effect -->
          <div class="relative h-64 md:h-72 rounded-xl overflow-hidden mb-6">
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
              <div class="p-6">
                <div class="flex flex-wrap gap-2">
                  <span v-for="tag in project.tags" :key="tag" 
                        :class="[
                          'px-3 py-1.5 backdrop-blur-sm rounded-full text-xs font-medium border',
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
            <div class="absolute top-4 right-4 z-10">
              <span :class="[
                'px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-sm border',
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
                {{ project.status }}
              </span>
            </div>
          </div>
          
          <!-- Project Content -->
          <div class="px-2">
            <!-- Project Title -->
            <h3 
              :class="[
                'text-xl md:text-2xl font-bold mb-3 group-hover:text-cyan-600 transition-colors duration-300',
                activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
              ]"
            >
              {{ project.title }}
            </h3>
            
            <!-- Project Description -->
            <p 
              :class="[
                'mb-6 text-sm md:text-base leading-relaxed',
                activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              ]"
            >
              {{ project.description }}
            </p>
            
            <!-- Technologies Used -->
            <div class="mb-6">
              <h4 
                :class="[
                  'text-sm font-semibold mb-3 flex items-center gap-2',
                  activeTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                ]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Teknologi yang digunakan:
              </h4>
              <div class="flex flex-wrap gap-3">
                <div v-for="tech in project.technologies" :key="tech.name" 
                     :class="[
                       'flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-300 group/tech',
                       activeTheme === 'dark' 
                         ? 'bg-gray-800/30 border-white/5 hover:border-cyan-500/30' 
                         : 'bg-gray-100/50 border-gray-200 hover:border-cyan-500/30'
                     ]">
                  <span class="text-base group-hover/tech:scale-110 transition-transform duration-300">{{ tech.icon }}</span>
                  <span :class="activeTheme === 'dark' ? 'text-sm text-gray-300' : 'text-sm text-gray-600'">{{ tech.name }}</span>
                </div>
              </div>
            </div>
            
            <!-- Action Buttons -->
            <div class="flex flex-wrap gap-3 pt-4" :class="activeTheme === 'dark' ? 'border-t border-white/10' : 'border-t border-gray-200'">
              <a 
                :href="project.liveUrl" 
                target="_blank"
                class="flex-1 min-w-[140px] px-4 py-3 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105 group/btn relative overflow-hidden"
                :class="activeTheme === 'dark' 
                  ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700' 
                  : 'bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700'"
              >
                <div :class="[
                  'absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000',
                  activeTheme === 'dark' ? 'via-white/10' : 'via-white/20'
                ]"></div>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Live Preview
                <span class="group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
              </a>
              
              <a 
                :href="project.codeUrl" 
                target="_blank"
                :class="[
                  'flex-1 min-w-[140px] px-4 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105 group/btn relative overflow-hidden',
                  activeTheme === 'dark' 
                    ? 'bg-gray-800/50 text-white hover:bg-gray-800/80 border border-white/5' 
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                ]"
              >
                <div :class="[
                  'absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000',
                  activeTheme === 'dark' ? 'via-white/5' : 'via-gray-200/30'
                ]"></div>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                View Code
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 group-hover/btn:rotate-12 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
        class="text-center py-16 z-20 transform transition-all duration-1000"
        :class="{'opacity-100 scale-100': emptyStateVisible, 'opacity-0 scale-95': !emptyStateVisible}"
      >
        <div class="text-6xl mb-4 animate-bounce">🚀</div>
        <h3 
          :class="[
            'text-2xl font-bold mb-2',
            activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          ]"
        >
          Tidak ada proyek ditemukan
        </h3>
        <p :class="activeTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'">
          Coba pilih kategori yang berbeda
        </p>
      </div>
      
      
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import { useThemeStore } from '../stores/theme'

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
        { id: 'all', name: 'Semua Proyek', icon: '📁' },
      ],
      projects: [
        {
          id: 1,
          title: 'E-Commerce Platform',
          description: 'Platform e-commerce modern dengan sistem pembayaran terintegrasi, dashboard admin, dan pengalaman pengguna yang responsif.',
          image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
          liveUrl: 'https://demo-ecommerce.com',
          codeUrl: 'https://github.com/username/ecommerce'
        },
        {
          id: 2,
          title: 'Point Of Sale (POS)',
          description: 'Aplikasi manajemen kasir dan penjualan barang kolaboratif dengan midtrans, notifikasi real-time, dan laporan penjualan.',
          image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
          liveUrl: 'https://taskmanager-demo.com',
          codeUrl: 'https://github.com/username/taskmanager'
        },
        {
          id: 3,
          title: 'Mekar Budaya',
          description: 'Aplikasi company profile untuk salah satu organisasi di Lembang dengan dashboard analitik.',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          category: 'web',
          status: 'Selesai',
          color: '#ec4899',
          tags: ['Company Profile', 'Organisasi', 'Responsive'],
          technologies: [
            { name: 'React', icon: '🐦' },
            { name: 'Laravel', icon: '🎯' },
            { name: 'MySQL', icon: '🔥' },
            { name: 'Tailwind', icon: '📊' }
          ],
          liveUrl: '#',
          codeUrl: 'https://github.com/username/healthapp'
        },
        {
          id: 4,
          title: 'Website Perpustakaan Digital',
          description: 'Website perpustakaan digital untuk mengelola buku, peminjaman, dan pengembalian buku secara digital.',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
          codeUrl: 'https://github.com/username/social-dashboard'
        },
        {
          id: 5,
          title: 'Sidesa Digital',
          description: 'Sistem informasi pelayanan desa untuk pengajuan surat secara digital.',
          image: 'https://images.unsplash.com/photo-1620336655055-bd87c5d1d73f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
          liveUrl: '#',
          codeUrl: 'https://github.com/username/crypto-tracker'
        },
        {
          id: 6,
          title: 'Wedding Organizer',
          description: 'Company profile untuk wedding organizer Elenio Wedding Planner dengan desain elegan.',
          image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          category: 'web',
          status: 'Selesai',
          color: '#3b82f6',
          tags: ['Company Profile', 'Wedding', 'Elegant'],
          technologies: [
            { name: 'Vue.js', icon: '🟢' },
            { name: 'Tailwind', icon: '🐬' },
          ],
          liveUrl: '#',
          codeUrl: 'https://github.com/username/lms-system'
        },
        {
          id: 7,
          title: 'Pembayaran Listrik',
          description: 'Sistem informasi yang mengelola pembayaran token listrik dengan integrasi PLN.',
          image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
          image: 'https://images.unsplash.com/photo-1489599809516-9827b6d1cf13?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
          codeUrl: 'https://github.com/username/lms-system'
        },
        {
          id: 9,
          title: 'Arisan Digital',
          description: 'Sistem informasi untuk pengelolaan arisan secara digital dan transparan.',
          image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
          liveUrl: '#',
          codeUrl: 'https://github.com/username/crypto-tracker'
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

/* Custom transition delays */
.delay-300 {
  animation-delay: 300ms;
}

.delay-700 {
  animation-delay: 700ms;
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

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Custom scrollbar */
:deep(.dark) ::-webkit-scrollbar {
  width: 10px;
}

:deep(.dark) ::-webkit-scrollbar-track {
  background: rgba(30, 41, 59, 0.5);
  border-radius: 5px;
}

:deep(.dark) ::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #06b6d4, #8b5cf6);
  border-radius: 5px;
}

:deep(.dark) ::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #0891b2, #7c3aed);
}

:deep(.light) ::-webkit-scrollbar {
  width: 10px;
}

:deep(.light) ::-webkit-scrollbar-track {
  background: rgba(226, 232, 240, 0.5);
  border-radius: 5px;
}

:deep(.light) ::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #0891b2, #7c3aed);
  border-radius: 5px;
}

:deep(.light) ::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #06b6d4, #8b5cf6);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .project-card {
    animation-delay: 0ms !important;
  }
  
  .grid {
    gap: 1.5rem;
  }
  
  h1 {
    font-size: 2rem;
  }
  
  .text-lg {
    font-size: 1rem;
  }
}

@media (max-width: 640px) {
  .project-card {
    margin-bottom: 1rem;
  }
  
  .flex-wrap {
    gap: 0.5rem;
  }
  
  button {
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
  }
  
  .project-card .p-6 {
    padding: 1rem;
  }
}

/* Performance optimizations */
img {
  will-change: transform;
}

.project-card {
  will-change: transform, opacity;
}

/* Smooth transitions */
* {
  transition-property: background-color, border-color, color, fill, stroke, opacity, box-shadow, transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}
</style>