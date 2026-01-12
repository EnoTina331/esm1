<template>
  <nav class="navbar navbar-expand-lg fixed-top">
    <div class="container-fluid">
      <RouterLink to="/" class="navbar-brand">E-Soft Market</RouterLink>
      <div class="collapse navbar-collapse" :class="{ show: menuOpen }" id="navbarContent">
        <!-- Центральные ссылки -->
        <ul class="navbar-nav mx-auto">
          <li class="nav-item">
            <RouterLink to="/catalog" class="nav-link" @click="closeMenu">
              Каталог
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/ai-search" class="nav-link" @click="closeMenu">
              Поиск с AI
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/privacy" class="nav-link" @click="closeMenu">
              Политика конфиденциальности
            </RouterLink>
          </li>
          <li class="nav-item" v-if="user && ['DEVELOPER', 'SUPERUSER'].includes(user.role.name)">
            <RouterLink to="/developer-software" class="nav-link" @click="closeMenu">
              Моё ПО
            </RouterLink>
          </li>
        </ul>

        <!-- Правые ссылки (не авторизован) -->
        <ul class="navbar-nav ms-auto" v-if="!user">
          <li class="nav-item">
            <RouterLink to="/login" class="btn btn-outline-primary" @click="closeMenu">
              Войти
            </RouterLink>
          </li>
          <li class="nav-item ms-2">
            <RouterLink to="/register" class="btn btn-primary" @click="closeMenu">
              Регистрация
            </RouterLink>
          </li>
        </ul>

        <!-- Правые ссылки (авторизован) -->
        <ul class="navbar-nav ms-auto" v-if="user">
          <li class="nav-item" v-if="user.role.name === 'SUPERUSER'">
            <RouterLink 
              to="/admin-panel" 
              class="nav-link"
              @click="closeMenu"
            >
              Админ Панель
            </RouterLink>
          </li>
          <li class="nav-item" v-if="user && ['developer', 'SUPERUSER'].includes(user.role.name)">
            <RouterLink 
              to="/add-software" 
              class="nav-link"
              @click="closeMenu"
            >
            <i class="fa-solid fa-plus"></i>
              Добавить ПО
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink 
              to="/cart" 
              class="nav-link"
              @click="closeMenu"
            >
            <i class="fa-solid fa-shopping-cart"></i>
              Корзина
            </RouterLink>
          </li>

          <li class="nav-item dropdown ms-2">
            <a 
              class="nav-link dropdown-toggle d-flex align-items-center gap-2"
              href="#"
              @click.prevent="toggleDropdown"
              :class="{ show: dropdownOpen }"
              role="button"
              aria-expanded="false"
            >
              <div class="user-avatar">
                {{ getUserInitials }}
              </div>
              <span class="user-name">{{ user.first_name || 'Профиль' }}</span>
            </a>

            <div 
              class="dropdown-menu dropdown-menu-end"
              :class="{ show: dropdownOpen }"
              aria-labelledby="userDropdown"
            >
              <div class="dropdown-header">
                <div class="dropdown-user-info">
                  <div class="dropdown-user-avatar">{{ getUserInitials }}</div>
                  <div>
                    <div class="dropdown-user-name">
                      {{ user.first_name }} {{ user.last_name }}
                    </div>
                    <div class="dropdown-user-role">{{ getRoleLabel }}</div>
                  </div>
                </div>
              </div>
              <div class="dropdown-divider"></div>

              <RouterLink 
                to="/profile" 
                class="dropdown-item"
                @click="closeDropdown"
              >
                <i class="fa-solid fa-user-gear"></i>
                ЛК
              </RouterLink>

              <RouterLink 
                v-if="user.role.name === 'DEVELOPER'" 
                to="/developer-software" 
                class="dropdown-item"
                @click="closeDropdown"
              >
                <i class="fa-solid fa-chart-pie"></i>
                Мои приложения
              </RouterLink>

              <div class="dropdown-divider"></div>

              <a 
                href="javascript:void(0)" 
                @click="handleLogout" 
                class="dropdown-item dropdown-item-danger"
              >
                <i class="fa-solid fa-sign-out-alt"></i>
                Выйти
              </a>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "App_Navigation",
  data() {
    return {
      menuOpen: false,
      dropdownOpen: false
    };
  },
  computed: {
    ...mapGetters(["user"]),
    getRoleLabel() {
      if (!this.user) return "";
      const roles = {
        superuser: "Администратор",
        developer: "Разработчик",
        manager: "Менеджер",
        user: "Пользователь"
      };
      return roles[this.user.role.name] || "Пользователь";
    }
  },
  methods: {
    toggleMenu() {
      this.menuOpen = !this.menuOpen;
    },
    closeMenu() {
      this.menuOpen = false;
    },
    toggleDropdown() {
      this.dropdownOpen = !this.dropdownOpen;
    },
    closeDropdown() {
      this.dropdownOpen = false;
    },
    handleLogout() {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      this.$store.dispatch("user", null);
      this.closeDropdown();
      this.closeMenu();
      this.$router.push("/");
    }
  },
  watch: {
    $route() {
      this.closeMenu();
      this.closeDropdown();
    }
  }
};
</script>
