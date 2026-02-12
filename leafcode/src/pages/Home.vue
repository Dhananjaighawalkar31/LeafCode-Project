<template>
  <div class="min-h-screen bg-slate-950">
    <Navbar />

    <div class="p-6 lg:p-10">
      <h1 class="text-3xl font-bold text-white mb-2">Featured Courses</h1>

      <p class="text-slate-400 mb-8">
        Learn skills across multiple domains with LeafCode 🍃
      </p>

      <!-- Loading -->
      <div v-if="loading" class="text-white">Loading courses...</div>

      <!-- Courses Grid -->
      <div
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <div
          v-for="course in courses"
          :key="course.id"
          class="bg-slate-900 rounded-xl overflow-hidden shadow hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
        >
          <!-- Thumbnail -->
          <img :src="course.thumbnail" class="w-full h-40 object-cover" />

          <div class="p-4 space-y-2">
            <!-- Title -->
            <h2 class="text-lg font-semibold text-white line-clamp-2">
              {{ course.title }}
            </h2>

            <!-- Description -->
            <p class="text-sm text-slate-400 line-clamp-2">
              {{ course.description }}
            </p>

            <!-- Tutor -->
            <div class="flex items-center gap-2 mt-3">
              <img
                :src="course.avatar"
                class="w-8 h-8 rounded-full object-cover"
              />
              <span class="text-sm text-slate-300">
                {{ course.name }}
              </span>
            </div>

            <!-- Level + Price -->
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

            <!-- Button -->
            <button
              class="w-full mt-3 bg-green-400 text-black font-semibold py-2 rounded-lg hover:bg-green-300 transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from "./Navbar.vue";

export default {
  name: "Home",

  components: {
    Navbar,
  },

  data() {
    return {
      courses: [],
      loading: true,
    };
  },

  async mounted() {
    try {
      const res = await fetch("http://localhost:5000/api/courses");
      const data = await res.json();

      this.courses = data;
    } catch (err) {
      console.error("API Error:", err);
    } finally {
      this.loading = false;
    }
  },
};
</script>

<!-- <script setup lang="ts">
import Navbar from "./Navbar.vue";
</script>
<template>
  <Navbar></Navbar>
</template> -->

<!-- <template>
  <div class="min-h-screen bg-gray-100 p-8">

    <h1 class="text-3xl font-bold mb-2">Featured Courses</h1>
    <p class="text-gray-600 mb-8">
      Learn skills across multiple domains with LeafCode 🍃
    </p>


    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div
        v-for="course in courses"
        :key="course.id"
        class="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden"
      >

        <img
          :src="course.thumbnail"
          alt="course"
          class="h-40 w-full object-cover"
        />

        <div class="p-4 space-y-2">

          <h2 class="font-semibold text-lg line-clamp-2">
            {{ course.title }}
          </h2>


          <p class="text-sm text-gray-600 line-clamp-2">
            {{ course.description }}
          </p>


          <div class="flex items-center gap-2 mt-2">
            <img :src="course.instructor.avatar" class="w-8 h-8 rounded-full" />
            <span class="text-sm text-gray-700">
              {{ course.instructor.name }}
            </span>
          </div>


          <div class="flex justify-between text-sm text-gray-600">
            <span>⭐ {{ course.rating }}</span>
            <span>{{ course.duration }}</span>
          </div>


          <div class="flex justify-between items-center">
            <span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
              {{ course.level }}
            </span>
            <span class="font-bold text-lg">₹{{ course.price }}</span>
          </div>


          <button
            class="w-full mt-3 bg-black text-white py-2 rounded hover:bg-gray-800"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Home",

  data() {
    return {
      courses: [],
      domains: [
        "Web Development",
        "UI/UX Design",
        "Data Science",
        "DevOps",
        "Mobile Development",
        "Cloud Computing",
      ],
      formats: [
        "Bootcamp",
        "Masterclass",
        "Complete Guide",
        "Hands-on Training",
      ],
      levels: ["Beginner", "Intermediate", "Advanced"],
      instructors: [
        {
          name: "Akira Sensei",
          avatar:
            "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
        },
        {
          name: "Rohan Verma",
          avatar:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
        },
        {
          name: "Sarah Johnson",
          avatar: "https://images.unsplash.com/photo-1544725176-7c40e5a2c9f9",
        },
      ],
      images: [
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
        "https://images.unsplash.com/photo-1509062522246-3755977927d7",
        "https://images.unsplash.com/photo-1518770660439-4636190af475",
      ],
    };
  },

  mounted() {
    this.generateCourses(12);
  },

  methods: {
    generateCourses(count) {
      for (let i = 0; i < count; i++) {
        const domain = this.domains[i % this.domains.length];
        const format = this.formats[i % this.formats.length];
        const instructor = this.instructors[i % this.instructors.length];

        this.courses.push({
          id: i + 1,
          title: `${domain} ${format}`,
          description: `Learn ${domain} from scratch with hands-on projects and real-world examples.`,
          thumbnail: this.images[i % this.images.length],
          instructor,
          level: this.levels[i % this.levels.length],
          duration: `${8 + i} hours`,
          rating: (Math.random() * 1.5 + 3.5).toFixed(1),
          price: 999 + i * 100,
        });
      }
    },
  },
};
</script> -->
<!-- <script setup lang="ts">
import Navbar from "./Navbar.vue";
</script>
<template>
  <Navbar></Navbar>
