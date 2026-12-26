import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import api from '../services/api'
import { matchRecipes } from '../services/recipeMatchingService'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1547592180-85f173990554?w=600'

const withImage = (recipe) => ({
  ...recipe,
  image: recipe.image || FALLBACK_IMAGE
})

export const useRecipeStore = defineStore('recipes', () => {
  const recipes = ref([])
  const searchResults = ref([])
  const selectedRecipe = ref(null)
  const isSearching = ref(false)
  const isLoading = ref(false)
  const loadError = ref('')

  const fetchRecipes = async () => {
    isLoading.value = true
    loadError.value = ''

    try {
      const { data } = await api.get('/recipes')
      recipes.value = data.map(withImage)
    } catch {
      loadError.value = 'تعذر تحميل الوصفات، حدّث الصفحة بعد قليل.'
    } finally {
      isLoading.value = false
    }
  }

  const searchRecipes = (ingredients) => {
    searchResults.value = matchRecipes(recipes.value, ingredients)
    return searchResults.value
  }

  const getRecipeById = (id) =>
    recipes.value.find(recipe => recipe.id === Number(id)) || null

  const getRecipesByCategory = (category) => {
    if (!category) return recipes.value

    return recipes.value.filter(recipe => recipe.category === category)
  }

  const addRecipe = async (recipe) => {
    await api.post('/admin/recipes', recipe)
    await fetchRecipes()
  }

  const updateRecipe = async (id, recipe) => {
    await api.put(`/admin/recipes/${id}`, recipe)
    await fetchRecipes()
  }

  const deleteRecipe = async (id) => {
    await api.delete(`/admin/recipes/${id}`)
    await fetchRecipes()
  }

  const featuredRecipes = computed(() => recipes.value.slice(0, 4))

  return {
    recipes,
    searchResults,
    selectedRecipe,
    isSearching,
    isLoading,
    loadError,
    featuredRecipes,
    fetchRecipes,
    searchRecipes,
    getRecipeById,
    getRecipesByCategory,
    addRecipe,
    updateRecipe,
    deleteRecipe
  }
})
