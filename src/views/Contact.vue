<template>
  <section 
    :class="[
      'min-h-screen flex items-center justify-center px-4 pt-16 pb-20 md:pt-25 md:pb-5',
      activeTheme === 'dark' 
        ? 'bg-gradient-to-br from-black via-neutral-800 to-black' 
        : 'bg-gradient-to-br from-blue-50 via-gray-50 to-purple-50'
    ]"
  >
    <!-- Background Elements -->
    <div 
      :class="[
        'absolute top-5 left-5 w-40 h-40 md:w-50 md:h-50 rounded-full blur-2xl',
        activeTheme === 'dark' ? 'bg-cyan-500/10' : 'bg-cyan-400/20'
      ]"
    ></div>
    <div 
      :class="[
        'absolute bottom-5 right-5 w-40 h-40 md:w-50 md:h-50 rounded-full blur-2xl',
        activeTheme === 'dark' ? 'bg-purple-500/10' : 'bg-purple-400/20'
      ]"
    ></div>

    <!-- Floating particles -->
    <div
      v-for="i in 12"
      :key="i"
      :class="[
        'absolute w-1 h-1 rounded-full hidden sm:block animate-float-particle',
        activeTheme === 'dark' ? 'bg-white/20' : 'bg-gray-600/30'
      ]"
      :style="{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 5}s`
      }"
    ></div>

    <!-- Main Container dengan animasi slide-in -->
    <div 
      :class="[
        'relative w-full max-w-6xl rounded-2xl md:rounded-3xl backdrop-blur-sm border shadow-xl md:shadow-3xl p-4 md:p-6 lg:p-8 flex flex-col md:flex-row items-stretch gap-6 md:gap-8 z-10 animate-slide-in-up mt-4 mb-16 md:my-0',
        activeTheme === 'dark' 
          ? 'bg-gradient-to-br from-gray-900/95 to-black/95 border-white/10' 
          : 'bg-gradient-to-br from-white/95 to-gray-100/95 border-gray-200/50'
      ]"
    >
      
      <!-- Animated border effect -->
      <div 
        :class="[
          'absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-xl md:rounded-2xl blur-sm',
          activeTheme === 'dark' ? 'opacity-15 md:opacity-20' : 'opacity-10 md:opacity-15'
        ]"
      ></div>
      
      <!-- Left Column: Contact Info -->
      <div class="md:w-2/5 p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8 z-20 animate-slide-in-left">
        <div class="space-y-3 md:space-y-4">
          <div class="flex items-center space-x-3">
            <div>
              <h1 
                :class="[
                  'text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold',
                  activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                ]"
              >
                Kontak
              </h1>
              <p 
                :class="[
                  'text-sm md:text-base lg:text-lg leading-relaxed mt-2',
                  activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                ]"
              >
                Saya selalu terbuka untuk diskusi tentang proyek, kolaborasi, atau sekedar ngobrol tentang teknologi terbaru.
              </p>
            </div>
          </div>
        </div>
        
        <!-- Contact Details -->
        <div class="space-y-4 md:space-y-6">
          
          <div class="space-y-4 md:space-y-6">
            <!-- Email -->
            <a 
              href="mailto:regiworkofficial@gmail.com"
              class="block"
            >
              <div 
                :class="[
                  'flex items-start space-x-3 md:space-x-4 group cursor-pointer hover:-translate-y-1 transition-all duration-300 p-3 rounded-lg md:rounded-xl',
                  activeTheme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-gray-100/50'
                ]"
              >
                <div 
                  :class="[
                    'w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-blue-600/20 transition-all duration-300 flex-shrink-0',
                    activeTheme === 'dark' 
                      ? 'bg-gradient-to-r from-blue-500/20 to-blue-600/10' 
                      : 'bg-gradient-to-r from-blue-400/20 to-blue-500/10'
                  ]"
                >
                  <svg class="w-5 h-5 md:w-6 md:h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div class="min-w-0">
                  <h3 
                    :class="[
                      'text-xs md:text-sm',
                      activeTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                    ]"
                  >
                    Email
                  </h3>
                  <p 
                    :class="[
                      'font-medium group-hover:text-blue-500 transition-colors duration-300 text-sm md:text-base truncate',
                      activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                    ]"
                  >
                    regiworkofficial@gmail.com
                  </p>
                  <p 
                    :class="[
                      'text-xs md:text-sm mt-1',
                      activeTheme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                    ]"
                  >
                    Respon dalam 24 jam
                  </p>
                </div>
              </div>
            </a>
            
            <!-- WhatsApp -->
            <a 
              href="https://wa.me/6285721819759"
              target="_blank"
              rel="noopener noreferrer"
              class="block"
            >
              <div 
                :class="[
                  'flex items-start space-x-3 md:space-x-4 group cursor-pointer hover:-translate-y-1 transition-all duration-300 p-3 rounded-lg md:rounded-xl',
                  activeTheme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-gray-100/50'
                ]"
              >
                <div 
                  :class="[
                    'w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center group-hover:from-green-500/30 group-hover:to-green-600/20 transition-all duration-300 flex-shrink-0',
                    activeTheme === 'dark' 
                      ? 'bg-gradient-to-r from-green-500/20 to-green-600/10' 
                      : 'bg-gradient-to-r from-green-400/20 to-green-500/10'
                  ]"
                >
                  <svg class="w-5 h-5 md:w-6 md:h-6 text-green-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.675-.236-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.897 6.994c-.004 5.45-4.438 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.18-1.24-6.162-3.495-8.411"/>
                  </svg>
                </div>
                <div class="min-w-0">
                  <h3 
                    :class="[
                      'text-xs md:text-sm',
                      activeTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                    ]"
                  >
                    WhatsApp
                  </h3>
                  <p 
                    :class="[
                      'font-medium group-hover:text-green-500 transition-colors duration-300 text-sm md:text-base truncate',
                      activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                    ]"
                  >
                    +62 857 2181 9759
                  </p>
                  <p 
                    :class="[
                      'text-xs md:text-sm mt-1',
                      activeTheme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                    ]"
                  >
                    Chat langsung untuk respon cepat
                  </p>
                </div>
              </div>
            </a>
            
            <!-- Lokasi -->
            <div 
              :class="[
                'flex items-start space-x-3 md:space-x-4 group cursor-pointer hover:-translate-y-1 transition-all duration-300 p-3 rounded-lg md:rounded-xl',
                activeTheme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-gray-100/50'
              ]"
            >
              <div 
                :class="[
                  'w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center group-hover:from-purple-500/30 group-hover:to-purple-600/20 transition-all duration-300 flex-shrink-0',
                  activeTheme === 'dark' 
                    ? 'bg-gradient-to-r from-purple-500/20 to-purple-600/10' 
                    : 'bg-gradient-to-r from-purple-400/20 to-purple-500/10'
                ]"
              >
                <svg class="w-5 h-5 md:w-6 md:h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
              <div class="min-w-0">
                <h3 
                  :class="[
                    'text-xs md:text-sm',
                    activeTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                  ]"
                >
                  Lokasi
                </h3>
                <p 
                  :class="[
                    'font-medium group-hover:text-purple-500 transition-colors duration-300 text-sm md:text-base truncate',
                    activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
                  ]"
                >
                  Kabupaten Bandung
                </p>
                <p 
                  :class="[
                    'text-xs md:text-sm mt-1',
                    activeTheme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                  ]"
                >
                  Indonesia • WIB (UTC+7)
                </p>
              </div>
            </div>
          </div>
          
        </div>
        
        <!-- Availability -->
        <div class="pt-2 md:pt-4">
          <div class="flex items-center space-x-2 mb-2 md:mb-4">
            <div class="w-2 h-2 md:w-3 md:h-3 rounded-full bg-green-500 animate-pulse"></div>
            <h3 
              :class="[
                'font-medium text-sm md:text-base',
                activeTheme === 'dark' ? 'text-green-400' : 'text-green-600'
              ]"
            >
              Tersedia untuk proyek baru
            </h3>
          </div>
          <p 
            :class="[
              'text-xs md:text-sm',
              activeTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            ]"
          >
            Jam kerja: Senin - Jumat • 09:00 - 18:00 WIB
          </p>
        </div>
        
        <!-- Social Media -->
        <div class="pt-2 md:pt-4">
          <h3 
            :class="[
              'text-base md:text-lg font-medium mb-3 md:mb-4',
              activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-800'
            ]"
          >
            Media Sosial & Portfolio
          </h3>
          <div class="flex space-x-2 md:space-x-3 flex-wrap">
            <!-- GitHub -->
            <a 
              href="https://github.com/muhammadregi12" 
              target="_blank"
              rel="noopener noreferrer"
              :class="[
                'w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center hover:-translate-y-1 transition-all duration-300 hover:shadow-lg group flex-shrink-0',
                activeTheme === 'dark' 
                  ? 'bg-gray-800/50 hover:bg-gray-700 hover:shadow-gray-500/20' 
                  : 'bg-gray-100 hover:bg-gray-600 hover:shadow-gray-500/30'
              ]"
            >
              <svg class="w-4 h-4 md:w-5 md:h-5 group-hover:text-white transition-colors" 
                  :class="activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'"
                  fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            
            <!-- Instagram -->
            <a 
              href="https://www.instagram.com/giegi_t?igsh=eWp5dXZvaWdva3hl" 
              target="_blank"
              rel="noopener noreferrer"
              :class="[
                'w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center hover:-translate-y-1 transition-all duration-300 hover:shadow-lg group flex-shrink-0',
                activeTheme === 'dark' 
                  ? 'bg-gray-800/50 hover:bg-pink-600 hover:shadow-pink-500/20' 
                  : 'bg-gray-100 hover:bg-pink-500 hover:shadow-pink-400/30'
              ]"
            >
              <svg class="w-4 h-4 md:w-5 md:h-5 group-hover:text-white transition-colors" 
                  :class="activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'"
                  fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            
            <!-- TikTok-->
            <a 
              href="https://tiktok.com/@regiworkofficial" 
              target="_blank"
              rel="noopener noreferrer"
              :class="[
                'w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center hover:-translate-y-1 transition-all duration-300 hover:shadow-lg group flex-shrink-0',
                activeTheme === 'dark' 
                  ? 'bg-gray-800/50 hover:bg-black hover:shadow-gray-700/20' 
                  : 'bg-gray-100 hover:bg-black hover:shadow-gray-500/30'
              ]"
            >
              <svg class="w-4 h-4 md:w-5 md:h-5 group-hover:text-white transition-colors" 
                  :class="activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'"
                  viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-3.77-1.105zm-6.714-3.395v8.262a2.896 2.896 0 1 1-3.183-4.51V6.79a6.326 6.326 0 1 0 3.183 10.882V2z"/>
              </svg>
            </a>
            
            <!-- LinkedIn -->
            <a 
              href="https://www.linkedin.com/in/muhammad-regi-b45bb62a0?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
              target="_blank"
              rel="noopener noreferrer"
              :class="[
                'w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center hover:-translate-y-1 transition-all duration-300 hover:shadow-lg group flex-shrink-0',
                activeTheme === 'dark' 
                  ? 'bg-gray-800/50 hover:bg-blue-700 hover:shadow-blue-500/20' 
                  : 'bg-gray-100 hover:bg-blue-600 hover:shadow-blue-400/30'
              ]"
            >
              <svg class="w-4 h-4 md:w-5 md:h-5 group-hover:text-white transition-colors" 
                  :class="activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'"
                  fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      
      <!-- Divider - hidden di mobile -->
      <div 
        :class="[
          'hidden md:block w-px h-auto self-stretch',
          activeTheme === 'dark' 
            ? 'bg-gradient-to-b from-transparent via-white/10 to-transparent' 
            : 'bg-gradient-to-b from-transparent via-gray-300/50 to-transparent'
        ]"
      ></div>
      
      <!-- Right Column: Contact Form -->
      <div class="md:w-3/5 p-4 md:p-6 lg:p-8 z-20 animate-slide-in-right">
        <div class="space-y-4 md:space-y-6">
          <div>
            <h2 
              :class="[
                'text-xl sm:text-2xl md:text-3xl font-bold mb-1 md:mb-2',
                activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
              ]"
            >
              Hubungi Saya
            </h2>
            <p 
              :class="[
                'text-sm md:text-base',
                activeTheme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              ]"
            >
              Isi formulir di bawah ini untuk mendiskusikan proyek atau kolaborasi
            </p>
          </div>
          
          <form @submit.prevent="submitForm" class="space-y-4 md:space-y-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <div class="space-y-2">
                <label 
                  :class="[
                    'text-xs md:text-sm font-medium flex items-center',
                    activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  ]"
                >
                  <span>Nama Lengkap</span>
                  <span class="text-red-400 ml-1">*</span>
                </label>
                <div class="relative group">
                  <input 
                    type="text" 
                    v-model="form.name"
                    required
                    :class="[
                      'w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg md:rounded-xl focus:outline-none focus:ring-1 md:focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300 placeholder-gray-500 text-sm md:text-base',
                      activeTheme === 'dark' 
                        ? 'bg-gray-800/30 border border-gray-700 text-white' 
                        : 'bg-white border border-gray-300 text-gray-900'
                    ]"
                    placeholder="Masukkan nama Anda"
                  />
                  <div 
                    :class="[
                      'absolute inset-0 rounded-lg md:rounded-xl bg-gradient-to-r -z-10 transition-all duration-500',
                      activeTheme === 'dark' 
                        ? 'from-blue-500/0 via-blue-500/0 to-blue-500/0 group-focus-within:from-blue-500/5 group-focus-within:via-blue-500/3 group-focus-within:to-blue-500/0' 
                        : 'from-blue-400/0 via-blue-400/0 to-blue-400/0 group-focus-within:from-blue-400/10 group-focus-within:via-blue-400/5 group-focus-within:to-blue-400/0'
                    ]"
                  ></div>
                </div>
              </div>
              
              <div class="space-y-2">
                <label 
                  :class="[
                    'text-xs md:text-sm font-medium flex items-center',
                    activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  ]"
                >
                  <span>Email</span>
                  <span class="text-red-400 ml-1">*</span>
                </label>
                <div class="relative group">
                  <input 
                    type="email" 
                    v-model="form.email"
                    required
                    :class="[
                      'w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg md:rounded-xl focus:outline-none focus:ring-1 md:focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all duration-300 placeholder-gray-500 text-sm md:text-base',
                      activeTheme === 'dark' 
                        ? 'bg-gray-800/30 border border-gray-700 text-white' 
                        : 'bg-white border border-gray-300 text-gray-900'
                    ]"
                    placeholder="nama@email.com"
                  />
                  <div 
                    :class="[
                      'absolute inset-0 rounded-lg md:rounded-xl bg-gradient-to-r -z-10 transition-all duration-500',
                      activeTheme === 'dark' 
                        ? 'from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 group-focus-within:from-indigo-500/5 group-focus-within:via-indigo-500/3 group-focus-within:to-indigo-500/0' 
                        : 'from-indigo-400/0 via-indigo-400/0 to-indigo-400/0 group-focus-within:from-indigo-400/10 group-focus-within:via-indigo-400/5 group-focus-within:to-indigo-400/0'
                    ]"
                  ></div>
                </div>
              </div>
            </div>
            
            <div class="space-y-2">
              <label 
                :class="[
                  'text-xs md:text-sm font-medium flex items-center',
                  activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                ]"
              >
                <span>Subjek</span>
                <span class="text-red-400 ml-1">*</span>
              </label>
              <div class="relative group">
                <input 
                  type="text" 
                  v-model="form.subject"
                  required
                  :class="[
                    'w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg md:rounded-xl focus:outline-none focus:ring-1 md:focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all duration-300 placeholder-gray-500 text-sm md:text-base',
                    activeTheme === 'dark' 
                      ? 'bg-gray-800/30 border border-gray-700 text-white' 
                      : 'bg-white border border-gray-300 text-gray-900'
                  ]"
                  placeholder="Contoh: Pembuatan Website E-commerce"
                />
                <div 
                  :class="[
                    'absolute inset-0 rounded-lg md:rounded-xl bg-gradient-to-r -z-10 transition-all duration-500',
                    activeTheme === 'dark' 
                      ? 'from-purple-500/0 via-purple-500/0 to-purple-500/0 group-focus-within:from-purple-500/5 group-focus-within:via-purple-500/3 group-focus-within:to-purple-500/0' 
                      : 'from-purple-400/0 via-purple-400/0 to-purple-400/0 group-focus-within:from-purple-400/10 group-focus-within:via-purple-400/5 group-focus-within:to-purple-400/0'
                  ]"
                ></div>
              </div>
            </div>
            
            <div class="space-y-2">
              <label 
                :class="[
                  'text-xs md:text-sm font-medium flex items-center',
                  activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                ]"
              >
                <span>Detail Pesan</span>
                <span class="text-red-400 ml-1">*</span>
              </label>
              <div class="relative group">
                <textarea 
                  v-model="form.message"
                  required
                  rows="4"
                  :class="[
                    'w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg md:rounded-xl focus:outline-none focus:ring-1 md:focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all duration-300 placeholder-gray-500 text-sm md:text-base resize-y',
                    activeTheme === 'dark' 
                      ? 'bg-gray-800/30 border border-gray-700 text-white' 
                      : 'bg-white border border-gray-300 text-gray-900'
                  ]"
                  placeholder="Jelaskan detail proyek atau pertanyaan Anda..."
                ></textarea>
                <div 
                  :class="[
                    'absolute inset-0 rounded-lg md:rounded-xl bg-gradient-to-r -z-10 transition-all duration-500',
                    activeTheme === 'dark' 
                      ? 'from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 group-focus-within:from-indigo-500/5 group-focus-within:via-indigo-500/3 group-focus-within:to-indigo-500/0' 
                      : 'from-indigo-400/0 via-indigo-400/0 to-indigo-400/0 group-focus-within:from-indigo-400/10 group-focus-within:via-indigo-400/5 group-focus-within:to-indigo-400/0'
                  ]"
                ></div>
              </div>
              <p 
                :class="[
                  'text-xs md:text-sm mt-1',
                  activeTheme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                ]"
              >
                Jelaskan sebanyak mungkin detail untuk respon yang lebih akurat
              </p>
            </div>
            
            <button 
              type="submit"
              :disabled="isSubmitting"
              :class="[
                'w-full py-3 md:py-3.5 px-4 md:px-6 text-white font-semibold rounded-lg md:rounded-xl transform hover:-translate-y-0.5 transition-all duration-300 active:translate-y-0 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed group text-sm md:text-base',
                activeTheme === 'dark' 
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:shadow-blue-500/20' 
                  : 'bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 hover:shadow-blue-400/30'
              ]"
            >
              <span v-if="!isSubmitting">Kirim Pesan</span>
              <span v-else>Mengirim...</span>
              <svg v-if="!isSubmitting" class="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
              </svg>
              <svg v-else class="w-4 h-4 md:w-5 md:h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
              </svg>
            </button>
          </form>
          
          <!-- Success Message -->
          <div v-if="showSuccess" 
               :class="[
                 'mt-3 md:mt-4 p-3 md:p-4 border rounded-lg md:rounded-xl animate-slide-in-up',
                 activeTheme === 'dark' 
                   ? 'bg-gradient-to-r from-green-500/20 to-green-600/10 border-green-500/30' 
                   : 'bg-gradient-to-r from-green-400/20 to-green-500/10 border-green-400/30'
               ]"
          >
            <div class="flex items-start space-x-3">
              <div 
                :class="[
                  'w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0',
                  activeTheme === 'dark' 
                    ? 'bg-green-500/20' 
                    : 'bg-green-400/20'
                ]"
              >
                <svg class="w-4 h-4 md:w-6 md:h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <div class="min-w-0">
                <h3 
                  :class="[
                    'font-medium text-sm md:text-base',
                    activeTheme === 'dark' ? 'text-green-300' : 'text-green-700'
                  ]"
                >
                  Pesan Terkirim!
                </h3>
                <p 
                  :class="[
                    'text-xs md:text-sm',
                    activeTheme === 'dark' ? 'text-green-200/80' : 'text-green-600/90'
                  ]"
                >
                  Terima kasih telah menghubungi. Anda akan mendapat balasan dalam 1x24 jam.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Footer Note -->
    <div 
      :class="[
        'absolute bottom-20 md:bottom-8 left-1/2 transform -translate-x-1/2 text-xs md:text-sm animate-slide-in-up opacity-80 text-center px-4',
        activeTheme === 'dark' ? 'text-gray-500' : 'text-gray-600'
      ]"
    >
      <p>© 2024 Regi. Semua hak dilindungi.</p>
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import { useThemeStore } from '../stores/theme'

