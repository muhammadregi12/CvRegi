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
    
    <!-- Floating icons - hidden di mobile kecil -->
    <div 
      :class="[
        'absolute top-1/4 left-4 md:left-10 text-3xl md:text-4xl animate-float hidden sm:block',
        activeTheme === 'dark' ? 'text-cyan-400/20' : 'text-cyan-500/30'
      ]"
    >🎓</div>
    <div 
      :class="[
        'absolute bottom-1/4 right-4 md:right-10 text-3xl md:text-4xl animate-float hidden sm:block',
        activeTheme === 'dark' ? 'text-purple-400/20' : 'text-purple-500/30'
      ]"
      style="animation-delay: 0.5s;"
    >🏆</div>
    <div 
      :class="[
        'absolute top-1/3 right-1/4 text-2xl md:text-3xl animate-float hidden sm:block',
        activeTheme === 'dark' ? 'text-pink-400/20' : 'text-pink-500/30'
      ]"
      style="animation-delay: 1s;"
    >📚</div>

    <div 
      :class="[
        'relative w-full max-w-6xl rounded-2xl md:rounded-3xl backdrop-blur-lg border shadow-xl md:shadow-2xl p-4 md:p-6 lg:p-8 xl:p-10 z-10 mt-4 mb-20 md:my-0',
        activeTheme === 'dark' 
          ? 'bg-gradient-to-br from-slate-900/90 via-slate-800/80 to-slate-900/90 border-white/10' 
          : 'bg-gradient-to-br from-white/90 via-gray-50/90 to-white/90 border-gray-200/50'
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
      
      <!-- Decorative corner elements - hidden di mobile -->
      <div 
        :class="[
          'absolute top-0 left-0 w-12 h-12 md:w-20 md:h-20 border-t-2 border-l-2 rounded-tl-2xl md:rounded-tl-3xl hidden sm:block',
          activeTheme === 'dark' 
            ? 'border-cyan-500/20 md:border-cyan-500/30' 
            : 'border-cyan-400/20 md:border-cyan-500/30'
        ]"
      ></div>
      <div 
        :class="[
          'absolute top-0 right-0 w-12 h-12 md:w-20 md:h-20 border-t-2 border-r-2 rounded-tr-2xl md:rounded-tr-3xl hidden sm:block',
          activeTheme === 'dark' 
            ? 'border-purple-500/20 md:border-purple-500/30' 
            : 'border-purple-400/20 md:border-purple-500/30'
        ]"
      ></div>
      <div 
        :class="[
          'absolute bottom-0 left-0 w-12 h-12 md:w-20 md:h-20 border-b-2 border-l-2 rounded-bl-2xl md:rounded-bl-3xl hidden sm:block',
          activeTheme === 'dark' 
            ? 'border-pink-500/20 md:border-pink-500/30' 
            : 'border-pink-400/20 md:border-pink-500/30'
        ]"
      ></div>
      <div 
        :class="[
          'absolute bottom-0 right-0 w-12 h-12 md:w-20 md:h-20 border-b-2 border-r-2 rounded-br-2xl md:rounded-br-3xl hidden sm:block',
          activeTheme === 'dark' 
            ? 'border-cyan-500/20 md:border-cyan-500/30' 
            : 'border-cyan-400/20 md:border-cyan-500/30'
        ]"
      ></div>

      <!-- Section header -->
      <div class="text-center mb-12 relative">
        <div class="inline-block mb-4">
          <div 
            :class="[
              'w-16 h-1 rounded-full mx-auto mb-4 animate-expand',
              activeTheme === 'dark' 
                ? 'bg-gradient-to-r from-cyan-500 to-purple-500' 
                : 'bg-gradient-to-r from-cyan-400 to-purple-500'
            ]"
          ></div>
          <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 animate-slide-up">
            <span 
              :class="[
                'text-gradient',
                activeTheme === 'dark' 
                  ? 'text-gradient-dark' 
                  : 'text-gradient-light'
              ]"
            >
              Pengalaman Pekerjaan, Organisasi
            </span>
            <br>
            <span 
              :class="[
                'text-gradient-2 text-2xl md:text-3xl',
                activeTheme === 'dark' 
                  ? 'text-gradient-2-dark' 
                  : 'text-gradient-2-light'
              ]"
            >
              & Pendidikan
            </span>
          </h2>
          <div 
            :class="[
              'w-16 h-1 rounded-full mx-auto mt-4 animate-expand',
              activeTheme === 'dark' 
                ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                : 'bg-gradient-to-r from-purple-500 to-pink-400'
            ]"
            style="animation-delay: 0.3s;"
          ></div>
        </div>
        <p 
          :class="[
            'max-w-2xl mx-auto text-lg animate-fade-in',
            activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          ]"
          style="animation-delay: 0.5s;"
        >
          Perjalanan pendidikan dan pengembangan diri melalui organisasi dan riwayat pekerjaan
        </p>
      </div>

      <!-- Pengalaman Kerja (Full Width di bawah) -->
      <div class="mt-5 md:mt-10 lg:mt-12 relative group animate-slide-up" style="animation-delay: 1.1s;">
        <!-- Card background -->
        <div 
          :class="[
            'absolute -inset-1 bg-gradient-to-r via-transparent rounded-xl md:rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500',
            activeTheme === 'dark' 
              ? 'from-green-500/10 md:from-green-500/20 to-emerald-500/10 md:to-emerald-500/20' 
              : 'from-green-400/10 md:from-green-400/20 to-emerald-400/10 md:to-emerald-400/20'
          ]"
        ></div>
        
        <div 
          :class="[
            'relative backdrop-blur-sm rounded-xl md:rounded-2xl border p-4 md:p-6 lg:p-7 h-full',
            activeTheme === 'dark' 
              ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-green-500/10 md:border-green-500/20' 
              : 'bg-gradient-to-br from-white/90 to-gray-50/90 border-green-400/20 md:border-green-500/30'
          ]"
        >
          <!-- Header -->
          <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-6 md:mb-8">
            <div class="flex items-center gap-3 md:gap-4">
              <div 
                :class="[
                  'w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center shadow-md md:shadow-lg flex-shrink-0',
                  activeTheme === 'dark' 
                    ? 'bg-gradient-to-br from-green-500 to-emerald-600' 
                    : 'bg-gradient-to-br from-green-400 to-emerald-500'
                ]"
              >
                <span class="text-white text-xl md:text-2xl">💼</span>
              </div>
              <div>
                <h3 
                  :class="[
                    'text-lg md:text-xl lg:text-2xl font-bold',
                    activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                  ]"
                >
                  Pengalaman Kerja
                </h3>
                <p 
                  :class="[
                    'text-xs md:text-sm',
                    activeTheme === 'dark' ? 'text-green-300' : 'text-green-600'
                  ]"
                >
                  Profesional & Magang
                </p>
              </div>
            </div>
            <div 
              :class="[
                'text-xs px-2 py-1 md:px-3 md:py-1 rounded-full border self-start',
                activeTheme === 'dark' 
                  ? 'bg-green-500/10 md:bg-green-500/20 text-green-300 border-green-500/20 md:border-green-500/30' 
                  : 'bg-green-100 text-green-700 border-green-300'
              ]"
            >
              Progresif
            </div>
          </div>

          <!-- Work Experience -->
          <div class="space-y-4 md:space-y-6">
            <!-- Freelance Web Designer -->
            <div 
              :class="[
                'flex flex-col sm:flex-row gap-3 md:gap-4 p-3 md:p-4 lg:p-5 rounded-lg md:rounded-xl border transition-all duration-300',
                activeTheme === 'dark' 
                  ? 'bg-slate-800/50 border-slate-700/50 hover:border-green-500/20 md:hover:border-green-500/30' 
                  : 'bg-gray-50/50 border-gray-200 hover:border-green-500/30'
              ]"
            >
              <div class="flex-shrink-0">
                <div 
                  :class="[
                    'w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center',
                    activeTheme === 'dark' 
                      ? 'bg-gradient-to-br from-purple-500/15 to-pink-500/15 md:from-purple-500/20 md:to-pink-500/20' 
                      : 'bg-gradient-to-br from-purple-400/10 to-pink-400/10'
                  ]"
                >
                  <span 
                    :class="activeTheme === 'dark' ? 'text-pink-400 text-lg md:text-xl' : 'text-pink-500 text-lg md:text-xl'"
                  >🎨</span>
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 md:mb-3">
                  <div class="mb-2 sm:mb-0">
                    <h4 
                      :class="[
                        'text-base md:text-lg font-semibold',
                        activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                      ]"
                    >
                      Freelance Web Developer
                    </h4>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-pink-300 text-sm md:text-base' : 'text-pink-600 text-sm md:text-base'"
                    >
                      Proyek Mandiri
                    </p>
                  </div>
                  <span 
                    :class="[
                      'text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full border w-fit',
                      activeTheme === 'dark' 
                        ? 'bg-pink-500/10 md:bg-pink-500/20 text-pink-300 border-pink-500/20 md:border-pink-500/30' 
                        : 'bg-pink-100 text-pink-700 border-pink-300'
                    ]"
                  >
                    2024 - Sekarang
                  </span>
                </div>
                <p 
                  :class="[
                    'text-sm mb-3 md:mb-3 line-clamp-2 md:line-clamp-none',
                    activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  ]"
                >
                  Membuat sistem informasi dan mengembangkan website untuk client dengan fokus pada user experience dan responsivitas.
                </p>
                <div class="grid grid-cols-3 gap-1.5 md:gap-2 mt-3 md:mt-4">
                  <div 
                    :class="[
                      'text-center p-1.5 md:p-2 rounded-lg',
                      activeTheme === 'dark' 
                        ? 'bg-pink-500/5 md:bg-pink-500/10' 
                        : 'bg-pink-50 border border-pink-100'
                    ]"
                  >
                    <p 
                      :class="[
                        'text-lg md:text-2xl font-bold',
                        activeTheme === 'dark' ? 'text-pink-300' : 'text-pink-600'
                      ]"
                    >
                      10+
                    </p>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-xs text-pink-200' : 'text-xs text-pink-500'"
                    >
                      Proyek
                    </p>
                  </div>
                  <div 
                    :class="[
                      'text-center p-1.5 md:p-2 rounded-lg',
                      activeTheme === 'dark' 
                        ? 'bg-purple-500/5 md:bg-purple-500/10' 
                        : 'bg-purple-50 border border-purple-100'
                    ]"
                  >
                    <p 
                      :class="[
                        'text-lg md:text-2xl font-bold',
                        activeTheme === 'dark' ? 'text-purple-300' : 'text-purple-600'
                      ]"
                    >
                      100%
                    </p>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-xs text-purple-200' : 'text-xs text-purple-500'"
                    >
                      Kepuasan
                    </p>
                  </div>
                  <div 
                    :class="[
                      'text-center p-1.5 md:p-2 rounded-lg',
                      activeTheme === 'dark' 
                        ? 'bg-green-500/5 md:bg-green-500/10' 
                        : 'bg-green-50 border border-green-100'
                    ]"
                  >
                    <p 
                      :class="[
                        'text-lg md:text-2xl font-bold',
                        activeTheme === 'dark' ? 'text-green-300' : 'text-green-600'
                      ]"
                    >
                      8+
                    </p>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-xs text-green-200' : 'text-xs text-green-500'"
                    >
                      Klien
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Freelance Wedding -->
            <div 
              :class="[
                'flex flex-col sm:flex-row gap-3 md:gap-4 p-3 md:p-4 lg:p-5 rounded-lg md:rounded-xl border transition-all duration-300',
                activeTheme === 'dark' 
                  ? 'bg-slate-800/50 border-slate-700/50 hover:border-green-500/20 md:hover:border-green-500/30' 
                  : 'bg-gray-50/50 border-gray-200 hover:border-green-500/30'
              ]"
            >
              <div class="flex-shrink-0">
                <div 
                  :class="[
                    'w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center',
                    activeTheme === 'dark' 
                      ? 'bg-gradient-to-br from-purple-500/15 to-pink-500/15 md:from-purple-500/20 md:to-pink-500/20' 
                      : 'bg-gradient-to-br from-purple-400/10 to-pink-400/10'
                  ]"
                >
                  <span 
                    :class="activeTheme === 'dark' ? 'text-pink-400 text-lg md:text-xl' : 'text-pink-500 text-lg md:text-xl'"
                  >🎨</span>
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 md:mb-3">
                  <div class="mb-2 sm:mb-0">
                    <h4 
                      :class="[
                        'text-base md:text-lg font-semibold',
                        activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                      ]"
                    >
                      Freelance Crew Wedding Organizer
                    </h4>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-pink-300 text-sm md:text-base' : 'text-pink-600 text-sm md:text-base'"
                    >
                      Team
                    </p>
                  </div>
                  <span 
                    :class="[
                      'text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full border w-fit',
                      activeTheme === 'dark' 
                        ? 'bg-pink-500/10 md:bg-pink-500/20 text-pink-300 border-pink-500/20 md:border-pink-500/30' 
                        : 'bg-pink-100 text-pink-700 border-pink-300'
                    ]"
                  >
                    2023 - Sekarang
                  </span>
                </div>
                <p 
                  :class="[
                    'text-sm mb-3 md:mb-3 line-clamp-2 md:line-clamp-none',
                    activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  ]"
                >
                  Mengawasi jalannya acara di hari pernikahan, mengkoordinasikan tim dan vendor, serta menangani masalah yang muncul untuk memastikan kelancaran acara. Menyiapkan semua kebutuhan pengantin dan memastikan mereka merasa nyaman dan puas selama persiapan hingga acara selesai.
                </p>
                <div class="grid grid-cols-3 gap-1.5 md:gap-2 mt-3 md:mt-4">
                  <div 
                    :class="[
                      'text-center p-1.5 md:p-2 rounded-lg',
                      activeTheme === 'dark' 
                        ? 'bg-pink-500/5 md:bg-pink-500/10' 
                        : 'bg-pink-50 border border-pink-100'
                    ]"
                  >
                    <p 
                      :class="[
                        'text-lg md:text-2xl font-bold',
                        activeTheme === 'dark' ? 'text-pink-300' : 'text-pink-600'
                      ]"
                    >
                      50+
                    </p>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-xs text-pink-200' : 'text-xs text-pink-500'"
                    >
                      Pengantin
                    </p>
                  </div>
                  <div 
                    :class="[
                      'text-center p-1.5 md:p-2 rounded-lg',
                      activeTheme === 'dark' 
                        ? 'bg-purple-500/5 md:bg-purple-500/10' 
                        : 'bg-purple-50 border border-purple-100'
                    ]"
                  >
                    <p 
                      :class="[
                        'text-lg md:text-2xl font-bold',
                        activeTheme === 'dark' ? 'text-purple-300' : 'text-purple-600'
                      ]"
                    >
                      100%
                    </p>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-xs text-purple-200' : 'text-xs text-purple-500'"
                    >
                      Kepuasan
                    </p>
                  </div>
                  <div 
                    :class="[
                      'text-center p-1.5 md:p-2 rounded-lg',
                      activeTheme === 'dark' 
                        ? 'bg-green-500/5 md:bg-green-500/10' 
                        : 'bg-green-50 border border-green-100'
                    ]"
                  >
                    <p 
                      :class="[
                        'text-lg md:text-2xl font-bold',
                        activeTheme === 'dark' ? 'text-green-300' : 'text-green-600'
                      ]"
                    >
                      4
                    </p>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-xs text-green-200' : 'text-xs text-green-500'"
                    >
                      Wedding Organizer
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Teknisi -->
            <div 
              :class="[
                'flex flex-col sm:flex-row gap-3 md:gap-4 p-3 md:p-4 lg:p-5 rounded-lg md:rounded-xl border transition-all duration-300',
                activeTheme === 'dark' 
                  ? 'bg-slate-800/50 border-slate-700/50 hover:border-green-500/20 md:hover:border-green-500/30' 
                  : 'bg-gray-50/50 border-gray-200 hover:border-green-500/30'
              ]"
            >
              <div class="flex-shrink-0">
                <div 
                  :class="[
                    'w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center',
                    activeTheme === 'dark' 
                      ? 'bg-gradient-to-br from-blue-500/15 to-cyan-500/15 md:from-blue-500/20 md:to-cyan-500/20' 
                      : 'bg-gradient-to-br from-blue-400/10 to-cyan-400/10'
                  ]"
                >
                  <span 
                    :class="activeTheme === 'dark' ? 'text-cyan-400 text-lg md:text-xl' : 'text-cyan-500 text-lg md:text-xl'"
                  >🛠️</span>
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 md:mb-3">
                  <div class="mb-2 sm:mb-0">
                    <h4 
                      :class="[
                        'text-base md:text-lg font-semibold',
                        activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                      ]"
                    >
                      IT Support
                    </h4>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-cyan-300 text-sm md:text-base' : 'text-cyan-600 text-sm md:text-base'"
                    >
                      Bumdes Desa Sukawening & PT. Cyberplus
                    </p>
                  </div>
                  <span 
                    :class="[
                      'text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full border w-fit',
                      activeTheme === 'dark' 
                        ? 'bg-cyan-500/10 md:bg-cyan-500/20 text-cyan-300 border-cyan-500/20 md:border-cyan-500/30' 
                        : 'bg-cyan-100 text-cyan-700 border-cyan-300'
                    ]"
                  >
                    Mei 2024 - April 2025
                  </span>
                </div>
                <p 
                  :class="[
                    'text-sm mb-2 md:mb-3 line-clamp-2 md:line-clamp-none',
                    activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  ]"
                >
                  Melakukan instalasi perangkat jaringan wifi, termasuk penempatan router dan pengaturan akses untuk memastikan cakupan yang optimal. Mendiagnosis dan memperbaiki masalah yang muncul, baik masalah koneksi, konfigurasi, maupun perangkat keras, untuk memastikan jaringan wifi selalu berjalan optimal.
                </p>
                <div class="flex items-center gap-1.5 md:gap-2">
                  <div 
                    :class="[
                      'w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center flex-shrink-0',
                      activeTheme === 'dark' 
                        ? 'bg-gradient-to-r from-blue-500/15 to-cyan-500/15 md:from-blue-500/30 md:to-cyan-500/30' 
                        : 'bg-gradient-to-r from-blue-100 to-cyan-100'
                    ]"
                  >
                    <svg 
                      class="w-3 h-3 md:w-4 md:h-4" 
                      :class="activeTheme === 'dark' ? 'text-cyan-400' : 'text-cyan-500'"
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd"/>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <p 
                      :class="[
                        'text-xs md:text-sm font-medium truncate',
                        activeTheme === 'dark' ? 'text-cyan-300' : 'text-cyan-600'
                      ]"
                    >
                      Memperbaiki 50+ masalah teknis
                    </p>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-xs text-cyan-200/70 hidden sm:block' : 'text-xs text-cyan-500/70 hidden sm:block'"
                    >
                      Tingkat resolusi 95%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Pramuka -->
            <div 
              :class="[
                'flex flex-col sm:flex-row gap-3 md:gap-4 p-3 md:p-4 lg:p-5 rounded-lg md:rounded-xl border transition-all duration-300',
                activeTheme === 'dark' 
                  ? 'bg-slate-800/50 border-slate-700/50 hover:border-green-500/20 md:hover:border-green-500/30' 
                  : 'bg-gray-50/50 border-gray-200 hover:border-green-500/30'
              ]"
            >
              <div class="flex-shrink-0">
                <div 
                  :class="[
                    'w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center',
                    activeTheme === 'dark' 
                      ? 'bg-gradient-to-br from-blue-500/15 to-cyan-500/15 md:from-blue-500/20 md:to-cyan-500/20' 
                      : 'bg-gradient-to-br from-blue-400/10 to-cyan-400/10'
                  ]"
                >
                  <span 
                    :class="activeTheme === 'dark' ? 'text-cyan-400 text-lg md:text-xl' : 'text-cyan-500 text-lg md:text-xl'"
                  >🛠️</span>
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 md:mb-3">
                  <div class="mb-2 sm:mb-0">
                    <h4 
                      :class="[
                        'text-base md:text-lg font-semibold',
                        activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                      ]"
                    >
                      Pelatih Pramuka
                    </h4>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-cyan-300 text-sm md:text-base' : 'text-cyan-600 text-sm md:text-base'"
                    >
                      Mts Sukawening
                    </p>
                  </div>
                  <span 
                    :class="[
                      'text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full border w-fit',
                      activeTheme === 'dark' 
                        ? 'bg-cyan-500/10 md:bg-cyan-500/20 text-cyan-300 border-cyan-500/20 md:border-cyan-500/30' 
                        : 'bg-cyan-100 text-cyan-700 border-cyan-300'
                    ]"
                  >
                    Agustus 2024 - Juni 2025
                  </span>
                </div>
                <p 
                  :class="[
                    'text-sm mb-2 md:mb-3 line-clamp-2 md:line-clamp-none',
                    activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  ]"
                >
                  Menyusun dan memimpin latihan jadwal rutin dan kegiatan yang akan dilakukan. Membimbing dan mengarahkan anggota pramuka dalam kegiatan perlombaan dan melakukan evaluasi dalam kegiatan yang telah dilakukan.
                </p>
                <div class="flex items-center gap-1.5 md:gap-2">
                  <div 
                    :class="[
                      'w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center flex-shrink-0',
                      activeTheme === 'dark' 
                        ? 'bg-gradient-to-r from-blue-500/15 to-cyan-500/15 md:from-blue-500/30 md:to-cyan-500/30' 
                        : 'bg-gradient-to-r from-blue-100 to-cyan-100'
                    ]"
                  >
                    <svg 
                      class="w-3 h-3 md:w-4 md:h-4" 
                      :class="activeTheme === 'dark' ? 'text-cyan-400' : 'text-cyan-500'"
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd"/>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <p 
                      :class="[
                        'text-xs md:text-sm font-medium truncate',
                        activeTheme === 'dark' ? 'text-cyan-300' : 'text-cyan-600'
                      ]"
                    >
                      Memperbaiki 50+ masalah teknis
                    </p>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-xs text-cyan-200/70 hidden sm:block' : 'text-xs text-cyan-500/70 hidden sm:block'"
                    >
                      Tingkat resolusi 95%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Pengembang Web -->
            <div 
              :class="[
                'p-3 md:p-4 lg:p-5 rounded-lg md:rounded-xl border transition-all duration-300',
                activeTheme === 'dark' 
                  ? 'bg-gradient-to-r from-emerald-500/5 to-green-500/5 md:from-emerald-500/10 md:to-green-500/10 border-emerald-500/10 md:border-emerald-500/20 hover:border-emerald-500/20 md:hover:border-emerald-500/40' 
                  : 'bg-gradient-to-r from-emerald-50 to-green-50 border-emerald-200 hover:border-emerald-400'
              ]"
            >
              <div class="flex flex-col md:flex-row items-start gap-3 md:gap-4">
                <div class="flex-shrink-0">
                  <div 
                    :class="[
                      'w-12 h-12 md:w-14 md:h-14 rounded-lg md:rounded-xl flex items-center justify-center shadow-md md:shadow-lg',
                      activeTheme === 'dark' 
                        ? 'bg-gradient-to-br from-emerald-500 to-green-600' 
                        : 'bg-gradient-to-br from-emerald-400 to-green-500'
                    ]"
                  >
                    <span class="text-white text-xl md:text-2xl">🌐</span>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div class="mb-2 sm:mb-0">
                      <h4 
                        :class="[
                          'text-lg md:text-xl font-bold',
                          activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                        ]"
                      >
                        Intern Junior Web Developer
                      </h4>
                      <p 
                        :class="[
                          'text-sm md:text-base font-medium',
                          activeTheme === 'dark' ? 'text-emerald-300' : 'text-emerald-600'
                        ]"
                      >
                        PT. Inovindo Digital Media
                      </p>
                    </div>
                    <span 
                      :class="[
                        'text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full w-fit',
                        activeTheme === 'dark' 
                          ? 'bg-emerald-500/20 md:bg-emerald-500/30 text-emerald-200' 
                          : 'bg-emerald-100 text-emerald-700'
                      ]"
                    >
                      Maret 2022 - April 2022
                    </span>
                  </div>
                  <p 
                    :class="[
                      'text-sm md:text-base mb-3 md:mb-4 line-clamp-2 md:line-clamp-none',
                      activeTheme === 'dark' ? 'text-gray-200' : 'text-gray-700'
                    ]"
                  >
                    Belajar membuat CV yang baik dan sesuai dengan kebutuhan. Mendesain ulang dan memperbaiki website yayasan al-kautsar lembang menggunakan bahasa pemrograman php native.
                  </p>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3 md:mb-4">
                    <div class="space-y-1.5 md:space-y-2">
                      <div class="flex items-center gap-1.5 md:gap-2">
                        <div 
                          :class="[
                            'w-1.5 h-1.5 md:w-2 md:h-2 rounded-full flex-shrink-0',
                            activeTheme === 'dark' ? 'bg-emerald-400' : 'bg-emerald-500'
                          ]"
                        ></div>
                        <span 
                          :class="[
                            'text-xs md:text-sm',
                            activeTheme === 'dark' ? 'text-emerald-300' : 'text-emerald-600'
                          ]"
                        >
                          Frontend
                        </span>
                      </div>
                      <div class="flex flex-wrap gap-1 md:gap-1.5">
                        <span 
                          :class="[
                            'text-xs px-1.5 py-0.5 md:px-2 md:py-1 rounded-full',
                            activeTheme === 'dark' 
                              ? 'bg-emerald-500/5 md:bg-emerald-500/10 text-emerald-300' 
                              : 'bg-emerald-100 text-emerald-700'
                          ]"
                        >
                          Bootstrap
                        </span>
                      </div>
                    </div>
                    <div class="space-y-1.5 md:space-y-2">
                      <div class="flex items-center gap-1.5 md:gap-2">
                        <div 
                          :class="[
                            'w-1.5 h-1.5 md:w-2 md:h-2 rounded-full flex-shrink-0',
                            activeTheme === 'dark' ? 'bg-green-400' : 'bg-green-500'
                          ]"
                        ></div>
                        <span 
                          :class="[
                            'text-xs md:text-sm',
                            activeTheme === 'dark' ? 'text-green-300' : 'text-green-600'
                          ]"
                        >
                          Backend
                        </span>
                      </div>
                      <div class="flex flex-wrap gap-1 md:gap-1.5">
                        <span 
                          :class="[
                            'text-xs px-1.5 py-0.5 md:px-2 md:py-1 rounded-full',
                            activeTheme === 'dark' 
                              ? 'bg-green-500/5 md:bg-green-500/10 text-green-300' 
                              : 'bg-green-100 text-green-700'
                          ]"
                        >
                          PHP Native
                        </span>
                        <span 
                          :class="[
                            'text-xs px-1.5 py-0.5 md:px-2 md:py-1 rounded-full',
                            activeTheme === 'dark' 
                              ? 'bg-green-500/5 md:bg-green-500/10 text-green-300' 
                              : 'bg-green-100 text-green-700'
                          ]"
                        >
                          MySQL
                        </span>
                      </div>
                    </div>
                  </div>
                  <div class="flex items-center gap-2 md:gap-3 pt-3" :class="activeTheme === 'dark' ? 'border-t border-emerald-500/10 md:border-emerald-500/20' : 'border-t border-emerald-200'">
                    <div 
                      :class="[
                        'w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0',
                        activeTheme === 'dark' 
                          ? 'bg-emerald-500/10 md:bg-emerald-500/20' 
                          : 'bg-emerald-100'
                      ]"
                    >
                      <svg 
                        class="w-4 h-4 md:w-5 md:h-5" 
                        :class="activeTheme === 'dark' ? 'text-emerald-400' : 'text-emerald-500'"
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                      >
                        <path fill-rule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clip-rule="evenodd"/>
                      </svg>
                    </div>
                    <div class="min-w-0">
                      <p 
                        :class="[
                          'text-xs md:text-sm font-medium truncate',
                          activeTheme === 'dark' ? 'text-emerald-300' : 'text-emerald-600'
                        ]"
                      >
                        Meningkatkan performa website sebesar 60%
                      </p>
                      <p 
                        :class="activeTheme === 'dark' ? 'text-xs text-emerald-200/70 hidden sm:block' : 'text-xs text-emerald-500/70 hidden sm:block'"
                      >
                        Mengoptimalkan loading time dan UX
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Floating elements -->
          <div 
            :class="[
              'absolute -top-2 -left-2 md:-top-3 md:-left-3 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center animate-bounce-slow',
              activeTheme === 'dark' 
                ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                : 'bg-gradient-to-r from-green-400 to-emerald-500'
            ]"
            style="animation-delay: 0.6s;"
          >
            <svg class="w-4 h-4 md:w-5 md:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clip-rule="evenodd"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Main content grid -->
      <div class="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10 xl:gap-12">
        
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
                  <span class="text-white text-xl md:text-2xl">🎓</span>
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
                    >🏫</span>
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
                    >🏫</span>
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
                    >🏫</span>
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
                    >🏫</span>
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
                  <span class="text-white text-xl md:text-2xl">🏅</span>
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
                      <span class="text-white text-lg md:text-xl">👑</span>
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
                    >🔥</span>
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
                    >👨‍🎓</span>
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
      </div>
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import { useThemeStore } from '../stores/theme'

