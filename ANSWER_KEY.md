# Product Dashboard — Interview Answer Key
## 11 Code-Level Bugs for 20–30 min Pair Programming Session

> **KEEP THIS FILE PRIVATE — do not share with the candidate.**

---

### 1. `any` type on CartItem (TypeScript)
**File:** `src/types/index.ts` — `CartItem.product` is typed as `any`
**Fix:** Should be `product: Product`
**Difficulty:** Easy

---

### 2. `ref<any>` instead of proper generic (TypeScript)
**File:** `src/views/ProductDetail.vue` — `const product = ref<any>(null)`
**Fix:** Should be `ref<Product | null>(null)`
**Difficulty:** Easy

---

### 3. Case-sensitive search (Logic bug)
**File:** `src/stores/productStore.ts` — `filteredProducts` uses `.includes()` directly
**Issue:** Searching "headphones" won't match "Headphones"
**Fix:** `.toLowerCase()` on both sides
**Difficulty:** Easy

---

### 4. Duplicate categories in filter dropdown (Logic bug)
**File:** `src/stores/productStore.ts` — `categories` computed
**Issue:** `['All', ...cats]` without deduplication. Two "Electronics" products → "Electronics" appears twice.
**Fix:** `['All', ...new Set(cats)]`
**Difficulty:** Easy

---

### 5. `v-if` and `v-for` on the same element (Vue anti-pattern)
**File:** `src/views/ProductList.vue` — the product card `<div>`
**Issue:** `v-if` has higher priority in Vue 3, so `product` from `v-for` isn't available in `v-if`. Also a well-known anti-pattern per Vue style guide.
**Fix:** Move `v-if` to a wrapping `<template>` or filter in computed
**Difficulty:** Medium

---

### 6. Function called in template instead of computed (Reactivity)
**File:** `src/views/ProductList.vue` — `sortedProducts()` called in template
**Issue:** Re-creates and re-sorts the array on every render. Should be cached as a `computed`.
**Fix:** `const sortedProducts = computed(() => { ... })`
**Difficulty:** Medium

---

### 7. `v-html` with potentially unsafe data (Security — XSS)
**File:** `src/views/ProductDetail.vue` — `v-html="product.description"`
**Issue:** If description comes from user input or an API, this renders raw HTML → XSS vector
**Fix:** Use `{{ product.description }}` or sanitize
**Difficulty:** Medium

---

### 8. Direct store state mutation from component (Architecture)
**File:** `src/views/ProductDetail.vue` — `submitRating()` pushes directly to `product.value.reviews`
**Issue:** Mutating Pinia store state outside of a store action breaks encapsulation
**Fix:** Create a `submitRating` action in the product store
**Difficulty:** Medium

---

### 9. `removeFromCart` doesn't guard against -1 (JS bug)
**File:** `src/stores/cartStore.ts` — `removeFromCart()`
**Issue:** If `findIndex` returns `-1`, `splice(-1, 1)` removes the **last** item
**Fix:** Add `if (index === -1) return`
**Difficulty:** Easy–Medium

---

### 10. Floating point arithmetic in price totals (JS knowledge)
**File:** `src/stores/cartStore.ts` — `totalPrice` getter
**Issue:** `79.99 * 2` can produce `159.98000000000002`
**Fix:** Round to 2 decimal places, or use integer cents internally
**Difficulty:** Medium

---

### 11. `isInCart` compares string to number with `===` (Type bug)
**File:** `src/views/ProductDetail.vue` — `isInCart` computed
**Issue:** `route.params.id` is a `string` (e.g. `"1"`), but `item.product.id` is a `number` (e.g. `1`). Strict equality `===` always returns `false`, so the "Already in Cart" state never activates.
**Why TS doesn't catch it:** `CartItem.product` is typed as `any` (bug #1), so the comparison is `any === string` which TS allows. If `product` were properly typed as `Product`, TS would flag the `number === string` comparison.
**Fix:** `item.product.id === Number(route.params.id)`
**Difficulty:** Medium (demonstrates real-world consequences of `any`)

---

### Bonus: All styles in a single global stylesheet (Architecture / CSS)
**File:** `src/styles.css` — every component's styles live in one file with no scoping
**Issue:** No component-level style encapsulation. Class names can collide, styles leak across components, harder to maintain.
**Discussion:** Would they use scoped styles, CSS modules, or a naming convention like BEM?

---

## Suggested Session Flow

1. **Warm-up (5 min):** Ask them to read through the project and explain the architecture.
2. **Bug hunting (10 min):** Walk through the code together. See what they spot organically.
3. **Fix a couple (5–10 min):** Pick 2-3 bugs and ask them to fix them live.
4. **Discussion (5 min):** How would they prevent these? (linting, code review, testing)

### Scoring Guide
- **Strong candidate (8+):** Spots XSS, reactivity issues, the splice bug, and the type comparison bug without prompts
- **Good candidate (5–7):** Gets the TypeScript issues, case-sensitive search, and some Vue patterns
- **Needs more experience (<5):** Misses `v-html` risk, can't explain `v-if`+`v-for`, or doesn't see the function-vs-computed issue