export default {
  name: 'ContactPageRegi',
  
  setup() {
    const themeStore = useThemeStore()
    
    // Gunakan computed property dari store
    const activeTheme = computed(() => themeStore.activeTheme)
    
    return {
      activeTheme
    }
  },
  
  data() {
    return {
      form: {
        name: '',
        email: '',
        subject: '',
        message: '',
      },
      isSubmitting: false,
      showSuccess: false
    }
  },
  
  methods: {
    submitForm() {
      // Validasi sederhana
      if (!this.form.name || !this.form.email || !this.form.subject || !this.form.message) {
        alert('Harap isi semua field yang diperlukan')
        return
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(this.form.email)) {
        alert('Harap masukkan email yang valid')
        return
      }
      
      // Simulasi pengiriman formulir
      this.isSubmitting = true
      
      // Simulasi delay pengiriman
      setTimeout(() => {
        this.isSubmitting = false
        this.showSuccess = true
        
        // Log data untuk debugging
        console.log('Form submitted:', this.form)
        
        // Reset formulir
        this.form = {
          name: '',
          email: '',
          subject: '',
          message: '',
        }
        
        // Sembunyikan pesan sukses setelah 5 detik
        setTimeout(() => {
          this.showSuccess = false
        }, 5000)
      }, 1500)
    }
  },
  
  mounted() {
    // Trigger animasi saat komponen dimuat
    setTimeout(() => {
      document.querySelectorAll('.animate-slide-in-up').forEach(el => {
        el.classList.add('slide-in-up-active')
      })
    }, 100)
  }
}
</script>

