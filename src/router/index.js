import { createWebHistory, createRouter } from "vue-router";
import App_Home from "../components/App_Home.vue";
import App_Login from "../components/App_Login.vue";
import App_Register from "../components/App_Register.vue";
import App_Privacy from "@/components/App_Privacy.vue";

import AddSoftware from '@/components/AddSoftware.vue'
import DeveloperSoftware from '@/components/DeveloperSoftware.vue'
import EditSoftware from '@/components/EditSoftware.vue'

import CartPage from '@/components/CartPage.vue'
import CatalogPage from '@/components/CatalogPage.vue'
import ProfilePage from '@/components/ProfilePage.vue'
import SoftwareDetail from '@/components/SoftwareDetail.vue'
import AISearch from '@/components/AISearch.vue'

import AdminPanel from '@/components/AdminPanel.vue'

const routes = [
  { path: "/", name: "App_Home", component: App_Home },
  { path: "/login", name: "App_Login", component: App_Login },
  { path: "/register", name: "App_Register", component: App_Register },
  { path: "/privacy", name: "App_Privacy", component: App_Privacy },
  
  { path: "/cart", name: "CartPage", component: CartPage },
  { path: "/catalog", name: "CatalogPage", component: CatalogPage },
  { path: "/profile", name: "ProfilePage", component: ProfilePage },
  { path: "/software/:id", name: "SoftwareDetail", component: SoftwareDetail },
  { path: '/ai-search', name: 'AISearch', component: AISearch},

  {path: '/add-software', name: 'AddSoftware', component: AddSoftware, meta: { requiresAuth: true, roles: ['DEVELOPER', 'SUPERUSER'] } },
  {path: '/developer-software', name: 'DeveloperSoftware', component: DeveloperSoftware, meta: { requiresAuth: true, roles: ['DEVELOPER', 'SUPERUSER'] } },
  {path: '/edit-software/:id', name: 'EditSoftware', component: EditSoftware, meta: { requiresAuth: true, roles: ['DEVELOPER', 'SUPERUSER'] } },

  { path: '/admin-panel', name: 'AdminPanel', component: AdminPanel, meta: { requiresAuth: true, requiresRole: 'SUPERUSER' } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  if (to.meta.requiresAuth) {
    if (!token) {
      next('/login')
      return
    }

    if (to.meta.requiresRole) {
      const userRoleName = user.role?.name
      if (userRoleName !== to.meta.requiresRole) {
        alert('У вас нет доступа к этой странице')
        next('/')
        return
      }
    }
  }

  next()
})

export default router;
