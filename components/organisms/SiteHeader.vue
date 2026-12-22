<script setup lang="ts">
import type { Category } from '~/types'
const cart=useCartStore(),ui=useUiStore(),auth=useAuthStore()
const route=useRoute(),search=ref(String(route.query.q||''))
const {data}=await useApi<Category[]>('/categories')
const debounced=useDebounce(search)
const query=computed(()=>({q:debounced.value}))
const {data:suggestions}=useApi<{id:string;name:string}[]>('/suggestions',query)
const showSuggestions=ref(false)
function submit(value:string){showSuggestions.value=false;void navigateTo({path:'/search',query:{q:value}})}
watch(()=>route.fullPath,()=>{showSuggestions.value=false;ui.close()})
</script>
<template><header class="site-header"><div class="utility">Türkiye genelinde bakım alışverişi <span>•</span> Öğrenci demo mağazası</div><div class="header-main container"><button class="icon-btn mobile-only" aria-label="Menü" @click="ui.drawer='menu'"><AtomsBaseIcon name="menu"/></button><NuxtLink to="/" class="wordmark">bakım<span>atlası.</span></NuxtLink><div class="header-search" @focusin="showSuggestions=true" @focusout="showSuggestions=false"><MoleculesSearchBar v-model="search" @submit="submit"/><div v-if="showSuggestions&&search.trim()&&suggestions?.data.length" class="suggestions"><NuxtLink v-for="p in suggestions.data" :key="p.id" :to="'/product/'+p.id" @mousedown.prevent>{{p.name}}</NuxtLink></div></div><div class="header-actions"><button class="icon-btn" :aria-label="auth.loggedIn?'Hesabım':'Giriş yap'" @click="auth.loggedIn?navigateTo('/account'):ui.modal='login'"><AtomsBaseIcon name="user"/><small>Hesap</small></button><NuxtLink class="icon-btn" to="/favorites" aria-label="Favoriler"><AtomsBaseIcon name="heart"/><small>Favoriler</small></NuxtLink><button class="icon-btn bag-button" aria-label="Sepeti aç" @click="ui.drawer='cart'"><AtomsBaseIcon name="bag"/><span class="count">{{cart.count}}</span><small>Sepet</small></button></div></div><nav class="category-nav container"><NuxtLink to="/categories">Tüm kategoriler</NuxtLink><NuxtLink v-for="c in data?.data.slice(0,7)" :key="c.id" :to="'/category/'+c.id">{{c.name}}</NuxtLink><NuxtLink class="accent" to="/campaigns">Kampanyalar</NuxtLink></nav></header></template>
