<script setup lang="ts">
definePageMeta({layout:'account',middleware:'auth'})
useSeoMeta({title:'Profilim',robots:'noindex'})
const auth=useAuthStore(),ui=useUiStore()
const name=ref(auth.user?.displayName||'')
watch(()=>auth.user?.displayName,v=>name.value=v||'')
function save(){if(auth.user&&name.value.trim()){auth.user.displayName=name.value.trim();ui.notify('Profil güncellendi.')}else ui.notify('Adınızı girin.','error')}
</script>
<template><section><h1>Profilim</h1><form class="panel form-stack" @submit.prevent="save"><MoleculesFormField id="profile-name" v-model="name" label="Ad Soyad"/><p>E-posta: {{auth.user?.email}}</p><AtomsBaseButton type="submit">Güncelle</AtomsBaseButton></form></section></template>
