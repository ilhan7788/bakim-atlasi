<script setup lang="ts">
import type { Brand, Category } from '~/types'
defineProps<{categories:Category[];brands:Brand[]}>()
const category=defineModel<string>('category',{default:''}),brand=defineModel<string>('brand',{default:''}),maxPrice=defineModel<string>('maxPrice',{default:''})
</script>
<template><div class="filter-controls"><label>Kategori<AtomsBaseSelect v-model="category" label="Kategori" :options="[{value:'',label:'Tümü'},...categories.map(c=>({value:c.id,label:c.name}))]"/></label><label>Marka<AtomsBaseSelect v-model="brand" label="Marka" :options="[{value:'',label:'Tümü'},...brands.map(b=>({value:b.id,label:b.name}))]"/></label><label>En yüksek fiyat<AtomsBaseInput v-model="maxPrice" type="number" placeholder="TL"/></label></div></template>
