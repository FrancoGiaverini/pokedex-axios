import { createRouter, createWebHistory } from "vue-router";
import Login from "../components/Login.vue";
import Home from "../components/Home.vue";
import { getAuthStatus } from "../services/auth";
import Pokedex from "../views/Pokedex.vue";

const routes = [
  { path: "/", redirect: "/login" },
  { path: "/login", component: Login },
  { path: "/home", component: Home, meta: { requiresAuth: true } },
  { path: "/pokedex", component: Pokedex, meta: { requiresAuth: true } },
  { path: "/:pathMatch(.*)*", redirect: "/login" }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});


router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !getAuthStatus()) {
    next("/login");
  } else {
    next();
  }
});

export default router;
