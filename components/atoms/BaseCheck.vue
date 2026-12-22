<script setup lang="ts">
defineProps<{label:string}>()
const model=defineModel<boolean>({default:false})
</script>
<template><label class="check"><input v-model="model" type="checkbox"> {{label}}</label></template>
