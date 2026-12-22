import type { Brand, Category, Product, CatalogQuery } from '~/types'
export const useCatalogStore=defineStore('catalog',()=>{
  const categories=ref<Category[]>([])
  const brands=ref<Brand[]>([])
  const featured=ref<Product[]>([])
  const filters=reactive<CatalogQuery>({q:'',sort:'rating',page:1})
  function reset(){Object.assign(filters,{q:'',category:undefined,brand:undefined,sort:'rating',page:1,maxPrice:undefined})}
  return {categories,brands,featured,filters,reset}
})
