<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <div class="max-w-6xl mx-auto p-6 sm:p-10">
      <!-- Header -->
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-2xl sm:text-3xl font-bold">My Learning 📚</h1>

        <button
          @click="$router.back()"
          class="px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition"
        >
          ← Back
        </button>
      </div>

      <p class="text-slate-400">Courses you have purchased will appear here.</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "MyLearning",
};
</script>
