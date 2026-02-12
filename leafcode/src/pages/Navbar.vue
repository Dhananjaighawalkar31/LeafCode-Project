<template>
  <div
    class="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 w-full h-[75px] flex justify-between items-center px-8 shadow-lg border-b border-green-400/20 backdrop-blur-md"
  >
    <!-- Logo and Brand -->
    <div class="flex justify-between items-center gap-12">
      <h1
        class="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-green-500 font-heading text-3xl hover:scale-105 transition-transform duration-300 cursor-pointer"
      >
        LeafCode🍃
      </h1>
      <router-link
        to="/Explore"
        class="text-lg font-semibold text-green-300 hover:text-green-400 transition-colors duration-300 relative group"
      >
        Explore
        <span
          class="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-green-400 to-green-300 group-hover:w-full transition-all duration-300"
        ></span>
      </router-link>
    </div>

    <!-- Desktop Navigation -->
    <div class="hidden lg:flex items-center justify-center gap-6 font-body">
      <!-- Search Bar -->
      <div
        class="w-80 h-11 border border-green-400/30 rounded-full px-5 py-2.5 flex gap-3 items-center bg-slate-800/50 hover:bg-slate-800/80 hover:border-green-400/60 transition-all duration-300 focus-within:ring-2 focus-within:ring-green-400/50"
      >
        <i class="fa-solid fa-magnifying-glass text-green-400"></i>
        <input
          class="outline-none text-green-300 bg-transparent placeholder:text-green-400/60 placeholder:text-base flex-1 text-sm"
          placeholder="Search courses..."
        />
      </div>

      <!-- SignUp Button -->
      <router-link to="/SignUp">
        <button
          class="bg-gradient-to-r from-green-400 to-green-500 text-white font-semibold rounded-full px-8 py-2.5 hover:shadow-lg hover:shadow-green-400/50 hover:-translate-y-1 transition-all duration-300 hover:from-green-500 hover:to-green-600"
        >
          SignUp
        </button>
      </router-link>

      <!-- Login Button -->
      <router-link to="/Login">
        <button
          class="border-2 border-green-400 text-green-400 font-semibold rounded-full px-8 py-2 hover:bg-green-400 hover:text-white hover:shadow-lg hover:shadow-green-400/50 hover:-translate-y-1 transition-all duration-300"
        >
          Login
        </button>
      </router-link>

      <!-- Cart Icon -->
      <router-link to="/Cart" class="hidden lg:flex items-center justify-center"
        ><i
          class="fa-solid fa-cart-shopping text-green-400 fa-lg hover:text-green-300 hover:scale-125 transition-all duration-300 cursor-pointer"
        ></i
      ></router-link>
    </div>
    <!-- Mobile Menu Toggle -->
    <div class="lg:hidden flex items-center gap-6">
      <template v-if="!searchOpen">
        <button
          @click="showSearch"
          class="lg:hidden text-green-400 hover:text-green-300 transition-colors"
        >
          <i class="fa-solid fa-magnifying-glass fa-lg"></i>
        </button>

        <button
          @click="isOpen = true"
          class="lg:hidden text-green-400 hover:text-green-300 transition-colors"
        >
          <i class="fa-solid fa-bars fa-lg"></i>
        </button>
      </template>
      <template v-else>
        <div
          v-if="searchOpen"
          class="lg:hidden w-56 h-10 border border-green-400/30 rounded-full px-4 py-2 flex gap-3 items-center bg-slate-800/50"
        >
          <i class="fa-solid fa-magnifying-glass text-green-400"></i>
          <input
            class="outline-none text-green-300 bg-transparent placeholder:text-green-400/60 placeholder:text-sm flex-1"
            placeholder="Search..."
          />
        </div>
        <button
          @click="showSearch"
          class="text-slate-400 hover:text-slate-300 transition-colors"
        >
          <i class="fa-solid fa-xmark fa-lg"></i>
        </button>
      </template>
    </div>
  </div>

  <!-- Mobile Sidebar Overlay -->
  <div
    v-if="isOpen"
    @click="closeSidebar"
    class="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300"
  ></div>

  <!-- Mobile Sidebar -->
  <div
    class="fixed top-0 right-0 h-full w-72 bg-gradient-to-b from-slate-900 to-slate-800 shadow-2xl z-50 transform transition-transform duration-300"
    :class="isOpen ? 'translate-x-0' : 'translate-x-full'"
  >
    <!-- Sidebar Header -->
    <div
      class="flex justify-between items-center p-6 border-b border-green-400/20"
    >
      <h2
        class="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-green-500 font-heading text-2xl"
      >
        Menu
      </h2>

      <button
        @click="closeSidebar"
        class="text-slate-400 hover:text-slate-300 transition-colors"
      >
        <i class="fa-solid fa-xmark fa-xl"></i>
      </button>
    </div>

    <!-- Sidebar Search Bar -->
    <div
      v-if="searchOpen"
      class="lg:hidden w-48 h-10 border border-green-400/30 rounded-full mx-4 mt-4 px-4 py-2 flex gap-3 items-center bg-slate-800/50"
    >
      <i class="fa-solid fa-magnifying-glass text-green-400"></i>
      <input
        class="outline-none text-green-300 bg-transparent placeholder:text-green-400/60 placeholder:text-xs flex-1"
        placeholder="Search..."
      />
    </div>

    <!-- Sidebar Links -->
    <div class="flex flex-col gap-3 p-6 font-body">
      <router-link
        to="/SignUp"
        class="bg-gradient-to-r from-green-400 to-green-500 text-white py-3 rounded-xl text-center font-semibold hover:shadow-lg hover:shadow-green-400/50 hover:-translate-y-1 transition-all duration-300"
        @click="closeSidebar"
      >
        SignUp
      </router-link>

      <router-link
        to="/Login"
        class="border-2 border-green-400 text-green-400 py-3 rounded-xl text-center font-semibold hover:bg-green-400 hover:text-white hover:shadow-lg hover:shadow-green-400/50 hover:-translate-y-1 transition-all duration-300"
        @click="closeSidebar"
      >
        Login
      </router-link>

      <router-link
        to="/Cart"
        class="border-2 border-green-400/50 text-green-400 py-3 rounded-xl text-center font-semibold hover:border-green-400 hover:bg-green-400/10 transition-all duration-300"
        @click="closeSidebar"
      >
        🛒 Cart
      </router-link>

      <router-link
        to="/Explore"
        class="text-green-400 py-3 rounded-xl text-center font-semibold hover:bg-green-400/10 transition-all duration-300 border border-green-400/30"
        @click="closeSidebar"
      >
        Explore
      </router-link>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      isOpen: false,
      searchOpen: false,
    };
  },
  methods: {
    closeSidebar() {
      this.isOpen = false;
    },
    showSearch() {
      this.searchOpen = !this.searchOpen;
    },
  },
};
</script>
