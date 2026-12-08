<template>
<!-- Pengalaman Organisasi Card -->
        <div class="relative group animate-slide-up" style="animation-delay: 0.9s;">
          <!-- Card background -->
          <div 
            :class="[
              'absolute -inset-1 bg-gradient-to-r via-transparent rounded-xl md:rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500',
              activeTheme === 'dark' 
                ? 'from-purple-500/10 md:from-purple-500/20 to-pink-500/10 md:to-pink-500/20' 
                : 'from-purple-400/10 md:from-purple-400/20 to-pink-400/10 md:to-pink-400/20'
            ]"
          ></div>
          
          <div 
            :class="[
              'relative backdrop-blur-sm rounded-xl md:rounded-2xl border p-4 md:p-6 lg:p-7 h-full',
              activeTheme === 'dark' 
                ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-purple-500/10 md:border-purple-500/20' 
                : 'bg-gradient-to-br from-white/90 to-gray-50/90 border-purple-400/20 md:border-purple-500/30'
            ]"
          >
            <!-- Header -->
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-6 md:mb-8">
              <div class="flex items-center gap-3 md:gap-4">
                <div 
                  :class="[
                    'w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center shadow-md md:shadow-lg flex-shrink-0',
                    activeTheme === 'dark' 
                      ? 'bg-gradient-to-br from-purple-500 to-purple-600' 
                      : 'bg-gradient-to-br from-purple-400 to-purple-500'
                  ]"
                >
                  <span class="text-white text-xl md:text-2xl"><font-awesome-icon :icon="['fas', 'medal']" /></span>
                </div>
                <div>
                  <h3 
                    :class="[
                      'text-lg md:text-xl lg:text-2xl font-bold',
                      activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                    ]"
                  >
                    Pengalaman Organisasi
                  </h3>
                  <p 
                    :class="[
                      'text-xs md:text-sm',
                      activeTheme === 'dark' ? 'text-purple-300' : 'text-purple-600'
                    ]"
                  >
                    Kepemimpinan & Soft Skills
                  </p>
                </div>
              </div>
              <div 
                :class="[
                  'text-xs px-2 py-1 md:px-3 md:py-1 rounded-full border self-start',
                  activeTheme === 'dark' 
                    ? 'bg-purple-500/10 md:bg-purple-500/20 text-purple-300 border-purple-500/20 md:border-purple-500/30' 
                    : 'bg-purple-100 text-purple-700 border-purple-300'
                ]"
              >
                Multiple Roles
              </div>
            </div>

            <!-- Organization Timeline -->
            <div class="space-y-4 md:space-y-6">
              <!-- Pradana Putra -->
              <div 
                :class="[
                  'p-3 md:p-4 rounded-lg md:rounded-xl border',
                  activeTheme === 'dark' 
                    ? 'bg-gradient-to-r from-purple-500/5 to-pink-500/5 md:from-purple-500/10 md:to-pink-500/10 border-purple-500/10 md:border-purple-500/20' 
                    : 'bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200'
                ]"
              >
                <div class="flex flex-col sm:flex-row items-start gap-3 md:gap-4">
                  <div class="flex-shrink-0">
                    <div 
                      :class="[
                        'w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center shadow-md md:shadow-lg',
                        activeTheme === 'dark' 
                          ? 'bg-gradient-to-br from-pink-500 to-pink-600' 
                          : 'bg-gradient-to-br from-pink-400 to-pink-500'
                      ]"
                    >
                      <span class="text-white text-lg md:text-xl"><font-awesome-icon :icon="['fas', 'crown']" /></span>
                    </div>
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex flex-col gap-1 md:gap-2 mb-2 md:mb-3">
                      <div class="flex flex-wrap items-center justify-between gap-1 md:gap-2">
                        <h4 
                          :class="[
                            'text-base md:text-lg lg:text-lg font-bold',
                            activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                          ]"
                        >
                          Pradana Putra
                        </h4>
                        <span 
                          :class="[
                            'text-xs px-2 py-0.5 md:px-2 md:py-1 rounded-full w-fit',
                            activeTheme === 'dark' 
                              ? 'bg-pink-500/20 md:bg-pink-500/30 text-pink-200' 
                              : 'bg-pink-100 text-pink-700'
                          ]"
                        >
                          2022-2023
                        </span>
                      </div>
                      <p 
                        :class="[
                          'text-sm md:text-base',
                          activeTheme === 'dark' ? 'text-gray-200' : 'text-gray-700'
                        ]"
                      >
                        SMK Budi Bakti Cimadey
                      </p>
                    </div>
                    <p 
                      :class="[
                        'text-sm leading-relaxed mb-3 line-clamp-2 md:line-clamp-none',
                        activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                      ]"
                    >
                      Memimpin organisasi pramuka sebagai ketua, bertanggung jawab atas kegiatan, pelatihan, dan pengembangan anggota.
                    </p>
                    <div class="flex items-center gap-2 mt-3 md:mt-4">
                      <div 
                        :class="[
                          'w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center flex-shrink-0',
                          activeTheme === 'dark' 
                            ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 md:from-yellow-500/30 md:to-orange-500/30' 
                            : 'bg-gradient-to-r from-yellow-100 to-orange-100'
                        ]"
                      >
                        <svg 
                          class="w-3 h-3 md:w-4 md:h-4" 
                          :class="activeTheme === 'dark' ? 'text-yellow-400' : 'text-yellow-500'"
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                        </svg>
                      </div>
                      <span 
                        :class="[
                          'text-xs md:text-sm font-medium truncate',
                          activeTheme === 'dark' ? 'text-pink-300' : 'text-pink-600'
                        ]"
                      >
                        Pencapaian Kepemimpinan Tertinggi
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Pramuka -->
              <div 
                :class="[
                  'flex flex-col sm:flex-row gap-3 md:gap-4 p-3 md:p-4 rounded-lg md:rounded-xl border transition-all duration-300',
                  activeTheme === 'dark' 
                    ? 'bg-slate-800/50 border-slate-700/50 hover:border-purple-500/20 md:hover:border-purple-500/30' 
                    : 'bg-gray-50/50 border-gray-200 hover:border-purple-500/30'
                ]"
              >
                <div class="flex-shrink-0">
                  <div 
                    :class="[
                      'w-8 h-8 md:w-10 md:h-10 rounded-md md:rounded-lg flex items-center justify-center',
                      activeTheme === 'dark' 
                        ? 'bg-gradient-to-br from-yellow-500/15 to-orange-500/15' 
                        : 'bg-gradient-to-br from-yellow-400/10 to-orange-400/10'
                    ]"
                  >
                    <span 
                      :class="activeTheme === 'dark' ? 'text-yellow-400 text-base md:text-lg' : 'text-yellow-500 text-base md:text-lg'"
                    ><font-awesome-icon :icon="['fas', 'fire']" /></span>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex flex-col gap-1 md:gap-2 mb-2">
                    <div class="flex flex-wrap items-center justify-between gap-1 md:gap-2">
                      <h4 
                        :class="[
                          'text-base md:text-lg font-semibold',
                          activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                        ]"
                      >
                        PRAMUKA
                      </h4>
                      <span 
                        :class="[
                          'text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full border w-fit',
                          activeTheme === 'dark' 
                            ? 'bg-yellow-500/10 md:bg-yellow-500/20 text-yellow-300 border-yellow-500/20 md:border-yellow-500/30' 
                            : 'bg-yellow-100 text-yellow-700 border-yellow-300'
                        ]"
                      >
                        Anggota Aktif
                      </span>
                    </div>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 mt-2 md:mt-3">
                    <div 
                      :class="[
                        'p-2 md:p-3 rounded-lg border',
                        activeTheme === 'dark' 
                          ? 'bg-slate-800/30 border-slate-700/30' 
                          : 'bg-white/50 border-gray-200'
                      ]"
                    >
                      <div class="flex items-center gap-1.5 md:gap-2 mb-1 md:mb-2">
                        <div 
                          :class="[
                            'w-5 h-5 md:w-6 md:h-6 rounded-md flex items-center justify-center flex-shrink-0',
                            activeTheme === 'dark' 
                              ? 'bg-yellow-500/15 md:bg-yellow-500/20' 
                              : 'bg-yellow-100'
                          ]"
                        >
                          <svg 
                            class="w-2.5 h-2.5 md:w-3 md:h-3" 
                            :class="activeTheme === 'dark' ? 'text-yellow-400' : 'text-yellow-500'"
                            fill="currentColor" 
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                          </svg>
                        </div>
                        <span 
                          :class="[
                            'text-xs md:text-sm font-medium truncate',
                            activeTheme === 'dark' ? 'text-yellow-300' : 'text-yellow-600'
                          ]"
                        >
                          Kepemimpinan
                        </span>
                      </div>
                      <p 
                        :class="activeTheme === 'dark' ? 'text-gray-300 text-xs' : 'text-gray-600 text-xs'"
                      >
                        Pengembangan karakter
                      </p>
                    </div>
                    <div 
                      :class="[
                        'p-2 md:p-3 rounded-lg border',
                        activeTheme === 'dark' 
                          ? 'bg-slate-800/30 border-slate-700/30' 
                          : 'bg-white/50 border-gray-200'
                      ]"
                    >
                      <div class="flex items-center gap-1.5 md:gap-2 mb-1 md:mb-2">
                        <div 
                          :class="[
                            'w-5 h-5 md:w-6 md:h-6 rounded-md flex items-center justify-center flex-shrink-0',
                            activeTheme === 'dark' 
                              ? 'bg-orange-500/15 md:bg-orange-500/20' 
                              : 'bg-orange-100'
                          ]"
                        >
                          <svg 
                            class="w-2.5 h-2.5 md:w-3 md:h-3" 
                            :class="activeTheme === 'dark' ? 'text-orange-400' : 'text-orange-500'"
                            fill="currentColor" 
                            viewBox="0 0 20 20"
                          >
                            <path fill-rule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clip-rule="evenodd"/>
                          </svg>
                        </div>
                        <span 
                          :class="[
                            'text-xs md:text-sm font-medium truncate',
                            activeTheme === 'dark' ? 'text-orange-300' : 'text-orange-600'
                          ]"
                        >
                          Teamwork
                        </span>
                      </div>
                      <p 
                        :class="activeTheme === 'dark' ? 'text-gray-300 text-xs' : 'text-gray-600 text-xs'"
                      >
                        Kerja sama dalam tim
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Ketua OSIS -->
              <div 
                :class="[
                  'flex flex-col sm:flex-row gap-3 md:gap-4 p-3 md:p-4 rounded-lg md:rounded-xl border transition-all duration-300',
                  activeTheme === 'dark' 
                    ? 'bg-slate-800/50 border-slate-700/50 hover:border-purple-500/20 md:hover:border-purple-500/30' 
                    : 'bg-gray-50/50 border-gray-200 hover:border-purple-500/30'
                ]"
              >
                <div class="flex-shrink-0">
                  <div 
                    :class="[
                      'w-8 h-8 md:w-10 md:h-10 rounded-md md:rounded-lg flex items-center justify-center',
                      activeTheme === 'dark' 
                        ? 'bg-gradient-to-br from-blue-500/15 to-indigo-500/15' 
                        : 'bg-gradient-to-br from-blue-400/10 to-indigo-400/10'
                    ]"
                  >
                    <span 
                      :class="activeTheme === 'dark' ? 'text-blue-400 text-base md:text-lg' : 'text-blue-500 text-base md:text-lg'"
                    ><font-awesome-icon :icon="['fas', 'user-graduate']" /></span>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex flex-col gap-1 md:gap-2 mb-2">
                    <div class="flex flex-wrap items-center justify-between gap-1 md:gap-2">
                      <h4 
                        :class="[
                          'text-base md:text-lg font-semibold',
                          activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                        ]"
                      >
                        Ketua OSIS
                      </h4>
                      <span 
                        :class="[
                          'text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full border w-fit',
                          activeTheme === 'dark' 
                            ? 'bg-blue-500/10 md:bg-blue-500/20 text-blue-300 border-blue-500/20 md:border-blue-500/30' 
                            : 'bg-blue-100 text-blue-700 border-blue-300'
                        ]"
                      >
                        2019-2020
                      </span>
                    </div>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-gray-300 text-sm' : 'text-gray-600 text-sm'"
                    >
                      MTs MA SUKAWENING
                    </p>
                  </div>
                  <p 
                    :class="[
                      'text-sm mb-3 line-clamp-2 md:line-clamp-none',
                      activeTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                    ]"
                  >
                    Memimpin organisasi intra sekolah osis sebagai ketua, bertanggung jawab atas kegiatan dan pengembangan anggota.
                  </p>
                  <div class="flex items-center gap-2">
                    <div 
                      :class="[
                        'w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center flex-shrink-0',
                        activeTheme === 'dark' 
                          ? 'bg-gradient-to-r from-blue-500/20 to-indigo-500/20 md:from-blue-500/30 md:to-indigo-500/30' 
                          : 'bg-gradient-to-r from-blue-100 to-indigo-100'
                      ]"
                    >
                      <svg 
                        class="w-3 h-3 md:w-4 md:h-4" 
                        :class="activeTheme === 'dark' ? 'text-blue-400' : 'text-blue-500'"
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                      >
                        <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                      </svg>
                    </div>
                    <span 
                      :class="[
                        'text-xs md:text-sm font-medium truncate',
                        activeTheme === 'dark' ? 'text-blue-300' : 'text-blue-600'
                      ]"
                    >
                      Leadership Achievement
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Skills gained -->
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
                    activeTheme === 'dark' ? 'bg-purple-500' : 'bg-purple-400'
                  ]"
                ></span>
                Soft Skills yang Dikembangkan
              </h5>
              <div class="flex flex-wrap gap-1.5 md:gap-2">
                <span 
                  :class="[
                    'soft-skill-badge text-xs px-2 py-1 md:px-3 md:py-1.5',
                    activeTheme === 'dark' ? 'soft-skill-badge-dark' : 'soft-skill-badge-light'
                  ]"
                >
                  Leadership
                </span>
                <span 
                  :class="[
                    'soft-skill-badge text-xs px-2 py-1 md:px-3 md:py-1.5',
                    activeTheme === 'dark' ? 'soft-skill-badge-dark' : 'soft-skill-badge-light'
                  ]"
                >
                  Public Speaking
                </span>
                <span 
                  :class="[
                    'soft-skill-badge text-xs px-2 py-1 md:px-3 md:py-1.5 hidden sm:inline-block',
                    activeTheme === 'dark' ? 'soft-skill-badge-dark' : 'soft-skill-badge-light'
                  ]"
                >
                  Problem Solving
                </span>
                <span 
                  :class="[
                    'soft-skill-badge text-xs px-2 py-1 md:px-3 md:py-1.5',
                    activeTheme === 'dark' ? 'soft-skill-badge-dark' : 'soft-skill-badge-light'
                  ]"
                >
                  Time Management
                </span>
                <span 
                  :class="[
                    'soft-skill-badge text-xs px-2 py-1 md:px-3 md:py-1.5 hidden sm:inline-block',
                    activeTheme === 'dark' ? 'soft-skill-badge-dark' : 'soft-skill-badge-light'
                  ]"
                >
                  Responsibility
                </span>
                <span 
                  :class="[
                    'soft-skill-badge text-xs px-2 py-1 md:px-3 md:py-1.5',
                    activeTheme === 'dark' ? 'soft-skill-badge-dark' : 'soft-skill-badge-light'
                  ]"
                >
                  Teamwork
                </span>
                <span 
                  :class="[
                    'soft-skill-badge text-xs px-2 py-1 md:px-3 md:py-1.5',
                    activeTheme === 'dark' ? 'soft-skill-badge-dark' : 'soft-skill-badge-light'
                  ]"
                >
                  Communication
                </span>
              </div>
            </div>

            <!-- Floating elements -->
            <div 
              :class="[
                'absolute -bottom-2 -left-2 md:-bottom-3 md:-left-3 w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center animate-bounce-slow',
                activeTheme === 'dark' 
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                  : 'bg-gradient-to-r from-purple-400 to-pink-500'
              ]"
              style="animation-delay: 0.3s;"
            >
              <svg class="w-3 h-3 md:w-4 md:h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"/>
              </svg>
            </div>
          </div>
        </div>
</template>

<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faMedal, faCrown, faFire, faUserGraduate } from '@fortawesome/free-solid-svg-icons'

library.add(faMedal, faCrown, faFire, faUserGraduate)

defineProps({
  activeTheme: { type: String, required: true }
})
</script>