</template> -->

<!-- <template>
  <div class="min-h-screen bg-gray-100 p-8">

    <h1 class="text-3xl font-bold mb-2">Featured Courses</h1>
    <p class="text-gray-600 mb-8">
      Learn skills across multiple domains with LeafCode 🍃
    </p>


    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div
        v-for="course in courses"
        :key="course.id"
        class="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden"
      >

        <img
          :src="course.thumbnail"
          alt="course"
          class="h-40 w-full object-cover"
        />

        <div class="p-4 space-y-2">

          <h2 class="font-semibold text-lg line-clamp-2">
            {{ course.title }}
          </h2>


          <p class="text-sm text-gray-600 line-clamp-2">
            {{ course.description }}
          </p>


          <div class="flex items-center gap-2 mt-2">
            <img :src="course.instructor.avatar" class="w-8 h-8 rounded-full" />
            <span class="text-sm text-gray-700">
              {{ course.instructor.name }}
            </span>
          </div>


          <div class="flex justify-between text-sm text-gray-600">
            <span>⭐ {{ course.rating }}</span>
            <span>{{ course.duration }}</span>
          </div>


          <div class="flex justify-between items-center">
            <span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
              {{ course.level }}
            </span>
            <span class="font-bold text-lg">₹{{ course.price }}</span>
          </div>


          <button
            class="w-full mt-3 bg-black text-white py-2 rounded hover:bg-gray-800"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Home",

  data() {
    return {
      courses: [],
      domains: [
        "Web Development",
        "UI/UX Design",
        "Data Science",
        "DevOps",
        "Mobile Development",
        "Cloud Computing",
      ],
      formats: [
        "Bootcamp",
        "Masterclass",
        "Complete Guide",
        "Hands-on Training",
      ],
      levels: ["Beginner", "Intermediate", "Advanced"],
      instructors: [
        {
          name: "Akira Sensei",
          avatar:
            "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
        },
        {
          name: "Rohan Verma",
          avatar:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
        },
        {
          name: "Sarah Johnson",
          avatar: "https://images.unsplash.com/photo-1544725176-7c40e5a2c9f9",
        },
      ],
      images: [
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
        "https://images.unsplash.com/photo-1509062522246-3755977927d7",
        "https://images.unsplash.com/photo-1518770660439-4636190af475",
      ],
    };
  },

  mounted() {
    this.generateCourses(12);
  },

  methods: {
    generateCourses(count) {
      for (let i = 0; i < count; i++) {
        const domain = this.domains[i % this.domains.length];
        const format = this.formats[i % this.formats.length];
        const instructor = this.instructors[i % this.instructors.length];

        this.courses.push({
          id: i + 1,
          title: `${domain} ${format}`,
          description: `Learn ${domain} from scratch with hands-on projects and real-world examples.`,
          thumbnail: this.images[i % this.images.length],
          instructor,
          level: this.levels[i % this.levels.length],
          duration: `${8 + i} hours`,
          rating: (Math.random() * 1.5 + 3.5).toFixed(1),
          price: 999 + i * 100,
        });
      }
    },
  },
};
</script> -->
