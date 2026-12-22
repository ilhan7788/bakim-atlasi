export function useDebounce<T>(source:Ref<T>,delay=250){
  const result=ref(source.value) as Ref<T>
  let timer:ReturnType<typeof setTimeout>|undefined
  watch(source,v=>{clearTimeout(timer);timer=setTimeout(()=>result.value=v,delay)})
  onScopeDispose(()=>clearTimeout(timer))
  return result
}
