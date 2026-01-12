<template>
  <div class="cart-container">
    <div class="cart-header">
      <h1>Корзина</h1>
    </div>

    <!-- Пустая корзина -->
    <div v-if="cartItems.length === 0" class="empty-cart">
      <div class="empty-cart-icon">
        <i class="fa-solid fa-shopping-cart"></i>
      </div>
      <h2>Корзина пуста</h2>
      <p>Пора её пополнить!</p>
      <RouterLink to="/catalog" class="btn-primary">
        <i class="fa-solid fa-arrow-left"></i>
        Вернуться в каталог
      </RouterLink>
    </div>

    <!-- Товары в корзине -->
    <div v-else class="cart-layout">
      <div class="cart-items">
        <div v-for="item in cartItems" :key="item.id" class="cart-item">
          <div class="item-info">
            <strong class="item-name">{{ item.software.name }}</strong>
            <div class="item-meta">
              <span class="meta-badge">{{ item.software.category }}</span>
              <span class="meta-badge">v{{ item.software.version }}</span>
            </div>
            <p class="item-developer">ID Разработчика: {{ item.software.developer_id }}</p>
          </div>

          <div class="item-controls">
            <div class="quantity-control">
              <button @click="decreaseQuantity(item.id)" class="btn-qty">
                <i class="fa-solid fa-minus"></i>
              </button>
              <span class="qty">{{ item.quantity }}</span>
              <button @click="increaseQuantity(item.id)" class="btn-qty">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>

            <div class="price-info">
              <p class="price-label">{{ item.software.price }} ₽/ед.</p>
              <p class="total-price">Всего: {{ item.software.price * item.quantity }} ₽</p>
            </div>

            <button @click="removeFromCart(item.id)" class="btn-remove">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="cart-summary-wrapper">
        <div class="cart-summary">
          <h3>Итого</h3>

          <div class="summary-section">
            <div class="summary-row">
              <span>Товаров в корзине:</span>
              <span class="value">{{ getTotalItems() }}</span>
            </div>

            <div class="summary-row">
              <span>Всего к оплате:</span>
              <span class="value amount">{{ getTotalPrice() }} ₽</span>
            </div>
          </div>

          <button @click="checkout" class="btn-checkout">
            <i class="fa-solid fa-check"></i>
            Оформить покупку
          </button>

          <button @click="continueShopping" class="btn-secondary">
            <i class="fa-solid fa-arrow-left"></i>
            Продолжить покупки
          </button>

          <button @click="clearCart" class="btn-clear">
            <i class="fa-solid fa-trash"></i>
            Очистить корзину
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from '@/axios'

export default {
  name: 'CartPage',
  data() {
    return {
      cartItems: [],
      loading: true,
      error: ''
    }
  },
  mounted() {
    this.loadCart()
  },
  methods: {
    // Загружаем корзину с сервера
    async loadCart() {
      this.loading = true
      this.error = ''

      try {
        const response = await axios.get('/cart')
        // Сервер возвращает: { id, user_id, items: [...], created_at }
        this.cartItems = response.data.items || []
      } catch (err) {
        console.error('Load cart error:', err)
        this.error = err.response?.data?.detail || 'Ошибка при загрузке корзины'
        this.cartItems = []
      } finally {
        this.loading = false
      }
    },

    // Увеличить количество
    async increaseQuantity(cartItemId) {
      const item = this.cartItems.find(i => i.id === cartItemId)
      if (!item) return

      try {
        await axios.put(`/cart/update/${item.software_id}?quantity=${item.quantity + 1}`)
        await this.loadCart()
      } catch (err) {
        console.error('Update error:', err)
        alert('Ошибка при обновлении количества')
      }
    },

    // Уменьшить количество
    async decreaseQuantity(cartItemId) {
      const item = this.cartItems.find(i => i.id === cartItemId)
      if (!item) return

      if (item.quantity > 1) {
        try {
          await axios.put(`/cart/update/${item.software_id}?quantity=${item.quantity - 1}`)
          await this.loadCart()
        } catch (err) {
          console.error('Update error:', err)
          alert('Ошибка при обновлении количества')
        }
      }
    },

    // Получить общее количество товаров
    getTotalItems() {
      return this.cartItems.reduce((sum, item) => sum + item.quantity, 0)
    },

    // Получить общую сумму
    getTotalPrice() {
      return this.cartItems.reduce((total, item) => {
        return total + (item.software.price * item.quantity)
      }, 0)
    },

    // Удалить товар из корзины
    async removeFromCart(cartItemId) {
      const item = this.cartItems.find(i => i.id === cartItemId)
      if (!item) return

      try {
        await axios.delete(`/cart/remove/${item.software_id}`)
        await this.loadCart()
      } catch (err) {
        console.error('Remove error:', err)
        alert('Ошибка при удалении товара')
      }
    },

    // Очистить корзину
    async clearCart() {
      if (!confirm('Все товары будут удалены из корзины. Продолжить?')) {
        return
      }

      try {
        await axios.post('/cart/clear')
        await this.loadCart()
      } catch (err) {
        console.error('Clear error:', err)
        alert('Ошибка при очистке корзины')
      }
    },

    // Оформить покупку
    checkout() {
      alert('Спасибо за покупку! Функция оплаты находится в разработке.')
      this.clearCart()
    },

    // Продолжить покупки
    continueShopping() {
      this.$router.push('/catalog')
    }
  }
}
</script>

<style></style>
