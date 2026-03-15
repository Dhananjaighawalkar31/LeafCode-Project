<template>
  <div class="min-h-screen bg-slate-950 text-white flex flex-col">
    <Navbar />

    <!-- HERO -->
    <section class="relative px-4 sm:px-6 lg:px-20 pt-16 pb-20">
      <div class="absolute inset-0 hero-glow"></div>

      <div class="relative grid lg:grid-cols-2 gap-10 items-center">
        <div class="animate-hero-text">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Learn Smarter with
            <span class="text-green-400">LeafCode 🍃</span>
          </h1>

          <p class="text-slate-400 mt-6 text-base sm:text-lg">
            Master development skills with beautifully crafted courses.
          </p>

          <router-link
            to="/explore"
            class="inline-block mt-8 bg-green-400 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:bg-green-300 hover:scale-105 transition-all duration-300"
          >
            Explore Courses
          </router-link>
        </div>

        <div class="animate-hero-image">
          <img
            :src="backendURL + '/images/hero-laptop.png'"
            class="w-full max-w-md sm:max-w-lg lg:max-w-xl mx-auto object-contain"
          />
        </div>
      </div>
    </section>

    <!-- CATEGORY CAROUSEL -->
    <section class="px-4 sm:px-6 lg:px-20 pb-16">
      <h2 class="text-2xl sm:text-3xl font-bold mb-6">Browse Categories</h2>

      <div
        class="relative max-w-5xl mx-auto"
        @mouseenter="pauseAutoSlide"
        @mouseleave="startAutoSlide"
      >
        <!-- CARD -->
        <div class="relative group rounded-2xl overflow-hidden">
          <img
            v-if="categories[index]"
            :src="backendURL + categories[index].image"
            class="w-full h-[220px] sm:h-[280px] md:h-[340px] lg:h-[420px] object-contain bg-slate-900 transition-transform duration-700 ease-in-out group-hover:scale-105"
          />

          <!-- Hover Overlay -->
          <div
            class="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500"
          >
            <h3
              class="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 transform translate-y-6 group-hover:translate-y-0 transition-all duration-500"
            >
              {{ categories[index].name }}
            </h3>

            <button
              @click.stop="goToCategory(categories[index].name)"
              class="bg-green-400 text-black px-5 sm:px-6 py-2 rounded-lg font-semibold hover:bg-green-300 transition-all duration-300 transform translate-y-6 group-hover:translate-y-0"
            >
              Explore
            </button>
          </div>
        </div>

        <!-- PREV -->
        <button @click="prev" class="nav-btn left-2 sm:left-3">
          <i class="fa-solid fa-arrow-left"></i>
        </button>

        <!-- NEXT -->
        <button @click="next" class="nav-btn right-2 sm:right-3">
          <i class="fa-solid fa-arrow-right"></i>
        </button>

        <!-- DOTS -->
        <div class="flex justify-center gap-3 mt-4">
          <span
            v-for="(cat, i) in categories"
            :key="cat.name"
            @click="index = i"
            class="w-2.5 h-2.5 rounded-full cursor-pointer transition-all duration-300"
            :class="
              index === i
                ? 'bg-green-400 scale-125'
                : 'bg-slate-600 hover:bg-slate-400'
            "
          ></span>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>
<script>
import Navbar from "./Navbar.vue";
import Footer from "./Footer.vue";

export default {
  name: "Home",
  components: { Navbar, Footer },

  data() {
    return {
      // backendURL:
      //   window.location.hostname === "localhost"
      //     ? "http://localhost:5000"
      //     : "http://192.168.21.125:5000",
      backendURL:
        window.location.hostname === "localhost"
          ? "http://localhost:5000"
          : "https://leafcode-project-production.up.railway.app",
      interval: null,
      index: 0,
      categories: [
        { name: "Java", image: "/images/categories/java.png" },
        { name: "Python", image: "/images/categories/python.png" },
        { name: "SQL", image: "/images/categories/sql.png" },
        { name: "AI", image: "/images/categories/ai.png" },
        { name: "Web Dev", image: "/images/categories/web.png" },
      ],
    };
  },

  mounted() {
    this.startAutoSlide();
  },

  beforeUnmount() {
    clearInterval(this.interval);
  },

  methods: {
    startAutoSlide() {
      clearInterval(this.interval);
      this.interval = setInterval(this.next, 3000);
    },

    pauseAutoSlide() {
      clearInterval(this.interval);
    },

    next() {
      this.index = (this.index + 1) % this.categories.length;
    },

    prev() {
      this.index =
        (this.index - 1 + this.categories.length) % this.categories.length;
    },

    goToCategory(category) {
      this.$router.push({
        path: "/explore",
        query: { category },
      });
    },
  },
};
</script>
<style>
.hero-glow {
  background: radial-gradient(
    circle at 20% 30%,
    rgba(74, 222, 128, 0.12),
    transparent 40%
  );
}

/* Animations */
.animate-hero-text {
  animation: fadeUp 0.9s ease;
}

.animate-hero-image {
  animation: fadeRight 1.1s ease;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeRight {
  from {
    opacity: 0;
    transform: translateX(60px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Nav Buttons */
.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.45);
  width: 42px;
  height: 42px;
  border-radius: 999px;
  color: #4ade80;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.3s;
}

.nav-btn:hover {
  background: rgba(0, 0, 0, 0.7);
}
</style>
