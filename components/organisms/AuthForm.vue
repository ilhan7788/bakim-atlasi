<script setup lang="ts">
const props=defineProps<{mode:'login'|'register'|'reset'}>()
const emit=defineEmits<{success:[]}>()
const {store,login,register,reset}=useAuth()
const {errors,check,required,email,password}=useFormValidation()
const form=reactive({name:'',email:'',password:''})
const loading=ref(false),message=ref(''),failure=ref('')
const formRef=ref<HTMLElement|null>(null)
onMounted(()=>formRef.value?.querySelector('input')?.focus())
async function submit(){
  const rules:Record<string,(v:string)=>string>={email}
  if(props.mode!=='reset')rules.password=password
  if(props.mode==='register')rules.name=required
  if(!check(form,rules))return
  loading.value=true;failure.value='';message.value=''
  try{if(props.mode==='register')await register(form.name,form.email,form.password);else if(props.mode==='login')await login(form.email,form.password);else{await reset(form.email);message.value='Şifre sıfırlama e-postası gönderildi.';return}
  emit('success')
  }catch(e){failure.value=e instanceof Error?e.message:'İşlem başarısız.'}finally{loading.value=false}
}
</script>
<template><div ref="formRef"><p v-if="!store.configured" class="notice">Firebase bağlantısı henüz kurulmadı. Kurulum için README dosyasını izleyin.</p><form class="form-stack" @submit.prevent="submit"><MoleculesFormField v-if="mode==='register'" id="name" v-model="form.name" label="Ad Soyad" :error="errors.name" autocomplete="name"/><MoleculesFormField id="email" v-model="form.email" label="E-posta" type="email" :error="errors.email" autocomplete="email"/><MoleculesFormField v-if="mode!=='reset'" id="password" v-model="form.password" label="Şifre" type="password" :error="errors.password" :autocomplete="mode==='login'?'current-password':'new-password'"/><p v-if="failure" class="error-text" role="alert">{{failure}}</p><p v-if="message" class="notice">{{message}}</p><AtomsBaseButton type="submit" :disabled="loading">{{loading?'Bekleyin...':mode==='login'?'Giriş yap':mode==='register'?'Hesap oluştur':'Bağlantı gönder'}}</AtomsBaseButton></form></div></template>
