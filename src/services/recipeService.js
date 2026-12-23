
import api from './api'

import { recipes as dummyRecipes } from '../data/recipes'

const USE_DUMMY_DATA = true

export async function fetchRecipes() {

  if (USE_DUMMY_DATA) {
    return [...dummyRecipes]
  }

  const response = await api.get('/recipes')

  return response.data
}

export async function fetchRecipeById(id) {

  if (USE_DUMMY_DATA) {
    return dummyRecipes.find(
      recipe => recipe.id === Number(id)
    ) || null
  }

  const response = await api.get(`/recipes/${id}`)

  return response.data
}

export async function createRecipe(recipe) {

  if (USE_DUMMY_DATA) {
    return {
      ...recipe,
      id: Date.now()
    }
  }

  const response = await api.post('/recipes', recipe)

  return response.data
}

export async function updateRecipe(id, recipe) {

  if (USE_DUMMY_DATA) {
    return {
      ...recipe,
      id: Number(id)
    }
  }

  const response = await api.put(`/recipes/${id}`, recipe)

  return response.data
}

export async function deleteRecipe(id) {

  if (USE_DUMMY_DATA) {
    return true
  }

  await api.delete(`/recipes/${id}`)

  return true
}
