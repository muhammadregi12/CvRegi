<template>
  <div class="experience-header-wrap">
    <!-- Floating icons - hidden di mobile kecil -->
    <div
      :class="[
        'absolute top-1/4 left-4 md:left-10 text-3xl md:text-4xl animate-float hidden sm:block',
        activeTheme === 'dark' ? 'text-cyan-400/20' : 'text-cyan-500/30'
      ]"
    ><font-awesome-icon :icon="['fas', 'graduation-cap']" /></div>
    <div
      :class="[
        'absolute bottom-1/4 right-4 md:right-10 text-3xl md:text-4xl animate-float hidden sm:block',
        activeTheme === 'dark' ? 'text-purple-400/20' : 'text-purple-500/30'
      ]"
      style="animation-delay: 0.5s;"
    ><font-awesome-icon :icon="['fas', 'trophy']" /></div>
    <div
      :class="[
        'absolute top-1/3 right-1/4 text-2xl md:text-3xl animate-float hidden sm:block',
        activeTheme === 'dark' ? 'text-pink-400/20' : 'text-pink-500/30'
      ]"
      style="animation-delay: 1s;"
    ><font-awesome-icon :icon="['fas', 'book']" /></div>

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
  </div>
</template>

<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faGraduationCap, faTrophy, faBook } from '@fortawesome/free-solid-svg-icons'

library.add(faGraduationCap, faTrophy, faBook)

defineProps({
  activeTheme: { type: String, required: true }
})
</script>
