<template>
<!-- Pendidikan Formal Card -->
        <div class="relative group animate-slide-up" style="animation-delay: 0.7s;">
          <!-- Card background -->
          <div 
            :class="[
              'absolute -inset-1 bg-gradient-to-r via-transparent rounded-xl md:rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500',
              activeTheme === 'dark' 
                ? 'from-cyan-500/10 md:from-cyan-500/20 to-purple-500/10 md:to-purple-500/20' 
                : 'from-cyan-400/10 md:from-cyan-400/20 to-purple-400/10 md:to-purple-400/20'
            ]"
          ></div>
          
          <div 
            :class="[
              'relative backdrop-blur-sm rounded-xl md:rounded-2xl border p-4 md:p-6 lg:p-7 h-full',
              activeTheme === 'dark' 
                ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-cyan-500/10 md:border-cyan-500/20' 
                : 'bg-gradient-to-br from-white/90 to-gray-50/90 border-cyan-400/20 md:border-cyan-500/30'
            ]"
          >
            <!-- Header -->
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-6 md:mb-8">
              <div class="flex items-center gap-3 md:gap-4">
                <div 
                  :class="[
                    'w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center shadow-md md:shadow-lg flex-shrink-0',
                    activeTheme === 'dark' 
                      ? 'bg-gradient-to-br from-cyan-500 to-cyan-600' 
                      : 'bg-gradient-to-br from-cyan-400 to-cyan-500'
                  ]"
                >
                  <span class="text-white text-xl md:text-2xl"><font-awesome-icon :icon="['fas', 'graduation-cap']" /></span>
                </div>
                <div>
                  <h3 
                    :class="[
                      'text-lg md:text-xl lg:text-2xl font-bold',
                      activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                    ]"
                  >
                    Pendidikan Formal
                  </h3>
                  <p 
                    :class="[
                      'text-xs md:text-sm',
                      activeTheme === 'dark' ? 'text-cyan-300' : 'text-cyan-600'
                    ]"
                  >
                    Perjalanan Akademik
                  </p>
                </div>
              </div>
              <div 
                :class="[
                  'text-xs px-2 py-1 md:px-3 md:py-1 rounded-full border self-start',
                  activeTheme === 'dark' 
                    ? 'bg-cyan-500/10 md:bg-cyan-500/20 text-cyan-300 border-cyan-500/20 md:border-cyan-500/30' 
                    : 'bg-cyan-100 text-cyan-700 border-cyan-300'
                ]"
              >
                2012 - 2023
              </div>
            </div>

            <!-- Education Timeline -->
            <div class="space-y-4 md:space-y-6">
              <!-- Kuliah -->
              <div 
                :class="[
                  'flex flex-col sm:flex-row gap-3 md:gap-4 p-3 md:p-4 rounded-lg md:rounded-xl border transition-all duration-300 group/item',
                  activeTheme === 'dark' 
                    ? 'bg-slate-800/50 border-slate-700/50 hover:border-cyan-500/20 md:hover:border-cyan-500/30' 
                    : 'bg-gray-50/50 border-gray-200 hover:border-cyan-500/30'
                ]"
              >
                <div class="flex-shrink-0">
                  <div 
                    :class="[
                      'w-8 h-8 md:w-10 md:h-10 rounded-md md:rounded-lg flex items-center justify-center',
                      activeTheme === 'dark' 
                        ? 'bg-gradient-to-br from-cyan-500/15 to-purple-500/15' 
                        : 'bg-gradient-to-br from-cyan-400/10 to-purple-400/10'
                    ]"
                  >
                    <span 
                      :class="activeTheme === 'dark' ? 'text-cyan-400 text-base md:text-lg' : 'text-cyan-500 text-base md:text-lg'"
                    ><font-awesome-icon :icon="['fas', 'school']" /></span>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex flex-col gap-1 md:gap-2 mb-1 md:mb-2">
                    <h4 
                      :class="[
                        'text-base md:text-lg font-semibold text-white truncate',
                        activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                      ]"
                    >
                      Universitas Wanita Internasional
                    </h4>
                    <div class="flex flex-wrap items-center justify-between gap-1 md:gap-2">
                      <p 
                        :class="activeTheme === 'dark' ? 'text-gray-300 text-sm' : 'text-gray-600 text-sm'"
                      >
                        Prodi Informatika
                      </p>
                      <span 
                        :class="[
                          'text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full border w-fit',
                          activeTheme === 'dark' 
                            ? 'bg-cyan-500/10 md:bg-cyan-500/20 text-cyan-300 border-cyan-500/20 md:border-cyan-500/30' 
                            : 'bg-cyan-100 text-cyan-700 border-cyan-300'
                        ]"
                      >
                        2023-2027
                      </span>
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-1.5 md:gap-2 mt-2 md:mt-3">
                    <span 
                      :class="[
                        'inline-flex items-center gap-1 px-2 py-0.5 md:px-2 md:py-1 text-xs rounded-full border',
                        activeTheme === 'dark' 
                          ? 'bg-cyan-500/5 md:bg-cyan-500/10 text-cyan-300 border-cyan-500/10 md:border-cyan-500/20' 
                          : 'bg-cyan-50 text-cyan-700 border-cyan-200'
                      ]"
                    >
                      <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
                      </svg>
                      4 Tahun
                    </span>
                    <span 
                      :class="[
                        'inline-flex items-center gap-1 px-2 py-0.5 md:px-2 md:py-1 text-xs rounded-full border',
                        activeTheme === 'dark' 
                          ? 'bg-purple-500/5 md:bg-purple-500/10 text-purple-300 border-purple-500/10 md:border-purple-500/20' 
                          : 'bg-purple-50 text-purple-700 border-purple-200'
                      ]"
                    >
                      <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                      </svg>
                      Teknologi
                    </span>
                  </div>
                </div>
              </div>

              <!-- SMK -->
              <div 
                :class="[
                  'flex flex-col sm:flex-row gap-3 md:gap-4 p-3 md:p-4 rounded-lg md:rounded-xl border transition-all duration-300 group/item',
                  activeTheme === 'dark' 
                    ? 'bg-slate-800/50 border-slate-700/50 hover:border-cyan-500/20 md:hover:border-cyan-500/30' 
                    : 'bg-gray-50/50 border-gray-200 hover:border-cyan-500/30'
                ]"
              >
                <div class="flex-shrink-0">
                  <div 
                    :class="[
                      'w-8 h-8 md:w-10 md:h-10 rounded-md md:rounded-lg flex items-center justify-center',
                      activeTheme === 'dark' 
                        ? 'bg-gradient-to-br from-cyan-500/15 to-purple-500/15' 
                        : 'bg-gradient-to-br from-cyan-400/10 to-purple-400/10'
                    ]"
                  >
                    <span 
                      :class="activeTheme === 'dark' ? 'text-cyan-400 text-base md:text-lg' : 'text-cyan-500 text-base md:text-lg'"
                    ><font-awesome-icon :icon="['fas', 'school']" /></span>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex flex-col gap-1 md:gap-2 mb-1 md:mb-2">
                    <h4 
                      :class="[
                        'text-base md:text-lg font-semibold truncate',
                        activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                      ]"
                    >
                      SMK BUDI BAKTI CIMIDEY
                    </h4>
                    <div class="flex flex-wrap items-center justify-between gap-1 md:gap-2">
                      <p 
                        :class="activeTheme === 'dark' ? 'text-gray-300 text-sm' : 'text-gray-600 text-sm'"
                      >
                        Jurusan RPL
                      </p>
                      <span 
                        :class="[
                          'text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full border w-fit',
                          activeTheme === 'dark' 
                            ? 'bg-cyan-500/10 md:bg-cyan-500/20 text-cyan-300 border-cyan-500/20 md:border-cyan-500/30' 
                            : 'bg-cyan-100 text-cyan-700 border-cyan-300'
                        ]"
                      >
                        2020 - 2023
                      </span>
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-1.5 md:gap-2 mt-2 md:mt-3">
                    <span 
                      :class="[
                        'inline-flex items-center gap-1 px-2 py-0.5 md:px-2 md:py-1 text-xs rounded-full border',
                        activeTheme === 'dark' 
                          ? 'bg-cyan-500/5 md:bg-cyan-500/10 text-cyan-300 border-cyan-500/10 md:border-cyan-500/20' 
                          : 'bg-cyan-50 text-cyan-700 border-cyan-200'
                      ]"
                    >
                      <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
                      </svg>
                      3 Tahun
                    </span>
                    <span 
                      :class="[
                        'inline-flex items-center gap-1 px-2 py-0.5 md:px-2 md:py-1 text-xs rounded-full border',
                        activeTheme === 'dark' 
                          ? 'bg-purple-500/5 md:bg-purple-500/10 text-purple-300 border-purple-500/10 md:border-purple-500/20' 
                          : 'bg-purple-50 text-purple-700 border-purple-200'
                      ]"
                    >
                      <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                      </svg>
                      Teknologi
                    </span>
                  </div>
                </div>
              </div>

              <!-- MTs -->
              <div 
                :class="[
                  'flex flex-col sm:flex-row gap-3 md:gap-4 p-3 md:p-4 rounded-lg md:rounded-xl border transition-all duration-300 group/item',
                  activeTheme === 'dark' 
                    ? 'bg-slate-800/50 border-slate-700/50 hover:border-cyan-500/20 md:hover:border-cyan-500/30' 
                    : 'bg-gray-50/50 border-gray-200 hover:border-cyan-500/30'
                ]"
              >
                <div class="flex-shrink-0">
                  <div 
                    :class="[
                      'w-8 h-8 md:w-10 md:h-10 rounded-md md:rounded-lg flex items-center justify-center',
                      activeTheme === 'dark' 
                        ? 'bg-gradient-to-br from-cyan-500/15 to-purple-500/15' 
                        : 'bg-gradient-to-br from-cyan-400/10 to-purple-400/10'
                    ]"
                  >
                    <span 
                      :class="activeTheme === 'dark' ? 'text-cyan-400 text-base md:text-lg' : 'text-cyan-500 text-base md:text-lg'"
                    ><font-awesome-icon :icon="['fas', 'school']" /></span>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex flex-col gap-1 md:gap-2 mb-1 md:mb-2">
                    <h4 
                      :class="[
                        'text-base md:text-lg font-semibold truncate',
                        activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                      ]"
                    >
                      MTs MA SUKAWENING
                    </h4>
                    <div class="flex flex-wrap items-center justify-between gap-1 md:gap-2">
                      <p 
                        :class="activeTheme === 'dark' ? 'text-gray-300 text-sm' : 'text-gray-600 text-sm'"
                      >
                        Madrasah Tsanawiyah
                      </p>
                      <span 
                        :class="[
                          'text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full border w-fit',
                          activeTheme === 'dark' 
                            ? 'bg-cyan-500/10 md:bg-cyan-500/20 text-cyan-300 border-cyan-500/20 md:border-cyan-500/30' 
                            : 'bg-cyan-100 text-cyan-700 border-cyan-300'
                        ]"
                      >
                        2017 - 2020
                      </span>
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-1.5 md:gap-2 mt-2 md:mt-3">
                    <span 
                      :class="[
                        'inline-flex items-center gap-1 px-2 py-0.5 md:px-2 md:py-1 text-xs rounded-full border',
                        activeTheme === 'dark' 
                          ? 'bg-cyan-500/5 md:bg-cyan-500/10 text-cyan-300 border-cyan-500/10 md:border-cyan-500/20' 
                          : 'bg-cyan-50 text-cyan-700 border-cyan-200'
                      ]"
                    >
                      <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
                      </svg>
                      3 Tahun
                    </span>
                    <span 
                      :class="[
                        'inline-flex items-center gap-1 px-2 py-0.5 md:px-2 md:py-1 text-xs rounded-full border',
                        activeTheme === 'dark' 
                          ? 'bg-purple-500/5 md:bg-purple-500/10 text-purple-300 border-purple-500/10 md:border-purple-500/20' 
                          : 'bg-purple-50 text-purple-700 border-purple-200'
                      ]"
                    >
                      <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                      </svg>
                      Madrasah
                    </span>
                  </div>
                </div>
              </div>

              <!-- MI -->
              <div 
                :class="[
                  'flex flex-col sm:flex-row gap-3 md:gap-4 p-3 md:p-4 rounded-lg md:rounded-xl border transition-all duration-300 group/item',
                  activeTheme === 'dark' 
                    ? 'bg-slate-800/50 border-slate-700/50 hover:border-cyan-500/20 md:hover:border-cyan-500/30' 
                    : 'bg-gray-50/50 border-gray-200 hover:border-cyan-500/30'
                ]"
              >
                <div class="flex-shrink-0">
                  <div 
                    :class="[
                      'w-8 h-8 md:w-10 md:h-10 rounded-md md:rounded-lg flex items-center justify-center',
                      activeTheme === 'dark' 
                        ? 'bg-gradient-to-br from-cyan-500/15 to-purple-500/15' 
                        : 'bg-gradient-to-br from-cyan-400/10 to-purple-400/10'
                    ]"
                  >
                    <span 
                      :class="activeTheme === 'dark' ? 'text-cyan-400 text-base md:text-lg' : 'text-cyan-500 text-base md:text-lg'"
                    ><font-awesome-icon :icon="['fas', 'school']" /></span>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex flex-col gap-1 md:gap-2 mb-1 md:mb-2">
                    <h4 
                      :class="[
                        'text-base md:text-lg font-semibold truncate',
                        activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                      ]"
                    >
                      MI SUKAWENING
                    </h4>
                    <div class="flex flex-wrap items-center justify-between gap-1 md:gap-2">
                      <p 
                        :class="activeTheme === 'dark' ? 'text-gray-300 text-sm' : 'text-gray-600 text-sm'"
                      >
                        Madrasah Ibtidaiyah
                      </p>
                      <span 
                        :class="[
                          'text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full border w-fit',
                          activeTheme === 'dark' 
                            ? 'bg-cyan-500/10 md:bg-cyan-500/20 text-cyan-300 border-cyan-500/20 md:border-cyan-500/30' 
                            : 'bg-cyan-100 text-cyan-700 border-cyan-300'
                        ]"
                      >
                        2012 - 2017
                      </span>
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-1.5 md:gap-2 mt-2 md:mt-3">
                    <span 
                      :class="[
                        'inline-flex items-center gap-1 px-2 py-0.5 md:px-2 md:py-1 text-xs rounded-full border',
                        activeTheme === 'dark' 
                          ? 'bg-cyan-500/5 md:bg-cyan-500/10 text-cyan-300 border-cyan-500/10 md:border-cyan-500/20' 
                          : 'bg-cyan-50 text-cyan-700 border-cyan-200'
                      ]"
                    >
                      <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
                      </svg>
                      6 Tahun
                    </span>
                    <span 
                      :class="[
                        'inline-flex items-center gap-1 px-2 py-0.5 md:px-2 md:py-1 text-xs rounded-full border',
                        activeTheme === 'dark' 
                          ? 'bg-purple-500/5 md:bg-purple-500/10 text-purple-300 border-purple-500/10 md:border-purple-500/20' 
                          : 'bg-purple-50 text-purple-700 border-purple-200'
                      ]"
                    >
                      <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                      </svg>
                      Dasar
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Skills learned -->
            <div class="mt-6 md:mt-8 space-y-3 md:space-y-4">
              <h5 
                :class="[
                  'font-semibold flex items-center gap-2 text-sm md:text-base',
                  activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                ]"
              >
                <span 
                  :class="[
                    'w-1.5 h-1.5 md:w-2 md:h-2 rounded-full flex-shrink-0',
                    activeTheme === 'dark' ? 'bg-cyan-500' : 'bg-cyan-400'
                  ]"
                ></span>
                Kompetensi yang Dikuasai
              </h5>
              <div class="flex flex-wrap gap-1.5 md:gap-2">
                <span 
                  :class="[
                    'skill-badge text-xs px-2 py-1 md:px-3 md:py-1.5',
                    activeTheme === 'dark' ? 'skill-badge-dark' : 'skill-badge-light'
                  ]"
                >
                  Pemrograman
                </span>
                <span 
                  :class="[
                    'skill-badge text-xs px-2 py-1 md:px-3 md:py-1.5',
                    activeTheme === 'dark' ? 'skill-badge-dark' : 'skill-badge-light'
                  ]"
                >
                  Database
                </span>
                <span 
                  :class="[
                    'skill-badge text-xs px-2 py-1 md:px-3 md:py-1.5',
                    activeTheme === 'dark' ? 'skill-badge-dark' : 'skill-badge-light'
                  ]"
                >
                  UI/UX Design
                </span>
                <span 
                  :class="[
                    'skill-badge text-xs px-2 py-1 md:px-3 md:py-1.5',
                    activeTheme === 'dark' ? 'skill-badge-dark' : 'skill-badge-light'
                  ]"
                >
                  Web Development
                </span>
                <span 
                  :class="[
                    'skill-badge text-xs px-2 py-1 md:px-3 md:py-1.5 hidden sm:inline-block',
                    activeTheme === 'dark' ? 'skill-badge-dark' : 'skill-badge-light'
                  ]"
                >
                  Software Engineering
                </span>
              </div>
            </div>

            <!-- Floating elements -->
            <div 
              :class="[
                'absolute -top-2 -right-2 md:-top-3 md:-right-3 w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center animate-bounce-slow',
                activeTheme === 'dark' 
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-500' 
                  : 'bg-gradient-to-r from-cyan-400 to-purple-500'
              ]"
            >
              <svg class="w-3 h-3 md:w-4 md:h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
            </div>
          </div>
        </div>
</template>

<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faGraduationCap, faSchool } from '@fortawesome/free-solid-svg-icons'

library.add(faGraduationCap, faSchool)

defineProps({
  activeTheme: { type: String, required: true }
})
</script>
