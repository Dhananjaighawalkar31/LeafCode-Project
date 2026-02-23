<template>
  <div
    class="bg-slate-900 rounded-xl overflow-hidden shadow hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    @click="openCourse"
  >
    <img
      :src="backendURL + course.thumbnail"
      class="w-full aspect-[11.5/7.5] object-cover"
    />

    <div class="p-4 space-y-2">
      <h2 class="text-lg font-semibold line-clamp-2">
        {{ course.title }}
      </h2>

      <p class="text-sm text-slate-400 line-clamp-2">
        {{ course.description }}
      </p>

      <div class="flex justify-between items-center pt-2">
        <span class="text-xs px-2 py-1 rounded bg-green-400/10 text-green-400">
          {{ course.level }}
        </span>

        <span class="text-green-400 font-bold"> ₹ {{ course.price }} </span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CourseCard",

  props: {
    course: Object,
    backendURL: String,
  },

  methods: {
    openCourse() {
      this.$router.push(`/course/${this.course.id}`);
    },
  },
};
</script>
