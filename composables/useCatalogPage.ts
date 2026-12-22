import type { Brand, Category, CatalogQuery } from '~/types'
export async function useCatalogPage(initialCategory='',initialBrand=''){
 const route=useRoute(),category=ref(initialCategory),brand=ref(initialBrand),maxPrice=ref(''),sort=ref('rating'),page=ref(1)
 const q=computed(()=>String(route.query.q||''))
 const query=computed<CatalogQuery>(()=>({q:q.value,category:category.value,brand:brand.value,sort:sort.value,page:page.value,limit:12,maxPrice:Number(maxPrice.value)||undefined}))
 watch([category,brand,maxPrice,sort,q],()=>page.value=1)
 watch(()=>route.params.slug,slug=>{if(initialCategory)category.value=String(slug||'');if(initialBrand)brand.value=String(slug||'')})
 const [products,categories,brands]=await Promise.all([useProducts(query),useApi<Category[]>('/categories'),useApi<Brand[]>('/brands')])
 const catalog=useCatalogStore()
 watchEffect(()=>Object.assign(catalog.filters,query.value))
 if(categories.data.value)catalog.categories=categories.data.value.data
 if(brands.data.value)catalog.brands=brands.data.value.data
 return {category,brand,maxPrice,sort,page,q,products,categories,brands,catalog}
}
