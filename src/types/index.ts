export interface Product {
  id: number
  name: string
  price: number
  description: string
  category: string
  inStock: boolean
  rating: number
  reviews: Review[]
}

export interface Review {
  id: number
  author: string
  comment: string
  rating: number
  date: string
}

export type SortOption = 'name' | 'price' | 'rating'

export interface CartItem {
  product: any
  quantity: number
}
