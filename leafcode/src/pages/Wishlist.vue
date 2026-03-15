<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <Navbar />

    <div class="p-6 sm:p-10 max-w-6xl mx-auto">
      <!-- Header -->
      <div class="flex justify-between items-center mb-8">
        <div>
          <h1 class="text-2xl sm:text-3xl font-bold">
            Your Wishlist
            <i
              class="fa-solid fa-heart fa-beat-fade"
              style="color: rgb(99, 230, 190)"
            ></i>
          </h1>
          <p class="text-slate-400 text-sm">Courses you saved for later</p>
        </div>

        <button
          @click="$router.push('/explore')"
          class="px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition"
        >
          ← Back
        </button>
      </div>

      <!-- Empty State -->
      <div v-if="wishlist.length === 0" class="text-slate-400 text-lg">
        Wishlist is empty 💔
      </div>

      <!-- Wishlist Grid -->
      <div
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <div
          v-for="course in wishlist"
          :key="course.id"
          class="bg-slate-900 rounded-xl overflow-hidden shadow hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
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
              <span class="text-green-400 font-bold">
                ₹ {{ course.price }}
              </span>

              <span
                class="text-xs px-2 py-1 rounded bg-green-400/10 text-green-400"
              >
                {{ course.level }}
              </span>
            </div>

            <!-- Buttons -->
            <div class="flex gap-2 pt-3">
              <button
                @click="addToCart(course)"
                class="flex-1 bg-green-400 text-black font-semibold py-2 rounded-lg hover:bg-green-300 transition text-sm"
              >
                Add to Cart 🛒
              </button>

              <button
                @click="removeFromWishlist(course.id)"
                class="px-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition"
              >
                <i class="fa-solid fa-trash text-red-400"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div v-if="showToast" :class="['toast', toastType]">
      {{ toast }}
    </div>
  </div>
</template>

<script>
import Navbar from "./Navbar.vue";

export default {
  components: { Navbar },

  data() {
    return {
      // backendURL: "http://localhost:5000",
      backendURL:
        window.location.hostname === "localhost"
          ? "http://localhost:5000"
          : "https://leafcode-project-production.up.railway.app",
      wishlist: [],
      toast: "",
      toastType: "success",
      showToast: false,
    };
  },

  mounted() {
    const loggedIn = localStorage.getItem("loggedIn") === "true";

    if (!loggedIn) {
      this.$router.push("/login");
      return;
    }

    this.loadWishlist();
    window.addEventListener("wishlist-updated", this.loadWishlist);
  },

  beforeUnmount() {
    window.removeEventListener("wishlist-updated", this.loadWishlist);
  },

  methods: {
    loadWishlist() {
      this.wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    },

    removeFromWishlist(id) {
      this.wishlist = this.wishlist.filter((c) => c.id !== id);
      localStorage.setItem("wishlist", JSON.stringify(this.wishlist));

      this.showMessage("Removed from wishlist 💔", "error");
      window.dispatchEvent(new Event("wishlist-updated"));
    },

    addToCart(course) {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      const existing = cart.find((c) => c.id === course.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ ...course, quantity: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      this.showMessage("Added to cart 🛒");

      window.dispatchEvent(new Event("cart-updated"));
    },

    showMessage(msg, type = "success") {
      this.toast = msg;
      this.toastType = type;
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

.success {
  background: rgba(74, 222, 128, 0.1);
  border: 1px solid #4ade80;
  color: #4ade80;
}

.error {
  background: rgba(248, 113, 113, 0.1);
  border: 1px solid #f87171;
  color: #f87171;
}

@keyframes slideUp {
  from {
    transform: translateY(40px);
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
</style>
