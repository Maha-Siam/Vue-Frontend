
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import { recipes as dummyRecipes } from '../data/recipes'
import { matchRecipes } from '../services/recipeMatchingService'

import { watch } from "vue";

import { loadStoredState, saveStoredState } from "../utils/storage";

export const useRecipeStore = defineStore(
  'recipes',
  () => {

    const recipes = ref(loadStoredState("tabkha_recipes", dummyRecipes));

    watch(
      recipes,
      (value) => {
        saveStoredState("tabkha_recipes", value);
      },
      { deep: true },
    );
    const searchResults = ref([])
    const selectedRecipe = ref(null)
    const isSearching = ref(false)

    const searchRecipes = (ingredients) => {
      isSearching.value = true

      searchResults.value = matchRecipes(
        recipes.value,
        ingredients
      )

      isSearching.value = false

      return searchResults.value
    }

    const getRecipeById = (id) => {
      return recipes.value.find(
        recipe => recipe.id === Number(id)
      ) || null
    }

    const getRecipesByCategory = (category) => {
      if (!category) return recipes.value

      return recipes.value.filter(
        recipe => recipe.category === category
      )
    }

    const addRecipe = (recipe) => {
      const newRecipe = {
        ...recipe,
        id: Date.now()
      }

      recipes.value.unshift(newRecipe)

      return newRecipe
    }

    const updateRecipe = (id, updatedData) => {
      const index = recipes.value.findIndex(
        recipe => recipe.id === Number(id)
      )

      if (index === -1) return false

      recipes.value[index] = {
        ...recipes.value[index],
        ...updatedData,
        id: Number(id)
      }

      return true
    }

    const deleteRecipe = (id) => {
      recipes.value = recipes.value.filter(
        recipe => recipe.id !== Number(id)
      )

      return true
    }

    const featuredRecipes = computed(() =>
      recipes.value.slice(0, 4)
    )

    return {
      recipes,
      searchResults,
      selectedRecipe,
      isSearching,
      featuredRecipes,
      searchRecipes,
      getRecipeById,
      getRecipesByCategory,
      addRecipe,
      updateRecipe,
      deleteRecipe
    }
  }
)
