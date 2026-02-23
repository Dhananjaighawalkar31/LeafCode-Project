<template>
  <div
    class="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6"
  >
    <div class="w-full max-w-md bg-slate-900 rounded-2xl p-8 shadow-2xl">
      <!-- ✅ Back Button -->
      <button
        @click="$router.back()"
        class="text-slate-400 hover:text-white mb-4"
      >
        ← Back
      </button>

      <h1 class="text-3xl font-bold mb-2">Create Account</h1>
      <p class="text-slate-400 mb-6">Join LeafCode 🍃</p>

      <!-- Name -->
      <input v-model="name" placeholder="Full Name" class="input" />

      <!-- Email -->
      <input v-model="email" placeholder="Email Address" class="input" />

      <!-- Password -->
      <input
        v-model="password"
        type="password"
        placeholder="Password"
        class="input"
      />

      <!-- Confirm Password -->
      <input
        v-model="confirmPassword"
        type="password"
        placeholder="Confirm Password"
        class="input"
      />

      <!-- Submit -->
      <button
        @click="handleSignup"
        class="w-full bg-green-400 text-black font-semibold py-3 rounded-xl mt-4 hover:bg-green-300 transition"
      >
        Sign Up
      </button>
    </div>

    <!-- ✅ Toast -->
    <div v-if="showToast" :class="['toast', toastType]">
      {{ toastMessage }}
    </div>
  </div>
</template>

<script>
export default {
  name: "SignUp",

  data() {
    return {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",

      toastMessage: "",
      toastType: "success",
      showToast: false,
    };
  },

  methods: {
    handleSignup() {
      // ✅ Validations
      if (
        !this.name ||
        !this.email ||
        !this.password ||
        !this.confirmPassword
      ) {
        return this.showToastMsg("All fields are required", "error");
      }

      if (!this.validEmail(this.email)) {
        return this.showToastMsg("Invalid email format", "error");
      }

      if (this.password.length < 6) {
        return this.showToastMsg(
          "Password must be at least 6 characters",
          "error",
        );
      }

      if (this.password !== this.confirmPassword) {
        return this.showToastMsg("Passwords do not match", "error");
      }

      // ✅ Store user (mock)
      const user = {
        name: this.name,
        email: this.email,
        password: this.password,
      };

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("loggedIn", "true");

      this.showToastMsg("Signup successful 🎉", "success");

      setTimeout(() => {
        this.$router.push("/");
      }, 1200);
    },

    validEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },

    showToastMsg(msg, type) {
      this.toastMessage = msg;
      this.toastType = type;
      this.showToast = true;

      setTimeout(() => {
        this.showToast = false;
      }, 2500);
    },
  },
};
</script>

<style>
.input {
  width: 100%;
  background: #020617;
  border: 1px solid #1e293b;
  padding: 12px;
  border-radius: 10px;
  margin-bottom: 12px;
  outline: none;
}

.input:focus {
  border-color: #4ade80;
}

/* ✅ Toast */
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
