import type { Product, Toast } from '~/types'
export const useUiStore = defineStore('ui', () => {
  const drawer = ref<'cart'|'menu'|'filter'|null>(null)
  const modal = ref<'login'|'preview'|'address'|null>(null)
  const preview = ref<Product|null>(null)
  const toast = ref<Toast|null>(null)
  let timer: ReturnType<typeof setTimeout>|undefined
  function notify(message: string, kind: Toast['kind']='success') {
    toast.value={message,kind}
    if(import.meta.client){ clearTimeout(timer);timer=setTimeout(()=>toast.value=null,4000) }
  }
  function openPreview(product: Product){preview.value=product;modal.value='preview'}
  function close(){drawer.value=null;modal.value=null}
  return {drawer,modal,preview,toast,notify,openPreview,close}
})
