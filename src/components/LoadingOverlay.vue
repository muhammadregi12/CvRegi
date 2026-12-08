<template>
  <div v-if="show" class="loading-overlay">
    <div class="loading-container">
      <!-- Main Spinner Container -->
      <div class="relative w-40 h-40 mx-auto mb-8">
        <!-- Outer spinning ring with gradient -->
        <div class="absolute inset-0 border-4 border-transparent border-t-cyan-400 border-r-purple-500 rounded-full animate-spin-slow"></div>
        
        <!-- Middle spinning ring with different speed -->
        <div class="absolute inset-4 border-4 border-transparent border-b-pink-400 border-l-green-400 rounded-full animate-spin-medium"></div>
        
        <!-- Inner rotating ring -->
        <div class="absolute inset-8 border-4 border-transparent border-l-yellow-400 border-r-blue-400 rounded-full animate-spin-fast"></div>
        
        <!-- Central pulsing orb -->
        <div class="absolute inset-12 bg-gradient-to-br from-cyan-400/90 via-purple-400/80 to-pink-400/90 rounded-full animate-pulse-soft shadow-xl shadow-cyan-500/30"></div>
        
        <!-- Animated icon container -->
        <div class="absolute inset-12 flex items-center justify-center">
          <div class="text-4xl text-white animate-bounce-rotate">
            <font-awesome-icon :icon="['fas', currentIcon]" />
          </div>
        </div>
        
        <!-- Floating particles -->
        <div v-for="n in 8" :key="n" 
             class="absolute w-2 h-2 rounded-full bg-gradient-to-r from-cyan-300 to-purple-300 animate-float"
             :style="particleStyle(n)"></div>
      </div>
      
      <!-- Loading text -->
      <h3 class="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-text-glow mb-4">
        {{ loadingText }}
      </h3>
      
      <!-- Subtitle -->
      <p class="text-gray-300 text-lg animate-pulse-subtle">
        {{ currentSubtitle }}
      </p>
      
      <!-- Progress bar -->
      <div class="w-64 h-2 bg-gray-700/50 rounded-full overflow-hidden mt-6 mx-auto">
        <div class="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full animate-progress"></div>
      </div>
      
      <!-- Icon trail effect -->
      <div class="flex justify-center mt-6 space-x-3 text-cyan-300">
        <font-awesome-icon
          v-for="(icon, index) in iconTrail"
          :key="index"
          :icon="['fas', icon]"
          class="text-2xl opacity-0 animate-trail"
          :style="{ animationDelay: `${index * 0.2}s` }"
        />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoadingOverlay',
  props: {
    show: {
      type: Boolean,
      required: true
    }
  },
  data() {
    return {
      icons: ['wand-magic-sparkles', 'bolt', 'star', 'circle-nodes', 'bullseye', 'rocket', 'fire', 'gem', 'palette'],
      subtitles: [
        'Menyiapkan portofolio yang spesial...',
        'Hampir selesai...',
        'Memuat keajaiban...',
        'Bersiaplah untuk kejutan!'
      ],
      loadingTexts: [
        'Tunggu ya ...',
        'Sedang memproses ...',
        'Hanya sebentar lagi ...',
        'Hampir siap ...'
      ],
      currentIconIndex: 0,
      currentSubtitleIndex: 0,
      currentTextIndex: 0,
      iconTrail: ['wand-magic-sparkles', 'star', 'bolt', 'rocket', 'bullseye']
    }
  },
  computed: {
    currentIcon() {
      return this.icons[this.currentIconIndex];
    },
    currentSubtitle() {
      return this.subtitles[this.currentSubtitleIndex];
    },
    loadingText() {
      return this.loadingTexts[this.currentTextIndex];
    }
  },
  watch: {
    show(newVal) {
      if (newVal) {
        this.startAnimations();
      }
    }
  },
  methods: {
    startAnimations() {
      // Rotate icon every 1.5 seconds
      this.iconInterval = setInterval(() => {
        this.currentIconIndex = (this.currentIconIndex + 1) % this.icons.length;
      }, 1500);
      
      // Change subtitle every 3 seconds
      this.subtitleInterval = setInterval(() => {
        this.currentSubtitleIndex = (this.currentSubtitleIndex + 1) % this.subtitles.length;
        this.currentTextIndex = (this.currentTextIndex + 1) % this.loadingTexts.length;
      }, 3000);
      
      // Animate icon trail
      this.trailInterval = setInterval(() => {
        this.iconTrail = this.iconTrail.map(() =>
          this.icons[Math.floor(Math.random() * this.icons.length)]
        );
      }, 2000);
    },
    particleStyle(n) {
      const angle = (n / 8) * 2 * Math.PI;
      const radius = 70;
      const x = 50 + radius * Math.cos(angle);
      const y = 50 + radius * Math.sin(angle);
      return {
        left: `${x}%`,
        top: `${y}%`,
        animationDelay: `${n * 0.15}s`
      };
    }
  },
  beforeUnmount() {
    if (this.iconInterval) clearInterval(this.iconInterval);
    if (this.subtitleInterval) clearInterval(this.subtitleInterval);
    if (this.trailInterval) clearInterval(this.trailInterval);
  }
}
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #2c1e5a 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  backdrop-filter: blur(4px);
}

