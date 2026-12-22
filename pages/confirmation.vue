<script setup lang="ts">
definePageMeta({middleware:'auth'})
useSeoMeta({title:'Sipariş onayı',robots:'noindex'})
const route=useRoute(),auth=useAuthStore()
const order=computed(()=>auth.orders.find(x=>x.id===route.query.id))
</script>
<template><div class="container section"><div v-if="order" class="empty panel"><AtomsBaseIcon name="check" :size="48"/><h1>Siparişiniz oluşturuldu!</h1><p>Demo sipariş numarası: {{order.id}}</p><AtomsBasePrice :value="order.total"/><NuxtLink class="btn primary" to="/account/orders">Siparişlerim</NuxtLink></div><MoleculesEmptyState v-else title="Sipariş bulunamadı" message="Sipariş geçmişinizi kontrol edin." to="/account/orders" label="Siparişlerim"/></div></template>
