<template>
  <div class="register-container">
    <div class="register-wrapper">
      <div class="register-card">
        <div class="register-header">
          <h1>Создать аккаунт</h1>
          <p>Присоединитесь к нашей платформе</p>
        </div>

        <form @submit.prevent="handleSubmit" class="register-form">
          <div v-if="error" class="alert-error">
            <i class="fa-solid fa-circle-exclamation"></i>
            {{ error }}
          </div>

          <div class="form-group">
            <label for="first_name">Имя</label>
            <input
              id="first_name"
              type="text"
              class="form-input"
              v-model="first_name"
              placeholder="Введите ваше имя"
              required
            />
          </div>

          <div class="form-group">
            <label for="last_name">Фамилия</label>
            <input
              id="last_name"
              type="text"
              class="form-input"
              v-model="last_name"
              placeholder="Введите вашу фамилию"
              required
            />
          </div>

          <div class="form-group">
            <label for="email">E-mail</label>
            <input
              id="email"
              type="email"
              class="form-input"
              v-model="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div class="form-group">
            <label for="role">Выберите роль</label>
            <select id="role" class="form-input" v-model="role" required>
              <option value="manager">Менеджер - Поиск и покупка ПО</option>
              <option value="developer">Разработчик - Загрузка и продажа ПО</option>
            </select>
          </div>

          <div class="form-group">
            <label for="password">Пароль</label>
            <input
              id="password"
              type="password"
              class="form-input"
              v-model="password"
              placeholder="Введите пароль"
              required
            />
          </div>

          <div class="form-group">
            <label for="password_confirm">Подтвердите пароль</label>
            <input
              id="password_confirm"
              type="password"
              class="form-input"
              v-model="password_confirm"
              placeholder="Повторите пароль"
              required
            />
          </div>

          <button 
            type="submit" 
            class="btn-submit" 
            :disabled="loading"
          >
            {{ loading ? 'Создание аккаунта...' : 'Создать аккаунт' }}
          </button>
        </form>

        <div class="register-footer">
          <p>Уже есть аккаунт? 
            <RouterLink to="/login" class="link-login">Войти здесь</RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "App_Register",
  data() {
    return {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      password_confirm: "",
      role: "manager",
      error: "",
      loading: false
    };
  },
  methods: {
    async handleSubmit() {
      if (this.password !== this.password_confirm) {
        this.error = "Пароли не совпадают";
        return;
      }

      this.error = "";
      this.loading = true;

      try {
        await axios.post("register", {
          first_name: this.first_name,
          last_name: this.last_name,
          email: this.email,
          password: this.password,
          password_confirm: this.password_confirm,
          role: this.role,
        });

        this.$router.push("/login");
      } catch (error) {
        this.error = error.response?.data?.detail || "Ошибка регистрации";
        console.error("Ошибка:", error);
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style></style>
