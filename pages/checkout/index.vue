<script setup lang="ts">
import type { Address, Order } from '~/types'
import { blankAddress } from '~/utils/format'
definePageMeta({layout:'checkout',middleware:['auth','cart-not-empty']})
useSeoMeta({title:'Ödeme',robots:'noindex'})
const cart=useCartStore(),auth=useAuthStore(),ui=useUiStore(),nuxt=useNuxtApp()
const step=ref(1),address=ref<Address>(blankAddress()),shipping=ref('standard'),accepted=ref(false),busy=ref(false),failure=ref('')
const shippingCost=computed(()=>shipping.value==='express'?49.9:0)
const steps=['Adres','Kargo','Ödeme']
function save(a:Address){address.value=a;const i=auth.addresses.findIndex(x=>x.id===a.id);if(i<0)auth.addresses.push(a);else auth.addresses[i]=a;step.value=2}
async function placeOrder(){
 if(!accepted.value){failure.value='Simülasyon koşullarını kabul edin.';return}
 if(!auth.user||!nuxt.$firestore){failure.value='Firebase bağlantısı gerekli.';return}
 busy.value=true;failure.value=''
 const order:Order={id:crypto.randomUUID(),createdAt:new Date().toISOString(),items:JSON.parse(JSON.stringify(cart.items)),total:cart.total+shippingCost.value,address:address.value,shipping:shipping.value,payment:'simulation',status:'Onaylandı (demo)'}
 try{
  const {doc,setDoc,writeBatch}=await import('firebase/firestore')
  const db=nuxt.$firestore,uid=auth.user.uid
  const orders=[order,...auth.orders]
  const batch=writeBatch(db);batch.set(doc(db,'orders',uid),{items:orders});batch.set(doc(db,'carts',uid),{items:[]});await batch.commit()
  auth.orders=orders;cart.clear();ui.notify('Demo sipariş oluşturuldu.');await navigateTo('/confirmation?id='+order.id)
 }catch(e){failure.value=e instanceof Error?e.message:'Sipariş kaydedilemedi.'}finally{busy.value=false}
}
</script>
<template><div><h1>Ödeme</h1><ol class="steps"><li v-for="(s,i) in steps" :key="s" :class="{active:step===i+1}">{{i+1}}. {{s}}</li></ol><div class="checkout-grid"><section class="panel"><template v-if="step===1"><h2>Teslimat adresi</h2><div v-for="a in auth.addresses" :key="a.id" class="inline"><p>{{a.name}} · {{a.city}}</p><AtomsBaseButton variant="outline" @click="address=a;step=2">Seç</AtomsBaseButton></div><OrganismsAddressForm @save="save"/></template><form v-else-if="step===2" class="form-stack" @submit.prevent="step=3"><h2>Kargo yöntemi</h2><label class="check"><input v-model="shipping" type="radio" value="standard"> Standart · Ücretsiz (demo)</label><label class="check"><input v-model="shipping" type="radio" value="express"> Hızlı · 49,90 TL (demo)</label><AtomsBaseButton type="submit">Ödemeye devam et</AtomsBaseButton></form><form v-else class="form-stack" @submit.prevent="placeOrder"><h2>Ödeme simülasyonu</h2><p>Gerçek kart veya banka bilgisi girmeyin. Ödeme alınmaz.</p><AtomsBaseCheck v-model="accepted" label="Bu işlemin eğitim amaçlı bir simülasyon olduğunu kabul ediyorum."/><p v-if="failure" class="error-text">{{failure}}</p><AtomsBaseButton type="submit" :disabled="busy"> {{busy?'Kaydediliyor...':'Demo siparişi onayla'}} </AtomsBaseButton></form><AtomsBaseButton v-if="step>1" variant="ghost" @click="step--">Geri</AtomsBaseButton></section><OrganismsCheckoutSummary :shipping="shippingCost"/></div></div></template>
