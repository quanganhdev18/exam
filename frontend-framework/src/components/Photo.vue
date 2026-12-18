<script setup>
import { ref, watch } from 'vue'
const props = defineProps({ src: String, alt: String })
const failed = ref(false)
watch(() => props.src, () => failed.value = false)
</script>
<template>
  <div class="photo">
    <img v-if="src && !failed" :key="src" :src="src" :alt="alt" @error="failed = true">
    <span v-else><Icon name="photo"/> {{ failed ? 'Không tải được ảnh' : 'Xem trước ảnh' }}</span>
  </div>
</template>
