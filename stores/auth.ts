import type { UserProfile, Address, Order, Review } from '~/types'
export const useAuthStore=defineStore('auth',()=>{
  const user=ref<UserProfile|null>(null)
  const ready=ref(false)
  const configured=ref(false)
  const addresses=ref<Address[]>([])
  const orders=ref<Order[]>([])
  const reviews=ref<Review[]>([])
  const loggedIn=computed(()=>!!user.value)
  function clear(){user.value=null;addresses.value=[];orders.value=[];reviews.value=[]}
  return {user,ready,configured,addresses,orders,reviews,loggedIn,clear}
})
