<template>
  <div class="container">
    <h1>Мой профиль</h1>

    <div v-if="loading" class="loading">Загрузка...</div>

    <div v-else-if="error" class="alert alert-error">
      {{ error }}
    </div>

    <div v-else class="profile-layout">
      <div class="profile-card">
        <div class="profile-header">
          <div class="avatar">{{ getInitials() }}</div>
          <div class="profile-name">
            <h2>{{ user.first_name }} {{ user.last_name }}</h2>
            <p class="email">{{ user.email }}</p>
            <p class="role">
              <span :class="['role-badge', user.role]">
                {{ getRoleLabel(user.role) }}
              </span>
            </p>
          </div>
        </div>

        <div class="profile-info">
          <div class="info-row">
            <span class="label">Email:</span>
            <span class="value">{{ user.email }}</span>
          </div>
          <div class="info-row">
            <span class="label">Имя:</span>
            <span class="value">{{ user.first_name }}</span>
          </div>
          <div class="info-row">
            <span class="label">Фамилия:</span>
            <span class="value">{{ user.last_name }}</span>
          </div>
        </div>

        <button @click="editProfile" class="btn btn-primary">
          Редактировать профиль
        </button>
      </div>

      <!-- Правая колонка - Действия -->
      <div class="profile-actions">
        <div v-if="user.role === 'developer'" class="action-card developer-only">
          <h3>Мое ПО</h3>
          <p>Управляйте своим программным обеспечением</p>
          <button @click="goToDeveloperSoftware" class="btn btn-secondary">
            Перейти
          </button>
        </div>

        <div class="action-card logout-card">
          <h3>Выход</h3>
          <p>Выйти из аккаунта</p>
          <button @click="logout" class="btn btn-logout">
            Выйти
          </button>
        </div>
      </div>
    </div>

    <!-- Модальное окно редактирования -->
    <div v-if="showEditModal" class="modal-overlay" @click.self="closeEditModal">
      <div class="modal-content">
        <div class="modal-header">
          <h3>Редактировать профиль</h3>
          <button @click="closeEditModal" class="btn-close">✕</button>
        </div>

        <form @submit.prevent="saveProfile" class="edit-form">
          <div class="form-group">
            <label for="first_name">Имя:</label>
            <input 
              v-model="editForm.first_name" 
              id="first_name" 
              type="text" 
              required
            />
          </div>

          <div class="form-group">
            <label for="last_name">Фамилия:</label>
            <input 
              v-model="editForm.last_name" 
              id="last_name" 
              type="text" 
              required
            />
          </div>

          <div class="form-group">
            <label for="email">Email:</label>
            <input 
              v-model="editForm.email" 
              id="email" 
              type="email" 
            />
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-primary">
              Сохранить
            </button>
            <button type="button" class="btn btn-secondary" @click="closeEditModal">
              Отмена
            </button>
          </div>

          <div v-if="editError" class="alert alert-error">
            {{ editError }}
          </div>
          <div v-if="editSuccess" class="alert alert-success">
            {{ editSuccess }}
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import axios from '@/axios'

export default {
  name: 'ProfilePage',
  data() {
    return {
      user: null,
      loading: true,
      error: '',
      showEditModal: false,
      editForm: {
        first_name: '',
        last_name: '',
        email: ''
      },
      editError: '',
      editSuccess: ''
    }
  },
  mounted() {
    this.fetchProfile()
  },
  methods: {
    async fetchProfile() {
      this.loading = true
      this.error = ''

      try {
        const response = await axios.get('/user')
        this.user = response.data

        const storedUser = JSON.parse(localStorage.getItem('user') || '{}')
        if (!this.user.created_at && storedUser.created_at) {
          this.user.created_at = storedUser.created_at
        }
      } catch (err) {
        this.error = err.response?.data?.detail || 'Ошибка при загрузке профиля'
      } finally {
        this.loading = false
      }
    },
    getInitials() {
      if (!this.user) return '?'
      return `${this.user.first_name[0]}${this.user.last_name[0]}`.toUpperCase()
    },
    getRoleLabel(role) {
      const roles = {
        developer: '👨‍💻 Разработчик',
        manager: '👨‍💼 Менеджер'
      }
      return roles[role] || role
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
    editProfile() {
      this.editForm = {
        first_name: this.user.first_name,
        last_name: this.user.last_name,
        email: this.user.email
      }
      this.editError = ''
      this.editSuccess = ''
      this.showEditModal = true
    },
    async saveProfile() {
      this.editError = ''
      this.editSuccess = ''

      try {
        await axios.put('/user', {
          first_name: this.editForm.first_name,
          last_name: this.editForm.last_name,
          email: this.editForm.email
        })

        this.user.first_name = this.editForm.first_name
        this.user.last_name = this.editForm.last_name
        this.user.email = this.editForm.email

        const storedUser = JSON.parse(localStorage.getItem('user') || '{}')
        storedUser.first_name = this.editForm.first_name
        storedUser.last_name = this.editForm.last_name
        storedUser.email = this.editForm.email
        localStorage.setItem('user', JSON.stringify(storedUser))

        this.editSuccess = 'Профиль успешно обновлён!'
        setTimeout(() => {
          this.showEditModal = false
        }, 1500)
      } catch (err) {
        this.editError = err.response?.data?.detail || 'Ошибка при обновлении профиля'
      }
    },
    closeEditModal() {
      this.showEditModal = false
    },
    goToPurchases() {
      alert('Страница покупок в разработке')
    },
    goToPaymentMethods() {
      alert('Страница способов оплаты в разработке')
    },
    goToDeveloperSoftware() {
      this.$router.push('/developer-software')
    },
    goToSecurity() {
      alert('Страница безопасности в разработке')
    },
    goToSettings() {
      alert('Страница настроек в разработке')
    },
    logout() {
      if (confirm('Вы уверены? Вы выйдете из аккаунта.')) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        this.$router.push('/login')
      }
    }
  }
}
</script>