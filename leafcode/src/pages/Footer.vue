<template>
  <footer class="bg-slate-950 border-t border-green-400/10 mt-20">
    <div class="max-w-7xl mx-auto px-6 lg:px-16 py-14">
      <!-- ✅ Top Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-10 text-sm">
        <!-- Column 1 -->
        <div>
          <h3 class="text-white font-semibold mb-4">About</h3>
          <ul class="space-y-2 text-slate-400">
            <li><a href="#" class="hover:text-green-400">About us</a></li>
            <li><a href="#" class="hover:text-green-400">Careers</a></li>
            <li><a href="#" class="hover:text-green-400">Contact us</a></li>
            <li><a href="#" class="hover:text-green-400">Blog</a></li>
          </ul>
        </div>

        <!-- Column 2 -->
        <div>
          <h3 class="text-white font-semibold mb-4">Discover LeafCode</h3>
          <ul class="space-y-2 text-slate-400">
            <li>
              <a href="#" class="hover:text-green-400">Explore Courses</a>
            </li>
            <li><a href="#" class="hover:text-green-400">Learning Paths</a></li>
            <li><a href="#" class="hover:text-green-400">Pricing</a></li>
            <li><a href="#" class="hover:text-green-400">Help & Support</a></li>
          </ul>
        </div>

        <!-- Column 3 -->
        <div>
          <h3 class="text-white font-semibold mb-4">For Business</h3>
          <ul class="space-y-2 text-slate-400">
            <li>
              <a href="#" class="hover:text-green-400">LeafCode Business</a>
            </li>
            <li><a href="#" class="hover:text-green-400">Team Plans</a></li>
            <li><a href="#" class="hover:text-green-400">Enterprise</a></li>
          </ul>
        </div>

        <!-- Column 4 -->
        <div>
          <h3 class="text-white font-semibold mb-4">Legal</h3>
          <ul class="space-y-2 text-slate-400">
            <li><a href="#" class="hover:text-green-400">Privacy Policy</a></li>
            <li><a href="#" class="hover:text-green-400">Terms</a></li>
            <li><a href="#" class="hover:text-green-400">Accessibility</a></li>
            <li><a href="#" class="hover:text-green-400">Sitemap</a></li>
          </ul>
        </div>
      </div>

      <!-- ✅ Divider -->
      <div class="border-t border-slate-800 my-10"></div>

      <!-- ✅ Bottom Bar -->
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <!-- Brand -->
        <div class="text-slate-400 text-sm">
          <span class="text-green-400 font-semibold text-lg">LeafCode 🍃</span>
          <p class="text-slate-500 text-xs mt-1">
            Learn smarter. Build faster. Grow stronger.
          </p>
        </div>

        <!-- Copyright -->
        <div class="text-slate-500 text-xs">
          © 2026 LeafCode, Inc. All rights reserved.
        </div>

        <!-- Language -->
        <div class="text-slate-400 text-sm cursor-pointer hover:text-green-400">
          🌐 English
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",
};
</script>
