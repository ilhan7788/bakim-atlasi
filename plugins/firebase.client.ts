import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAuth, onAuthStateChanged } from 'firebase/auth'
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore'
import type { Auth } from 'firebase/auth'
import type { Firestore } from 'firebase/firestore'
import type { CartItem, Product, Address, Order, Review } from '~/types'

declare module '#app' { interface NuxtApp { $firebaseAuth?: Auth; $firestore?: Firestore } }
export default defineNuxtPlugin(nuxt=>{
  const config=useRuntimeConfig().public
  const auth=useAuthStore(),cart=useCartStore(),favorites=useFavoritesStore(),ui=useUiStore()
  const readGuest=()=>{
    try {cart.items=JSON.parse(localStorage.getItem('atlas-cart')||'[]') as CartItem[];favorites.items=JSON.parse(localStorage.getItem('atlas-favorites')||'[]') as Product[]}catch{cart.clear();favorites.items=[]}
  }
  const defer = nuxt.isHydrating && nuxt.payload.serverRendered
  let syncing=defer
  const startGuest=()=>{readGuest();auth.ready=true;syncing=false}
  let startAuth:()=>void = ()=>{}
  if(!config.firebaseApiKey||!config.firebaseProjectId||!config.firebaseAppId){
    if(defer)nuxt.hook('app:suspense:resolve',startGuest);else startGuest()
    watch(()=>cart.items,v=>{if(!syncing)localStorage.setItem('atlas-cart',JSON.stringify(v))},{deep:true})
    watch(()=>favorites.items,v=>{if(!syncing)localStorage.setItem('atlas-favorites',JSON.stringify(v))},{deep:true})
    return
  }
  const app=getApps().length?getApp():initializeApp({apiKey:config.firebaseApiKey,authDomain:config.firebaseAuthDomain,projectId:config.firebaseProjectId,appId:config.firebaseAppId,storageBucket:config.firebaseStorageBucket,messagingSenderId:config.firebaseMessagingSenderId})
  const fbAuth=getAuth(app),db=getFirestore(app)
  const persist=async (collection:string, data:Record<string,unknown>)=>{
    if(syncing||!auth.ready)return
    const uid=auth.user?.uid
    if(!uid)return
    try{await setDoc(doc(db,collection,uid),data,{merge:true})}catch{ui.notify('Bulut kaydı başarısız. Firestore kurallarını kontrol edin.','error')}
  }
  startAuth=()=>{
    readGuest();auth.configured=true;syncing=false
    onAuthStateChanged(fbAuth,async user=>{
    syncing=true;auth.ready=false
    try{
      if(!user){auth.clear();readGuest();return}
      auth.user={uid:user.uid,email:user.email||'',displayName:user.displayName||'Üye'}
      const get=async(name:string)=> (await getDoc(doc(db,name,user.uid))).data()
      const [profile,c,f,a,o,r]=await Promise.all(['users','carts','favorites','addresses','orders','reviews'].map(get))
      if(typeof profile?.displayName==='string')auth.user.displayName=profile.displayName
      const guestItems=[...cart.items],guestFavorites=[...favorites.items]
      cart.items=(c?.items||[]) as CartItem[]
      if(localStorage.getItem('atlas-cart')){for(const item of guestItems)cart.add(item.product,item.quantity)}
      favorites.items=(f?.items||[]) as Product[]
      if(localStorage.getItem('atlas-favorites')){for(const p of guestFavorites)if(!favorites.contains(p.id))favorites.toggle(p)}
      auth.addresses=(a?.items||[]) as Address[];auth.orders=(o?.items||[]) as Order[];auth.reviews=(r?.items||[]) as Review[]
      await Promise.all([setDoc(doc(db,'users',user.uid),auth.user,{merge:true}),setDoc(doc(db,'carts',user.uid),{items:cart.items}),setDoc(doc(db,'favorites',user.uid),{items:favorites.items})])
      localStorage.removeItem('atlas-cart');localStorage.removeItem('atlas-favorites')
    }catch{ui.notify('Firebase verileri alınamadı. Ayarları ve güvenlik kurallarını kontrol edin.','error')}
    finally{auth.ready=true;await nextTick();syncing=false}
  })
  }
  if(defer)nuxt.hook('app:suspense:resolve',startAuth);else startAuth()
  watch(()=>cart.items,v=>{if(syncing)return;if(!auth.user)localStorage.setItem('atlas-cart',JSON.stringify(v));else void persist('carts',{items:v})},{deep:true})
  watch(()=>favorites.items,v=>{if(syncing)return;if(!auth.user)localStorage.setItem('atlas-favorites',JSON.stringify(v));else void persist('favorites',{items:v})},{deep:true})
  watch(()=>auth.addresses,v=>void persist('addresses',{items:v}),{deep:true})
  watch(()=>auth.orders,v=>void persist('orders',{items:v}),{deep:true})
  watch(()=>auth.reviews,v=>void persist('reviews',{items:v}),{deep:true})
  watch(()=>auth.user,v=>{if(v)void persist('users',{...v})},{deep:true})
  return {provide:{firebaseAuth:fbAuth,firestore:db}}
})
