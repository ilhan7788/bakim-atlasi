import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, sendPasswordResetEmail, updateProfile } from 'firebase/auth'
export function useAuth(){
  const store=useAuthStore(),nuxt=useNuxtApp()
  function getAuth(){if(!nuxt.$firebaseAuth)throw new Error('Firebase ayarları eksik. .env dosyasını kontrol edin.');return nuxt.$firebaseAuth}
  async function login(email:string,password:string){await signInWithEmailAndPassword(getAuth(),email,password)}
  async function register(name:string,email:string,password:string){const r=await createUserWithEmailAndPassword(getAuth(),email,password);await updateProfile(r.user,{displayName:name});store.user={uid:r.user.uid,email:r.user.email||email,displayName:name}}
  async function logout(){await signOut(getAuth());await navigateTo('/')}
  async function reset(email:string){await sendPasswordResetEmail(getAuth(),email)}
  return {store,login,register,logout,reset}
}
