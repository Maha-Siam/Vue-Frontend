
import {
  normalizeIngredient,
  normalizeIngredients,
  isPantryStaple
} from '../utils/ingredientUtils'

export function matchRecipes(recipes, userIngredients) {

  const availableIngredients = new Set(
    normalizeIngredients(userIngredients)
  )

  const results = recipes
    .map(recipe => {

      const requiredIngredients = normalizeIngredients(
        recipe.ingredients
          .map(item => item.name)
          .filter(item => !isPantryStaple(item))
      )

      const matchedIngredients = requiredIngredients.filter(
        ingredient => availableIngredients.has(ingredient)
      )

      const missingIngredients = requiredIngredients.filter(
        ingredient => !availableIngredients.has(ingredient)
      )

      const totalIngredients = requiredIngredients.length

      const matchPercentage = totalIngredients === 0
        ? 100
        : Math.round(
            (matchedIngredients.length / totalIngredients) * 100
          )

      return {
        ...recipe,

        matchedIngredients,
        missingIngredients,

        matchPercentage,

        missingCount: missingIngredients.length,

        isFullyMatched: missingIngredients.length === 0
      }
    })

    .filter(recipe => recipe.missingCount <= 2)

    .sort((a, b) => {

      if (a.missingCount !== b.missingCount) {
        return a.missingCount - b.missingCount
      }

      return b.matchPercentage - a.matchPercentage
    })

  return results
}
