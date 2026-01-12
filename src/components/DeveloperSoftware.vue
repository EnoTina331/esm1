<template>
  <div class="developer-container">
    <div class="developer-header">
      <div class="header-content">
        <h1>Моё программное обеспечение</h1>
        <p class="header-subtitle">Управляйте вашими приложениями</p>
      </div>
      <button class="btn-add-software" @click="goToAdd">
        <i class="fa-solid fa-plus"></i>
        Добавить ПО
      </button>
    </div>

    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <p>Загрузка ваших приложений...</p>
    </div>

    <div v-else-if="error" class="alert-error">
      <i class="fa-solid fa-circle-exclamation"></i>
      {{ error }}
    </div>

    <div v-else-if="softwareList.length === 0" class="empty-state">
      <div class="empty-icon">
        <i class="fa-solid fa-inbox"></i>
      </div>
      <h2>Нет добавленного ПО</h2>
      <p>Добавьте первое приложение для начала продаж</p>
      <button class="btn-add-software" @click="goToAdd">
        <i class="fa-solid fa-plus"></i>
        Добавить первое ПО
      </button>
    </div>

    <div v-else class="software-grid">
      <div v-for="software in softwareList" :key="software.id" class="software-card">
        <div class="card-status" :class="{ active: software.is_active, inactive: !software.is_active }">
          <span class="status-badge">{{ software.is_active ? 'Активно' : 'На модерации' }}</span>
        </div>

        <div class="card-content">
          <div class="card-header">
            <h3 class="software-name">{{ software.name }}</h3>
          </div>

          <div class="card-body">
            <div class="info-row">
              <span class="info-label">Категория:</span>
              <span class="info-value">{{ software.category }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Версия:</span>
              <span class="info-value">{{ software.version }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Цена:</span>
              <span class="info-value price">{{ software.price }} ₽/мес</span>
            </div>

            <div class="description-section">
              <p class="description">{{ software.description ? software.description.substring(0, 120) : 'Нет описания' }}{{ software.description && software.description.length > 120 ? '...' : '' }}</p>
            </div>
          </div>

          <div class="card-footer">
            <button class="btn-edit" @click="goToEdit(software.id)">
              Редактировать
            </button>
            <a class="btn-delete" @click="deleteSoftware(software.id)">
              Удалить
            </a>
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
  name: 'DeveloperSoftware',
  data() {
    return {
      softwareList: [],
      loading: true,
      error: ''
    }
  },
  mounted() {
    this.fetchSoftware()
  },
  methods: {
    async fetchSoftware() {
      this.loading = true
      this.error = ''

      try {
        const response = await axios.get('/my-software')
        this.softwareList = response.data.software || []
      } catch (err) {
        this.error = err.response?.data?.detail || 'Ошибка при загрузке ПО'
      } finally {
        this.loading = false
      }
    },
    goToAdd() {
      this.$router.push('/add-software')
    },
    goToEdit(softwareId) {
      this.$router.push(`/edit-software/${softwareId}`)
    },
    async deleteSoftware(softwareId) {
      if (!confirm('Вы уверены, что хотите удалить это ПО?')) {
        return
      }

      try {
        await axios.delete(`/software/${softwareId}`)
        this.softwareList = this.softwareList.filter(s => s.id !== softwareId)
        alert('ПО успешно удалено')
      } catch (err) {
        alert(err.response?.data?.detail || 'Ошибка при удалении ПО')
      }
    }
  }
}
</script>
