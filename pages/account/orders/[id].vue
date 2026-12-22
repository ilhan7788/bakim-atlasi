<script setup lang="ts">
definePageMeta({layout:'account',middleware:'auth'})
useSeoMeta({title:'Sipariş detayı',robots:'noindex'})
const route=useRoute(),auth=useAuthStore()
const order=computed(()=>auth.orders.find(o=>o.id===route.params.id))
</script>
<template><section><h1>Sipariş detayı</h1><MoleculesEmptyState v-if="!order" title="Sipariş bulunamadı" message="Sipariş geçmişine dönün." to="/account/orders"/><div v-else class="panel"><p>{{order.status}} · {{order.createdAt.slice(0,10)}}</p><p>Adres: {{order.address.street}}, {{order.address.city}}</p><div v-for="item in order.items" :key="item.product.id+item.product.size" class="section-head"><span>{{item.product.name}} × {{item.quantity}}</span><AtomsBasePrice :value="item.product.price*item.quantity"/></div><AtomsBaseDivider/><AtomsBasePrice :value="order.total"/></div></section></template>
