<script setup lang="ts">
defineProps<{title:string;message:string;to?:string;label?:string}>()
</script>
<template><div class="empty"><AtomsBaseIcon name="bag" :size="34"/><AtomsBaseHeading>{{title}}</AtomsBaseHeading><p>{{message}}</p><AtomsBaseLink v-if="to" :to="to">{{label||'Alışverişe devam et'}}</AtomsBaseLink></div></template>
