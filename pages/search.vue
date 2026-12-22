<script setup lang="ts">
const state=await useCatalogPage()
const {category,brand,maxPrice,sort,page,products,categories,brands}=state
const title=computed(()=>state.q.value ? 'Arama: '+state.q.value : 'Tüm ürünler')
useSeoMeta({title:()=>title.value,description:()=>title.value+' bakım ürünleri',ogTitle:()=>title.value,ogDescription:'Bakım Atlası ürün kataloğu',ogImage:'/images/hero.png'})
</script>
<template><div class="container section"><MoleculesBreadcrumbs :items="[{label:'Kategoriler',to:'/categories'},{label:title}]"/><OrganismsCatalogPanel v-model:category="category" v-model:brand="brand" v-model:max-price="maxPrice" v-model:sort="sort" v-model:page="page" :title="title" :result="products.data.value" :pending="products.pending.value" :failed="!!products.error.value" :categories="categories.data.value?.data||[]" :brands="brands.data.value?.data||[]" @retry="products.refresh()"/></div></template>
