<script setup lang="ts">
import type { Banner } from '~/types'
const {banners}=defineProps<{banners:Banner[]}>()
const index=ref(0)
const current=computed(()=>banners[index.value]||banners[0])
function next(){if(banners.length)index.value=(index.value+1)%banners.length}
</script>
<template><section class="hero"><div class="hero-copy"><p class="eyebrow">BAKIM RİTÜELLERİ</p><h1>{{current?.title||'Kendinize iyi bakın.'}}</h1><p>{{current?.subtitle||'Günlük bakımın en güzel hali.'}}</p><NuxtLink class="btn primary" :to="'/category/'+(current?.categoryId||'cilt')">Seçkiyi incele <AtomsBaseIcon name="arrow"/></NuxtLink><button v-if="banners.length>1" class="hero-next" aria-label="Sonraki kampanya" @click="next">Sonraki <AtomsBaseIcon name="right"/></button></div><img src="/images/hero.png" alt="Pastel tonlarda özgün bakım ürünleri" class="hero-image"></section></template>
