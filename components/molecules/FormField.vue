<script setup lang="ts">
defineProps<{label:string;id:string;type?:string;error?:string;autocomplete?:string}>()
const model=defineModel<string>({default:''})
</script>
<template><div class="field"><label :for="id">{{label}}</label><AtomsBaseInput :id="id" v-model="model" :type="type" :autocomplete="autocomplete"/><small v-if="error" class="error-text">{{error}}</small></div></template>
