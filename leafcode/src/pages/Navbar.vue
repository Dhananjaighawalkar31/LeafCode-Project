<template>
  <div
    class="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 w-full h-[75px] flex items-center justify-between px-4 sm:px-6 lg:px-8 shadow-lg backdrop-blur-md relative z-50"
  >
    <!-- LEFT -->
    <div class="flex items-center gap-6 sm:gap-10">
      <!-- Logo -->
      <h1
        class="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-green-500 text-xl sm:text-2xl lg:text-3xl whitespace-nowrap hover:scale-105 transition duration-300 cursor-pointer"
        @click="$router.push('/')"
      >
        LeafCode🍃
      </h1>

      <!-- Explore Dropdown -->
      <div class="relative">
        <button
          ref="exploreBtn"
          @click.stop="toggleDropdown"
          class="text-sm sm:text-base lg:text-lg font-semibold text-green-300 hover:text-green-400 transition flex items-center gap-1"
        >
          Explore
          <span
            :class="showDropdown ? 'rotate-180' : ''"
            class="transition-transform duration-300 animate-spin"
          >
            ▾
          </span>
        </button>

        <!-- Dropdown -->
        <transition name="fade">
          <div
            v-if="showDropdown"
            ref="dropdown"
            class="absolute top-10 left-0 bg-slate-800/95 border border-green-400/20 rounded-xl shadow-2xl p-3 w-44"
          >
            <div
              v-for="cat in categories"
              :key="cat"
              @click="selectCategory(cat)"
              class="px-3 py-2 rounded-lg hover:bg-slate-700 cursor-pointer transition"
            >
              {{ cat }}
            </div>
          </div>
        </transition>
      </div>
    </div>

    <!-- DESKTOP RIGHT -->
    <div class="hidden lg:flex items-center gap-6">
      <!-- Search -->
      <div
        class="w-80 h-11 border border-green-400/30 rounded-full px-5 flex gap-3 items-center bg-slate-800/50 hover:bg-slate-800/80 hover:border-green-400/60 transition focus-within:ring-2 focus-within:ring-green-400/50"
      >
        <i class="fa-solid fa-magnifying-glass text-green-400"></i>
        <input
          v-model="search"
          @keyup.enter="performSearch"
          class="outline-none text-green-300 bg-transparent placeholder:text-green-400/60 flex-1 text-sm"
          placeholder="Search courses..."
        />
      </div>

      <!-- Signup -->
      <router-link to="/signup">
        <button class="nav-btn-primary">SignUp</button>
      </router-link>

      <!-- Login -->
      <router-link to="/login">
        <button class="nav-btn-secondary">Login</button>
      </router-link>

      <!-- Cart -->
      <router-link to="/cart">
        <div class="relative cursor-pointer animate-bounce">
          <i
            class="fa-solid fa-cart-shopping text-green-400 fa-lg hover:text-green-300 hover:scale-125 transition"
          ></i>

          <span
            v-if="cartCount > 0"
            class="absolute -top-2 -right-2 bg-green-400 text-black text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold"
          >
            {{ cartCount }}
          </span>
        </div>
      </router-link>
      <!-- Theme Toggle -->
      <!-- <button @click="toggleTheme" class="theme-toggle-btn">
        <i
          :class="isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'"
          class="fa-lg"
        ></i>
      </button> -->
      <!-- Profile -->
      <div class="relative">
        <button @click.stop="toggleProfileMenu" class="profile-btn">
          <i class="fa-solid fa-user"></i>
        </button>

        <transition name="fade">
          <div
            v-if="showProfileMenu"
            class="profile-dropdown"
            ref="profileMenu"
          >
            <div @click="goTo('/learning')">My Learning</div>
            <div @click="goTo('/cart')">My Cart</div>
            <div @click="goTo('/wishlist')">Wishlist</div>
            <div @click="goTo('/settings')">Account Settings</div>
            <div @click="goTo('/payments')">Payment Methods</div>
            <div @click="goTo('/subscriptions')">Subscriptions</div>
            <div class="logout" @click="logout">Logout</div>
          </div>
        </transition>
      </div>
    </div>

    <!-- MOBILE RIGHT -->
    <div class="lg:hidden flex items-center gap-5">
      <!-- Search -->
      <button @click.stop="toggleSearch">
        <i class="fa-solid fa-magnifying-glass fa-lg text-green-400"></i>
      </button>

      <!-- Cart -->
      <router-link to="/cart">
        <div class="relative">
          <i class="fa-solid fa-cart-shopping fa-lg text-green-400"></i>
          <span
            v-if="cartCount > 0"
            class="absolute -top-2 -right-2 bg-green-400 text-black text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold"
          >
            {{ cartCount }}
          </span>
        </div>
      </router-link>

      <!-- Hamburger -->
      <button @click.stop="isOpen = true">
        <i class="fa-solid fa-bars fa-lg text-green-400"></i>
      </button>
    </div>

    <!-- ✅ MOBILE SEARCH PANEL -->
    <transition name="slide">
      <div
        v-if="searchOpen"
        ref="searchPanel"
        class="lg:hidden absolute top-[75px] left-0 w-full bg-slate-900 border-b border-green-400/20 px-4 py-3"
      >
        <div
          class="h-11 border border-green-400/30 rounded-full px-4 flex items-center gap-3 bg-slate-800/50"
        >
          <i class="fa-solid fa-magnifying-glass text-green-400"></i>
          <input
            v-model="search"
            @keyup.enter="performSearch"
            class="outline-none bg-transparent text-green-300 flex-1 text-sm"
            placeholder="Search courses..."
          />
        </div>
      </div>
    </transition>

    <!-- ✅ MOBILE DRAWER -->
    <transition name="drawer">
      <div
        v-if="isOpen"
        class="fixed inset-0 bg-black/50 z-40 lg:hidden"
        @click="isOpen = false"
      >
        <div
          class="absolute right-0 top-0 h-full w-64 bg-slate-900 shadow-2xl p-6"
          @click.stop
        >
          <button
            @click="isOpen = false"
            class="text-slate-400 hover:text-white mb-6"
          >
            ✕ Close
          </button>

          <div class="flex flex-col gap-4 text-lg">
            <router-link to="/explore" @click="isOpen = false"
              >Explore</router-link
            >
            <router-link to="/signup" @click="isOpen = false"
              >SignUp</router-link
            >
            <router-link to="/login" @click="isOpen = false">Login</router-link>
            <router-link to="/cart" @click="isOpen = false"
              >Cart 🛒</router-link
            >
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isOpen: false,
      searchOpen: false,
      showDropdown: false,
      search: "",
      showProfileMenu: false,
      categories: ["Java", "Python", "SQL", "AI", "Web Dev"],
      isDark: false,
    };
  },

  computed: {
    cartCount() {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      return cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    },
  },

  mounted() {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      this.isDark = true;
    }
    document.addEventListener("click", this.handleOutsideClick);
    window.addEventListener("cart-updated", this.syncCart);
  },

  beforeUnmount() {
    document.removeEventListener("click", this.handleOutsideClick);
    window.removeEventListener("cart-updated", this.syncCart);
  },

  methods: {
    syncCart() {
      this.$forceUpdate(); // refresh badge
    },

    toggleDropdown() {
      this.showDropdown = !this.showDropdown;
    },

    toggleSearch() {
      this.searchOpen = !this.searchOpen;
    },
    toggleProfileMenu() {
      this.showProfileMenu = !this.showProfileMenu;
    },

    goTo(path) {
      this.$router.push(path);
      this.showProfileMenu = false;
    },

    logout() {
      localStorage.removeItem("loggedIn");
      this.$router.push("/");
    },
    handleOutsideClick(event) {
      const dropdown = this.$refs.dropdown;
      const button = this.$refs.exploreBtn;
      const searchPanel = this.$refs.searchPanel;
      const profileMenu = this.$refs.profileMenu;

      if (
        this.showProfileMenu &&
        profileMenu &&
        !profileMenu.contains(event.target)
      ) {
        this.showProfileMenu = false;
      }
      if (
        this.showDropdown &&
        dropdown &&
        !dropdown.contains(event.target) &&
        !button.contains(event.target)
      ) {
        this.showDropdown = false;
      }

      if (
        this.searchOpen &&
        searchPanel &&
        !searchPanel.contains(event.target)
      ) {
        this.searchOpen = false;
      }
    },

    selectCategory(category) {
      this.$router.push({
        path: "/explore",
        query: { category },
      });
      this.showDropdown = false;
    },

    performSearch() {
      if (!this.search.trim()) return;

      this.$router.push({
        path: "/explore",
        query: { search: this.search },
      });

      this.searchOpen = false;
      this.showDropdown = false;
    },
    toggleTheme() {
      this.isDark = !this.isDark;

      if (this.isDark) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    },
  },
};
</script>

