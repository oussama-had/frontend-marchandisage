<script setup>
import { ref, onMounted } from "vue";
import roleService from "@/services/roleService";

const roles = ref([]);
const nom = ref("");
const editId = ref(null);
const message = ref("");
const erreur = ref("");

const chargerRoles = async () => {
  try {
    const res = await roleService.getAll();
    roles.value = res.data.data;
  } catch (err) {
    erreur.value = "Erreur lors du chargement des rôles.";
  }
};

const resetForm = () => {
  nom.value = "";
  editId.value = null;
  erreur.value = "";
};

const soumettre = async () => {
  erreur.value = "";
  message.value = "";
  if (!nom.value.trim()) {
    erreur.value = "Le nom du rôle est obligatoire.";
    return;
  }

  try {
    if (editId.value) {
      await roleService.update(editId.value, { nom: nom.value });
      message.value = "Rôle mis à jour.";
    } else {
      await roleService.create({ nom: nom.value });
      message.value = "Rôle créé.";
    }
    resetForm();
    chargerRoles();
  } catch (err) {
    erreur.value = err.response?.data?.message || "Erreur.";
  }
};

const preparerEdition = (role) => {
  editId.value = role.id;
  nom.value = role.nom;
};

const supprimer = async (id) => {
  if (!confirm("Supprimer ce rôle ?")) return;
  try {
    await roleService.delete(id);
    message.value = "Rôle supprimé.";
    chargerRoles();
  } catch (err) {
    erreur.value = err.response?.data?.message || "Impossible de supprimer un rôle attribué à des utilisateurs.";
  }
};

onMounted(() => chargerRoles());
</script>

<template>
  <div>
    <h2 class="mb-4"><i class="bi bi-shield-lock me-2"></i>Gestion des Rôles</h2>

    <div v-if="message" class="alert alert-success">{{ message }}</div>
    <div v-if="erreur" class="alert alert-danger">{{ erreur }}</div>

    <div class="card shadow-sm mb-4">
      <div class="card-body">
        <form @submit.prevent="soumettre" class="row g-3">
          <div class="col-md-8">
            <input v-model.trim="nom" type="text" class="form-control" placeholder="Nom du rôle (ex: Admin, Marchandiseur)" required />
          </div>
          <div class="col-md-4 d-flex gap-2">
            <button type="submit" class="btn btn-success w-100">
              {{ editId ? "Mettre à jour" : "Ajouter le rôle" }}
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
            <th>Nom du rôle</th>
            <th class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="role in roles" :key="role.id">
            <td>{{ role.id }}</td>
            <td class="fw-semibold">{{ role.nom }}</td>
            <td class="text-end">
              <button @click="preparerEdition(role)" class="btn btn-sm btn-warning me-2">
                <i class="bi bi-pencil"></i>
              </button>
              <button @click="supprimer(role.id)" class="btn btn-sm btn-danger">
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>