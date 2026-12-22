<script setup lang="ts">
import type { Product } from '~/types'
defineProps<{products:Product[]}>()
const {add}=useCart(),favorites=useFavoritesStore(),ui=useUiStore()
const {notify}=useToast()
function toggle(p:Product){favorites.toggle(p);notify(favorites.contains(p.id)?'Favorilere eklendi.':'Favorilerden çıkarıldı.')}
</script>
<template><div class="product-grid"><MoleculesProductCard v-for="p in products" :key="p.id" :product="p" :favorite="favorites.contains(p.id)" @add="add" @favorite="toggle" @preview="ui.openPreview"/></div></template>
