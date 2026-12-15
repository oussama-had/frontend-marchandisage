import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

import HomeView from "@/views/HomeView.vue";
import LoginView from "@/views/LoginView.vue";
import RegisterView from "@/views/RegisterView.vue";
import MagasinsView from "@/views/MagasinsView.vue";
import MursView from "@/views/MursView.vue";
import ProduitsView from "@/views/ProduitsView.vue";
import MaterielsView from "@/views/MaterielsView.vue";
import UtilisateursView from "@/views/UtilisateursView.vue";
import RolesView from "@/views/RolesView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "home", component: HomeView },
    { path: "/login", name: "login", component: LoginView, meta: { guestOnly: true } },
    { path: "/register", name: "register", component: RegisterView, meta: { guestOnly: true } },
    { path: "/magasins", name: "magasins", component: MagasinsView, meta: { requiresAuth: true } },
    { path: "/murs", name: "murs", component: MursView, meta: { requiresAuth: true } },
    { path: "/produits", name: "produits", component: ProduitsView, meta: { requiresAuth: true } },
    { path: "/materiels", name: "materiels", component: MaterielsView, meta: { requiresAuth: true } },
    {
      path: "/utilisateurs",
      name: "utilisateurs",
      component: UtilisateursView,
      meta: { requiresAuth: true, roles: ["Admin"] },
    },
    {
      path: "/roles",
      name: "roles",
      component: RolesView,
      meta: { requiresAuth: true, roles: ["Admin"] },
    },
  ],
});

// Garde de navigation globale (protection des routes et des rôles)
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next({ name: "login" });
  }

  if (to.meta.guestOnly && authStore.isAuthenticated) {
    return next({ name: "home" });
  }

  if (to.meta.roles && !to.meta.roles.includes(authStore.roleName)) {
    return next({ name: "home" });
  }

  next();
});

export default router;