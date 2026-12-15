<script setup>
import { RouterLink, useRouter } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

const authStore = useAuthStore();
const router = useRouter();

const handleLogout = () => {
  authStore.logout();
  router.push("/login");
};
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
    <div class="container">
      <RouterLink class="navbar-brand fw-bold" to="/">
        <i class="bi bi-shop me-2"></i>Marchandisage Pro
      </RouterLink>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
        aria-controls="mainNavbar"
        aria-expanded="false"
        aria-label="Menu"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="mainNavbar">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <RouterLink class="nav-link" active-class="active" to="/">Accueil</RouterLink>
          </li>

          <template v-if="authStore.isAuthenticated">
            <li class="nav-item">
              <RouterLink class="nav-link" active-class="active" to="/magasins">Magasins</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" active-class="active" to="/murs">Murs</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" active-class="active" to="/produits">Produits</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" active-class="active" to="/materiels">Matériels</RouterLink>
            </li>
            <li v-if="authStore.isAdmin" class="nav-item">
              <RouterLink class="nav-link" active-class="active" to="/utilisateurs">Utilisateurs</RouterLink>
            </li>
            <li v-if="authStore.isAdmin" class="nav-item">
              <RouterLink class="nav-link" active-class="active" to="/roles">Rôles</RouterLink>
            </li>
          </template>
        </ul>

        <div class="d-flex align-items-center gap-2">
          <template v-if="!authStore.isAuthenticated">
            <RouterLink class="btn btn-outline-light btn-sm" to="/login">Connexion</RouterLink>
            <RouterLink class="btn btn-primary btn-sm" to="/register">Inscription</RouterLink>
          </template>
          <template v-else>
            <span class="text-light small me-2">
              <i class="bi bi-person-circle me-1"></i>
              {{ authStore.user?.nom }}
              <span class="badge bg-info text-dark ms-1">{{ authStore.roleName }}</span>
            </span>
            <button @click="handleLogout" class="btn btn-danger btn-sm">
              <i class="bi bi-box-arrow-right me-1"></i>Déconnexion
            </button>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>