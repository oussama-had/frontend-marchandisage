<script setup>
import { ref, onMounted } from "vue";
import { useRouter, RouterLink } from "vue-router";
import { useAuthStore } from "@/stores/authStore";
import roleService from "@/services/roleService";

const authStore = useAuthStore();
const router = useRouter();

const roles = ref([]);
const form = ref({
  nom: "",
  email: "",
  mot_de_passe: "",
  role_id: "",
});
const erreurs = ref([]);
const succes = ref("");

onMounted(async () => {
  try {
    const res = await roleService.getAll();
    roles.value = res.data.data;
    if (roles.value.length > 0) {
      form.value.role_id = roles.value[0].id;
    }
  } catch (err) {
    console.error(err);
  }
});

const validerFormulaire = () => {
  const liste = [];
  if (!form.value.nom.trim()) liste.push("Le nom est obligatoire.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) liste.push("Format d'email invalide.");
  if (form.value.mot_de_passe.length < 6) liste.push("Le mot de passe doit contenir au moins 6 caractères.");
  if (!form.value.role_id) liste.push("Veuillez sélectionner un rôle.");
  erreurs.value = liste;
  return liste.length === 0;
};

const soumettre = async () => {
  succes.value = "";
  if (!validerFormulaire()) return;

  try {
    await authStore.register({
      ...form.value,
      role_id: Number(form.value.role_id),
    });
    succes.value = "Compte créé avec succès ! Redirection vers la connexion...";
    setTimeout(() => router.push("/login"), 1500);
  } catch (err) {
    if (err.response?.data?.erreurs) {
      erreurs.value = err.response.data.erreurs.map((e) => e.msg);
    } else {
      erreurs.value = [err.response?.data?.message || "Erreur lors de l'inscription."];
    }
  }
};
</script>

<template>
  <div class="row justify-content-center">
    <div class="col-md-6">
      <div class="card shadow-sm">
        <div class="card-body p-4">
          <h3 class="card-title text-center mb-4">Inscription</h3>

          <div v-if="erreurs.length" class="alert alert-danger">
            <ul class="mb-0">
              <li v-for="(err, idx) in erreurs" :key="idx">{{ err }}</li>
            </ul>
          </div>
          <div v-if="succes" class="alert alert-success">{{ succes }}</div>

          <form @submit.prevent="soumettre" novalidate>
            <div class="mb-3">
              <label class="form-label">Nom complet</label>
              <input v-model.trim="form.nom" type="text" class="form-control" required />
            </div>

            <div class="mb-3">
              <label class="form-label">Email</label>
              <input v-model.trim="form.email" type="email" class="form-control" required />
            </div>

            <div class="mb-3">
              <label class="form-label">Mot de passe (min. 6 caractères)</label>
              <input v-model="form.mot_de_passe" type="password" class="form-control" required />
            </div>

            <div class="mb-3">
              <label class="form-label">Rôle</label>
              <select v-model="form.role_id" class="form-select" required>
                <option disabled value="">-- Choisir un rôle --</option>
                <option v-for="role in roles" :key="role.id" :value="role.id">
                  {{ role.nom }}
                </option>
              </select>
            </div>

            <button type="submit" class="btn btn-primary w-100">S'inscrire</button>
          </form>

          <p class="text-center mt-3 mb-0 small">
            Déjà inscrit ? <RouterLink to="/login">Se connecter</RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>