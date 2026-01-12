<template>
  <h1>Админ-панель</h1>

  <div v-if="loading" class="loading">Загрузка...</div>

  <div v-else class="admin-layout">
    <!-- Статистика -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-info">
          <p class="stat-label">Пользователей</p>
          <p class="stat-value">{{ stats.total_users }}</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-info">
          <p class="stat-label">ПО в каталоге</p>
          <p class="stat-value">{{ stats.total_software }}</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-info">
          <p class="stat-label">Разработчиков</p>
          <p class="stat-value">{{ stats.total_developers }}</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-info">
          <p class="stat-label">Одобренного ПО</p>
          <p class="stat-value">{{ stats.approved_software }}</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-info">
          <p class="stat-label">На модерации</p>
          <p class="stat-value">{{ stats.pending_moderation }}</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-info">
          <p class="stat-label">Отклоненного ПО</p>
          <p class="stat-value">{{ stats.rejected_software }}</p>
        </div>
      </div>
    </div>

    <div class="tabs">
      <button style="margin-right: 10px"
        v-for="tab in tabs" 
        :key="tab.id"
        @click="activeTab = tab.id"
        :class="['tab-button', { active: activeTab === tab.id }]"
      >
        {{ tab.name }}
      </button>
    </div>

    <!-- Пользователи -->
    <div v-if="activeTab === 'users'" class="tab-content">
      <div class="section-header">
        <h2>Управление пользователями</h2>
        <input 
          v-model="userSearch"
          type="text"
          placeholder="Поиск по имени или email..."
          class="search-input"
        />
      </div>

      <div class="table-wrapper">
        <table class="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Имя</th>
              <th>E-mail</th>
              <th>Роль</th>
              <th>Статус</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in filteredUsers" :key="user.id">
              <td>{{ user.id }}</td>
              <td>{{ user.first_name }} {{ user.last_name }}</td>
              <td>{{ user.email }}</td>
              <td>
                <span :class="['role-badge', user.role.name]">
                  {{ user.role.name }}
                </span>
              </td>
              <td>
                <span :class="['status-badge', user.is_active ? 'inactive' : 'active']">
                  {{ user.is_active ? 'Заблокирован' : 'Активен' }}
                </span>
              </td>
              <td>
                <button @click="editUser(user)" class="btn-small btn-edit">✏️</button>
                <button @click="deleteUser(user.id)" class="btn-small btn-delete">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ПО -->
    <div v-if="activeTab === 'software'" class="tab-content">
      <div class="section-header">
        <h2>Управление ПО</h2>
        <input 
          v-model="softwareSearch"
          type="text"
          placeholder="Поиск по названию..."
          class="search-input"
        />
      </div>

      <div class="table-wrapper">
        <table class="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Название</th>
              <th>Разработчик</th>
              <th>Категория</th>
              <th>Цена</th>
              <th>Статус</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="software in filteredSoftware" :key="software.id">
              <td>{{ software.id }}</td>
              <td>{{ software.name }}</td>
              <td>{{ software.developer_id }}</td>
              <td>{{ software.category }}</td>
              <td>{{ software.price }} ₽</td>
              <td>
                <span :class="['status-badge', software.is_active ? 'active' : 'inactive']">
                  {{ software.is_active ? 'Активно' : 'Архив' }}
                </span>
              </td>
              <td>
                <button @click="deleteSoftware(software.id)" class="btn-small btn-delete">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Модерация -->
    <div v-if="activeTab === 'moderation'" class="tab-content">
      <div class="section-header">
        <h2>Модерация ПО</h2>
      </div>

      <div class="table-wrapper" v-if="pendingModeration.length">
        <table class="admin-table">
          <thead>
            <tr>
              <th>ID модерации</th>
              <th>ID ПО</th>
              <th>Название</th>
              <th>Разработчик</th>
              <th>Категория</th>
              <th>Цена</th>
              <th>Создано</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in pendingModeration" :key="item.id">
              <td>{{ item.id }}</td>
              <td>{{ item.software.id }}</td>
              <td>{{ item.software.name }}</td>
              <td>{{ item.software.developer_id }}</td>
              <td>{{ item.software.category }}</td>
              <td>{{ item.software.price }} ₽</td>
              <td>{{ formatDate(item.created_at) }}</td>
              <td>
                <button @click="approveSoftware(item.id)" class="btn-small btn-edit">Одобрить</button>
                <button @click="rejectSoftware(item.id)" class="btn-small btn-delete">Отклонить</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p v-else class="text-muted">Нет ПО, ожидающего модерации.</p>
    </div>
  </div>

  <!-- Модальное окно редактирования пользователя -->
  <div v-if="showUserModal" class="modal-overlay" @click.self="closeUserModal">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Редактировать пользователя</h3>
        <button @click="closeUserModal" class="btn-close">✕</button>
      </div>

      <form @submit.prevent="saveUser" class="modal-form">
        <div class="form-group">
          <label>Имя</label>
          <input v-model="editingUser.first_name" type="text" required />
        </div>

        <div class="form-group">
          <label>Фамилия</label>
          <input v-model="editingUser.last_name" type="text" required />
        </div>

        <div class="form-group">
          <label>Email</label>
          <input v-model="editingUser.email" type="email" required />
        </div>

        <div class="form-group">
          <label>Роль</label>
          <select v-model="editingUser.role.name" required>
            <option value="manager">manager</option>
            <option value="developer">developer</option>
            <option value="superuser">superuser</option>
          </select>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Сохранить</button>
          <button type="button" class="btn btn-secondary" @click="closeUserModal">Отмена</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import axios from '@/axios'
import '@/assets/styles/main.css'

