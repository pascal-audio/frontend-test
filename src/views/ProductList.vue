<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useProductStore } from '@/stores/productStore'
import { useCartStore } from '@/stores/cartStore'
import type { Product, SortOption } from '@/types'

const productStore = useProductStore()
const cartStore = useCartStore()

const sortBy = ref<SortOption>('name')

onMounted(() => {
  productStore.fetchProducts()
})

function handleAddToCart(product: Product): void {
  cartStore.addToCart(product)
}

function sortedProducts(): Product[] {
  const products: Product[] = [...productStore.filteredProducts]
  if (sortBy.value === 'price') {
    return products.sort((a: Product, b: Product) => a.price - b.price)
  } else if (sortBy.value === 'rating') {
    return products.sort((a: Product, b: Product) => b.rating - a.rating)
  }
  return products.sort((a: Product, b: Product) => a.name.localeCompare(b.name))
}
</script>

<template>
  <div class="product-list">
    <div class="filters">
      <input
        v-model="productStore.searchQuery"
        type="text"
        placeholder="Search products..."
        class="search-input"
      />

      <select v-model="productStore.selectedCategory" class="category-select">
        <option v-for="category in productStore.categories" :key="category" :value="category">
          {{ category }}
        </option>
      </select>

      <select v-model="sortBy" class="sort-select">
        <option value="name">Sort by Name</option>
        <option value="price">Sort by Price</option>
        <option value="rating">Sort by Rating</option>
      </select>
    </div>

    <div v-if="productStore.isLoading" class="loading">Loading products...</div>

    <div class="products-grid">
      <div
        v-for="product in sortedProducts()"
        v-if="!productStore.isLoading"
        :key="product.id"
        class="product-card"
      >
        <h3>{{ product.name }}</h3>
        <p class="price">${{ product.price }}</p>
        <p class="category">{{ product.category }}</p>

        <div class="rating">
          <span v-for="star in 5" :key="star" class="star"
            :class="{ filled: star <= Math.round(product.rating) }">★</span>
          <span class="rating-text">{{ product.rating }}</span>
        </div>

        <p class="stock" :class="{ 'out-of-stock': !product.inStock }">
          {{ product.inStock ? 'In Stock' : 'Out of Stock' }}
        </p>

        <router-link :to="`/product/${product.id}`" class="view-btn">
          View Details
        </router-link>

        <button
          @click="handleAddToCart(product)"
          class="add-to-cart-btn"
        >
          Add to Cart
        </button>
      </div>
    </div>
  </div>
</template>
