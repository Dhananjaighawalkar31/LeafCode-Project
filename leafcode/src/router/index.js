import { createRouter, createWebHistory } from "vue-router";

import Home from "../pages/Home.vue";
import Explore from "../pages/Explore.vue";
import Navbar from "../pages/Navbar.vue";
import SignUp from "../pages/SignUp.vue";
import Login from "../pages/Login.vue";
import Cart from "../pages/Cart.vue";
const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/Explore",
    name: "Explore",
    component: Explore,
  },
  {
    path: "/Navbar",
    name: "Navbar",
    component: Navbar,
  },
  {
    path: "/SignUp",
    name: "SignUp",
    component: SignUp,
  },
  {
    path: "/Login",
    name: "Login",
    component: Login,
  },
  {
    path: "/Cart",
    name: "Cart",
    component: Cart,
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
