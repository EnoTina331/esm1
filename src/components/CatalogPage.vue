<template>
  <div class="catalog-container">
    <div class="catalog-header">
      <h1> Каталог ПО</h1>
      <p>Найдите идеальное ПО для своих нужд</p>
    </div>

    <div class="filters-section">
      <div class="search-box">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Поиск по названию, описанию..."
          class="search-input"
          @input="applyFilters"
        />
      </div>

      <div class="filters-grid">
        <div class="filter-group">
          <label>Категория</label>
          <select v-model="selectedCategory" class="filter-select" @change="applyFilters">
            <option value="">Все категории</option>
            <option value="Текст">Текст</option>
            <option value="Таблицы">Таблицы</option>
            <option value="Изображения">Изображения</option>
            <option value="Видео">Видео</option>
            <option value="Программирование">Программирование</option>
            <option value="Архиватор">Архиватор</option>
            <option value="Облачное хранилище">Облачное хранилище</option>
            <option value="Коммуникация">Коммуникация</option>
            <option value="Управление проектами">Управление проектами</option>
            <option value="Безопасность">Безопасность</option>
            <option value="3D">3D</option>
            <option value="Финансы">Финансы</option>
          </select>
        </div>

        <div class="filter-group">
          <label>Максимальная цена: {{ maxPrice }} ₽</label>
          <input
            v-model.number="maxPrice"
            type="range"
            min="0"
            max="5000"
            step="100"
            class="filter-range"
            @input="applyFilters"
          />
        </div>

        <div class="filter-group">
          <label>Сортировка</label>
          <select v-model="sortBy" class="filter-select" @change="applyFilters">
            <option value="price-asc">Цена: от низкой к высокой</option>
            <option value="price-desc">Цена: от высокой к низкой</option>
            <option value="name">По названию</option>
            <option value="newest">Новые</option>
          </select>
        </div>

        <div class="filter-group">
          <button @click="resetFilters" class="btn-reset">
            Сбросить фильтры
          </button>
        </div>
      </div>
    </div>

    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <p>Загружаю каталог...</p>
    </div>

    <div v-if="error" class="alert alert-error">
      {{ error }}
    </div>

    <div v-if="!loading && filteredSoftware.length === 0" class="empty-state">
      <p>Товары не найдены</p>
      <p v-if="searchQuery || selectedCategory || maxPrice < 1000">
        Попробуй изменить фильтры или поисковый запрос
      </p>
    </div>

    <div v-else-if="!loading && filteredSoftware.length > 0">
      <div class="results-info">
        <p>Найдено: <strong>{{ filteredSoftware.length }}</strong> товаров</p>
      </div>

      <div class="software-grid">
        <div
          v-for="software in filteredSoftware"
          :key="software.id"
          class="software-card"
        >
          <!-- Заголовок карточки -->
          <h3 style="margin-top: 20px">{{ software.name }}</h3>
          
          <!-- Информация -->
          <div class="card-info">
            <span class="category">{{ software.category || 'Без категории' }}</span>
            <span class="version">v{{ software.version || '1.0' }}</span>
          </div>

          <!-- Описание -->
          <div class="card-body">
            <p class="description">
              {{ (software.description || 'Описание не указано').substring(0, 120) }}...
            </p>

            <!-- Функции -->
            <div class="features-preview">
              <strong>Функции:</strong>
              <p>{{ (software.features || 'Функции не указаны').substring(0, 100) }}...</p>
            </div>

            <!-- Цена -->
            <div class="price-item">
              <span class="label">В месяц:</span>
              <span class="value">{{ software.price || 0 }} ₽</span>
            </div>
          </div>


          <div class="card-footer">
            <button
              @click="viewDetails(software.id)"
              class="btn btn-primary"
            >
              Подробнее
            </button>
            <button
              @click="addToCart(software.id)"
              class="btn btn-primary"
            >
              В корзину
            </button>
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
  name: 'CatalogPage',
  data() {
    return {
      // Данные
      softwareList: [],
      filteredSoftware: [],

      // Фильтры
      searchQuery: '',
      selectedCategory: '',
      maxPrice: 1000,
      sortBy: 'name',

      // Состояния
      loading: false,
      error: ''
    }
  },
  mounted() {
    this.loadSoftware()
  },
  methods: {
    // Загрузить ПО из БД
    async loadSoftware() {
      this.loading = true
      this.error = ''

      try {
        const response = await axios.get('/software')
        this.softwareList = response.data.software || []
        this.applyFilters()
      } catch (err) {
        console.error('Load software error:', err)
        this.error = 'Ошибка при загрузке каталога. Попробуй позже.'
        this.softwareList = []
      } finally {
        this.loading = false
      }
    },

    // Применить фильтры и поиск
    applyFilters() {
      let results = [...this.softwareList];

      // Фильтр по поисковому запросу
      if (this.searchQuery.trim()) {
        const query = this.searchQuery.toLowerCase();
        results = results.filter((software) => {
          return (
            (software.name && software.name.toLowerCase().includes(query)) ||
            (software.description && software.description.toLowerCase().includes(query)) ||
            (software.category && software.category.toLowerCase().includes(query)) ||
            (software.features && software.features.toLowerCase().includes(query))
          );
        });
      }

      // Фильтр по категории
      if (this.selectedCategory) {
        results = results.filter(
          (software) => software.category === this.selectedCategory
        );
      }

      // Фильтр по цене
      results = results.filter((software) => (software.price || 0) <= this.maxPrice);

      // Сортировка
      switch (this.sortBy) {
        case 'price-asc':
          results.sort((a, b) => (a.price || 0) - (b.price || 0));
          break;
        case 'price-desc':
          results.sort((a, b) => (b.price || 0) - (a.price || 0));
          break;
        case 'name':
          results.sort((a, b) => 
            (a.name || '').localeCompare(b.name || '', 'ru')
          );
          break;
        case 'newest':
          results.sort((a, b) => (b.id || 0) - (a.id || 0));
          break;
        case 'bd':
        default:
          // По умолчанию - без сортировки (как в БД)
          break;
      }

      this.filteredSoftware = results;
    },


    // Сбросить фильтры
    resetFilters() {
      this.searchQuery = ''
      this.selectedCategory = ''
      this.maxPrice = 1000
      this.sortBy = 'name'
      this.applyFilters()
    },

    // Просмотреть подробнее
    viewDetails(softwareId) {
      this.$router.push(`/software/${softwareId}`)
    },

    // Добавить в корзину
    async addToCart(softwareId) {
      try {
        await axios.post('/cart/add', {
          software_id: softwareId,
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
    }
  }
}
</script>