<script setup lang="ts">
definePageMeta({layout:'account',middleware:'auth'})
useSeoMeta({title:'Siparişlerim',robots:'noindex'})
const auth=useAuthStore()
</script>
<template><section><h1>Siparişlerim</h1><MoleculesEmptyState v-if="!auth.orders.length" title="Siparişiniz yok" message="Demo alışverişi tamamladığınızda burada görünecek." to="/categories"/><article v-for="o in auth.orders" :key="o.id" class="panel"><div class="section-head"><strong>{{o.createdAt.slice(0,10)}}</strong><AtomsBaseBadge>{{o.status}}</AtomsBaseBadge></div><p>{{o.items.length}} farklı ürün</p><AtomsBasePrice :value="o.total"/><AtomsBaseLink :to="'/account/orders/'+o.id">Sipariş detayı <AtomsBaseIcon name="arrow"/></AtomsBaseLink></article></section></template>
