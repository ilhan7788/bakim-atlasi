<script setup lang="ts">
import { cartKey } from '~/utils/format'
const cart=useCartStore(),ui=useUiStore()
</script>
<template><div class="drawer-content"><div class="section-head"><AtomsBaseHeading>Sepetim ({{cart.count}})</AtomsBaseHeading><button class="icon-btn" aria-label="Kapat" @click="ui.close"><AtomsBaseIcon name="x"/></button></div><MoleculesEmptyState v-if="!cart.items.length" title="Sepetiniz boş" message="Bakım ürünlerinizi seçin." to="/categories"/><div v-else><MoleculesCartItem v-for="item in cart.items" :key="cartKey(item.product)" :item="item" @quantity="cart.update(cartKey(item.product),$event)" @remove="cart.remove(cartKey(item.product))"/><AtomsBaseDivider/><div class="section-head"><strong>Toplam</strong><AtomsBasePrice :value="cart.total"/></div><NuxtLink class="btn primary full" to="/cart" @click="ui.close">Sepete git</NuxtLink></div></div></template>
