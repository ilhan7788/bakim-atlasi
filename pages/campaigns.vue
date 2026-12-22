<script setup lang="ts">
import type { Campaign } from '~/types'
useSeoMeta({title:'Kampanyalar',description:'Bakım Atlası örnek kampanyaları.',ogTitle:'Kampanyalar',ogDescription:'Günlük bakım seçkileri.'})
const {data,pending,error,refresh}=await useApi<Campaign[]>('/campaigns')
</script>
<template><div class="container section"><MoleculesBreadcrumbs :items="[{label:'Kampanyalar'}]"/><h1>Kampanyalar</h1><div v-if="pending" class="empty"><AtomsBaseSpinner/></div><div v-else-if="error" class="notice">Kampanyalar yüklenemedi. <AtomsBaseButton @click="refresh()">Tekrar dene</AtomsBaseButton></div><MoleculesEmptyState v-else-if="!data?.data.length" title="Kampanya yok" message="Daha sonra tekrar deneyin."/><div v-else class="campaign-grid"><NuxtLink v-for="c in data.data" :key="c.id" class="campaign-tile" :class="c.tone" :to="'/category/'+c.categoryId"><h2>{{c.title}}</h2><p>{{c.subtitle}}</p><AtomsBaseIcon name="arrow"/></NuxtLink></div></div></template>
