<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const lights = ref(null)
const count = ref(1)
const observer = new ResizeObserver(([entry]) => {
  count.value = Math.ceil(entry.contentRect.width / 300)
})
onMounted(() => observer.observe(lights.value))
onUnmounted(() => observer.disconnect())

// Each strand repeats across the header. Place sockets on the quadratic curve.
const colors = ['#fff5bb', '#ff525a', '#ffca60', '#fff5bb', '#ff525a', '#ffca60']
const bulbs = colors.map((color, index) => {
  const t = (index + 0.5) / colors.length
  return { color, x: 300 * t, y: 2 + 84 * t * (1 - t), angle: 30 * (t - 0.5) }
})
</script>

<template>
  <svg ref="lights" class="lights" width="100%" height="58" aria-hidden="true">
    <defs>
      <radialGradient id="halo">
        <stop stop-color="#ffedb1" stop-opacity=".64"/>
        <stop offset="1" stop-color="#ffdd8b" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g v-for="n in count" :key="n" :transform="'translate(' + (n - 1) * 300 + ' 0)'">
        <path d="M0 2 Q150 44 300 2" fill="none" stroke="#041e1b" stroke-width="2"/>
        <g v-for="(bulb, i) in bulbs" :key="i" :color="bulb.color"
           :transform="'translate(' + bulb.x + ' ' + bulb.y + ') rotate(' + bulb.angle + ')'">
          <rect x="-4" y="-1" width="8" height="8" rx="2" fill="#112723"/>
          <path d="M-4 6h8" stroke="#dcba76" stroke-width="2"/>
          <g class="glow" :style="{ animationDelay: -(i * 0.83 + n * 0.47) + 's' }">
            <circle cy="14" r="20" fill="url(#halo)"/>
            <ellipse cy="14" rx="5.5" ry="8" fill="currentColor"/>
            <ellipse cx="-1.8" cy="12" rx="1.4" ry="3.4" fill="white" opacity=".8"/>
          </g>
        </g>
    </g>
  </svg>
</template>

<style scoped>
.lights { position:relative; display:block; pointer-events:none }
@media (prefers-reduced-motion: no-preference) {
  .glow { animation: twinkle 2.6s ease-in-out infinite }
}
@keyframes twinkle {
  0%, 18%, 100% { opacity:1 }
  50%, 65% { opacity:.32 }
}
</style>
