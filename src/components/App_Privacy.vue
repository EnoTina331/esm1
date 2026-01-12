<template>
  <div class="privacy-container">
    <h1>Политика конфиденциальности</h1>
    <p class="privacy-subtitle">Защита Ваших личных данных - наш приоритет</p>
  </div>
      <div class="privacy-content">
        <section class="privacy-section">
          <h2>1. Введение</h2>
          <p>
            Мы уважаем Вашу приватность и стремимся защитить ваши персональные данные.
            Эта политика объясняет, как мы собираем, используем и защищаем информацию о Вас.
          </p>
        </section>

        <section class="privacy-section">
          <h2>2. Какие данные мы собираем</h2>
          <ul class="privacy-list">
            <li>Имя и фамилия</li>
            <li>Email адрес</li>
            <li>Пароль</li>
            <li>Дата регистрации</li>
          </ul>
        </section>

        <section class="privacy-section">
          <h2>3. Как мы используем данные</h2>
          <p>Ваши данные используются для:</p>
          <ul class="privacy-list">
            <li>Создания и управления вашим аккаунтом</li>
            <li>Предоставления услуг</li>
            <li>Связи с вами по важным вопросам</li>
          </ul>
        </section>

        <section class="privacy-section">
          <h2>4. Ваши права</h2>
          <p>Вы можете:</p>
          <ul class="privacy-list">
            <li>Запросить доступ к своим данным</li>
            <li>Исправить неверную информацию</li>
          </ul>
        </section>

        <section class="privacy-section">
          <h2>5. Контакты</h2>
          <p>Если у вас есть вопросы о политике конфиденциальности, свяжитесь с нами:</p>
          <p class="contact-email">
            Email: <a href="mailto:superuser@esm.com">superuser@esm.com</a>
          </p>
        </section>
      </div>

      <RouterLink to="/" class="back-link">
        <i class="fa-solid fa-arrow-left"></i>
        Вернуться на главную
      </RouterLink>
</template>

<script>
import '@/assets/styles/main.css';

export default {
  name: "App_Privacy"
}
</script>

<style></style>
