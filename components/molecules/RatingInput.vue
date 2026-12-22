<script setup lang="ts">
const model=defineModel<number>({default:0})
</script>
<template><div class="rating-input" aria-label="Puan seçin"><button v-for="n in 5" :key="n" type="button" :aria-label="n+' yıldız'" :class="{selected:n<=model}" @click="model=n">★</button></div></template>
