<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '@/stores/productStore'
import { useCartStore } from '@/stores/cartStore'
import type { Product } from '@/types'

const route = useRoute()
const productStore = useProductStore()
const cartStore = useCartStore()

const product = ref<any>(null)
const newRating = ref<number>(5)

onMounted(() => {
  loadProduct()
})

watch(() => route.params.id, () => {
  loadProduct()
})

const isInCart = computed<boolean>(() => {
  return cartStore.items.some(item => item.product.id === route.params.id)
})

function loadProduct(): void {
  const id = route.params.id as string
  product.value = productStore.getProductById(Number(id))
}

function addToCart(): void {
  if (product.value) {
    cartStore.addToCart(product.value)
  }
}

function submitRating(): void {
  product.value.reviews.push({
    id: Date.now(),
    author: 'Anonymous',
    comment: '',
    rating: newRating.value,
    date: new Date().toISOString().split('T')[0],
  })

  const avgRating =
    product.value.reviews.reduce((sum: number, r: any) => sum + r.rating, 0) /
    product.value.reviews.length
  productStore.updateProductRating(product.value.id, Math.round(avgRating * 10) / 10)

  newRating.value = 5
}
</script>

<template>
  <div class="product-detail" v-if="product">
    <router-link to="/" class="back-link">← Back to Products</router-link>

    <div class="product-info">
      <h1>{{ product.name }}</h1>
      <p class="price">${{ product.price }}</p>

      <div class="description" v-html="product.description"></div>

      <p class="category">Category: {{ product.category }}</p>

      <div class="rating">
        <span v-for="star in 5" :key="star" class="star"
          :class="{ filled: star <= Math.round(product.rating) }">★</span>
        <span>({{ product.rating }} / 5)</span>
      </div>

      <p :class="product.inStock ? 'in-stock' : 'out-of-stock'">
        {{ product.inStock ? '✓ In Stock' : '✗ Out of Stock' }}
      </p>

      <button @click="addToCart" class="add-to-cart-btn">
        {{ isInCart ? 'Already in Cart' : 'Add to Cart' }}
      </button>
    </div>

    <div class="rate-section">
      <h3>Rate this Product</h3>
      <div class="rating-input">
        <span
          v-for="n in 5"
          :key="n"
          class="star"
          :class="{ filled: n <= newRating }"
          @click="newRating = n"
        >★</span>
      </div>
      <button @click="submitRating" class="submit-rating-btn">Submit Rating</button>
    </div>
  </div>

  <div v-else class="not-found">
    <h2>Product not found</h2>
    <router-link to="/">Back to Products</router-link>
  </div>
</template>
