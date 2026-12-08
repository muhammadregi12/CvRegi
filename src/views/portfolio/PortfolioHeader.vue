<template>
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

    <div
      class="flex flex-wrap justify-center gap-2 md:gap-3 lg:gap-4 mb-6 md:mb-8 transform transition-all duration-1000 delay-300"
      :class="{'opacity-100 translate-y-0': filtersVisible, 'opacity-0 translate-y-10': !filtersVisible}"
    >
      <button
        v-for="filter in filters"
        :key="filter.id"
        @click="$emit('set-active-filter', filter.id)"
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
</template>

<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faFolder } from '@fortawesome/free-solid-svg-icons'

library.add(faFolder)

defineProps({
  activeTheme: { type: String, required: true },
  filters: { type: Array, required: true },
  activeFilter: { type: String, required: true },
  headerVisible: Boolean,
  filtersVisible: Boolean,
})

defineEmits(['set-active-filter'])
</script>
