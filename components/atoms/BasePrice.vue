<script setup lang="ts">
import { money } from '~/utils/format'
defineProps<{value:number;old?:boolean}>()
</script>
<template><span class="price" :class="{old}">{{ money(value) }}</span></template>
