<template>
  <div class="ai-search-container">
    <div class="ai-search-wrapper">
      <!-- форма ввода -->
      <div class="ai-search-section">
        <h1>Умный ИИ-поиск</h1>
        <p class="ai-subtitle">Опишите что вам нужно, а наш AI-ассистент поможет найти идеальное ПО!</p>

        <div class="ai-input-group">
          <textarea
            v-model="searchQuery"
            placeholder="Например: редактор текста до 500 рублей"
            class="ai-search-textarea"
            @keyup.enter="performAISearch"
          ></textarea>
          
          <button
            @click="performAISearch"
            :disabled="loading || !searchQuery.trim()"
            class="btn btn-ai-search"
          >
            {{ loading ? 'Идёт поиск, пожалуйста, подождите...' : 'Найти с помощью ИИ' }}
          </button>
        </div>

        <div v-if="error" class="ai-alert ai-alert-error">
          {{ error }}
        </div>

        <div v-if="!searched" class="ai-welcome-message">
          <h2>Добро пожаловать в умный поиск!</h2>
          <p>Введите ваш запрос и ИИ найдёт самое подходящее ПО для вас.</p>
          <span>Примеры запросов:</span>
          <ul class="ai-examples">
            <li>"Программа для монтажа видео до 100 рублей"</li>
            <li>"Бесплатный софт для работы с текстом"</li>
            <li>"Профессиональный редактор изображений"</li>
            <li>"Инструмент для разработки Python"</li>
          </ul>
        </div>
      </div>

      <!-- результаты -->
      <div class="ai-results-section">
        <div v-if="loading" class="ai-loading-state">
          <div class="ai-spinner"></div>
          <p>Анализирую ваш запрос...</p>
        </div>

        <div v-else-if="!searched" class="ai-empty-state">
          <p>Здесь появятся результаты поиска</p>
        </div>

        <div v-else-if="recommendation && recommendation.best_software" class="ai-results">
          <!-- лучший выбор -->
          <div class="ai-best-choice">
            <h2>Лучший выбор для вас</h2>
            
            <div class="ai-software-card ai-main-card">
              <div class="ai-card-header">
                <h3>{{ recommendation.best_software.name }}</h3>
                <span class="ai-price">{{ recommendation.best_software.price }} ₽/мес</span>
              </div>

              <div class="ai-card-body">
                <p class="ai-description">{{ recommendation.best_software.description }}</p>
                
                <div class="ai-meta-info">
                  <span class="ai-category">{{ recommendation.best_software.category }}</span>
                  <span class="ai-version">v{{ recommendation.best_software.version }}</span>
                </div>

                <div v-if="recommendation.ai_recommendation.reason" class="ai-reason">
                  <strong>Почему эта программа?</strong>
                  <p>{{ recommendation.ai_recommendation.reason }}</p>
                </div>

                <div v-if="recommendation.ai_recommendation.matched_criteria.length > 0" class="ai-criteria">
                  <strong>Совпадённые критерии:</strong>
                  <div class="ai-criteria-list">
                    <span v-for="(criterion, idx) in recommendation.ai_recommendation.matched_criteria" :key="idx" class="ai-criterion-badge">
                      {{ criterion }}
                    </span>
                  </div>
                </div>

                <div class="ai-features">
                  <strong>Основные функции:</strong>
                  <p>{{ recommendation.best_software.features }}</p>
                </div>
              </div>

              <div class="ai-card-footer">
                <button class="btn btn-ai-primary" @click="viewDetails(recommendation.best_software.id)">
                  Подробнее
                </button>
                <button class="btn btn-ai-secondary" @click="addToCart(recommendation.best_software.id)">
                  В корзину
                </button>
              </div>
            </div>
          </div>

          <!-- альтернативы из Returns > alternatives в ai_service -->
          <div v-if="recommendation.ai_recommendation.alternatives && recommendation.ai_recommendation.alternatives.length > 0" class="ai-alternatives">
            <h3>Альтернативы</h3>
            
            <div class="ai-alternatives-grid">
              <div 
                v-for="alt in recommendation.ai_recommendation.alternatives" 
                :key="alt.id" 
                class="ai-software-card ai-alt-card"
              >
                <div class="ai-card-header">
                  <h4>{{ alt.name }}</h4>
                  <span class="ai-price">{{ alt.price }} ₽</span>
                </div>

                <div class="ai-card-body">
                  <p class="ai-category">{{ alt.category }}</p>
                  <p class="ai-description">{{ alt.description }}</p>
                </div>

                <div class="ai-card-footer">
                  <button class="btn btn-ai-small" @click="viewDetails(alt.id)">
                    Подробнее
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="ai-error-state">
          <p>Рекомендации не найдены</p>
          <p>Попробуйте переформулировать запрос</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from '@/axios'
import '@/assets/styles/main.css';


export default {
  name: 'AISearch',
  data() {
    return {
      searchQuery: '',
      loading: false,
      error: '',
      searched: false,
      recommendation: null,
      addedToCart: false
    }
  },
  methods: {
    async performAISearch() {
      if (!this.searchQuery.trim()) {
        this.error = 'Пожалуйста, введите ваш запрос'
        return
      }

      this.loading = true
      this.error = ''
      this.searched = true

      try {
        const response = await axios.post('/ai_search', {
          query: this.searchQuery
        })

        this.recommendation = response.data
        this.error = ''
      } catch (err) {
        console.error('AI Search error:', err)
        this.error = err.response?.data?.detail || 'Ошибка при выполнении ИИ-поиска. Убедитесь, что Ollama запущена.'
        this.recommendation = null
      } finally {
        this.loading = false
      }
    },
    viewDetails(softwareId) {
      this.$router.push(`/software/${softwareId}`)
    },
    async addToCart(softwareId) {
      try {
        await axios.post('/cart/add', {
          software_id: softwareId,
          quantity: 1
        })
        
        // Показываем уведомление об успехе
        this.addedToCart = true
        setTimeout(() => {
          this.addedToCart = false
        }, 3000)
        
      } catch (err) {
        console.error('Add to cart error:', err)
        const errorMsg = err.response?.data?.detail || err.message || 'Неизвестная ошибка'
        alert('Ошибка при добавлении в корзину: ' + errorMsg)
      }
    }
  }
}
</script>
