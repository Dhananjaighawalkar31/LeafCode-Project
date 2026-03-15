<template>
  <div class="min-h-screen bg-slate-950 text-white p-6 sm:p-10">
    <!-- Back Button -->
    <button
      @click="$router.back()"
      class="mb-6 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition"
    >
      ← Back
    </button>

    <!-- Course Content -->
    <div v-if="course" class="grid lg:grid-cols-2 gap-10">
      <!-- Thumbnail -->
      <div class="overflow-hidden rounded-xl shadow-lg">
        <img
          :src="backendURL + course.thumbnail"
          class="w-full aspect-[11.5/7.5] object-cover"
        />
      </div>

      <!-- Details -->
      <div class="space-y-4">
        <h1 class="text-3xl font-bold">
          {{ course.title }}
        </h1>

        <!-- Description -->
        <p class="text-slate-400">
          {{ course.description }}
        </p>

        <!-- Badges -->
        <div class="flex gap-3">
          <span class="badge">{{ course.level }}</span>
          <span class="badge">{{ course.category }}</span>
        </div>

        <!-- Instructor Section -->
        <div class="mt-6 bg-slate-900 p-4 rounded-xl">
          <h3 class="text-lg font-semibold mb-3">Instructor</h3>

          <div class="flex items-center gap-3">
            <img
              :src="backendURL + course.avatar"
              class="w-12 h-12 rounded-full object-cover"
            />

            <div>
              <p class="font-semibold">{{ course.name }}</p>
              <p class="text-slate-400 text-sm">
                {{ course.bio }}
              </p>
            </div>
          </div>
        </div>

        <!-- Price -->
        <p class="text-green-400 text-2xl font-bold">₹ {{ course.price }}</p>

        <!-- Buttons -->
        <div class="flex gap-3 pt-4">
          <button
            @click="addToCart"
            class="bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg font-semibold transition"
          >
            Add to Cart
          </button>

          <button
            @click="enrollNow"
            class="bg-green-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-green-300 transition"
          >
            Enroll Now
          </button>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div v-else class="text-slate-500">Loading course...</div>
  </div>
</template>

<script>
export default {
  name: "CourseDetails",

  data() {
    return {
      backendURL:
        window.location.hostname === "localhost"
          ? "http://localhost:5000"
          : "https://leafcode-project-production.up.railway.app",

      course: null,
    };
  },

  async mounted() {
    const id = this.$route.params.id;

    const res = await fetch(this.backendURL + "/api/courses");
    const courses = await res.json();

    this.course = courses.find((c) => c.id == id);
  },

  methods: {
    enrollNow() {
      this.addToCart();
      this.$router.push("/cart");
    },

    addToCart() {
      const loggedIn = localStorage.getItem("loggedIn") === "true";

      if (!loggedIn) {
        alert("Login required");
        this.$router.push("/login");
        return;
      }

      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      const existingItem = cart.find((c) => c.id === this.course.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({ ...this.course, quantity: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      window.dispatchEvent(new Event("cart-updated"));
    },
  },
};
</script>

<style>
.badge {
  background: rgba(74, 222, 128, 0.1);
  color: #4ade80;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 12px;
}
</style>