<style>
.nav-btn-primary {
  background: linear-gradient(to right, #4ade80, #22c55e);
  color: white;
  font-weight: 600;
  padding: 8px 18px;
  border-radius: 999px;
  transition: 0.3s;
}
.nav-btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 0 18px rgba(74, 222, 128, 0.45);
}

.nav-btn-secondary {
  border: 2px solid #4ade80;
  color: #4ade80;
  font-weight: 600;
  padding: 6px 18px;
  border-radius: 999px;
  transition: 0.3s;
}
.nav-btn-secondary:hover {
  background: #4ade80;
  color: black;
}

/* Fade */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Slide */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Drawer */
.drawer-enter-active,
.drawer-leave-active {
  transition: all 0.3s ease;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from .absolute,
.drawer-leave-to .absolute {
  transform: translateX(100%);
}
.profile-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(74, 222, 128, 0.15);
  color: #4ade80;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.3s;
}

.profile-btn:hover {
  background: rgba(74, 222, 128, 0.3);
  transform: scale(1.05);
}

.profile-dropdown {
  position: absolute;
  right: 0;
  top: 48px;
  width: 210px;
  background: #020617;
  border: 1px solid rgba(74, 222, 128, 0.25);
  border-radius: 14px;
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.45);
  padding: 10px 0;
  z-index: 999;
}

.profile-dropdown div {
  padding: 10px 18px;
  cursor: pointer;
  transition: 0.2s;
  font-size: 14px;
}

.profile-dropdown div:hover {
  background: rgba(74, 222, 128, 0.08);
  color: #4ade80;
}

.logout {
  border-top: 1px solid #1e293b;
  margin-top: 6px;
  color: #f87171;
}
</style>
