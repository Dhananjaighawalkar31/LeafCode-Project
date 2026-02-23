<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <Navbar />

    <div class="p-6 sm:p-10 max-w-6xl mx-auto">
      <!-- Header -->
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-2xl sm:text-3xl font-bold">Your Cart 🛒</h1>

        <button
          @click="$router.back()"
          class="px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition"
        >
          ← Back
        </button>
      </div>

      <!-- Empty Cart -->
      <div v-if="cart.length === 0" class="text-slate-400 text-lg">
        Cart is empty 😢
      </div>

      <!-- Cart Layout -->
      <div v-else class="grid lg:grid-cols-3 gap-8">
        <!-- Items -->
        <div class="lg:col-span-2 space-y-4">
          <div
            v-for="item in cart"
            :key="item.id"
            class="bg-slate-900 rounded-xl p-4 flex justify-between items-center"
          >
            <div>
              <h2 class="font-semibold text-lg">{{ item.title }}</h2>
              <p class="text-slate-400 text-sm">
                ₹ {{ item.price }} × {{ item.quantity }}
              </p>
            </div>

            <!-- Controls -->
            <div class="flex items-center gap-3">
              <div class="flex items-center bg-slate-800 rounded-lg px-2 py-1">
                <button @click="decrease(item)" class="px-2">−</button>
                <span class="px-2">{{ item.quantity }}</span>
                <button @click="increase(item)" class="px-2">+</button>
              </div>

              <button
                @click="remove(item)"
                class="text-red-400 hover:text-red-300 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        </div>

        <!-- Summary -->
        <div class="bg-slate-900 rounded-xl p-5 h-fit sticky top-24 shadow-lg">
          <h2 class="text-xl font-semibold mb-4">Order Summary</h2>

          <div class="flex justify-between text-slate-400 mb-2">
            <span>Items</span>
            <span>{{ totalItems }}</span>
          </div>

          <div class="flex justify-between text-slate-400 mb-2">
            <span>Subtotal</span>
            <span>₹ {{ subtotal }}</span>
          </div>

          <div class="flex justify-between text-slate-400 mb-2">
            <span>Coupon</span>
            <span class="text-green-400">− ₹ {{ couponDiscount }}</span>
          </div>

          <div
            class="border-t border-slate-700 pt-3 flex justify-between text-lg font-bold"
          >
            <span>Total</span>
            <span class="text-green-400">₹ {{ total }}</span>
          </div>

          <!-- Checkout -->
          <button
            @click="showPayment = true"
            class="w-full mt-5 bg-green-400 text-black font-semibold py-3 rounded-xl hover:bg-green-300 transition"
          >
            Proceed to Payment 💳
          </button>
        </div>
      </div>
    </div>

    <!-- ✅ Payment Modal -->
    <div v-if="showPayment" class="payment-overlay">
      <div class="payment-box">
        <h2 class="text-2xl font-bold mb-4">Payment Details 💳</h2>

        <input
          v-model="cardName"
          placeholder="Cardholder Name"
          class="pay-input"
        />
        <input
          v-model="cardNumber"
          placeholder="Card Number"
          class="pay-input"
        />

        <div class="flex gap-3">
          <input v-model="expiry" placeholder="MM/YY" class="pay-input" />
          <input v-model="cvv" placeholder="CVV" class="pay-input" />
        </div>

        <div class="flex gap-3 mt-4">
          <button
            @click="showPayment = false"
            class="flex-1 bg-slate-800 py-2 rounded-lg hover:bg-slate-700 transition"
          >
            Cancel
          </button>

          <button
            @click="processPayment"
            class="flex-1 bg-green-400 text-black font-semibold py-2 rounded-lg hover:bg-green-300 transition"
          >
            Pay Now
          </button>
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
      cart: [],
      showPayment: false,

      cardName: "",
      cardNumber: "",
      expiry: "",
      cvv: "",

      toast: "",
      toastType: "success",
      showToast: false,
    };
  },

  computed: {
    totalItems() {
      return this.cart.reduce((sum, i) => sum + i.quantity, 0);
    },

    subtotal() {
      return this.cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    },

    couponDiscount() {
      const coupon = JSON.parse(localStorage.getItem("coupon"));
      return coupon ? coupon.value : 0;
    },

    total() {
      return Math.max(this.subtotal - this.couponDiscount, 0);
    },
  },

  mounted() {
    const loggedIn = localStorage.getItem("loggedIn") === "true";

    if (!loggedIn) {
      this.$router.push("/login");
      return;
    }

    this.loadCart();
  },

  methods: {
    loadCart() {
      this.cart = JSON.parse(localStorage.getItem("cart")) || [];
    },

    updateCart() {
      localStorage.setItem("cart", JSON.stringify(this.cart));
      window.dispatchEvent(new Event("cart-updated"));
    },

    increase(item) {
      item.quantity++;
      this.updateCart();
    },

    decrease(item) {
      if (item.quantity > 1) {
        item.quantity--;
        this.updateCart();
      }
    },

    remove(item) {
      this.cart = this.cart.filter((c) => c.id !== item.id);
      this.updateCart();
    },

    processPayment() {
      if (!this.cardName || !this.cardNumber || !this.expiry || !this.cvv) {
        return this.showMessage("Fill payment details", "error");
      }

      this.showMessage("Payment Successful 🎉", "success");

      localStorage.removeItem("cart");
      localStorage.removeItem("coupon");

      setTimeout(() => {
        this.showPayment = false;
        this.loadCart();
        this.$router.push("/");
      }, 1200);
    },

    showMessage(msg, type = "success") {
      this.toast = msg;
      this.toastType = type;
      this.showToast = true;

      setTimeout(() => {
        this.showToast = false;
      }, 2000);
    },
  },
};
</script>

<style>
.payment-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.payment-box {
  background: #020617;
  border: 1px solid rgba(74, 222, 128, 0.3);
  padding: 24px;
  border-radius: 16px;
  width: 95%;
  max-width: 420px;
}

.pay-input {
  width: 100%;
  background: #020617;
  border: 1px solid #1e293b;
  padding: 12px;
  border-radius: 10px;
  margin-bottom: 12px;
  outline: none;
  color: white;
}

.pay-input:focus {
  border-color: #4ade80;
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
</style>
