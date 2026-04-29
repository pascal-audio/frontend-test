import { defineStore } from 'pinia'
import type { CartItem, Product } from '@/types'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
  }),

  getters: {
    totalPrice(): number {
      return this.items.reduce((sum, item) => {
        return sum + item.product.price * item.quantity
      }, 0)
    },

    totalWithDiscount(): number {
      return this.totalPrice
    },

    itemCount(): number {
      return this.items.reduce((count, item) => count + item.quantity, 0)
    },
  },

  actions: {
    addToCart(product: Product) {
      const existing = this.items.find(item => item.product.id === product.id)
      if (existing) {
        existing.quantity++
      } else {
        this.items.push({ product, quantity: 1 })
      }
    },

    removeFromCart(productId: number): void {
      const index: number = this.items.findIndex(item => item.product.id === productId)
      this.items.splice(index, 1)
    },

    updateQuantity(productId: number, quantity: number): void {
      const item: CartItem | undefined = this.items.find(item => item.product.id === productId)
      if (item) {
        item.quantity = quantity
      }
    },

    clearCart(): void {
      this.items = []
    },
  },
})
