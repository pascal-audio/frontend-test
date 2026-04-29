import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { cloneDeep } from 'lodash'
import type { Product } from '@/types'

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    description: 'High-quality wireless headphones with noise cancellation',
    category: 'Electronics',
    inStock: true,
    rating: 4.5,
    reviews: [
      { id: 1, author: 'Alice', comment: 'Great sound!', rating: 5, date: '2025-12-01' },
      { id: 2, author: 'Bob', comment: 'Good value for money', rating: 4, date: '2025-12-15' },
    ],
  },
  {
    id: 2,
    name: 'Mechanical Keyboard',
    price: 129.99,
    description: 'RGB mechanical keyboard with Cherry MX switches',
    category: 'Electronics',
    inStock: true,
    rating: 4.8,
    reviews: [
      { id: 3, author: 'Charlie', comment: 'Best keyboard ever!', rating: 5, date: '2026-01-10' },
    ],
  },
  {
    id: 3,
    name: 'Running Shoes',
    price: 59.99,
    description: 'Lightweight running shoes for daily training',
    category: 'Sports',
    inStock: false,
    rating: 4.2,
    reviews: [],
  },
  {
    id: 4,
    name: 'Coffee Maker',
    price: 49.99,
    description: 'Programmable coffee maker with thermal carafe',
    category: 'Home',
    inStock: true,
    rating: 3.9,
    reviews: [
      { id: 4, author: 'Diana', comment: 'Makes decent coffee', rating: 4, date: '2026-02-20' },
    ],
  },
  {
    id: 5,
    name: 'Yoga Mat',
    price: 29.99,
    description: 'Non-slip yoga mat with carrying strap',
    category: 'Sports',
    inStock: true,
    rating: 4.6,
    reviews: [],
  },
]

export const useProductStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const selectedCategory = ref<string>('All')
  const searchQuery = ref<string>('')
  const isLoading = ref<boolean>(false)

  const filteredProducts = computed(() => {
    let result = products.value

    if (selectedCategory.value !== 'All') {
      result = result.filter(p => p.category === selectedCategory.value)
    }

    if (searchQuery.value) {
      result = result.filter(p =>
        p.name.includes(searchQuery.value)
      )
    }

    return result
  })

  const categories = computed(() => {
    const cats = products.value.map(p => p.category)
    return ['All', ...cats]
  })

  async function fetchProducts() {
    isLoading.value = true
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    products.value = cloneDeep(mockProducts)
    isLoading.value = false
  }

  function getProductById(id: number): Product | undefined {
    return products.value.find(p => p.id === id)
  }

  function updateProductRating(productId: number, newRating: number) {
    const product = products.value.find(p => p.id === productId)
    if (product) {
      product.rating = newRating
    }
  }

  return {
    products,
    selectedCategory,
    searchQuery,
    isLoading,
    filteredProducts,
    categories,
    fetchProducts,
    getProductById,
    updateProductRating,
  }
})
