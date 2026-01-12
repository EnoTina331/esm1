<template>
  <div class="container">
    <router-link to="/catalog" class="back-link">← Назад в каталог</router-link>

    <div v-if="loading" class="loading">Загрузка...</div>

    <div v-else-if="error" class="alert alert-error">
      {{ error }}
    </div>

    <div v-else-if="software" class="software-detail">
      <div class="detail-grid">
        <div class="software-info">
          <h1>{{ software.name }}</h1>

          <div class="badges">
            <span class="badge category">Категория: {{ software.category }}</span>
            <span class="badge version">Версия: {{ software.version }}</span>
          </div>

          <p class="description">{{ software.description }}</p>

          <div class="features-section">
            <h3>Возможности:</h3>
            <ul class="features-list">
              <li v-for="(feature, index) in parseFeatures(software.features)" :key="index">
                - {{ feature }}
              </li>
            </ul>
          </div>

          <div class="developer-info">
            <p><strong>ID разработчика:</strong> {{ software.developer_id }}</p>
            <p><strong>Дата создания:</strong> {{ formatDate(software.created_at) }}</p>
            <p v-if="software.updated_at">
              <strong>Последнее обновление:</strong> {{ formatDate(software.updated_at) }}
            </p>
            <p v-if="software.contacts">
              <strong>Контакты разработчика:</strong> {{ software.contacts }}
            </p>
          </div>

          <div class="price-section">
            <p class="price">{{ software.price }} ₽</p>
          </div>

          <div class="action-buttons">
            <button @click="addToCart" class="btn btn-add-cart">
              Добавить в корзину
            </button>
            <button @click="buyNow" class="btn btn-buy-now">
              Купить сейчас
            </button>
          </div>

          <div v-if="addedToCart" class="alert alert-success">
            Товар добавлен в корзину!
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from '@/axios'
import '@/assets/styles/main.css';

