<template>
  <div class="register-container">
    <div class="register-wrapper">
      <div class="register-card">
        <div class="register-header">
          <h1>Войти</h1>
          <p>Введите свои данные для входа</p>
        </div>

        <form @submit.prevent="handleSubmit" class="register-form">
          <div v-if="error" class="alert-error">
            <i>⚠️</i>
            {{ error }}
          </div>

          <div class="form-group">
            <label for="email">Почта</label>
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

          <button class="btn-submit" :disabled="loading">
            {{ loading ? "Загрузка..." : "Войти" }}
          </button>

          <div class="register-footer">
            <p>
              Нет аккаунта?
              <RouterLink to="/register" class="link-login">
                Зарегистрироваться
              </RouterLink>
            </p>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "@/axios";

export default {
  name: "App_Login",
  data() {
    return {
      email: "",
      password: "",
      loading: false,
      error: "",
    };
  },
  methods: {
    async handleSubmit() {
      this.error = "";
      this.loading = true;

      try {
        const response = await axios.post("/login", {
          email: this.email,
          password: this.password,
        });

        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        this.$store.dispatch("user", response.data.user);
        this.$router.push("/");
      } catch (err) {
        this.error = err.response?.data?.detail || "Ошибка при входе";
        console.error("Login error:", err);
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>