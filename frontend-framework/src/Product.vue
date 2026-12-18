<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api, money, code, randomImage } from './api'
import ProductForm from './components/ProductForm.vue'

const emit = defineEmits(['notify', 'remove'])
const route = useRoute(), router = useRouter()
const creating = route.name === 'new'
const product = ref(creating ? { name: '', price: '', description: '', image: randomImage() } : null)
const busy = ref(false), error = ref('')
const endpoint = '/products/' + encodeURIComponent(route.params.id)
onMounted(async () => {
  if (creating) return
  try { product.value = (await api.get(endpoint)).data }
  catch (e) { error.value = e.response?.status === 404 ? 'Không tìm thấy sản phẩm.' : 'Không tải được sản phẩm.' }
})
async function save(data) {
  busy.value = true
  error.value = ''
  try {
    if (creating) await api.post('/products', data)
    else await api.put(endpoint, data)
    emit('notify', creating ? 'Đã thêm sản phẩm.' : 'Đã cập nhật sản phẩm.')
    await router.push('/products')
  } catch { error.value = 'Không lưu được sản phẩm. Vui lòng thử lại.' }
  finally { busy.value = false }
}
</script>
<template>
  <RouterLink class="d-inline-flex gap-2 align-items-center mb-4" to="/products"><Icon name="back"/> Danh sách sản phẩm</RouterLink>
  <p v-if="error" class="alert alert-danger" role="alert">{{ error }}</p>
  <p v-if="!product && !error">Đang tải…</p>
  <section v-if="product && route.name === 'detail'" class="card p-4">
    <div class="row g-4 align-items-center">
      <div class="col-md-6"><Photo :src="product.image" :alt="product.name"/></div>
      <div class="col-md-6">
        <small>{{ code(product.id) }}</small>
        <h1 class="my-3">{{ product.name }}</h1>
        <strong class="fs-4">{{ money(product.price) }}</strong>
        <p class="my-4" style="white-space:pre-wrap">{{ product.description }}</p>
        <div class="d-flex flex-wrap gap-2">
          <RouterLink class="btn btn-primary" :to="endpoint + '/edit'"><Icon name="edit"/> Chỉnh sửa</RouterLink>
          <button class="btn btn-outline-danger" @click="emit('remove', product)"><Icon name="trash"/> Chuyển vào thùng rác</button>
        </div>
      </div>
    </div>
  </section>
  <template v-else-if="product">
    <h1 class="mb-4">{{ creating ? 'Thêm sản phẩm' : 'Chỉnh sửa sản phẩm' }}</h1>
    <ProductForm :initial="product" :busy="busy" @save="save"/>
  </template>
</template>
