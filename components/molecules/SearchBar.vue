<script setup lang="ts">
const model=defineModel<string>({default:''})
const emit=defineEmits<{submit:[value:string]}>()
</script>
<template><form class="searchbar" @submit.prevent="emit('submit',model)"><AtomsBaseIcon name="search"/><AtomsBaseInput v-model="model" placeholder="Ürün, marka veya kategori ara" aria-label="Ürün ara"/><button type="submit" aria-label="Ara"><AtomsBaseIcon name="arrow"/></button></form></template>
