<script setup lang="ts">
const model=defineModel<number>({default:1})
</script>
<template><div class="quantity"><button type="button" aria-label="Azalt" :disabled="model<=1" @click="model--"><AtomsBaseIcon name="minus" :size="16"/></button><span>{{model}}</span><button type="button" aria-label="Artır" :disabled="model>=20" @click="model++"><AtomsBaseIcon name="plus" :size="16"/></button></div></template>
