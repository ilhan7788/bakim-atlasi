<script setup lang="ts">
definePageMeta({layout:'account',middleware:'auth'})
useSeoMeta({title:'Yorumlarım',robots:'noindex'})
const auth=useAuthStore()
</script>
<template><section><h1>Yorumlarım</h1><MoleculesEmptyState v-if="!auth.reviews.length" title="Henüz yorum yok" message="Bir ürün sayfasından değerlendirme yazın." to="/search"/><div v-for="review in auth.reviews" :key="review.id" class="panel"><AtomsBaseLink :to="'/product/'+review.productId">Ürün sayfası</AtomsBaseLink><MoleculesReviewCard :review="review"/><AtomsBaseButton variant="outline" @click="auth.reviews=auth.reviews.filter(r=>r.id!==review.id)">Sil</AtomsBaseButton></div></section></template>
