<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <Navbar />

    <div class="max-w-3xl mx-auto p-8">
      <!-- Header -->
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold">🎁 Coupon Generator</h1>

        <button
          @click="$router.back()"
          class="px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700"
        >
          ← Back
        </button>
      </div>

      <!-- Coupon Card -->
      <div class="bg-slate-900 rounded-2xl p-8 shadow-lg text-center">
        <p class="text-slate-400 mb-4">Generate a random cashback coupon</p>

        <div
          v-if="coupon"
          class="bg-green-400/10 border border-green-400/30 rounded-xl p-5 mb-5"
        >
          <h2 class="text-xl font-semibold text-green-400">
            {{ coupon.code }}
          </h2>
          <p class="text-slate-300 mt-2">Cashback: ₹ {{ coupon.value }}</p>
        </div>

        <button
          @click="generateCoupon"
          class="bg-green-400 text-black px-6 py-3 rounded-xl font-semibold hover:bg-green-300 transition"
        >
          Generate Coupon ✨
        </button>
      </div>

      <!-- Apply Section -->
      <div v-if="coupon" class="bg-slate-900 rounded-2xl p-6 shadow-lg mt-6">
        <h2 class="text-lg font-semibold mb-3">Apply to Cart</h2>

        <button
          @click="applyCoupon"
          class="w-full bg-slate-800 py-3 rounded-xl hover:bg-slate-700 transition"
        >
          Apply Coupon 🛒
        </button>
      </div>

      <!-- Toast -->
      <div v-if="showToast" class="toast">
        {{ toast }}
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
      coupon: null,
      toast: "",
      showToast: false,
    };
  },

  methods: {
    generateCoupon() {
      const cashbackValues = [50, 75, 100, 150, 200];

      const value =
        cashbackValues[Math.floor(Math.random() * cashbackValues.length)];

      const code = "LEAF" + Math.floor(1000 + Math.random() * 9000);

      this.coupon = { code, value };
    },

    applyCoupon() {
      if (!this.coupon) return;

      localStorage.setItem("coupon", JSON.stringify(this.coupon));

      this.showMessage("Coupon Applied Successfully 🎉");
    },

    showMessage(msg) {
      this.toast = msg;
      this.showToast = true;

      setTimeout(() => {
        this.showToast = false;
      }, 2000);
    },
  },
};
</script>

<style>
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