<style scoped>
/* Animasi yang sudah ada */
@keyframes pulse-slow {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.6; }
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}

@keyframes float-delayed {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(-5deg); }
}

@keyframes float-particle {
  0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
  33% { transform: translateY(-10px) translateX(5px); opacity: 0.4; }
  66% { transform: translateY(5px) translateX(-5px); opacity: 0.3; }
}

@keyframes fade-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Animasi Slide In Baru */
@keyframes slide-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-in-left {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slide-in-right {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Kelas Animasi */
.animate-slide-in-up {
  animation: slide-in-up 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
  opacity: 0;
}

.animate-slide-in-left {
  animation: slide-in-left 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.2s forwards;
  opacity: 0;
}

.animate-slide-in-right {
  animation: slide-in-right 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.4s forwards;
  opacity: 0;
}

.slide-in-up-active {
  opacity: 1;
  transform: translateY(0);
}

.animate-pulse-slow {
  animation: pulse-slow 4s ease-in-out infinite;
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float-delayed 7s ease-in-out infinite;
}

.animate-float-particle {
  animation: float-particle 8s ease-in-out infinite;
}

.animate-fade-in {
  animation: fade-in 0.5s ease-out;
}

/* Shadow Custom */
:deep(.dark) .shadow-3xl {
  box-shadow: 
    0 10px 25px -5px rgba(0, 0, 0, 0.5),
    0 5px 15px -5px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

:deep(.light) .shadow-3xl {
  box-shadow: 
    0 10px 25px -5px rgba(0, 0, 0, 0.1),
    0 5px 15px -5px rgba(0, 0, 0, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
}

@media (min-width: 768px) {
  :deep(.dark) .shadow-3xl {
    box-shadow: 
      0 20px 40px -10px rgba(0, 0, 0, 0.5),
      0 10px 20px -10px rgba(0, 0, 0, 0.3),
      inset 0 1px 0 rgba(255, 255, 255, 0.05);
  }
  
  :deep(.light) .shadow-3xl {
    box-shadow: 
      0 20px 40px -10px rgba(0, 0, 0, 0.1),
      0 10px 20px -10px rgba(0, 0, 0, 0.05),
      inset 0 1px 0 rgba(255, 255, 255, 0.5);
  }
}

/* Custom Scrollbar */
:deep(.dark) ::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.2);
}

:deep(.light) ::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.05);
}

