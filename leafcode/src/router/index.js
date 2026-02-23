import { createRouter, createWebHistory } from "vue-router";

import Home from "../pages/Home.vue";
import Explore from "../pages/Explore.vue";
import SignUp from "../pages/SignUp.vue";
import Login from "../pages/Login.vue";
import Cart from "../pages/Cart.vue";
import MyLearning from "../pages/MyLearning.vue";
import Wishlist from "../pages/Wishlist.vue";
import Settings from "../pages/Settings.vue";
import Coupon from "../pages/Coupon.vue";
import CourseDetails from "../pages/CourseDetails.vue";
import Payments from "../pages/Payments.vue";
const routes = [
  { path: "/", name: "Home", component: Home },
  { path: "/explore", name: "Explore", component: Explore },
  { path: "/signup", name: "SignUp", component: SignUp },
  { path: "/login", name: "Login", component: Login },

  {
    path: "/cart",
    name: "Cart",
    component: Cart,
    meta: { requiresAuth: true },
  },
  { path: "/learning", component: MyLearning, meta: { requiresAuth: true } },
  { path: "/wishlist", component: Wishlist, meta: { requiresAuth: true } },
  { path: "/settings", component: Settings, meta: { requiresAuth: true } },
  { path: "/coupon", component: Coupon, meta: { requiresAuth: true } },
  {
    path: "/course/:id",
    name: "CourseDetails",
    component: CourseDetails,
  },
  {
    path: "/payment",
    name: "Payment",
    component: Payments,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const loggedIn = localStorage.getItem("loggedIn") === "true";

  if (to.meta.requiresAuth && !loggedIn) {
    next("/login");
  } else {
    next();
  }
});

export default router;
