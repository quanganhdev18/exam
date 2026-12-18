<script setup>
import { computed, ref, onMounted, watch } from 'vue'
import ProductCard from './components/ProductCard.vue'
import { api, code } from './api'
const props = defineProps({ trash: Boolean })
const emit = defineEmits(['remove', 'notify'])
const restoring = ref(null), restoreError = ref('')
const products = ref([]), loading = ref(true), failed = ref(false)
const query = ref(''), sort = ref('default'), list = ref(false)
async function load() {
  loading.value = true
  failed.value = false
  try { products.value = (await api.get(props.trash ? '/trash' : '/products')).data }
  catch { failed.value = true }
  finally { loading.value = false }
}
onMounted(load)
const results = computed(() => {
  const items = products.value.filter(p => (p.name + ' ' + code(p.id)).toLowerCase().includes(query.value.trim().toLowerCase()))
  if (sort.value === 'name') items.sort((a,b) => a.name.localeCompare(b.name, 'vi'))
  if (sort.value === 'asc') items.sort((a,b) => a.price - b.price)
  if (sort.value === 'desc') items.sort((a,b) => b.price - a.price)
  return items
})
const pageSize = 8
const page = ref(1)
const heading = ref(null)
const pageCount = computed(() => Math.ceil(results.value.length / pageSize))
const pageProducts = computed(() => {
  const start = (page.value - 1) * pageSize
  return results.value.slice(start, start + pageSize)
})
watch([query, sort], () => { page.value = 1 })
watch(pageCount, count => {
  if (page.value > count) page.value = Math.max(1, count)
})
function goToPage(number) {
  if (number === page.value || number < 1 || number > pageCount.value) return
  page.value = number
  heading.value.scrollIntoView({ block: 'start' })
}
function dropRow(product) {
  products.value = products.value.filter(p => p.id !== product.id)
}
function remove(product) {
  emit('remove', product, () => dropRow(product))
}
async function restore(product) {
  restoring.value = product.id
  restoreError.value = ''
  try {
    await api.patch('/trash/' + product.id + '/restore')
    dropRow(product)
    emit('notify', 'Đã khôi phục sản phẩm.')
  } catch {
    restoreError.value = 'Không thể khôi phục sản phẩm. Vui lòng thử lại.'
  } finally { restoring.value = null }
}
</script>
<template>
  <div ref="heading" class="d-flex align-items-center justify-content-between gap-3 flex-wrap mb-4">
    <h1>{{ trash ? 'Thùng rác' : 'Sản phẩm' }} <span>{{ products.length }}</span></h1>
    <RouterLink v-if="trash" class="btn btn-outline-success" to="/products"><Icon name="back"/> Danh sách sản phẩm</RouterLink>
    <div v-else class="d-flex flex-wrap gap-2">
      <RouterLink class="btn btn-outline-danger" to="/trash"><Icon name="trash"/> Thùng rác</RouterLink>
      <RouterLink class="btn btn-primary" to="/products/new"><Icon name="plus"/> Thêm sản phẩm</RouterLink>
    </div>
  </div>
  <div class="d-flex gap-2 flex-wrap mb-4">
    <label class="search me-auto"><Icon name="search"/><input type="search" class="form-control" v-model="query" placeholder="Tìm theo tên hoặc mã sản phẩm..." aria-label="Tìm sản phẩm"></label>
    <select class="form-select w-auto" v-model="sort" aria-label="Sắp xếp">
      <option value="default">Mặc định</option><option value="name">Tên A – Z</option>
      <option value="asc">Giá tăng dần</option><option value="desc">Giá giảm dần</option>
    </select>
    <div class="modes d-flex">
      <button v-for="mode in [false,true]" :key="String(mode)" class="btn" :aria-pressed="list === mode" :aria-label="mode ? 'Danh sách' : 'Lưới'" @click="list = mode"><Icon :name="mode ? 'list' : 'grid'"/></button>
    </div>
  </div>
  <p v-if="restoreError" class="alert alert-danger" role="alert">{{ restoreError }}</p>
  <p v-if="loading">Đang tải sản phẩm…</p>
  <div v-else-if="failed" role="alert">Không tải được danh sách. <button class="btn btn-light" @click="load">Thử lại</button></div>
  <p v-else-if="!results.length">{{ products.length ? 'Không tìm thấy sản phẩm phù hợp.' : trash ? 'Thùng rác trống.' : 'Chưa có sản phẩm.' }}</p>
  <div v-else class="row row-cols-1 g-4" :class="list ? 'rows' : 'row-cols-sm-2 row-cols-lg-3 row-cols-xl-4'">
    <div class="col" v-for="product in pageProducts" :key="product.id">
      <ProductCard :product="product" :busy="restoring !== null" @remove="remove" @restore="restore"/>
    </div>
  </div>
  <nav v-if="pageCount > 1" aria-label="Phân trang sản phẩm" class="mt-4">
    <ul class="pagination justify-content-center flex-wrap gap-2 mb-0">
      <li class="page-item">
        <button class="page-link" :disabled="page === 1" @click="goToPage(page - 1)">Trước</button>
      </li>
      <li v-for="number in pageCount" :key="number" class="page-item" :class="{ active: page === number }">
        <button class="page-link" :aria-current="page === number ? 'page' : undefined"
          :aria-label="'Trang ' + number" @click="goToPage(number)">{{ number }}</button>
      </li>
      <li class="page-item">
        <button class="page-link" :disabled="page === pageCount" @click="goToPage(page + 1)">Sau</button>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.pagination {
  --bs-pagination-color: var(--accent);
  --bs-pagination-border-color: #e1d2b9;
  --bs-pagination-active-bg: #ad1732;
  --bs-pagination-active-border-color: #ad1732;
  --bs-pagination-hover-bg: #eff6ee;
  --bs-pagination-hover-color: var(--ink);
}
.page-link { border-radius: 9px; min-width: 40px }
.page-link:disabled { opacity: .55; cursor: default }
</style>
