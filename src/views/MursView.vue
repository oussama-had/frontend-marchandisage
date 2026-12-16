<script setup>
import { ref, onMounted } from "vue";
import { useAuthStore } from "@/stores/authStore";
import murService from "@/services/murService";
import magasinService from "@/services/magasinService";
import Pagination from "@/components/Pagination.vue";

const authStore = useAuthStore();
const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || "http://localhost:5000/uploads";

const murs = ref([]);
const magasins = ref([]);
const currentPage = ref(1);
const totalPages = ref(1);

const form = ref({ nom: "", magasin_id: "" });
const fichierPhoto = ref(null);
const inputFileRef = ref(null);
const editId = ref(null);
const message = ref("");
const erreur = ref("");

const chargerDonnees = async (page = 1) => {
  try {
    const [resMurs, resMagasins] = await Promise.all([
      murService.getAll(page, 6),
      magasinService.getAll(1, 100),
    ]);
    murs.value = resMurs.data.data;
    currentPage.value = resMurs.data.currentPage;
    totalPages.value = resMurs.data.totalPages;
    magasins.value = resMagasins.data.data;
  } catch (err) {
    erreur.value = "Erreur lors du chargement des murs.";
  }
};

const onFileChange = (e) => {
  fichierPhoto.value = e.target.files[0] || null;
};

const resetForm = () => {
  form.value = { nom: "", magasin_id: "" };
  fichierPhoto.value = null;
  if (inputFileRef.value) inputFileRef.value.value = "";
  editId.value = null;
  erreur.value = "";
};

const soumettre = async () => {
  erreur.value = "";
  message.value = "";

  if (!form.value.nom.trim() || !form.value.magasin_id) {
    erreur.value = "Le nom du mur et le magasin associé sont obligatoires.";
    return;
  }

  const formData = new FormData();
  formData.append("nom", form.value.nom);
  formData.append("magasin_id", form.value.magasin_id);
  if (fichierPhoto.value) {
    formData.append("photo", fichierPhoto.value);
  }

  try {
    if (editId.value) {
      await murService.update(editId.value, formData);
      message.value = "Mur mis à jour avec succès.";
    } else {
      await murService.create(formData);
      message.value = "Mur créé avec succès.";
    }
    resetForm();
    chargerDonnees(currentPage.value);
  } catch (err) {
    erreur.value = err.response?.data?.erreurs?.[0]?.msg || err.response?.data?.message || "Erreur.";
  }
};

const preparerEdition = (mur) => {
  editId.value = mur.id;
  form.value = { nom: mur.nom, magasin_id: mur.magasin_id };
};

const supprimer = async (id) => {
  if (!confirm("Supprimer ce mur ?")) return;
  try {
    await murService.delete(id);
    message.value = "Mur supprimé.";
    chargerDonnees(currentPage.value);
  } catch (err) {
    erreur.value = err.response?.data?.message || "Suppression impossible (produits ou matériels liés).";
  }
};

onMounted(() => chargerDonnees());
</script>

<template>
  <div>
    <h2 class="mb-4"><i class="bi bi-grid-3x3-gap me-2"></i>Gestion des Murs d'exposition</h2>

    <div v-if="message" class="alert alert-success">{{ message }}</div>
    <div v-if="erreur" class="alert alert-danger">{{ erreur }}</div>

    <!-- Formulaire Admin & Marchandiseur -->
    <div v-if="authStore.canEdit" class="card shadow-sm mb-4">
      <div class="card-header bg-primary text-white">
        {{ editId ? "Modifier le mur" : "Ajouter un mur" }}
      </div>
      <div class="card-body">
        <form @submit.prevent="soumettre" class="row g-3">
          <div class="col-md-4">
            <input v-model.trim="form.nom" type="text" class="form-control" placeholder="Nom du mur (ex: Mur Nord)" required />
          </div>
          <div class="col-md-4">
            <select v-model="form.magasin_id" class="form-select" required>
              <option disabled value="">-- Sélectionner un magasin --</option>
              <option v-for="mag in magasins" :key="mag.id" :value="mag.id">{{ mag.nom }}</option>
            </select>
          </div>
          <div class="col-md-4">
            <input ref="inputFileRef" @change="onFileChange" type="file" accept="image/*" class="form-control" />
          </div>
          <div class="col-12 d-flex gap-2">
            <button type="submit" class="btn btn-success">
              {{ editId ? "Enregistrer les modifications" : "Ajouter le mur" }}
            </button>
            <button v-if="editId" type="button" @click="resetForm" class="btn btn-secondary">Annuler</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Grille responsive des murs -->
    <div class="row g-4">
      <div v-for="mur in murs" :key="mur.id" class="col-md-6 col-lg-4">
        <div class="card h-100 shadow-sm">
          <img
            crossorigin="anonymous"
            :src="mur.photo ? `${uploadsUrl}/${mur.photo}` : 'https://placehold.co/600x350?text=Sans+Photo'"
            class="card-img-top"
            style="height: 200px; object-fit: cover"
            :alt="mur.nom"
          />
          <div class="card-body">
            <h5 class="card-title">{{ mur.nom }}</h5>
            <p class="card-text text-muted mb-1">
              <i class="bi bi-shop me-1"></i>Magasin : <strong>{{ mur.Magasin?.nom || "N/A" }}</strong>
            </p>
            <div class="d-flex gap-2 mt-2">
              <span class="badge bg-primary">{{ mur.Produits?.length || 0 }} produit(s)</span>
              <span class="badge bg-secondary">{{ mur.Materiels?.length || 0 }} matériel(s)</span>
            </div>
          </div>
          <div v-if="authStore.canEdit" class="card-footer bg-white d-flex justify-content-end gap-2">
            <button @click="preparerEdition(mur)" class="btn btn-sm btn-warning">Modifier</button>
            <button v-if="authStore.isAdmin" @click="supprimer(mur.id)" class="btn btn-sm btn-danger">Supprimer</button>
          </div>
        </div>
      </div>
    </div>

    <Pagination :current-page="currentPage" :total-pages="totalPages" @page-change="chargerDonnees" />
  </div>
</template>
