import { createApp } from "vue";
import App from "../src/App.vue";
import router from "../src/router/index";
import store from "../src/store/index";
import "../src/axios";

createApp(App).use(store).use(router).mount("#app");
