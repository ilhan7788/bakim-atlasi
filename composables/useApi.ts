import type { ApiResponse, CatalogQuery } from '~/types'
export function useApi<T>(path: string|Ref<string>|ComputedRef<string>, query?: CatalogQuery|ComputedRef<CatalogQuery>) {
  const config=useRuntimeConfig()
  const url=computed(()=>config.public.apiBase+unref(path))
  return useFetch<ApiResponse<T>>(url,{query,baseURL:undefined,default:()=>null})
}
