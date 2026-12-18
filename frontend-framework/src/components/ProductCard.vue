<script setup>
import { code, money } from '../api'
defineProps({ product: { type: Object, required: true }, busy: Boolean })
defineEmits(['remove', 'restore'])
</script>
<template>
  <article class="card h-100">
    <component :is="product.deletedAt ? 'div' : 'RouterLink'" :to="product.deletedAt ? undefined : '/products/' + product.id" class="cover">
      <Photo :src="product.image" :alt="product.name"/>
      <small>{{ code(product.id) }}</small>
    </component>
    <div class="card-body">
      <h2 v-if="product.deletedAt">{{ product.name }}</h2>
      <h2 v-else><RouterLink :to="'/products/' + product.id">{{ product.name }}</RouterLink></h2>
      <strong>{{ money(product.price) }}</strong>
      <small v-if="product.deletedAt" class="d-block text-muted mt-2">Đã xóa lúc {{ new Date(product.deletedAt).toLocaleString('vi-VN') }}</small>
    </div>
    <div v-if="product.deletedAt" class="actions d-flex flex-wrap align-items-center gap-1">
      <button class="btn me-auto" :disabled="busy" @click="$emit('restore', product)">Khôi phục</button>
      <button class="btn text-danger" :disabled="busy" @click="$emit('remove', product)">Xóa vĩnh viễn</button>
    </div>
    <div v-else class="actions d-flex align-items-center gap-1">
      <RouterLink :to="'/products/' + product.id" class="btn me-auto"><Icon name="eye"/> Chi tiết</RouterLink>
      <RouterLink :to="'/products/' + product.id + '/edit'" class="btn" title="Chỉnh sửa" :aria-label="'Sửa ' + product.name"><Icon name="edit"/></RouterLink>
      <button class="btn text-danger" title="Chuyển vào thùng rác" :aria-label="'Chuyển vào thùng rác: ' + product.name" @click="$emit('remove', product)"><Icon name="trash"/></button>
    </div>
  </article>
</template>
