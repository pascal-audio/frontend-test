<script setup lang="ts">
import { useCartStore } from '@/stores/cartStore'
import { computed } from 'vue'

const cartStore = useCartStore()

const formattedTotal = computed<string>(() => {
  return `$${cartStore.totalPrice.toFixed(2)}`
})

function removeItem(productId: number): void {
  cartStore.removeFromCart(productId)
}

function handleQuantityChange(productId: number, event: Event): void {
  const target = event.target as HTMLInputElement
  const quantity: number = parseInt(target.value)
  cartStore.updateQuantity(productId, quantity)
}
</script>

<template>
  <div class="cart-view">
    <h1>Shopping Cart</h1>

    <div v-if="cartStore.items.length === 0" class="empty-cart">
      <p>Your cart is empty</p>
      <router-link to="/" class="continue-shopping">Continue Shopping</router-link>
    </div>

    <div v-else>
      <div class="cart-items">
        <div v-for="item in cartStore.items" :key="item.product.id" class="cart-item">
          <div class="item-info">
            <h3>{{ item.product.name }}</h3>
            <p class="item-price">${{ item.product.price }}</p>
          </div>

          <div class="item-quantity">
            <label>Qty:</label>
            <input
              type="number"
              min="1"
              :value="item.quantity"
              @change="handleQuantityChange(item.product.id, $event)"
              class="quantity-input"
            />
          </div>

          <div class="item-subtotal">
            ${{ (item.product.price * item.quantity).toFixed(2) }}
          </div>

          <button @click="removeItem(item.product.id)" class="remove-btn">✕</button>
        </div>
      </div>

      <div class="cart-summary">
        <div class="totals">
          <div class="total-row grand-total">
            <span>Total:</span>
            <span>{{ formattedTotal }}</span>
          </div>
        </div>

        <button class="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  </div>
</template>
