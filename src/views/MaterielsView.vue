<script setup>
import { ref, onMounted } from "vue";
import { useAuthStore } from "@/stores/authStore";
import materielService from "@/services/materielService";
import murService from "@/services/murService";
import Pagination from "@/components/Pagination.vue";

const authStore = useAuthStore();

const materiels = ref([]);
const murs = ref([]);
const currentPage = ref(1);
const totalPages = ref(1);

const form = ref({ code: "", nom: "", quantite: 0, mur_id: "" });
const editId = ref(null);
const message = ref("");
const erreur = ref("");

const chargerDonnees = async (page = 1) => {
  try {
    const [resMat, resMurs] = await Promise.all([
      materielService.getAll(page, 8),
      murService.getAll(1, 100),
    ]);
    materiels.value = resMat.data.data;
    currentPage.value = resMat.data.currentPage;
    totalPages.value = resMat.data.totalPages;
    murs.value = resMurs.data.data;
  } catch (err) {
    erreur.value = "Erreur lors du chargement du matériel.";
  }
};

const resetForm = () => {
  form.value = { code: "", nom: "", quantite: 0, mur_id: "" };
  editId.value = null;
  erreur.value = "";
};

const soumettre = async () => {
  erreur.value = "";
  message.value = "";

  if (!form.value.code.trim() || !form.value.nom.trim() || !form.value.mur_id) {
    erreur.value = "Tous les champs sont obligatoires.";
    return;
  }
  if (Number(form.value.quantite) < 0) {
    erreur.value = "La quantité doit être supérieure ou égale à 0.";
    return;
  }

  const payload = {
    code: form.value.code,
    nom: form.value.nom,
    quantite: Number(form.value.quantite),
    mur_id: Number(form.value.mur_id),
  };

  try {
    if (editId.value) {
      await materielService.update(editId.value, payload);
      message.value = "Matériel mis à jour.";
    } else {
      await materielService.create(payload);
      message.value = "Matériel ajouté.";
    }
    resetForm();
    chargerDonnees(currentPage.value);
  } catch (err) {
    erreur.value = err.response?.data?.erreurs?.[0]?.msg || err.response?.data?.message || "Erreur.";
  }
};

const preparerEdition = (mat) => {
  editId.value = mat.id;
  form.value = { code: mat.code, nom: mat.nom, quantite: mat.quantite, mur_id: mat.mur_id };
};

const supprimer = async (id) => {
  if (!confirm("Supprimer ce matériel ?")) return;
  try {
    await materielService.delete(id);
    message.value = "Matériel supprimé.";
    chargerDonnees(currentPage.value);
  } catch (err) {
    erreur.value = err.response?.data?.message || "Erreur lors de la suppression.";
  }
};

onMounted(() => chargerDonnees());
</script>

<template>
  <div>
    <h2 class="mb-4"><i class="bi bi-tools me-2"></i>Gestion du Matériel</h2>

    <div v-if="message" class="alert alert-success">{{ message }}</div>
    <div v-if="erreur" class="alert alert-danger">{{ erreur }}</div>

    <div v-if="authStore.canEdit" class="card shadow-sm mb-4">
      <div class="card-header bg-primary text-white">
        {{ editId ? "Modifier le matériel" : "Ajouter un matériel" }}
      </div>
      <div class="card-body">
        <form @submit.prevent="soumettre" class="row g-3">
          <div class="col-md-3">
            <input v-model.trim="form.code" type="text" class="form-control" placeholder="Code matériel" required />
          </div>
          <div class="col-md-3">
            <input v-model.trim="form.nom" type="text" class="form-control" placeholder="Désignation" required />
          </div>
          <div class="col-md-2">
            <input v-model.number="form.quantite" type="number" min="0" class="form-control" placeholder="Quantité" required />
          </div>
          <div class="col-md-4">
            <select v-model="form.mur_id" class="form-select" required>
              <option disabled value="">-- Sélectionner un mur --</option>
              <option v-for="mur in murs" :key="mur.id" :value="mur.id">{{ mur.nom }}</option>
            </select>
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
            <th>Code</th>
            <th>Nom</th>
            <th>Quantité</th>
            <th>Mur associé</th>
            <th v-if="authStore.canEdit" class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="mat in materiels" :key="mat.id">
            <td><code>{{ mat.code }}</code></td>
            <td class="fw-semibold">{{ mat.nom }}</td>
            <td><span class="badge bg-dark">{{ mat.quantite }}</span></td>
            <td>{{ mat.Mur?.nom || "N/A" }}</td>
            <td v-if="authStore.canEdit" class="text-end">
              <button @click="preparerEdition(mat)" class="btn btn-sm btn-warning me-2">
                <i class="bi bi-pencil"></i>
              </button>
              <button v-if="authStore.isAdmin" @click="supprimer(mat.id)" class="btn btn-sm btn-danger">
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>
          <tr v-if="materiels.length === 0">
            <td colspan="5" class="text-center text-muted py-4">Aucun matériel enregistré.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <Pagination :current-page="currentPage" :total-pages="totalPages" @page-change="chargerDonnees" />
  </div>
</template>