<template>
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
                <span class="text-white text-xl md:text-2xl"><font-awesome-icon :icon="['fas', 'briefcase']" /></span>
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
            <!-- Magang -->
            <div
              :class="[
                'flex flex-col sm:flex-row gap-3 md:gap-4 p-3 md:p-4 lg:p-5 rounded-lg md:rounded-xl border transition-all duration-300',
                activeTheme === 'dark'
                  ? 'bg-slate-800/50 border-slate-700/50 hover:border-cyan-500/20 md:hover:border-cyan-500/30'
                  : 'bg-gray-50/50 border-gray-200 hover:border-cyan-500/30'
              ]"
            >
              <div class="flex-shrink-0">
                <div
                  :class="[
                    'w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center',
                    activeTheme === 'dark'
                      ? 'bg-gradient-to-br from-cyan-500/15 to-blue-500/15 md:from-cyan-500/20 md:to-blue-500/20'
                      : 'bg-gradient-to-br from-cyan-400/10 to-blue-400/10'
                  ]"
                >
                  <span
                    :class="activeTheme === 'dark' ? 'text-cyan-400 text-lg md:text-xl' : 'text-cyan-500 text-lg md:text-xl'"
                  ><font-awesome-icon :icon="['fas', 'laptop-medical']" /></span>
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
                      Magang - Fullstack Engineer
                    </h4>
                    <p
                      :class="activeTheme === 'dark' ? 'text-cyan-300 text-sm md:text-base' : 'text-cyan-600 text-sm md:text-base'"
                    >
                      PT Metanouva Informatika (Digitak)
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
                    Agustus 2026 - Oktober 2026
                  </span>
                </div>
                <ul
                  :class="[
                    'text-sm mb-3 md:mb-4 space-y-1.5 list-disc list-inside',
                    activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  ]"
                >
                  <li>Mengembangkan proyek aplikasi rekam medis berbasis teknologi informasi.</li>
                  <li>Merancang dan mengimplementasikan fitur pengelolaan data pasien serta rekam medis.</li>
                  <li>Melakukan pengujian, debugging, dan evaluasi sistem untuk memastikan aplikasi berjalan baik.</li>
                </ul>
                <div class="flex flex-wrap gap-1.5 md:gap-2">
                  <span
                    v-for="technology in ['JavaScript', 'TypeScript', 'Next.js', 'Express.js', 'Chatbot AI']"
                    :key="technology"
                    :class="[
                      'text-xs px-2 py-1 md:px-3 md:py-1.5 rounded-full border',
                      activeTheme === 'dark'
                        ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20'
                        : 'bg-cyan-50 text-cyan-700 border-cyan-200'
                    ]"
                  >
                    {{ technology }}
                  </span>
                </div>
              </div>
            </div>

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
                  ><font-awesome-icon :icon="['fas', 'palette']" /></span>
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
                      Freelance Software Engineering
                    </h4>
                    <p 
                      :class="activeTheme === 'dark' ? 'text-pink-300 text-sm md:text-base' : 'text-pink-600 text-sm md:text-base'"
                    >
                      Nexcube Digital & PT.Langgeng Inovasi Teknologi (Langit)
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
                    'text-sm mb-3 md:mb-3',
                    activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  ]"
                >
                  Membuat sistem informasi dan mengembangkan website untuk client dengan fokus pada user experience, responsivitas, Maintenance dan Update Website / Aplikasi Yang sudah pernah dikembangkan sebelumnya.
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
                  ><font-awesome-icon :icon="['fas', 'palette']" /></span>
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
                    'text-sm mb-3 md:mb-3',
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
                  ><font-awesome-icon :icon="['fas', 'screwdriver-wrench']" /></span>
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
                    'text-sm mb-2 md:mb-3',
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
                  ><font-awesome-icon :icon="['fas', 'screwdriver-wrench']" /></span>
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
                    'text-sm mb-2 md:mb-3',
                    activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  ]"
                >
                  Menyusun dan memimpin latihan jadwal rutin dan kegiatan yang akan dilakukan. Membimbing dan mengarahkan anggota pramuka dalam kegiatan perlombaan dan melakukan evaluasi dalam kegiatan yang telah dilakukan.
                </p>
                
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
                    <span class="text-white text-xl md:text-2xl"><font-awesome-icon :icon="['fas', 'globe']" /></span>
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
                      'text-sm md:text-base mb-3 md:mb-4',
                      activeTheme === 'dark' ? 'text-gray-200' : 'text-gray-700'
                    ]"
                  >
                    Belajar membuat CV yang baik dan sesuai dengan kebutuhan. Mendesain ulang dan memperbaiki website yayasan al-kautsar lembang menggunakan php native.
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
                        Meningkatkan performa website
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
</template>

<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faBriefcase, faPalette, faScrewdriverWrench, faGlobe, faLaptopMedical } from '@fortawesome/free-solid-svg-icons'

library.add(faBriefcase, faPalette, faScrewdriverWrench, faGlobe, faLaptopMedical)

defineProps({
  activeTheme: { type: String, required: true }
})
</script>
