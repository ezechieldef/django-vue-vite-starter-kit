<template>
  <button @click="count++"
    class="px-4 py-2 rounded bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white font-medium shadow transition">
    {{ count }}
  </button>
</template>

<script>
export default {
  data() {
    return {
      count: JSON.parse(document.getElementById("initial-value").textContent),
    };
  },
};
</script>