.loading-container {
  text-align: center;
  animation: containerAppear 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  background: rgba(15, 23, 42, 0.7);
  padding: 3rem 4rem;
  border-radius: 1.5rem;
  box-shadow: 
    0 20px 60px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.2);
}

@keyframes containerAppear {
  0% {
    opacity: 0;
    transform: scale(0.8) translateY(30px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes spin-medium {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(-360deg);
  }
}

@keyframes spin-fast {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(720deg);
  }
}

@keyframes pulse-soft {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
    box-shadow: 
      0 0 20px rgba(34, 211, 238, 0.4),
      0 0 40px rgba(168, 85, 247, 0.2);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.05);
    box-shadow: 
      0 0 30px rgba(34, 211, 238, 0.6),
      0 0 60px rgba(168, 85, 247, 0.3);
  }
}

@keyframes text-glow {
  0%, 100% {
    text-shadow: 
      0 0 10px rgba(34, 211, 238, 0.5),
      0 0 20px rgba(168, 85, 247, 0.3);
  }
  50% {
    text-shadow: 
      0 0 15px rgba(34, 211, 238, 0.8),
      0 0 30px rgba(168, 85, 247, 0.5),
      0 0 40px rgba(236, 72, 153, 0.3);
  }
}

@keyframes bounce-rotate {
  0%, 100% {
    transform: translateY(0) rotate(0deg) scale(1);
  }
  25% {
    transform: translateY(-8px) rotate(-10deg) scale(1.1);
  }
  50% {
    transform: translateY(0) rotate(0deg) scale(1);
  }
  75% {
    transform: translateY(-8px) rotate(10deg) scale(1.1);
  }
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.6;
  }
  33% {
    transform: translate(5px, -10px) scale(1.2);
    opacity: 1;
  }
  66% {
    transform: translate(-5px, 5px) scale(0.8);
    opacity: 0.4;
  }
}

@keyframes progress {
  0% {
    transform: translateX(-100%);
  }
  50% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(100%);
  }
}

@keyframes trail {
  0% {
    opacity: 0;
    transform: translateY(10px) scale(0.5);
  }
  50% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translateY(-10px) scale(0.5);
  }
}

@keyframes pulse-subtle {
  0%, 100% {
    opacity: 0.9;
  }
  50% {
    opacity: 1;
  }
}

.animate-spin-slow {
  animation: spin-slow 3s linear infinite;
}

.animate-spin-medium {
  animation: spin-medium 2s linear infinite;
}

.animate-spin-fast {
  animation: spin-fast 1s linear infinite;
}

.animate-pulse-soft {
  animation: pulse-soft 2s ease-in-out infinite;
}

.animate-text-glow {
  animation: text-glow 2s ease-in-out infinite;
}

.animate-bounce-rotate {
  animation: bounce-rotate 2s ease-in-out infinite;
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-progress {
  animation: progress 2s ease-in-out infinite;
}

.animate-trail {
  animation: trail 1.5s ease-in-out infinite;
}

.animate-pulse-subtle {
  animation: pulse-subtle 3s ease-in-out infinite;
}
</style>