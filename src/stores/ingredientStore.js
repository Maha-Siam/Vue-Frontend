import { defineStore } from "pinia";
import { ref, computed } from "vue";

import { normalizeIngredient } from "../utils/ingredientUtils";

import { watch } from "vue";

import { loadStoredState, saveStoredState } from "../utils/storage";

export const useIngredientStore = defineStore("ingredients", () => {
  const ingredients = ref(loadStoredState("tabkha_ingredients", []));

  watch(
    ingredients,
    (value) => {
      saveStoredState("tabkha_ingredients", value);
    },
    { deep: true },
  );

  const normalizedIngredients = computed(() =>
    ingredients.value.map(normalizeIngredient),
  );

  const addIngredient = (ingredient) => {
    const value = ingredient.trim();

    if (!value) return false;

    const normalized = normalizeIngredient(value);

    const exists = normalizedIngredients.value.includes(normalized);

    if (exists) return false;

    ingredients.value.push(value);

    return true;
  };

  const removeIngredient = (ingredient) => {
    ingredients.value = ingredients.value.filter((item) => item !== ingredient);
  };

  const clearIngredients = () => {
    ingredients.value = [];
  };

  return {
    ingredients,
    normalizedIngredients,
    addIngredient,
    removeIngredient,
    clearIngredients,
  };
});
