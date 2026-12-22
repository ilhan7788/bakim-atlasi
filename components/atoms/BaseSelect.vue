<script setup lang="ts">
defineProps<{options:{value:string;label:string}[];label:string}>()
const model=defineModel<string>({default:''})
</script>
<template><select v-model="model" :aria-label="label" class="input"><option v-for="option in options" :key="option.value" :value="option.value">{{option.label}}</option></select></template>
