<script setup lang="ts">
defineProps<{id?:string;placeholder?:string}>()
const model=defineModel<string>({default:''})
</script>
<template><textarea :id="id" v-model="model" :placeholder="placeholder" class="input" rows="4" /></template>
