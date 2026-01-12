<template>
  <div id="app">
    <App_Navigation />

    <div class="auth-wrapper">
      <div class="auth-inner">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script>
import App_Navigation from "./components/App_Navigation.vue";
import '@/assets/styles/main.css';
import axios from "./axios";

export default {
  name: "App",
  components: {
    App_Navigation,
  },
  async created() {
    const token = localStorage.getItem("token")
    
    if (!token) {
      this.$store.dispatch("user", null)
      return
    }

    try {
      const response = await axios.get("/user")
      localStorage.setItem("user", JSON.stringify(response.data))
      this.$store.dispatch("user", response.data)
    } catch (error) {
      console.log('Пользователь не авторизован')
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      this.$store.dispatch("user", null)
    }
  },
};
</script>
