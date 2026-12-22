<script setup lang="ts">
defineProps<{shipping?:number;action?:string;to?:string}>()
const cart=useCartStore()
</script>
<template><aside class="panel order-summary"><AtomsBaseHeading>Sipariş özeti</AtomsBaseHeading><div class="section-head"><span>Ara toplam ({{cart.count}} ürün)</span><AtomsBasePrice :value="cart.total"/></div><div class="section-head"><span>Kargo</span><AtomsBasePrice :value="shipping||0"/></div><AtomsBaseDivider/><div class="section-head"><strong>Toplam</strong><AtomsBasePrice :value="cart.total+(shipping||0)"/></div><NuxtLink v-if="to" class="btn primary full" :to="to">{{action||'Devam et'}} <AtomsBaseIcon name="arrow"/></NuxtLink><p class="muted"><AtomsBaseIcon name="shield" :size="15"/> Eğitim amaçlı simülasyon. Ödeme alınmaz.</p></aside></template>
