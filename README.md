# Projet-serveursWeb_IFM-30-6
Projet de Serveurs Web group (IFM-30-6)  réalisé en collaboration avec l'enseignant 
# Projet Web – Marchandisage
 
## Description du projet
 
Ce projet consiste à développer une application web de gestion du marchandisage.
 
L'application permet de gérer les utilisateurs, les rôles, les magasins, les murs, les matériels et les produits.
 
# Frontend — Gestion du Marchandisage en Magasin

## Technologies utilisées
* **Framework :** Vue.js 3 (`<script setup>`) & Vite
* **Routage :** Vue Router (avec protection des routes et vérification des rôles)
* **Gestion d'état :** Pinia (`authStore`)
* **Requêtes HTTP :** Axios (avec intercepteurs JWT)
* **Interface & Responsive :** Bootstrap 5 & Bootstrap Icons

## Membres de l'équipe et répartition des tâches
 
### Oussama Hadef
- Initialisation du projet et du socle commun (`Vue 3, Bootstrap, Pinia, Axios`), puis création de la structure globale (`App.vue`), de la barre de navigation responsive (`Navbar.vue`) et de la page d'accueil (`HomeView.vue`).
- Mise en place de l'authentification (`store Pinia authStore.js, formulaires LoginView.vue et RegisterView.vue`) ainsi que de la protection des routes selon les rôles (`router/index.js`).
 
### Salim Sidani
- Développement des services et des interfaces CRUD paginées pour les produits (`avec validation du code UPC et photo`) et le matériel (`ProduitsView.vue, MaterielsView.vue`).
- Réalisation des pages d'administration CRUD pour les rôles et les utilisateurs (`RolesView.vue, UtilisateursView.vue`), ainsi que la mise à jour finale du README.md.
### Islam Moussaoui
- Création du composant réutilisable de pagination (`Pagination.vue`) et développement du service et de l'interface CRUD paginée des magasins (`MagasinsView.vue`).
- Implémentation du service API et de l'interface CRUD des murs d'exposition avec téléversement d'images via FormData (`MursView.vue`).
### Ahmed Yassine Nachid
 - Participation au développement de l'application
 
## Travail en équipe
 
Chaque membre est responsable de ses tables dans la base de données. Le projet est partagé sur GitHub pour permettre à tous les membres de travailler ensemble et de suivre les modifications.
