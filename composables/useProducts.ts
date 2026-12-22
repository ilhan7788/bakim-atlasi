import type { CatalogQuery, Product } from '~/types'
export function useProducts(query:ComputedRef<CatalogQuery>,endpoint: string|ComputedRef<string>='/products'){
  return useApi<Product[]>(endpoint,query)
}
