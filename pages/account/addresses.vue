<script setup lang="ts">
import type { Address } from '~/types'
definePageMeta({layout:'account',middleware:'auth'})
useSeoMeta({title:'Adreslerim',robots:'noindex'})
const auth=useAuthStore(),ui=useUiStore(),editing=ref<Address|null>(null),show=ref(false)
function save(a:Address){const idx=auth.addresses.findIndex(x=>x.id===a.id);if(idx<0)auth.addresses.push(a);else auth.addresses[idx]=a;show.value=false;ui.notify('Adres kaydedildi.')}
function remove(a:Address){auth.addresses=auth.addresses.filter(x=>x.id!==a.id);ui.notify('Adres silindi.')}
</script>
<template><section><div class="section-head"><h1>Adreslerim</h1><AtomsBaseButton @click="ui.modal='address'">Adres ekle</AtomsBaseButton></div><MoleculesEmptyState v-if="!auth.addresses.length" title="Adresiniz yok" message="Yeni adres ekleyin."/><div class="address-grid"><MoleculesAddressCard v-for="a in auth.addresses" :key="a.id" :address="a" @edit="editing=a;show=true" @remove="remove(a)"/></div><div v-if="show" class="overlay" @click.self="show=false"><section class="modal"><button class="icon-btn close-modal" @click="show=false" aria-label="Kapat"><AtomsBaseIcon name="x"/></button><h2>Adresi düzenle</h2><OrganismsAddressForm :initial="editing||undefined" @save="save"/></section></div></section></template>