export default {
  name: 'ExperiencePage',
  
  setup() {
    const themeStore = useThemeStore()
    const activeTheme = computed(() => themeStore.activeTheme)
    
    return {
      activeTheme
    }
  }
}
</script>

<style scoped>
/* Animations */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

@keyframes bounce-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(20px);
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
    width: 3rem;
    opacity: 1;
  }
}

@media (min-width: 768px) {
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
}

/* Animation classes */
.animate-float {
  animation: float 5s ease-in-out infinite;
}

.animate-bounce-slow {
  animation: bounce-slow 3s ease-in-out infinite;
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
  animation: expand 1s ease forwards;
  opacity: 0;
}

/* Text gradients for dark mode */
:deep(.dark) .text-gradient-dark {
  background: linear-gradient(90deg, #22d3ee, #a855f7, #ec4899);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradient-shift 3s linear infinite;
}

:deep(.dark) .text-gradient-2-dark {
  background: linear-gradient(90deg, #22d3ee, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Text gradients for light mode */
:deep(.light) .text-gradient-light {
  background: linear-gradient(90deg, #0891b2, #7c3aed, #db2777);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradient-shift 3s linear infinite;
}

:deep(.light) .text-gradient-2-light {
  background: linear-gradient(90deg, #0891b2, #7c3aed);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@keyframes gradient-shift {
  0% { background-position: 0% center; }
  100% { background-position: 200% center; }
}

/* Skill badges */
:deep(.dark) .skill-badge-dark {
  background: rgba(34, 211, 238, 0.1);
  color: #67e8f9;
  border: 1px solid rgba(34, 211, 238, 0.2);
}

:deep(.light) .skill-badge-light {
  background: rgba(8, 145, 178, 0.1);
  color: #0891b2;
  border: 1px solid rgba(8, 145, 178, 0.2);
}

.skill-badge {
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
  transition: all 0.3s ease;
  display: inline-block;
  white-space: nowrap;
}

@media (min-width: 768px) {
  .skill-badge {
    padding: 0.4rem 0.8rem;
    font-size: 0.75rem;
  }
}

.skill-badge:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

:deep(.dark) .skill-badge-dark:hover {
  background: rgba(34, 211, 238, 0.2);
  border-color: #22d3ee;
  box-shadow: 0 2px 8px rgba(34, 211, 238, 0.1);
}

:deep(.light) .skill-badge-light:hover {
  background: rgba(8, 145, 178, 0.2);
  border-color: #0891b2;
  box-shadow: 0 2px 8px rgba(8, 145, 178, 0.1);
}

/* Soft skill badges */
:deep(.dark) .soft-skill-badge-dark {
  background: rgba(168, 85, 247, 0.1);
  color: #c4b5fd;
  border: 1px solid rgba(168, 85, 247, 0.2);
}

:deep(.light) .soft-skill-badge-light {
  background: rgba(124, 58, 237, 0.1);
  color: #7c3aed;
  border: 1px solid rgba(124, 58, 237, 0.2);
}

.soft-skill-badge {
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
  transition: all 0.3s ease;
  display: inline-block;
  white-space: nowrap;
}

@media (min-width: 768px) {
  .soft-skill-badge {
    padding: 0.4rem 0.8rem;
    font-size: 0.75rem;
  }
}

.soft-skill-badge:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

:deep(.dark) .soft-skill-badge-dark:hover {
  background: rgba(168, 85, 247, 0.2);
  border-color: #a855f7;
  box-shadow: 0 2px 8px rgba(168, 85, 247, 0.1);
}

:deep(.light) .soft-skill-badge-light:hover {
  background: rgba(124, 58, 237, 0.2);
  border-color: #7c3aed;
  box-shadow: 0 2px 8px rgba(124, 58, 237, 0.1);
}

/* Line clamp utility */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (min-width: 768px) {
  .line-clamp-2 {
    display: block;
    overflow: visible;
  }
}

/* Responsive adjustments untuk mencegah content tertutup sidebar */
@media (max-width: 768px) {
  section {
    padding-top: 4rem !important;
    padding-bottom: 2rem !important;
  }
  
  .relative.w-full.max-w-6xl {
    margin-top: 1rem !important;
    margin-bottom: 2rem !important;
  }
  
  /* Padding yang aman untuk mobile */
  .px-4 {
    padding-left: 1rem;
    padding-right: 1rem;
  }
  
  /* Text sizes untuk mobile */
  .text-2xl {
    font-size: 1.5rem;
    line-height: 2rem;
  }
  
  .text-lg {
    font-size: 1.125rem;
    line-height: 1.75rem;
  }
  
  .text-base {
    font-size: 1rem;
    line-height: 1.5rem;
  }
  
  .text-sm {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
  
  .text-xs {
    font-size: 0.75rem;
    line-height: 1rem;
  }
}

/* Pastikan konten tidak tertutup oleh bottom navigation di mobile */
@media (max-width: 768px) {
  .pt-16 {
    padding-top: 4rem !important;
  }
  
  .pb-20 {
    padding-bottom: 5rem !important;
  }
  
  .mb-20 {
    margin-bottom: 5rem !important;
  }
}

/* Improve touch targets untuk mobile */
@media (max-width: 768px) {
  button, .skill-badge, .soft-skill-badge {
    min-height: 44px;
    min-width: 44px;
  }
  
  .skill-badge, .soft-skill-badge {
    min-height: 32px;
  }
}

/* Reduce blur effects pada mobile untuk performa */
@media (max-width: 768px) {
  .backdrop-blur-lg {
    backdrop-filter: blur(8px);
  }
  
  .blur-sm {
    filter: blur(4px);
  }
  
  .blur {
    filter: blur(8px);
  }
}
</style>