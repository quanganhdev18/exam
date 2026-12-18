<script setup>
import { computed, reactive, ref } from 'vue'
import { validate } from '../validation'
import { randomImage } from '../api'
const props = defineProps({ initial: Object, busy: Boolean })
const emit = defineEmits(['save'])
const { name, price, image, description } = props.initial
const form = reactive({ name, price, image, description })
const submitted = ref(false)
const errors = computed(() => validate(form))
function submit() {
  submitted.value = true
  if (!props.busy && !Object.keys(errors.value).length) emit('save', { ...form })
}
</script>
<template>
  <form class="card p-3 p-md-4" novalidate @submit.prevent="submit">
    <div class="row g-4">
      <div class="col-md-7">
        <div v-for="(label,key) in {name:'Tên sản phẩm',price:'Giá (₫)',description:'Mô tả',image:'Đường dẫn ảnh'}" :key="key" class="mb-3">
          <label class="form-label" :for="key">{{ label }}</label>
          <textarea v-if="key === 'description'" v-model.trim="form.description" :id="key" class="form-control" rows="4" required :class="{'is-invalid':submitted && errors[key]}"></textarea>
          <input v-else-if="key === 'price'" type="number" step="any" min="0" v-model.number="form.price" :id="key" class="form-control" required :class="{'is-invalid':submitted && errors[key]}">
          <input v-else :type="key === 'image' ? 'url' : 'text'" v-model.trim="form[key]" :id="key" class="form-control" required :class="{'is-invalid':submitted && errors[key]}">
          <div class="invalid-feedback">{{ errors[key] }}</div>
        </div>
      </div>
      <div class="col-md-5">
        <Photo :src="errors.image ? '' : form.image" :alt="form.name"/>
        <button class="btn btn-light mt-2" type="button" @click="form.image = randomImage()"><Icon name="photo"/> Chọn ảnh ngẫu nhiên</button>
      </div>
    </div>
    <div class="d-flex justify-content-end gap-2 border-top pt-3 mt-3">
      <RouterLink class="btn btn-light" to="/products">Hủy</RouterLink>
      <button class="btn btn-primary" :disabled="busy">{{ busy ? 'Đang lưu…' : 'Lưu sản phẩm' }}</button>
    </div>
  </form>
</template>
