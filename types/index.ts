export interface Category { id: string; name: string; description: string; tone: string }
export interface Brand { id: string; name: string; description: string }
export interface Product { id: string; name: string; brandId: string; categoryId: string; price: number; oldPrice: number; rating: number; reviewCount: number; description: string; size: string; tone: string; shape: string; tags: string[] }
export interface Campaign { id: string; title: string; subtitle: string; categoryId: string; tone: string }
export interface Banner { id: string; title: string; subtitle: string; categoryId: string }
export interface ApiResponse<T> { data: T; total?: number; page?: number; limit?: number }
export interface CatalogQuery { q?: string; category?: string; brand?: string; sort?: string; page?: number; limit?: number; maxPrice?: number }
export interface CartItem { product: Product; quantity: number }
export interface UserProfile { uid: string; email: string; displayName: string }
export interface Address { id: string; name: string; city: string; district: string; street: string; phone: string }
export interface Order { id: string; createdAt: string; items: CartItem[]; total: number; address: Address; shipping: string; payment: 'simulation'; status: string }
export interface Review { id: string; productId: string; rating: number; comment: string; createdAt: string }
export interface Toast { message: string; kind: 'success' | 'error' | 'info' }
export interface CheckoutDetails { address: Address; shipping: string; accepted: boolean }
export interface UserData { cart: CartItem[]; favorites: Product[]; addresses: Address[]; orders: Order[]; reviews: Review[] }
