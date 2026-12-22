<script setup lang="ts">
import type { Brand, Category } from '~/types'
defineProps<{categories:Category[];brands:Brand[]}>()
const category=defineModel<string>('category',{default:''}),brand=defineModel<string>('brand',{default:''}),maxPrice=defineModel<string>('maxPrice',{default:''})
function clear(){category.value='';brand.value='';maxPrice.value=''}
</script>
<template><aside class="filter-sidebar"><div class="section-head"><h3>Filtrele</h3><button class="text-link" @click="clear">Temizle</button></div><MoleculesFilterControls v-model:category="category" v-model:brand="brand" v-model:max-price="maxPrice" :categories="categories" :brands="brands"/></aside></template>
