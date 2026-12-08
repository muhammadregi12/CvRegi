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

    <div
      :class="[
        'relative w-full max-w-6xl rounded-2xl md:rounded-3xl backdrop-blur-lg border shadow-xl md:shadow-2xl p-4 md:p-6 lg:p-8 xl:p-10 z-10 mt-4 mb-20 md:my-0',
        activeTheme === 'dark'
          ? 'bg-gradient-to-br from-slate-900/90 via-slate-800/80 to-slate-900/90 border-white/10'
          : 'bg-gradient-to-br from-white/90 via-gray-50/90 to-white/90 border-gray-200/50'
      ]"
    >
      <div
        :class="[
          'absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-xl lg:rounded-2xl blur-sm',
          activeTheme === 'dark'
            ? 'opacity-15 lg:opacity-20'
            : 'opacity-10 lg:opacity-15'
        ]"
      ></div>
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

      <ExperienceHeader :active-theme="activeTheme" />
      <WorkExperience :active-theme="activeTheme" />

      <div class="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10 xl:gap-12">
        <FormalEducation :active-theme="activeTheme" />
        <OrganizationExperience :active-theme="activeTheme" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useThemeStore } from '../stores/theme'
import ExperienceHeader from './exprience/ExperienceHeader.vue'
import WorkExperience from './exprience/WorkExperience.vue'
import FormalEducation from './exprience/FormalEducation.vue'
import OrganizationExperience from './exprience/OrganizationExperience.vue'

const themeStore = useThemeStore()
const activeTheme = computed(() => themeStore.activeTheme)
</script>

<style>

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
