import type { CartItem, Product } from '~/types'
import { cartKey } from '~/utils/format'
export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const count = computed(()=>items.value.reduce((n,i)=>n+i.quantity,0))
  const total = computed(()=>items.value.reduce((n,i)=>n+i.quantity*i.product.price,0))
  function add(product: Product,quantity=1){const item=items.value.find(i=>cartKey(i.product)===cartKey(product));if(item)item.quantity=Math.min(20,item.quantity+quantity);else items.value.push({product,quantity:Math.min(20,Math.max(1,quantity))})}
  function update(id:string,quantity:number){if(quantity<=0)remove(id);else{const item=items.value.find(i=>cartKey(i.product)===id);if(item)item.quantity=Math.min(20,quantity)}}
  function remove(id:string){items.value=items.value.filter(i=>cartKey(i.product)!==id)}
  function clear(){items.value=[]}
  return {items,count,total,add,update,remove,clear}
})
