<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import track from '../../Wham! - Last Christmas.mp3'

const audio = ref(null)
const player = ref(null)
const playing = ref(false)
const volume = ref(20)
const error = ref('')
const preference = 'folio.music'

let enabled = true
function remember() {
  try {
    localStorage.setItem(preference, JSON.stringify({ enabled, volume: volume.value }))
  } catch { /* Playback also works when browser storage is disabled. */ }
}

function stopListening() {
  window.removeEventListener('click', startOnInteraction, true)
  window.removeEventListener('keydown', startOnInteraction, true)
}

function startOnInteraction(event) {
  if (player.value.contains(event.target) || event.ctrlKey || event.metaKey || event.altKey) return
  if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return
  stopListening()
  play()
}

async function play() {
  error.value = ''
  try {
    await audio.value.play()
  } catch (e) {
    if (e.name === 'AbortError') return
    error.value = e.name === 'NotAllowedError' ? 'Nhấn ▶ để phát nhạc' : 'Không phát được nhạc'
  }
}

function toggle() {
  stopListening()
  enabled = audio.value.paused
  remember()
  if (enabled) play()
  else audio.value.pause()
}

onMounted(() => {
  let saved
  try { saved = JSON.parse(localStorage.getItem(preference)) } catch { /* Use defaults. */ }
  if (Number.isInteger(saved?.volume) && saved.volume >= 0 && saved.volume <= 100)
    volume.value = saved.volume
  audio.value.volume = volume.value / 100
  enabled = saved?.enabled !== false
  if (enabled) {
    window.addEventListener('click', startOnInteraction, true)
    window.addEventListener('keydown', startOnInteraction, true)
  }
})
onUnmounted(stopListening)
</script>

<template>
  <aside ref="player" class="music" aria-label="Nhạc nền">
    <audio ref="audio" :src="track" loop preload="none"
      @play="playing = true" @pause="playing = false" @error="playing = false"/>
    <button type="button" :aria-label="playing ? 'Tạm dừng nhạc' : 'Phát nhạc'" @click="toggle">
      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path :d="playing ? 'M4 3h4v14H4zM12 3h4v14h-4z' : 'M5 2l13 8-13 8z'"/>
      </svg>
    </button>
    <div>
      <b>Last Christmas</b>
      <small role="status">{{ error || 'Wham!' }}</small>
    </div>
    <input type="range" min="0" max="100" v-model.number="volume" aria-label="Âm lượng"
      :aria-valuetext="volume + '%'" :title="volume + '%'"
      @input="audio.volume = $event.target.valueAsNumber / 100" @change="remember()">
  </aside>
</template>

<style scoped>
.music {
  position:fixed; bottom:calc(12px + env(safe-area-inset-bottom)); right:12px; z-index:10;
  display:flex; align-items:center; gap:12px; max-width:calc(100% - 24px);
  padding:8px 16px 8px 8px; background:linear-gradient(115deg,#102c46,#091b32); color:#fffaf0;
  border:2px solid #e6bf79; border-radius:32px; box-shadow:0 5px 20px #07182d38;
  font-size:14px; line-height:1.3;
}
button {
  display:grid; place-items:center; flex:none; width:40px; height:40px;
  border:2px solid #ffd48b; border-radius:50%; color:white; background:#c31b39;
}
button:hover { background:#96192c }
small { display:block; color:#ffe1a2 }
input { width:80px; min-width:48px; accent-color:#ffe1a2; cursor:pointer }
:global(#app) { padding-bottom:calc(80px + env(safe-area-inset-bottom)) }
:global(#app > [role="status"]) { margin-bottom:calc(90px + env(safe-area-inset-bottom)) }
</style>
