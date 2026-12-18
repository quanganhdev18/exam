<script setup>
import { ref, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { api } from './api'
import ChristmasLights from './components/ChristmasLights.vue'
import WinterVillage from './components/WinterVillage.vue'
import ChristmasMusic from './components/ChristmasMusic.vue'

const router = useRouter()
const dialog = ref(null), target = ref(null), busy = ref(false), error = ref(''), notice = ref('')
let timer
function dismissNotice() {
  clearTimeout(timer)
  notice.value = ''
  window.removeEventListener('wheel', dismissNotice)
  window.removeEventListener('touchmove', dismissNotice)
}
onUnmounted(dismissNotice)
function notify(message) {
  notice.value = message
  clearTimeout(timer)
  timer = setTimeout(dismissNotice, 3000)
  window.addEventListener('wheel', dismissNotice, { passive: true })
  window.addEventListener('touchmove', dismissNotice, { passive: true })
}
function confirmDelete(product, onDeleted) {
  target.value = { product, onDeleted }
  error.value = ''
  dialog.value.showModal()
}
async function remove() {
  busy.value = true
  try {
    const { product, onDeleted } = target.value
    if (product.deletedAt) await api.delete('/trash/' + product.id)
    else {
      // Older servers delete immediately. Check for trash support before sending DELETE.
      await api.head('/trash')
      await api.delete('/product/' + product.id)
    }
    dialog.value.close()
    if (onDeleted) onDeleted()
    else await router.replace('/products')
    notify(product.deletedAt ? 'Đã xóa vĩnh viễn.' : 'Đã chuyển vào thùng rác.')
  } catch {
    error.value = 'Không xóa được sản phẩm. Vui lòng thử lại.'
  } finally { busy.value = false }
}
</script>
<template>
  <header>
    <WinterVillage/>
    <ChristmasLights/>
    <div class="container d-flex align-items-center gap-3">
    <RouterLink to="/products" class="brand">
      <svg viewBox="0 0 40 46" width="38" height="44" aria-hidden="true">
        <path fill="#fcd784" d="M18 37h4v8h-4zM20 0l2 5 6 .5-4.5 4 1.5 5-5-3-5 3 1.5-5-4.5-4 6-.5z"/>
        <path fill="#a5e0bc" d="M20 12 2 39h36z"/>
        <path fill="#e5f7de" d="M20 12 6 31h28zM20 11 10 23h20z"/>
        <g fill="#d03943"><circle cx="17" cy="21" r="2"/><circle cx="24" cy="28" r="2"/><circle cx="14" cy="35" r="2"/></g>
      </svg>
      Folio
    </RouterLink>
    <span class="subtitle">Quản lý sản phẩm</span>
    <span class="ms-auto avatar">QT</span>
    </div>
    <div class="greeting" aria-hidden="true">Merry Christmas</div>
  </header>
  <main class="container py-4 py-md-5">
    <RouterView :key="$route.path" @remove="confirmDelete" @notify="notify"/>
  </main>
  <ChristmasMusic/>
  <div v-if="notice" role="status" class="app-notice alert alert-success shadow-sm">{{ notice }}</div>
  <dialog ref="dialog" aria-labelledby="confirm" @cancel="busy && $event.preventDefault()">
    <h2 id="confirm">{{ target?.product.deletedAt ? 'Xóa vĩnh viễn?' : 'Chuyển vào thùng rác?' }}</h2>
    <p v-if="target?.product.deletedAt">Bạn sẽ không thể khôi phục “{{ target.product.name }}” sau khi xóa.</p>
    <p v-else>Bạn có thể khôi phục “{{ target?.product.name }}” từ thùng rác.</p>
    <p v-if="error" role="alert" class="text-danger">{{ error }}</p>
    <div class="d-flex justify-content-end gap-2">
      <button class="btn btn-light" :disabled="busy" @click="dialog.close()">Hủy</button>
      <button class="btn btn-danger" :disabled="busy" @click="remove">{{ target?.product.deletedAt ? 'Xóa vĩnh viễn' : 'Chuyển vào thùng rác' }}</button>
    </div>
  </dialog>
</template>

<style scoped>
.app-notice {
  position: fixed;
  top: calc(12px + env(safe-area-inset-top));
  right: calc(12px + env(safe-area-inset-right));
  z-index: 1080;
  max-width: min(360px, calc(100% - 24px - env(safe-area-inset-right)));
  padding: 10px 16px;
  margin: 0;
  pointer-events: none;
}
</style>
