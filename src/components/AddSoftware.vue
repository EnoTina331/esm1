<template>
  <div class="add-software-container">
    <div class="add-software-wrapper">
      <div class="add-software-header">
        <h1>Добавить новое ПО</h1>
        <p class="add-software-subtitle">Заполните форму для добавления вашего программного обеспечения на E-Soft Market</p>
      </div>

      <form @submit.prevent="submitForm" class="add-software-form">
        <!-- Название -->
        <div class="form-group">
          <label for="name" class="form-label">Название ПО *</label>
          <input 
            v-model="form.name" 
            id="name" 
            type="text" 
            class="form-control"
            required
            placeholder="Введите название ПО"
          />
        </div>

        <!-- Описание -->
        <div class="form-group">
          <label for="description" class="form-label">Описание *</label>
          <textarea 
            v-model="form.description" 
            id="description" 
            class="form-control"
            required
            placeholder="Подробное описание ПО (минимум 20 символов)"
            rows="4"
          ></textarea>
          <small class="form-hint">Описание помогает пользователям лучше понять возможности вашего ПО</small>
        </div>

        <!-- Категория и Цена -->
        <div class="form-row">
          <div class="form-group form-group-half">
            <label for="category" class="form-label">Категория *</label>
            <select v-model="form.category" id="category" class="form-control" required>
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

          <div class="form-group form-group-half">
            <label for="price" class="form-label">Цена (₽/мес) *</label>
            <input 
              v-model.number="form.price" 
              id="price" 
              type="number" 
              class="form-control"
              min="0" 
              step="1"
              required
              placeholder="0"
            />
          </div>
        </div>

        <!-- Версия -->
        <div class="form-row">
          <div class="form-group form-group-half">
            <label for="version" class="form-label">Версия *</label>
            <input 
              v-model="form.version" 
              id="version" 
              type="text" 
              class="form-control"
              required
              placeholder="1.0.0"
            />
          </div>

          <!-- Контакты -->
          <div class="form-group form-group-half">
            <label for="contacts" class="form-label">Контакты</label>
            <input 
              v-model="form.contacts" 
              id="contacts" 
              type="text" 
              class="form-control"
              placeholder="example@mail.com или +7-999-999-99-99"
            />
            <small class="form-hint">Контакты позволят клентам связаться с Вами для уточнения деталей</small>
          </div>
        </div>

        <!-- Возможности -->
        <div class="form-group">
          <label for="features" class="form-label">Основные возможности *</label>
          <textarea 
            v-model="form.features" 
            id="features" 
            class="form-control"
            required
            placeholder="Перечислите возможности через запятую. Пример: Редактирование текста, Облачное сохранение, Совместная работа"
            rows="3"
          ></textarea>
          <small class="form-hint">Разделите возможности запятыми для лучшей структурированности</small>
        </div>

        <!-- ерроры и сакссессы -->
        <div v-if="error" class="alert alert-error">
          <span>{{ error }}</span>
        </div>

        <div v-if="success" class="alert alert-success">
          <span>{{ success }}</span>
        </div>

        <!-- Кнопки -->
        <div class="form-actions">
          <button 
            type="submit" 
            class="btn btn-submit" 
            :disabled="loading"
          >
            {{ loading ? 'Загрузка...' : ' Добавить ПО' }}
          </button>
          <button 
            type="button" 
            class="btn btn-cancel" 
            @click="goBack"
            :disabled="loading"
          >
            Иоё ПО
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import axios from '@/axios'

export default {
  name: 'AddSoftwareForm',
  data() {
    return {
      form: {
        name: '',
        description: '',
        category: '',
        price: 0,
        version: '',
        features: '',
        contacts: ''
      },
      loading: false,
      error: '',
      success: ''
    }
  },
  methods: {
    async submitForm() {
      this.error = ''
      this.success = ''
      
      // Валидация
      if (!this.form.name.trim()) {
        this.error = 'Введите название ПО'
        return
      }
      
      if (this.form.description.trim().length < 20) {
        this.error = 'Описание должно быть минимум 20 символов'
        return
      }

      this.loading = true

      try {
        await axios.post('/software', this.form)
        this.success = 'ПО успешно отправлено на модерацию!'
        
        // Очистка формы
        this.form = {
          name: '',
          description: '',
          category: '',
          price: 0,
          version: '',
          features: '',
          contacts: ''
        }
        
        setTimeout(() => {
          this.$router.push('/developer-software')
        }, 2000)
      } catch (err) {
        console.error('Add software error:', err)
        this.error = err.response?.data?.detail || 'Ошибка при добавлении ПО. Попробуйте позже.'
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
