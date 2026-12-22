<script setup lang="ts">
import type { Review } from '~/types'
defineProps<{review:Review}>()
</script>
<template><article class="panel"><AtomsStarDisplay :rating="review.rating"/><p>{{review.comment}}</p><small class="muted">{{review.createdAt.slice(0,10)}}</small></article></template>
