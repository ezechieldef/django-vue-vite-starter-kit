<script setup>
import Counter from "./Counter.vue"
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-3xl font-bold text-indigo-600">{{ message }}</h1>
    <p class="text-gray-600">Compteur interactif ci-dessous (Vue + Tailwind)</p>
    <div class="flex items-center justify-center gap-3 text-indigo-500">
      <i class="ti ti-adjustments-alt text-2xl"></i>
      <span class="text-sm text-gray-500">Icône Tabler (webfont)</span>
    </div>
    <counter />
    <div>
      <button @click="showAlert"
        class="px-4 py-2 rounded bg-emerald-500 hover:bg-emerald-600 text-white font-medium shadow">
        Ouvrir SweetAlert
      </button>
    </div>
  </div>
</template>

<script>
export default {
  components: { Counter },
  data() {
    return {
      message: JSON.parse(document.getElementById("vue-message").textContent),
    };
  },
  methods: {
    async showAlert() {
      const Swal = (await import('sweetalert2')).default;
      Swal.fire({
        title: 'Hello !',
        text: 'SweetAlert2 depuis Vite + Vue + Django',
        icon: 'success',
        confirmButtonText: 'Fermer'
      });
    }
  }
};
</script>