<script setup lang="ts">
const links=[['Profilim','/account'],['Siparişlerim','/account/orders'],['Adreslerim','/account/addresses'],['Favorilerim','/favorites'],['Yorumlarım','/account/reviews']]
const {logout}=useAuth()
</script>
<template><nav class="account-nav panel"><AtomsBaseHeading>Hesabım</AtomsBaseHeading><NuxtLink v-for="link in links" :key="link[1]" :to="link[1]">{{link[0]}}</NuxtLink><AtomsBaseButton variant="outline" @click="logout">Çıkış yap</AtomsBaseButton></nav></template>
