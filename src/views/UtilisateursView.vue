<script setup>
import { ref, onMounted } from "vue";
import utilisateurService from "@/services/utilisateurService";
import roleService from "@/services/roleService";
import Pagination from "@/components/Pagination.vue";

const utilisateurs = ref([]);
const roles = ref([]);
const currentPage = ref(1);
const totalPages = ref(1);

const form = ref({ nom: "", email: "", mot_de_passe: "", role_id: "" });
const editId = ref(null);
const message = ref("");
const erreur = ref("");

const chargerDonnees = async (page = 1) => {
  try {
    const [resUsers, resRoles] = await Promise.all([
      utilisateurService.getAll(page, 8),
      roleService.getAll(),
    ]);
    utilisateurs.value = resUsers.data.data;
    currentPage.value = resUsers.data.currentPage;
    totalPages.value = resUsers.data.totalPages;
    roles.value = resRoles.data.data;
  } catch (err) {
    erreur.value = "Erreur lors du chargement des utilisateurs.";
  }
};

const resetForm = () => {
  form.value = { nom: "", email: "", mot_de_passe: "", role_id: "" };
  editId.value = null;
  erreur.value = "";
};

const soumettre = async () => {
  erreur.value = "";
  message.value = "";

  if (!form.value.nom.trim() || !form.value.email.includes("@") || !form.value.role_id) {
    erreur.value = "Nom, email valide et rôle sont obligatoires.";
    return;
  }
  if (!editId.value && form.value.mot_de_passe.length < 6) {
    erreur.value = "Le mot de passe (min. 6 caractères) est obligatoire à la création.";
    return;
  }

  try {
    if (editId.value) {
      await utilisateurService.update(editId.value, {
        nom: form.value.nom,
        email: form.value.email,
        role_id: Number(form.value.role_id),
      });
      message.value = "Utilisateur mis à jour.";
    } else {
      await utilisateurService.create({
        ...form.value,
        role_id: Number(form.value.role_id),
      });
      message.value = "Utilisateur créé.";
    }
    resetForm();
    chargerDonnees(currentPage.value);
  } catch (err) {
    erreur.value = err.response?.data?.erreurs?.[0]?.msg || err.response?.data?.message || "Erreur.";
  }
};

const preparerEdition = (u) => {
  editId.value = u.id;
  form.value = { nom: u.nom, email: u.email, mot_de_passe: "", role_id: u.role_id };
};

const supprimer = async (id) => {
  if (!confirm("Supprimer cet utilisateur ?")) return;
  try {
    await utilisateurService.delete(id);
    message.value = "Utilisateur supprimé.";
    chargerDonnees(currentPage.value);
  } catch (err) {
    erreur.value = err.response?.data?.message || "Erreur lors de la suppression.";
  }
};

onMounted(() => chargerDonnees());
</script>

<template>
  <div>
    <h2 class="mb-4"><i class="bi bi-people me-2"></i>Gestion des Utilisateurs</h2>

    <div v-if="message" class="alert alert-success">{{ message }}</div>
    <div v-if="erreur" class="alert alert-danger">{{ erreur }}</div>

    <div class="card shadow-sm mb-4">
      <div class="card-header bg-primary text-white">
        {{ editId ? "Modifier l'utilisateur" : "Créer un utilisateur" }}
      </div>
      <div class="card-body">
        <form @submit.prevent="soumettre" class="row g-3">
          <div class="col-md-3">
            <input v-model.trim="form.nom" type="text" class="form-control" placeholder="Nom" required />
          </div>
          <div class="col-md-3">
            <input v-model.trim="form.email" type="email" class="form-control" placeholder="Email" required />
          </div>
          <div class="col-md-3" v-if="!editId">
            <input v-model="form.mot_de_passe" type="password" class="form-control" placeholder="Mot de passe (min 6)" required />
          </div>
          <div class="col-md-3">
            <select v-model="form.role_id" class="form-select" required>
              <option disabled value="">-- Rôle --</option>
              <option v-for="role in roles" :key="role.id" :value="role.id">{{ role.nom }}</option>
            </select>
          </div>
          <div class="col-12 d-flex gap-2">
            <button type="submit" class="btn btn-success">
              {{ editId ? "Mettre à jour" : "Créer" }}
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
            <th>#</th>
            <th>Nom</th>
            <th>Email</th>
            <th>Rôle</th>
            <th class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="u in utilisateurs" :key="u.id">
            <td>{{ u.id }}</td>
            <td class="fw-semibold">{{ u.nom }}</td>
            <td>{{ u.email }}</td>
            <td><span class="badge bg-info text-dark">{{ u.Role?.nom }}</span></td>
            <td class="text-end">
              <button @click="preparerEdition(u)" class="btn btn-sm btn-warning me-2">
                <i class="bi bi-pencil"></i>
              </button>
              <button @click="supprimer(u.id)" class="btn btn-sm btn-danger">
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <Pagination :current-page="currentPage" :total-pages="totalPages" @page-change="chargerDonnees" />
  </div>
</template>