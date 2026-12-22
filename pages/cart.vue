<script setup lang="ts">
import { cartKey } from '~/utils/format'
useSeoMeta({title:'Sepetim',robots:'noindex'})
const cart=useCartStore()
</script>
<template><div class="container section"><h1>Sepetim</h1><MoleculesEmptyState v-if="!cart.items.length" title="Sepetiniz boş" message="Alışverişe başlayın." to="/categories"/><div v-else class="checkout-grid"><div class="panel"><MoleculesCartItem v-for="item in cart.items" :key="cartKey(item.product)" :item="item" @quantity="cart.update(cartKey(item.product),$event)" @remove="cart.remove(cartKey(item.product))"/><AtomsBaseButton variant="outline" @click="cart.clear">Sepeti temizle</AtomsBaseButton></div><OrganismsCheckoutSummary to="/checkout" action="Ödemeye geç"/></div></div></template>
