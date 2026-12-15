<script setup>
import { RouterLink } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

const authStore = useAuthStore();
</script>

<template>
  <div>
    <!-- Bannière Hero -->
    <div class="p-5 mb-4 bg-white rounded-3 shadow-sm border">
      <div class="row align-items-center">
        <div class="col-lg-8">
          <h1 class="display-5 fw-bold text-primary">Gestion du Marchandisage en Magasin</h1>
          <p class="lead text-muted">
            Organisez vos magasins, planifiez la disposition des murs d'exposition, suivez vos produits
            avec code UPC et gérez votre matériel de présentation en temps réel.
          </p>
          <div class="d-flex flex-wrap gap-2 mt-3">
            <template v-if="!authStore.isAuthenticated">
              <RouterLink to="/login" class="btn btn-primary btn-lg">Se connecter</RouterLink>
              <RouterLink to="/register" class="btn btn-outline-secondary btn-lg">Créer un compte</RouterLink>
            </template>
            <template v-else>
              <RouterLink to="/magasins" class="btn btn-primary btn-lg">Accéder aux Magasins</RouterLink>
              <RouterLink to="/produits" class="btn btn-outline-primary btn-lg">Voir les Produits</RouterLink>
            </template>
          </div>
        </div>
        <div class="col-lg-4 text-center mt-4 mt-lg-0">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80"
            alt="Espace magasin"
            class="img-fluid rounded shadow-sm"
          />
        </div>
      </div>
    </div>

    <!-- Cartes de présentation -->
    <div class="row g-4">
      <div class="col-md-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body">
            <h5 class="card-title text-primary"><i class="bi bi-building me-2"></i>Magasins & Murs</h5>
            <p class="card-text text-muted">
              Structurez chaque point de vente par murs d'exposition avec suivi photographique des installations.
            </p>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body">
            <h5 class="card-title text-success"><i class="bi bi-upc-scan me-2"></i>Catalogue Produits</h5>
            <p class="card-text text-muted">
              Associez chaque produit et son code-barres UPC (12 caractères) à son mur d'affichage dédié.
            </p>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body">
            <h5 class="card-title text-warning"><i class="bi bi-tools me-2"></i>Inventaire Matériel</h5>
            <p class="card-text text-muted">
              Contrôlez les quantités de présentoirs, crochets et supports installés sur chaque mur.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
