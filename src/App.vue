<script setup>
import { RouterView } from "vue-router";
import Navbar from "@/components/Navbar.vue";
</script>

<template>
  <div class="min-vh-100 d-flex flex-column bg-light">
    <Navbar />
    <main class="container py-4 flex-grow-1">
      <RouterView />
    </main>
    <footer class="bg-dark text-white text-center py-3 mt-auto">
      <small>Projet Web Marchandisage — Vue.js 3 & Express/Sequelize</small>
    </footer>
  </div>
</template>