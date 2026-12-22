<script setup lang="ts">
defineProps<{items:{label:string;to?:string}[]}>()
</script>
<template><nav class="breadcrumbs" aria-label="Sayfa yolu"><AtomsBaseLink to="/">Ana sayfa</AtomsBaseLink><template v-for="(item,i) in items" :key="i"><AtomsBaseIcon name="right" :size="12"/><AtomsBaseLink v-if="item.to" :to="item.to">{{item.label}}</AtomsBaseLink><span v-else>{{item.label}}</span></template></nav></template>
