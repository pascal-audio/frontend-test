<script setup lang="ts">
import { useCartStore } from '@/stores/cartStore'

const cartStore = useCartStore()
</script>

<template>
  <nav class="navbar">
    <router-link to="/" class="logo">🛒 Product Dashboard</router-link>

    <div class="nav-links">
      <router-link to="/" class="nav-link">Products</router-link>
      <router-link to="/cart" class="nav-link cart-link">
        Cart
        <span v-if="cartStore.itemCount > 0" class="cart-badge">{{ cartStore.itemCount }}</span>
      </router-link>
    </div>
  </nav>
</template>
