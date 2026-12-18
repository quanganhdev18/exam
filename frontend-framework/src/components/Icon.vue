<script setup>
defineProps({ name: String })
const paths = {
  logo:'M12 2 2 7l10 5 10-5z M2 12l10 5 10-5 M2 17l10 5 10-5',
  plus:'M12 5v14 M5 12h14',
  grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  list:'M4 5h1m4 0h11M4 12h1m4 0h11M4 19h1m4 0h11',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
  edit:'M4 16 17 3l4 4-13 13-5 1z M14 6l4 4 M13 21h8',
  trash:'M3 6h18 M9 6V3h6v3 M5 6l1 15h12l1-15 M10 10v7m4-7v7',
  eye:'M2 12Q12 -4 22 12 12 28 2 12z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  back:'M20 12H4m7-7-7 7 7 7',
  photo:'M3 3h18v18H3z M3 17l6-6 5 5 3-3 4 4 M17 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0'
}
</script>
<template>
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[name]" /></svg>
</template>
