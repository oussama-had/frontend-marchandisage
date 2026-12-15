<script setup>
import { ref, onMounted } from "vue";
import { useAuthStore } from "@/stores/authStore";
import magasinService from "@/services/magasinService";
import Pagination from "@/components/Pagination.vue";

const authStore = useAuthStore();

const magasins = ref([]);
const currentPage = ref(1);
const totalPages = ref(1);

const form = ref({ nom: "", adresse: "" });
const editId = ref(null);
const message = ref("");
const erreur = ref("");

const chargerMagasins = async (page = 1) => {
  try {
    const res = await magasinService.getAll(page, 6);
    magasins.value = res.data.data;
    currentPage.value = res.data.currentPage;
    totalPages.value = res.data.totalPages;
  } catch (err) {
    erreur.value = err.response?.data?.message || "Impossible de charger les magasins.";
  }
};

const resetForm = () => {
  form.value = { nom: "", adresse: "" };
  editId.value = null;
  erreur.value = "";
};

const soumettre = async () => {
  erreur.value = "";
  message.value = "";

  if (!form.value.nom.trim() || !form.value.adresse.trim()) {
    erreur.value = "Le nom et l'adresse du magasin sont obligatoires.";
    return;
  }

  try {
    if (editId.value) {
      await magasinService.update(editId.value, form.value);
      message.value = "Magasin mis à jour avec succès.";
    } else {
      await magasinService.create(form.value);
      message.value = "Magasin ajouté avec succès.";
    }
    resetForm();
    chargerMagasins(currentPage.value);
  } catch (err) {
    erreur.value = err.response?.data?.erreurs?.[0]?.msg || err.response?.data?.message || "Erreur.";
  }
};

const preparerEdition = (magasin) => {
  editId.value = magasin.id;
  form.value = { nom: magasin.nom, adresse: magasin.adresse };
};

const supprimer = async (id) => {
  if (!confirm("Voulez-vous vraiment supprimer ce magasin ?")) return;
  erreur.value = "";
  message.value = "";
  try {
    await magasinService.delete(id);
    message.value = "Magasin supprimé.";
    chargerMagasins(currentPage.value);
  } catch (err) {
    erreur.value = err.response?.data?.message || "Suppression impossible (vérifiez s'il contient des murs).";
  }
};

onMounted(() => chargerMagasins());
</script>

<template>
  <div>
    <h2 class="mb-4"><i class="bi bi-shop me-2"></i>Gestion des Magasins</h2>

    <div v-if="message" class="alert alert-success">{{ message }}</div>
    <div v-if="erreur" class="alert alert-danger">{{ erreur }}</div>

    <!-- Formulaire réservé aux Admin -->
    <div v-if="authStore.isAdmin" class="card shadow-sm mb-4">
      <div class="card-header bg-primary text-white">
        {{ editId ? "Modifier un magasin" : "Ajouter un nouveau magasin" }}
      </div>
      <div class="card-body">
        <form @submit.prevent="soumettre" class="row g-3">
          <div class="col-md-5">
            <input v-model.trim="form.nom" type="text" class="form-control" placeholder="Nom du magasin" required />
          </div>
          <div class="col-md-5">
            <input v-model.trim="form.adresse" type="text" class="form-control" placeholder="Adresse complète" required />
          </div>
          <div class="col-md-2 d-flex gap-1">
            <button type="submit" class="btn btn-success w-100">
              {{ editId ? "Mettre à jour" : "Ajouter" }}
            </button>
            <button v-if="editId" type="button" @click="resetForm" class="btn btn-secondary">
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Tableau responsive -->
    <div class="table-responsive bg-white rounded shadow-sm">
      <table class="table table-hover align-middle mb-0">
        <thead class="table-light">
          <tr>
            <th>#</th>
            <th>Nom</th>
            <th>Adresse</th>
            <th>Nombre de murs</th>
            <th v-if="authStore.isAdmin" class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="magasin in magasins" :key="magasin.id">
            <td>{{ magasin.id }}</td>
            <td class="fw-semibold">{{ magasin.nom }}</td>
            <td>{{ magasin.adresse }}</td>
            <td><span class="badge bg-secondary">{{ magasin.Murs?.length || 0 }} mur(s)</span></td>
            <td v-if="authStore.isAdmin" class="text-end">
              <button @click="preparerEdition(magasin)" class="btn btn-sm btn-warning me-2">
                <i class="bi bi-pencil"></i>
              </button>
              <button @click="supprimer(magasin.id)" class="btn btn-sm btn-danger">
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>
          <tr v-if="magasins.length === 0">
            <td colspan="5" class="text-center text-muted py-4">Aucun magasin enregistré.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <Pagination :current-page="currentPage" :total-pages="totalPages" @page-change="chargerMagasins" />
  </div>
</template>