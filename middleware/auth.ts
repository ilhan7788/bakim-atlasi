export default defineNuxtRouteMiddleware(async to=>{
  if(import.meta.server)return
  const auth=useAuthStore()
  if(!auth.ready)await new Promise<void>(resolve=>{const stop=watch(()=>auth.ready,ready=>{if(ready){stop();resolve()}})})
  if(!auth.loggedIn)return navigateTo({path:'/login',query:{redirect:to.fullPath}})
})
