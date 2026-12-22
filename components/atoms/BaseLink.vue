<script setup lang="ts">
defineProps<{to:string}>()
</script>
<template><NuxtLink class="text-link" :to="to"><slot /></NuxtLink></template>
