<script setup lang="ts">
defineProps<{pages:number}>()
const model=defineModel<number>({default:1})
</script>
<template><nav v-if="pages>1" class="pagination" aria-label="Sayfalar"><AtomsBaseButton variant="outline" :disabled="model<=1" @click="model--"><AtomsBaseIcon name="left"/></AtomsBaseButton><button v-for="n in pages" :key="n" type="button" :class="{active:n===model}" @click="model=n">{{n}}</button><AtomsBaseButton variant="outline" :disabled="model>=pages" @click="model++"><AtomsBaseIcon name="right"/></AtomsBaseButton></nav></template>
