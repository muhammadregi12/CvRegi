<template>
  <div
    :class="[
      'project-card group relative rounded-lg md:rounded-xl lg:rounded-2xl backdrop-blur-sm border p-4 md:p-6 transform transition-all duration-500 hover:scale-[1.02] active:scale-[0.99]',
      activeTheme === 'dark'
        ? 'bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-white/10 hover:border-cyan-500/30 hover:shadow-lg md:hover:shadow-2xl hover:shadow-cyan-500/10'
        : 'bg-gradient-to-br from-white/90 to-gray-50/90 border-gray-200 hover:border-cyan-500/50 hover:shadow-lg md:hover:shadow-2xl hover:shadow-cyan-500/20',
      projectsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
    ]"
    :style="{ transitionDelay: `${index * 100}ms` }"
  >
    <div
      class="absolute inset-0 rounded-lg md:rounded-xl lg:rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"
      :style="`background: radial-gradient(circle at center, ${activeTheme === 'dark' ? project.color + '10' : project.color + '15'}, transparent 70%);`"
    ></div>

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

    <div class="px-1 md:px-2">
      <h3
        :class="[
          'text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3 group-hover:text-cyan-600 transition-colors duration-300 line-clamp-1',
          activeTheme === 'dark' ? 'text-white' : 'text-gray-900'
        ]"
      >
        {{ project.title }}
      </h3>

      <p
        :class="[
          'mb-3 md:mb-4 lg:mb-6 text-xs md:text-sm lg:text-base leading-relaxed line-clamp-2 md:line-clamp-3',
          activeTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
        ]"
      >
        {{ project.description }}
      </p>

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
            <span class="text-sm md:text-base group-hover/tech:scale-110 transition-transform duration-300">
              <font-awesome-icon :icon="getTechIcon(tech.name)" />
            </span>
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
</template>

<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import {
  faLaravel, faVuejs, faReact, faNodeJs, faBootstrap,
  faPhp, faDocker, faGithub, faEthereum
} from '@fortawesome/free-brands-svg-icons'
import {
  faDatabase, faServer, faPalette, faLink, faCubes, faGears, faCode, faRobot, faWallet
} from '@fortawesome/free-solid-svg-icons'

library.add(
  faLaravel, faVuejs, faReact, faNodeJs, faBootstrap, faPhp, faDocker, faGithub, faEthereum,
  faDatabase, faServer, faPalette, faLink, faCubes, faGears, faCode, faRobot, faWallet
)

defineProps({
  project: { type: Object, required: true },
  index: { type: Number, required: true },
  activeTheme: { type: String, required: true },
  projectsVisible: Boolean,
})

function getTechIcon(techName) {
  const map = {
    'Laravel': ['fab', 'laravel'],
    'Vue.js': ['fab', 'vuejs'],
    'React': ['fab', 'react'],
    'Node.js': ['fab', 'node-js'],
    'Bootstrap': ['fab', 'bootstrap'],
    'PHP': ['fab', 'php'],
    'Docker': ['fab', 'docker'],
    'Blockchain': ['fab', 'ethereum'],
    'Solidity': ['fab', 'ethereum'],
    'MySQL': ['fas', 'database'],
    'MongoDB': ['fas', 'database'],
    'PostgreSQL': ['fas', 'database'],
    'Express': ['fas', 'server'],
    'Express.js': ['fas', 'server'],
    'Codeigniter': ['fas', 'server'],
    'Livewire': ['fas', 'gears'],
    'Tailwind': ['fas', 'palette'],
    'Midtrans': ['fas', 'link'],
    'Rajaongkir': ['fas', 'link'],
    'O2AuthGoogle': ['fas', 'link'],
    'Next.js': ['fas', 'cubes'],
    'TypeScript': ['fas', 'code'],
    'Chatbot AI': ['fas', 'robot'],
    'MetaMask': ['fas', 'wallet'],
  }
  return map[techName] || ['fas', 'cubes']
}
</script>
