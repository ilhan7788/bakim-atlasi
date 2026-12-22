<script setup lang="ts">
import type { Product } from '~/types'
defineProps<{product:Product}>()
</script>
<template><div class="product-art" :class="product.tone" role="img" :aria-label="product.name+' örnek ürün görseli'"><div class="pack" :class="product.shape"><div class="pack-cap"></div><div class="pack-label"><span>ATLAS</span><small>{{product.name.split(' ').slice(-2).join(' ')}}</small><i>{{product.size}}</i></div></div></div></template>