export default {
  name: 'SoftwareDetail',
  data() {
    return {
      software: null,
      loading: true,
      error: '',
      addedToCart: false,
      softwareId: null
    }
  },
  mounted() {
    this.softwareId = this.$route.params.id
    this.fetchSoftware()
  },
  methods: {
    async fetchSoftware() {
      this.loading = true
      this.error = ''

      try {
        const response = await axios.get(`/software/${this.softwareId}`)
        this.software = response.data
      } catch (err) {
        if (err.response?.status === 404) {
          this.error = 'ПО не найдено'
        } else {
          this.error = err.response?.data?.detail || 'Ошибка при загрузке ПО'
        }
      } finally {
        this.loading = false
      }
    },
    parseFeatures(features) {
      if (typeof features === 'string') {
        return features.split(',').map(f => f.trim()).filter(f => f)
      }
      return []
    },
    formatDate(dateString) {
      if (!dateString) return 'Не указано'
      const date = new Date(dateString)
      return date.toLocaleDateString('ru-RU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    },
    async addToCart() {
      try {
        await axios.post('/cart/add', {
          software_id: this.softwareId,
          quantity: 1
        })
        
        this.addedToCart = true
        setTimeout(() => {
          this.addedToCart = false
        }, 3000)
        
      } catch (err) {
        console.error('Add to cart error:', err)
        alert('Ошибка при добавлении в корзину')
      }
    },
    async buyNow() {
      try {
        await axios.post('/cart/add', {
          software_id: this.software.id,
          quantity: 1
        })

        // Переходим в корзину
        this.$router.push('/cart')
      } catch (err) {
        console.error('Buy error:', err)
        alert('Ошибка при добавлении в корзину: ' + (err.response?.data?.detail || err.message))
      }
    }
  }
}
</script>

<style scoped>
  .container {
    max-width: 900px;
    margin: 0 auto;
    padding: 20px;
  }
  
  .back-link {
    display: inline-block;
    margin-bottom: 20px;
    color: #32b8c6;
    text-decoration: none;
    font-weight: 500;
    font-size: 0.95rem;
  }
  
  .back-link:hover {
    text-decoration: underline;
  }
  
  .software-detail {
    background: #2a2a2a;
    border-radius: 8px;
    padding: 30px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
  
  .detail-grid {
    display: block;
  }
  
  .software-info {
    width: 100%;
  }
  
  h1 {
    font-size: 2rem;
    margin: 0 0 20px 0;
    color: #ffffff;
    font-weight: 600;
  }
  
  .badges {
    display: flex;
    gap: 12px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }
  
  .badge {
    padding: 6px 14px;
    border-radius: 6px;
    font-size: 0.9rem;
    font-weight: 500;
    background: #3a3a3a;
    color: #d0d0d0;
  }
  
  .badge.category {
    background: #1a3a45;
    color: #32b8c6;
  }
  
  .badge.version {
    background: #3a1a45;
    color: #b082d1;
  }
  
  .description {
    font-size: 1.05rem;
    line-height: 1.6;
    color: #b0b0b0;
    margin-bottom: 25px;
  }
  
  .features-section {
    margin-bottom: 25px;
  }
  
  .features-section h3 {
    color: #ffffff;
    margin: 0 0 12px 0;
    font-size: 1.05rem;
    font-weight: 600;
  }
  
  .features-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  .features-list li {
    padding: 6px 0;
    color: #b0b0b0;
    line-height: 1.5;
  }
  
  .developer-info {
    background: #1f1f1f;
    padding: 15px;
    border-left: 4px solid #32b8c6;
    border-radius: 6px;
    margin-bottom: 25px;
  }
  
  .developer-info p {
    margin: 6px 0;
    color: #b0b0b0;
    font-size: 0.95rem;
  }
  
  .developer-info strong {
    color: #ffffff;
  }
  
  .price-section {
    background: linear-gradient(135deg, #32b8c6 0%, #2a8fa3 100%);
    padding: 20px;
    border-radius: 8px;
    margin-bottom: 25px;
  }
  
  .price {
    font-size: 2.2rem;
    font-weight: bold;
    margin: 0;
    color: white;
  }
  
  .price-period {
    font-size: 1rem;
    opacity: 0.9;
    margin-left: 5px;
  }
  
  .action-buttons {
    display: flex;
    gap: 12px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }
  
  .btn {
    padding: 12px 20px;
    border: none;
    border-radius: 6px;
    font-size: 0.95rem;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
  }
  
  .btn-add-cart {
    background: transparent;
    color: #32b8c6;
    border: 2px solid #32b8c6;
    flex: 1;
    min-width: 150px;
  }
  
  .btn-add-cart:hover {
    background: #32b8c6;
    color: #1f1f1f;
  }
  
  .btn-buy-now {
    background: #32b8c6;
    color: #1f1f1f;
    flex: 1;
    min-width: 150px;
  }
  
  .btn-buy-now:hover {
    background: #2a8fa3;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(50, 184, 198, 0.3);
  }
  
  .loading {
    text-align: center;
    padding: 40px;
    color: #888;
    font-size: 1.05rem;
  }
  
  .alert {
    padding: 12px 16px;
    border-radius: 6px;
    margin-top: 15px;
  }
  
  .alert-success {
    background: #1a3a2a;
    color: #90ee90;
    border: 1px solid #32b8c6;
  }
  
  .alert-error {
    background: #3a1a1a;
    color: #ff8080;
    border: 1px solid #ff5555;
  }
  
  @media (max-width: 768px) {
    .container {
      padding: 15px;
    }
  
    .software-detail {
      padding: 20px;
    }
  
    h1 {
      font-size: 1.5rem;
    }
  
    .price {
      font-size: 1.8rem;
    }
  
    .action-buttons {
      flex-direction: column;
    }
  
    .btn {
      width: 100%;
    }
  }
</style>
  