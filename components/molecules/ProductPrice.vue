<script setup lang="ts">
defineProps<{price:number;oldPrice:number}>()
</script>
<template><div class="price-row"><AtomsBasePrice :value="price"/><AtomsBasePrice v-if="oldPrice>price" :value="oldPrice" old/></div></template>
