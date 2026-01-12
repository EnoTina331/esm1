<template>
  <div class="container">
    <h1>Редактировать ПО</h1>

    <div v-if="loading" class="loading">Загрузка...</div>
    <div v-else-if="notFound" class="alert alert-error">
      ПО не найдено
    </div>
    
    <form v-else @submit.prevent="submitForm" class="software-form">
      <div class="form-group">
        <label for="name">Название ПО:</label>
        <input 
          v-model="form.name" 
          id="name" 
          type="text" 
          required
          placeholder="Введите название ПО"
        />
      </div>

      <div class="form-group">
        <label for="description">Описание:</label>
        <textarea 
          v-model="form.description" 
          id="description" 
          required
          placeholder="Подробное описание ПО"
          rows="4"
        ></textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="category">Категория:</label>
          <select v-model="form.category" id="category" required>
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

        <div class="form-group">
          <label for="price">Цена (₽/мес):</label>
          <input 
            v-model.number="form.price" 
            id="price" 
            type="number" 
            min="0" 
            step="1"
            required
            placeholder="0"
          />
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="version">Версия:</label>
          <input 
            v-model="form.version" 
            id="version" 
            type="text" 
            required
            placeholder="1.0.0"
          />
        </div>
      </div>

      <div class="form-group">
        <label for="features">Возможности (через запятую):</label>
        <textarea 
          v-model="form.features" 
          id="features" 
          required
          placeholder="Возможность 1, Возможность 2, Возможность 3"
          rows="3"
        ></textarea>
      </div>

      <div class="form-actions">
        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? 'Сохранение...' : 'Сохранить изменения' }}
        </button>
        <button type="button" class="btn btn-secondary" @click="goBack">
          Отмена
        </button>
      </div>

      <div v-if="error" class="alert alert-error">
        {{ error }}
      </div>
      <div v-if="success" class="alert alert-success">
        {{ success }}
      </div>
    </form>
  </div>
</template>

<script>
import axios from '@/axios'
import '@/assets/styles/main.css';

export default {
  name: 'EditSoftware',
  data() {
    return {
      form: {
        name: '',
        description: '',
        category: '',
        price: 0,
        version: '',
        features: ''
      },
      loading: false,
      notFound: false,
      error: '',
      success: '',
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
        this.form = {
          name: response.data.name,
          description: response.data.description,
          category: response.data.category,
          price: response.data.price,
          version: response.data.version,
          features: response.data.features
        }
      } catch (err) {
        if (err.response?.status === 404) {
          this.notFound = true
        } else {
          this.error = err.response?.data?.detail || 'Ошибка при загрузке ПО'
        }
      } finally {
        this.loading = false
      }
    },
    async submitForm() {
      this.error = ''
      this.success = ''
      this.loading = true

      try {
        await axios.put(`/software/${this.softwareId}`, this.form)
        this.success = 'ПО успешно обновлено!'
        
        setTimeout(() => {
          this.$router.push('/developer-software')
        }, 1500)
      } catch (err) {
        this.error = err.response?.data?.detail || 'Ошибка при обновлении ПО'
      } finally {
        this.loading = false
      }
    },
    goBack() {
      this.$router.push('/developer-software')
    }
  }
}
</script>

<style></style>
