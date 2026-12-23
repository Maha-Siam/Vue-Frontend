import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../views/HomeView.vue";
import RecipesView from "../views/RecipesView.vue";
import RecipeDetailsView from "../views/RecipeDetailsView.vue";
import SuggestRecipeView from "../views/SuggestRecipeView.vue";
import AdminView from "../views/AdminView.vue";
import NotFoundView from "../views/NotFoundView.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/recipes",
    name: "recipes",
    component: RecipesView,
  },
  {
    path: "/recipes/:id",
    name: "recipe-details",
    component: RecipeDetailsView,
    props: true,
  },
  {
    path: "/suggest",
    name: "suggest",
    component: SuggestRecipeView,
  },
  {
    path: "/admin",
    name: "admin",
    component: AdminView,
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFoundView,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;
