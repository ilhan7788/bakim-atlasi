import type { Product } from '~/types'
export function useCart(){
  const cart=useCartStore(),ui=useUiStore()
  function add(product:Product,quantity=1){cart.add(product,quantity);ui.notify('Ürün sepetinize eklendi.');ui.drawer='cart'}
  return {cart,add}
}
