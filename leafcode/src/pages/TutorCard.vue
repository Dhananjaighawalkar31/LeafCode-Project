<template>
  <div
    class="bg-slate-900 rounded-xl p-4 flex items-center gap-4 shadow hover:shadow-xl transition"
  >
    <img
      :src="backendURL + tutor.avatar"
      class="w-14 aspect-[11.5/7.5] rounded-full object-cover border border-slate-700"
    />

    <div>
      <h3 class="font-semibold text-lg">{{ tutor.name }}</h3>
      <p class="text-slate-400 text-sm">{{ tutor.expertise }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "TutorCard",

  props: {
    tutor: Object,
    backendURL: String,
  },
};
</script>
