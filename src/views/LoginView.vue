<script setup>
import { ref } from "vue";
import { useRouter, RouterLink } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

const authStore = useAuthStore();
const router = useRouter();

const email = ref("");
const motDePasse = ref("");
const erreur = ref("");
const chargement = ref(false);

const soumettre = async () => {
  erreur.value = "";
  if (!email.value.includes("@") || !motDePasse.value) {
    erreur.value = "Veuillez saisir un email valide et un mot de passe.";
    return;
  }

  chargement.value = true;
  try {
    await authStore.login({ email: email.value, mot_de_passe: motDePasse.value });
    router.push("/magasins");
  } catch (err) {
    erreur.value = err.response?.data?.message || "Erreur lors de la connexion.";
  } finally {
    chargement.value = false;
  }
};
</script>

<template>
  <div class="row justify-content-center">
    <div class="col-md-5">
      <div class="card shadow-sm">
        <div class="card-body p-4">
          <h3 class="card-title text-center mb-4">Connexion</h3>

          <div v-if="erreur" class="alert alert-danger">{{ erreur }}</div>

          <form @submit.prevent="soumettre" novalidate>
            <div class="mb-3">
              <label class="form-label">Adresse email</label>
              <input v-model.trim="email" type="email" class="form-control" required />
            </div>

            <div class="mb-3">
              <label class="form-label">Mot de passe</label>
              <input v-model="motDePasse" type="password" class="form-control" required />
            </div>

            <button type="submit" class="btn btn-primary w-100" :disabled="chargement">
              {{ chargement ? "Connexion..." : "Se connecter" }}
            </button>
          </form>

          <p class="text-center mt-3 mb-0 small">
            Pas encore de compte ? <RouterLink to="/register">S'inscrire</RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>