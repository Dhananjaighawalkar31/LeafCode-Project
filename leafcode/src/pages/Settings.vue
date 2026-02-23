<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <Navbar />

    <div class="max-w-5xl mx-auto p-6 sm:p-10">
      <!-- Header -->
      <div class="flex justify-between items-center mb-10">
        <div>
          <h1 class="text-3xl font-bold">Account Settings ⚙️</h1>
          <p class="text-slate-400 text-sm">Manage your profile and security</p>
        </div>

        <button
          @click="$router.back()"
          class="px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition"
        >
          ← Back
        </button>
      </div>

      <div class="grid md:grid-cols-3 gap-8">
        <!-- LEFT PROFILE CARD -->
        <div class="bg-slate-900 rounded-xl p-6 h-fit shadow">
          <div class="flex flex-col items-center text-center">
            <div class="avatar">
              {{ initials }}
            </div>

            <h2 class="mt-4 text-lg font-semibold">
              {{ name }}
            </h2>

            <p class="text-slate-400 text-sm">
              {{ email }}
            </p>
          </div>
        </div>

        <!-- RIGHT SETTINGS -->
        <div class="md:col-span-2 space-y-8">
          <!-- PROFILE INFO -->
          <div class="bg-slate-900 rounded-xl p-6 shadow">
            <h2 class="text-xl font-semibold mb-4">Profile Information</h2>

            <div class="space-y-4">
              <div>
                <label class="label">Full Name</label>
                <input v-model="editName" class="input" />
              </div>

              <div>
                <label class="label">Email</label>
                <input v-model="editEmail" class="input" />
              </div>

              <button
                @click="saveProfile"
                class="bg-green-400 text-black font-semibold px-5 py-2 rounded-lg hover:bg-green-300 transition"
              >
                Save Changes
              </button>
            </div>
          </div>

          <!-- PASSWORD -->
          <div class="bg-slate-900 rounded-xl p-6 shadow">
            <h2 class="text-xl font-semibold mb-4">
              Change Password
              <i class="fa-solid fa-lock" style="color: rgb(99, 230, 190)"></i>
            </h2>

            <div class="space-y-3">
              <input
                v-model="currentPassword"
                type="password"
                placeholder="Current Password"
                class="input"
              />

              <input
                v-model="newPassword"
                type="password"
                placeholder="New Password"
                class="input"
              />

              <input
                v-model="confirmPassword"
                type="password"
                placeholder="Confirm New Password"
                class="input"
              />

              <button
                @click="changePassword"
                class="bg-purple-500 hover:bg-purple-400 px-5 py-2 rounded-lg font-semibold transition"
              >
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ✅ Toast -->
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
      name: "",
      email: "",
      password: "",

      editName: "",
      editEmail: "",

      currentPassword: "",
      newPassword: "",
      confirmPassword: "",

      toast: "",
      toastType: "success",
      showToast: false,
    };
  },

  computed: {
    initials() {
      if (!this.name) return "U";
      return this.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    },
  },

  mounted() {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      this.$router.push("/login");
      return;
    }

    this.name = user.name;
    this.email = user.email;
    this.password = user.password;

    this.editName = user.name;
    this.editEmail = user.email;
  },

  methods: {
    saveProfile() {
      if (!this.editName || !this.editEmail) {
        return this.showMessage("Fields cannot be empty", "error");
      }

      const updatedUser = {
        name: this.editName,
        email: this.editEmail,
        password: this.password,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      this.name = this.editName;
      this.email = this.editEmail;

      this.showMessage("Profile updated ✅");
    },

    changePassword() {
      if (!this.currentPassword || !this.newPassword || !this.confirmPassword) {
        return this.showMessage("Fill all password fields", "error");
      }

      if (this.currentPassword !== this.password) {
        return this.showMessage("Current password incorrect ❌", "error");
      }

      if (this.newPassword.length < 4) {
        return this.showMessage("Password too short", "error");
      }

      if (this.newPassword !== this.confirmPassword) {
        return this.showMessage("Passwords do not match", "error");
      }

      const updatedUser = {
        name: this.name,
        email: this.email,
        password: this.newPassword,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));
      this.password = this.newPassword;

      this.currentPassword = "";
      this.newPassword = "";
      this.confirmPassword = "";

      this.showMessage("Password changed 🔐");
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
.avatar {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: linear-gradient(to right, #4ade80, #22c55e);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 22px;
  color: black;
}

.label {
  display: block;
  font-size: 13px;
  margin-bottom: 6px;
  color: #94a3b8;
}

.input {
  width: 100%;
  background: #020617;
  border: 1px solid #1e293b;
  padding: 10px 12px;
  border-radius: 10px;
  outline: none;
  transition: 0.2s;
}

.input:focus {
  border-color: #4ade80;
}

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
