<script setup lang="ts">
useSeoMeta({title:'Favorilerim',robots:'noindex'})
const favorites=useFavoritesStore()
</script>
<template><div class="container section"><h1>Favorilerim</h1><MoleculesEmptyState v-if="!favorites.items.length" title="Henüz favoriniz yok" message="Beğendiğiniz ürünlerin kalbine dokunun." to="/search"/><OrganismsProductGrid v-else :products="favorites.items"/></div></template>
