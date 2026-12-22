<script setup lang="ts">
import type { CartItem } from '~/types'
defineProps<{item:CartItem}>()
const emit=defineEmits<{quantity:[value:number];remove:[]}>()
</script>
<template><article class="cart-item"><AtomsProductArt :product="item.product"/><div><NuxtLink :to="'/product/'+item.product.id"><strong>{{item.product.name}}</strong></NuxtLink><p class="muted">{{item.product.size}}</p><MoleculesQuantitySelector :model-value="item.quantity" @update:model-value="emit('quantity',$event)"/></div><div class="cart-item-end"><AtomsBasePrice :value="item.product.price*item.quantity"/><button type="button" class="icon-btn" aria-label="Ürünü sil" @click="emit('remove')"><AtomsBaseIcon name="trash"/></button></div></article></template>
