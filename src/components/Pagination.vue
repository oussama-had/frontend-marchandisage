<script setup>
defineProps({
  currentPage: { type: Number, required: true },
  totalPages: { type: Number, required: true },
});

const emit = defineEmits(["page-change"]);
</script>

<template>
  <nav v-if="totalPages > 1" aria-label="Pagination" class="mt-4">
    <ul class="pagination justify-content-center">
      <li class="page-item" :class="{ disabled: currentPage <= 1 }">
        <button class="page-link" @click="emit('page-change', currentPage - 1)">Précédent</button>
      </li>

      <li
        v-for="page in totalPages"
        :key="page"
        class="page-item"
        :class="{ active: page === currentPage }"
      >
        <button class="page-link" @click="emit('page-change', page)">{{ page }}</button>
      </li>

      <li class="page-item" :class="{ disabled: currentPage >= totalPages }">
        <button class="page-link" @click="emit('page-change', currentPage + 1)">Suivant</button>
      </li>
    </ul>
  </nav>
</template>