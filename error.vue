<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{error:NuxtError}>()
</script>
<template><main class="error-page container"><h1>{{error.statusCode===404?'404 · Sayfa bulunamadı':'Bir hata oluştu'}}</h1><p>{{error.statusCode===404?'Aradığınız sayfa artık burada değil.':'Lütfen tekrar deneyin.'}}</p><button class="btn primary" @click="clearError({redirect:'/'})">Ana sayfaya dön</button></main></template>
