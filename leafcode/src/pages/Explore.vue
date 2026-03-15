<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <Navbar />

    <div class="p-10">
      <!-- Header -->
      <div class="flex justify-between items-center mb-8">
        <div>
          <h1 class="text-3xl font-bold">Explore Courses</h1>
          <p class="text-slate-400">
            {{ activeCategory || "All Courses" }}
          </p>
        </div>

        <button
          @click="$router.push('/')"
          class="px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700"
        >
          ← Back
        </button>
      </div>

      <!-- Toast -->
      <div v-if="showToast" class="toast">
        {{ toast }}
      </div>

      <!-- Courses Grid -->
      <div
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <div
          v-for="course in filteredCourses"
          :key="course.id"
          class="bg-slate-900 rounded-xl overflow-hidden shadow hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          @click="openCourse(course.id)"
        >
          <!-- Thumbnail -->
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
              <span
                class="text-xs px-2 py-1 rounded bg-green-400/10 text-green-400"
              >
                {{ course.level }}
              </span>

              <span class="text-green-400 font-bold">
                ₹ {{ course.price }}
              </span>
            </div>

            <!-- Buttons -->
            <div class="flex gap-2 pt-3">
              <button
                @click.stop="addToCart(course)"
                class="flex-1 bg-slate-800 hover:bg-slate-700 py-2 rounded-lg text-sm"
              >
                Add to Cart
              </button>

              <button
                @click.stop="buyNow(course)"
                class="flex-1 bg-green-400 text-black font-semibold py-2 rounded-lg hover:bg-green-300 text-sm"
              >
                Buy Now
              </button>

              <!-- Wishlist -->
              <button
                @click.stop="toggleWishlist(course)"
                class="px-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition"
              >
                <i
                  :class="
                    isWishlisted(course.id)
                      ? 'fa-solid fa-heart text-red-400'
                      : 'fa-regular fa-heart text-slate-400'
                  "
                ></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredCourses.length === 0" class="text-slate-500 mt-10">
        No courses found.
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from "./Navbar.vue";

export default {
  components: { Navbar },

  data() {
    return {
      backendURL:
        window.location.hostname === "localhost"
          ? "http://localhost:5000"
          : "https://leafcode-project-production.up.railway.app",

      courses: [],
      filteredCourses: [],
      toast: "",
      showToast: false,
    };
  },

  computed: {
    activeCategory() {
      return this.$route.query.category || "";
    },
  },

  async mounted() {
    const res = await fetch(this.backendURL + "/api/courses");
    this.courses = await res.json();
    this.applyFilter();
  },

  watch: {
    "$route.query": {
      handler() {
        this.applyFilter();
      },
      deep: true,
    },
  },

  methods: {
    openCourse(id) {
      this.$router.push(`/course/${id}`);
    },

    applyFilter() {
      const { category, search } = this.$route.query;

      this.filteredCourses = this.courses.filter((c) => {
        const matchCategory = !category || c.category === category;
        const matchSearch =
          !search || c.title.toLowerCase().includes(search.toLowerCase());

        return matchCategory && matchSearch;
      });
    },

    addToCart(course) {
      const loggedIn = localStorage.getItem("loggedIn") === "true";

      if (!loggedIn) {
        this.showMessage("Login required", "error");
        setTimeout(() => this.$router.push("/login"), 800);
        return;
      }

      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      const existingItem = cart.find((c) => c.id === course.id);

      if (existingItem) {
        existingItem.quantity += 1;
        this.showMessage("Quantity updated 🛒");
      } else {
        cart.push({ ...course, quantity: 1 });
        this.showMessage("Added to cart 🛒");
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      window.dispatchEvent(new Event("cart-updated"));
    },

    buyNow(course) {
      this.addToCart(course);
      setTimeout(() => this.$router.push("/cart"), 300);
    },

    toggleWishlist(course) {
      const loggedIn = localStorage.getItem("loggedIn") === "true";

      if (!loggedIn) {
        this.showMessage("Login required ❤️", "error");
        setTimeout(() => this.$router.push("/login"), 800);
        return;
      }

      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
      const exists = wishlist.find((c) => c.id === course.id);

      if (exists) {
        wishlist = wishlist.filter((c) => c.id !== course.id);
        this.showMessage("Removed from wishlist 💔");
      } else {
        wishlist.push(course);
        this.showMessage("Added to wishlist ❤️");
      }

      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      window.dispatchEvent(new Event("wishlist-updated"));
    },

    isWishlisted(id) {
      const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
      return wishlist.some((c) => c.id === id);
    },

    showMessage(msg) {
      this.toast = msg;
      this.showToast = true;
      setTimeout(() => (this.showToast = false), 2000);
    },
  },
};
</script>

<style>
.toast {
  position: fixed;
  top: 20px; /* ⭐ moved to top */
  right: 20px;

  background: rgba(15, 23, 42, 0.95);
  border: 1px solid rgba(74, 222, 128, 0.35);
  color: #4ade80;

  padding: 12px 18px; /* ⭐ better size */
  border-radius: 12px;

  font-size: 14px;
  min-width: 220px; /* ⭐ consistent width */
  max-width: 320px;

  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(8px);

  animation: slideIn 0.35s ease;
  z-index: 9999;
}

@keyframes slideUp {
  from {
    transform: translateY(30px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
@keyframes slideIn {
  from {
    transform: translateX(40px) translateY(-10px);
    opacity: 0;
  }
  to {
    transform: translateX(0) translateY(0);
    opacity: 1;
  }
}
@keyframes slideIn {
  from {
    transform: translateX(40px) translateY(-10px);
    opacity: 0;
  }
  to {
    transform: translateX(0) translateY(0);
    opacity: 1;
  }
}
</style>
