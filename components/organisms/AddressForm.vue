<script setup lang="ts">
import type { Address } from '~/types'
import { blankAddress } from '~/utils/format'
const props=defineProps<{initial?:Address}>()
const emit=defineEmits<{save:[address:Address]}>()
const form=reactive<Address>({...blankAddress(),...props.initial})
const {errors,check,required}=useFormValidation()
watch(()=>props.initial,v=>Object.assign(form,blankAddress(),v||{}),{deep:true})
function submit(){if(check({...form},{name:required,city:required,district:required,street:required,phone:v=>/^\+?[\d\s-]{10,16}$/.test(v)?'':'Geçerli telefon girin.'}))emit('save',{...form,id:form.id||crypto.randomUUID()})}
</script>
<template><form class="form-stack" @submit.prevent="submit"><MoleculesFormField id="address-name" v-model="form.name" label="Ad Soyad" :error="errors.name"/><MoleculesFormField id="city" v-model="form.city" label="İl" :error="errors.city"/><MoleculesFormField id="district" v-model="form.district" label="İlçe" :error="errors.district"/><MoleculesFormField id="street" v-model="form.street" label="Açık adres" :error="errors.street"/><MoleculesFormField id="phone" v-model="form.phone" label="Telefon" :error="errors.phone"/><AtomsBaseButton type="submit">Adresi kaydet</AtomsBaseButton></form></template>
