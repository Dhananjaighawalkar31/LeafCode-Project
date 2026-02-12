import { createStore } from "vuex";

export default createStore({
  state: {
    user: null,
    cart: [],
  },
  mutation: {
    setUser(state, user) {
      state.user = user;
    },
    addToCart(state, course) {
      state.cart.push(course);
    },
  },
  actions: {
    login({ commit }, user) {
      commit("setUser", user);
    },
    addCourseToCart({ commit }, course) {
      commit("addToCart", course);
    },
  },
  getter: {
    cartCount(state) {
      return state.cart.length;
    },
  },
});
