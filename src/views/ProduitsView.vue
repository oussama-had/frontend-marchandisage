<script setup>
import { ref, onMounted } from "vue";
import { useAuthStore } from "@/stores/authStore";
import produitService from "@/services/produitService";
import murService from "@/services/murService";
import Pagination from "@/components/Pagination.vue";

const authStore = useAuthStore();
const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || "http://localhost:5000/uploads";

const produits = ref([]);
const murs = ref([]);
const currentPage = ref(1);
const totalPages = ref(1);

const form = ref({ nom: "", upc: "", mur_id: "" });
const fichierPhoto = ref(null);
const inputFileRef = ref(null);
const editId = ref(null);
const message = ref("");
const erreur = ref("");

const chargerDonnees = async (page = 1) => {
  try {
    const [resProduits, resMurs] = await Promise.all([
      produitService.getAll(page, 6),
      murService.getAll(1, 100),
    ]);
    produits.value = resProduits.data.data;
    currentPage.value = resProduits.data.currentPage;
    totalPages.value = resProduits.data.totalPages;
    murs.value = resMurs.data.data;
  } catch (err) {
    erreur.value = "Erreur lors du chargement des produits.";
  }
};

const onFileChange = (e) => {
  fichierPhoto.value = e.target.files[0] || null;
};

const resetForm = () => {
  form.value = { nom: "", upc: "", mur_id: "" };
  fichierPhoto.value = null;
  if (inputFileRef.value) inputFileRef.value.value = "";
  editId.value = null;
  erreur.value = "";
};

const soumettre = async () => {
  erreur.value = "";
  message.value = "";

  if (!form.value.nom.trim()) {
    erreur.value = "Le nom du produit est obligatoire.";
    return;
  }
  if (form.value.upc.trim().length !== 12) {
    erreur.value = "Le code UPC doit contenir exactement 12 caractères.";
    return;
  }
  if (!form.value.mur_id) {
    erreur.value = "Veuillez sélectionner un mur.";
    return;
  }

  const formData = new FormData();
  formData.append("nom", form.value.nom);
  formData.append("upc", form.value.upc);
  formData.append("mur_id", form.value.mur_id);
  if (fichierPhoto.value) {
    formData.append("photo", fichierPhoto.value);
  }

  try {
    if (editId.value) {
      await produitService.update(editId.value, formData);
      message.value = "Produit mis à jour.";
    } else {
      await produitService.create(formData);
      message.value = "Produit ajouté.";
    }
    resetForm();
    chargerDonnees(currentPage.value);
  } catch (err) {
    erreur.value = err.response?.data?.erreurs?.[0]?.msg || err.response?.data?.message || "Erreur.";
  }
};

const preparerEdition = (produit) => {
  editId.value = produit.id;
  form.value = { nom: produit.nom, upc: produit.upc, mur_id: produit.mur_id };
};

const supprimer = async (id) => {
  if (!confirm("Supprimer ce produit ?")) return;
  try {
    await produitService.delete(id);
    message.value = "Produit supprimé.";
    chargerDonnees(currentPage.value);
  } catch (err) {
    erreur.value = err.response?.data?.message || "Erreur lors de la suppression.";
  }
};

onMounted(() => chargerDonnees());
</script>

<template>
  <div>
    <h2 class="mb-4"><i class="bi bi-box-seam me-2"></i>Gestion des Produits</h2>

    <div v-if="message" class="alert alert-success">{{ message }}</div>
    <div v-if="erreur" class="alert alert-danger">{{ erreur }}</div>

    <div v-if="authStore.canEdit" class="card shadow-sm mb-4">
      <div class="card-header bg-primary text-white">
        {{ editId ? "Modifier le produit" : "Ajouter un produit" }}
      </div>
      <div class="card-body">
        <form @submit.prevent="soumettre" class="row g-3">
          <div class="col-md-3">
            <input v-model.trim="form.nom" type="text" class="form-control" placeholder="Nom du produit" required />
          </div>
          <div class="col-md-3">
            <input
              v-model.trim="form.upc"
              type="text"
              maxlength="12"
              class="form-control"
              placeholder="Code UPC (12 caractères)"
              required
            />
          </div>
          <div class="col-md-3">
            <select v-model="form.mur_id" class="form-select" required>
              <option disabled value="">-- Sélectionner un mur --</option>
              <option v-for="mur in murs" :key="mur.id" :value="mur.id">{{ mur.nom }}</option>
            </select>
          </div>
          <div class="col-md-3">
            <input ref="inputFileRef" @change="onFileChange" type="file" accept="image/*" class="form-control" />
          </div>
          <div class="col-12 d-flex gap-2">
            <button type="submit" class="btn btn-success">
              {{ editId ? "Mettre à jour" : "Ajouter" }}
            </button>
            <button v-if="editId" type="button" @click="resetForm" class="btn btn-secondary">Annuler</button>
          </div>
        </form>
      </div>
    </div>

    <div class="table-responsive bg-white rounded shadow-sm">
      <table class="table table-hover align-middle mb-0">
        <thead class="table-light">
          <tr>
            <th>Photo</th>
            <th>Nom</th>
            <th>Code UPC</th>
            <th>Mur associé</th>
            <th v-if="authStore.canEdit" class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="produit in produits" :key="produit.id">
            <td>
              <img
                crossorigin="anonymous"
                :src="produit.photo ? `${uploadsUrl}/${produit.photo}` : 'https://placehold.co/60x60?text=Img'"
                width="50"
                height="50"
                class="rounded object-fit-cover"
                :alt="produit.nom"
              />
            </td>
            <td class="fw-semibold">{{ produit.nom }}</td>
            <td><code>{{ produit.upc }}</code></td>
            <td>{{ produit.Mur?.nom || "N/A" }}</td>
            <td v-if="authStore.canEdit" class="text-end">
              <button @click="preparerEdition(produit)" class="btn btn-sm btn-warning me-2">
                <i class="bi bi-pencil"></i>
              </button>
              <button v-if="authStore.isAdmin" @click="supprimer(produit.id)" class="btn btn-sm btn-danger">
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>
          <tr v-if="produits.length === 0">
            <td colspan="5" class="text-center text-muted py-4">Aucun produit enregistré.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <Pagination :current-page="currentPage" :total-pages="totalPages" @page-change="chargerDonnees" />
  </div>
</template>
