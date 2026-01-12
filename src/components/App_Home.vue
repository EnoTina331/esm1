<template>
  <div class="home-container">
    <div class="home-wrapper">
      <div class="hero-section">
        <div class="hero-icon">
          <i class="fa-solid fa-code"></i>
        </div>

        <div class="hero-content">
          <h1 v-if="user" class="hero-title">
            Добро пожаловать, <span class="accent">{{ user.first_name }}</span>!
          </h1>
          <h1 v-else class="hero-title">
            Добро пожаловать на <span class="accent">E-Soft Market</span>!
          </h1>

          <div v-if="user" class="role-badges">
            <span v-if="user.role.name === 'SUPERUSER'" class="badge badge-superuser">
              SUPERUSER
            </span>
            <span v-if="user.role.name === 'DEVELOPER'" class="badge badge-developer">
              Разработчик
            </span>
            <span v-if="user.role.name === 'MANAGER'" class="badge badge-manager">
              Менеджер
            </span>
          </div>

          <p class="hero-subtitle">
            Маркетплейс программного обеспечения с умным ИИ-поиском
          </p>

          <div class="hero-buttons">
            <RouterLink
              v-if="!user"
              to="/login"
              class="btn btn-primary"
            >
              Войти
              <i class="fa-solid fa-arrow-right"></i>
            </RouterLink>

            <RouterLink
              v-if="user"
              to="/ai-search"
              class="btn btn-primary"
            >
              Поиск с ИИ
              <i class="fa-solid fa-arrow-right"></i>
            </RouterLink>

            <RouterLink
              v-if="user && ['SUPERUSER', 'SUPERUSER'].includes(user.role.name)"
              to="/add-software"
              class="btn btn-primary"
            >
              Добавить ПО
              <i class="fa-solid fa-arrow-right"></i>
            </RouterLink>
          </div>
        </div>
      </div>

      <div class="features-section">
        <h2 class="features-title">Почему выбирают нас?</h2>
        
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">
              <i class="fa-solid fa-robot"></i>
            </div>
            <h3>Умный ИИ-поиск</h3>
            <p>Искусственный интеллект поможет найти идеальное ПО</p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <i class="fa-solid fa-bolt"></i>
            </div>
            <h3>Оперативность</h3>
            <p>Быстрая работа сервиса</p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <i class="fa-solid fa-shield"></i>
            </div>
            <h3>Безопасность</h3>
            <p>Всё ПО проходит модерацию перед появлением на E-Soft Market</p>
          </div>
        </div>
      </div>

      <div v-if="!user" class="cta-section">
        <h2>Готовы начать?</h2>
        <p>Присоединяйтесь к тысячам пользователей, которые уже нашли идеальное ПО</p>
        <RouterLink to="/register" class="btn btn-primary btn-large">
          Зарегистрироваться бесплатно
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import '@/assets/styles/main.css';

export default {
  name: "App_Home",
  computed: {
    ...mapGetters(["user"]),
  },
};
</script>
