import { defineStore } from "pinia";
import { ref, computed } from "vue";
import authService from "@/services/authService";

export const useAuthStore = defineStore("auth", () => {
  const token = ref(localStorage.getItem("token") || null);
  const user = ref(JSON.parse(localStorage.getItem("user") || "null"));

  const isAuthenticated = computed(() => !!token.value);
  const roleName = computed(() => user.value?.Role?.nom || "");
  const isAdmin = computed(() => roleName.value === "Admin");
  const canEdit = computed(() => ["Admin", "Marchandiseur"].includes(roleName.value));

  async function login(credentials) {
    const response = await authService.login(credentials);
    token.value = response.data.token;
    user.value = response.data.data;

    localStorage.setItem("token", token.value);
    localStorage.setItem("user", JSON.stringify(user.value));
  }

  async function register(userData) {
    return await authService.register(userData);
  }

  function logout() {
    token.value = null;
    user.value = null;
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  return {
    token,
    user,
    isAuthenticated,
    roleName,
    isAdmin,
    canEdit,
    login,
    register,
    logout,
  };
});