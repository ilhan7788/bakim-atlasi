<script setup lang="ts">
defineProps<{rating:number}>()
</script>
<template><span class="stars" :aria-label="rating+' / 5'"><span v-for="n in 5" :key="n" :class="{faded:n>Math.round(rating)}">★</span></span></template>