export default {
  name: 'AdminPanel',
  data() {
    return {
      loading: false,
      error: '',
      activeTab: 'users',

      stats: {
        total_users: 0,
        total_software: 0,
        total_developers: 0,
        approved_software: 0,
        pending_moderation: 0,
        rejected_software: 0
      },

      users: [],
      software: [],
      moderation: [],       // заявки на модерацию
      userSearch: '',
      softwareSearch: '',

      showUserModal: false,
      editingUser: {
        id: null,
        first_name: '',
        last_name: '',
        email: '',
        role: 'user'
      },

      settings: {
        site_name: 'E-Soft Market',
        support_email: 'support@esoft.market',
        max_file_size: 100
      },

      tabs: [
        { id: 'users', name: 'Пользователи' },
        { id: 'software', name: 'ПО' },
        { id: 'moderation', name: 'Модерация' }
      ]
    }
  },

  computed: {
    filteredUsers() {
      if (!this.userSearch) return this.users
      return this.users.filter(user =>
        user.first_name.toLowerCase().includes(this.userSearch.toLowerCase()) ||
        user.last_name.toLowerCase().includes(this.userSearch.toLowerCase()) ||
        user.email.toLowerCase().includes(this.userSearch.toLowerCase())
      )
    },

    filteredSoftware() {
      if (!this.softwareSearch) return this.software
      return this.software.filter(soft =>
        soft.name.toLowerCase().includes(this.softwareSearch.toLowerCase())
      )
    },

    pendingModeration() {
    return this.moderation.filter(m => m.status === 'pending')
  }
  },

  mounted() {
    this.checkAdminAccess()
    this.loadData()
  },

  methods: {
    checkAdminAccess() {
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      console.log('Current user:', user)

      if (user.role.name !== 'SUPERUSER') {
        alert('Доступ запрещен. Требуется роль superuser')
        this.$router.push('/')
      }
    },

    async loadData() {
      this.loading = true
      this.error = ''

      try {
        const token = localStorage.getItem('token')
        const headers = {
          Authorization: `Bearer ${token}`
        }

        const statsRes = await axios.get('/admin/stats', { headers })
        this.stats = statsRes.data

        const usersRes = await axios.get('/admin/users', { headers })
        this.users = usersRes.data.users || []

        const softwareRes = await axios.get('/admin/software', { headers })
        this.software = softwareRes.data.software || []

        const moderationRes = await axios.get('/admin/moderation', { headers })
        const raw = moderationRes.data
        if (Array.isArray(raw)) {
          this.moderation = raw
        } else if (Array.isArray(raw.moderation)) {
          this.moderation = raw.moderation
        } else {
          this.moderation = []
        }
      } catch (err) {
        console.error('Load data error:', err)
        this.error = err.response?.data?.detail || 'Ошибка при загрузке данных'
      } finally {
        this.loading = false
      }
    },

    async loadStats() {
      try {
        const response = await axios.get('/admin/stats')
        this.stats = response.data
      } catch (err) {
        console.error('Ошибка загрузки статистики:', err)
      }
    },

    async loadUsers() {
      try {
        const response = await axios.get('/admin/users')
        this.users = response.data
      } catch (err) {
        console.error('Ошибка загрузки пользователей:', err)
      }
    },

    async loadModeration() {
      try {
        const response = await axios.get('/admin/moderation')
        this.pendingModeration = response.data
      } catch (err) {
        console.error('Ошибка загрузки модерации:', err)
      }
    },

    formatDate(dateStr) {
      if (!dateStr) return ''
      return new Date(dateStr).toLocaleString()
    },

    // Пользователи
    editUser(user) {
      this.editingUser = { ...user }
      this.showUserModal = true
    },

    async saveUser() {
      try {
        const token = localStorage.getItem('token')
        await axios.put(`/admin/users/${this.editingUser.id}`, this.editingUser, {
          headers: { Authorization: `Bearer ${token}` }
        })
        this.loadData()
        this.closeUserModal()
      } catch (err) {
        console.error('Save user error:', err)
        alert('Ошибка при сохранении пользователя')
      }
    },

    async deleteUser(userId) {
      if (!confirm('Вы уверены?')) return

      try {
        const token = localStorage.getItem('token')
        await axios.delete(`/admin/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        this.loadData()
      } catch (err) {
        console.error('Delete user error:', err)
        alert('Ошибка при удалении пользователя')
      }
    },

    closeUserModal() {
      this.showUserModal = false
    },

    // ПО
    editSoftware(software) {
      this.$router.push(`/edit-software/${software.id}`)
    },

    async deleteSoftware(softwareId) {
      if (!confirm('Вы уверены?')) return

      try {
        const token = localStorage.getItem('token')
        await axios.delete(`/software/${softwareId}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        this.loadData()
      } catch (err) {
        console.error('Delete software error:', err)
        alert('Ошибка при удалении ПО')
      }
    },

    // Модерация ПО
    async approveSoftware(moderationId) {
      try {
        const token = localStorage.getItem('token')
        await axios.post(
          `/admin/moderation/${moderationId}/approve`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        )
        this.loadData()
      } catch (err) {
        console.error('Approve software error:', err)
        alert(err.response?.data?.detail || 'Ошибка при одобрении ПО')
      }
    },



    async rejectSoftware(moderationId) {
      try {
        const token = localStorage.getItem('token')
        await axios.post(
          `/admin/moderation/${moderationId}/reject`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        )
        this.loadData()
      } catch (err) {
        console.error('Reject software error:', err)
        alert(err.response?.data?.detail || 'Ошибка при отклонении ПО')
      }
    },
  }
}
</script>
