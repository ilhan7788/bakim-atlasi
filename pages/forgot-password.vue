<script setup lang="ts">
definePageMeta({layout:'auth',middleware:'guest'})
useSeoMeta({title:'Şifremi unuttum',robots:'noindex'})
const route=useRoute()
function success(){const redirect=String(route.query.redirect||'/account');void navigateTo(redirect.startsWith('/')&&!redirect.startsWith('//')?redirect:'/account')}
</script>
<template><section class="panel auth-card"><h1>Şifremi unuttum</h1><OrganismsAuthForm mode="reset" @success="success"/><div class="auth-links"><AtomsBaseLink to="/login">Giriş yap</AtomsBaseLink><AtomsBaseLink to="/register">Kayıt ol</AtomsBaseLink><AtomsBaseLink to="/forgot-password">Şifremi unuttum</AtomsBaseLink></div></section></template>
