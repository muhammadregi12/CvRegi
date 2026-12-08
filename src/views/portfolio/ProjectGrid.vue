<template>
  <div>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8 z-20">
      <ProjectCard
        v-for="(project, index) in projects"
        :key="project.id"
        :project="project"
        :index="index"
        :active-theme="activeTheme"
        :projects-visible="projectsVisible"
      />
    </div>

    <div
      v-if="projects.length === 0"
      class="text-center py-8 md:py-16 z-20 transform transition-all duration-1000"
      :class="{'opacity-100 scale-100': emptyStateVisible, 'opacity-0 scale-95': !emptyStateVisible}"
    >
      <div class="text-4xl md:text-6xl mb-3 md:mb-4 animate-bounce">
        <font-awesome-icon :icon="['fas', 'rocket']" />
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
</template>

<script setup>
import ProjectCard from './ProjectCard.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faRocket } from '@fortawesome/free-solid-svg-icons'

library.add(faRocket)

defineProps({
  projects: { type: Array, required: true },
  activeTheme: { type: String, required: true },
  projectsVisible: Boolean,
  emptyStateVisible: Boolean,
})
</script>