::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: rgba(100, 116, 139, 0.4);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(100, 116, 139, 0.6);
}

/* Selection Color */
:deep(.dark) ::selection {
  background-color: rgba(59, 130, 246, 0.3);
  color: white;
}

:deep(.light) ::selection {
  background-color: rgba(59, 130, 246, 0.2);
  color: #1e293b;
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
  
  .text-xl {
    font-size: 1.25rem;
    line-height: 1.75rem;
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
  
  /* Bottom footer position untuk mobile */
  .absolute.bottom-20 {
    bottom: 5rem !important;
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
  
  .mb-16 {
    margin-bottom: 2rem !important;
  }
  
  /* Form field touch targets */
  input, textarea, button {
    font-size: 16px !important; /* Mencegah zoom di iOS */
  }
  
  /* Minimum touch target size */
  button, a {
    min-height: 44px;
    min-width: 44px;
  }
  
  .social-media a {
    min-width: 44px;
    min-height: 44px;
  }
}

/* Improve form field appearance di mobile */
@media (max-width: 640px) {
  .grid-cols-1.sm\:grid-cols-2 {
    grid-template-columns: 1fr !important;
    gap: 1rem !important;
  }
  
  /* Reduce animations pada mobile untuk performa */
  .backdrop-blur-sm {
    backdrop-filter: blur(4px);
  }
  
  .blur-sm {
    filter: blur(2px);
  }
  
  .blur-2xl {
    filter: blur(20px);
  }
}

/* Utility untuk truncate text */
.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Smooth transitions */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}
</style>