
<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'

import { useRecipeStore } from '../stores/recipeStore'
import { useIngredientStore } from '../stores/ingredientStore'

import {
  normalizeIngredients,
  isPantryStaple
} from '../utils/ingredientUtils'

const route = useRoute()

const recipeStore = useRecipeStore()
const ingredientStore = useIngredientStore()

const recipe = computed(() =>
  recipeStore.getRecipeById(route.params.id)
)

const availableIngredients = computed(() =>
  normalizeIngredients(ingredientStore.ingredients)
)

const missingIngredients = computed(() => {
  if (!recipe.value || !ingredientStore.ingredients.length) {
    return []
  }

  return recipe.value.ingredients
    .map(item => item.name)
    .filter(item => !isPantryStaple(item))
    .filter(item =>
      !availableIngredients.value.includes(
        normalizeIngredients([item])[0]
      )
    )
})

const hasSearchContext = computed(
  () => ingredientStore.ingredients.length > 0
)
</script>

<template>
  <section class="details-page">

    <div v-if="recipe" class="details-container">

      <RouterLink to="/recipes" class="back-link">
        → العودة إلى الوصفات
      </RouterLink>

      <div class="recipe-hero">

        <div class="recipe-image">
          <img :src="recipe.image" :alt="recipe.name">
        </div>

        <div class="recipe-info">

          <span class="category">
            {{ recipe.categoryName }}
          </span>

          <h1>{{ recipe.name }}</h1>

          <p class="country">
            📍 المطبخ: {{ recipe.country }}
          </p>

          <div class="meta-list">
            <div>
              <span>🕒</span>
              <strong>{{ recipe.preparationTime }}</strong>
              <small>دقيقة</small>
            </div>

            <div>
              <span>👥</span>
              <strong>{{ recipe.servings }}</strong>
              <small>أشخاص</small>
            </div>

            <div>
              <span>🥘</span>
              <strong>{{ recipe.ingredients.length }}</strong>
              <small>مكونات</small>
            </div>
          </div>

          <div
            v-if="hasSearchContext"
            class="availability-box"
          >
            <template v-if="missingIngredients.length">
              <strong>تحتاج إلى توفير:</strong>

              <p>
                {{ missingIngredients.join('، ') }}
              </p>
            </template>

            <strong v-else>
              ✓ جميع مكونات الوصفة متوفرة لديك!
            </strong>
          </div>

        </div>

      </div>

      <div class="details-content">

        <section class="content-card">

          <h2>🧺 المكونات</h2>

          <ul class="ingredient-list">

            <li
              v-for="item in recipe.ingredients"
              :key="item.name"
            >
              <span>{{ item.name }}</span>
              <strong>{{ item.quantity }}</strong>
            </li>

          </ul>

        </section>

        <section class="content-card">

          <h2>👩‍🍳 طريقة التحضير</h2>

          <ol class="instructions-list">

            <li
              v-for="(instruction, index) in recipe.instructions"
              :key="index"
            >
              <span class="step-number">
                {{ index + 1 }}
              </span>

              <p>{{ instruction }}</p>
            </li>

          </ol>

        </section>

      </div>

    </div>

    <div v-else-if="recipeStore.isLoading" class="not-found">
      <h2>جاري تحميل الوصفة...</h2>
    </div>

    <div v-else class="not-found">
      <span>🍽️</span>
      <h2>عذرًا، لم نجد هذه الوصفة</h2>
      <RouterLink to="/recipes">
        العودة إلى الوصفات
      </RouterLink>
    </div>

  </section>
</template>

<style scoped>
.details-page {
  padding: 45px 24px;
  min-height: 600px;
}

.details-container {
  max-width: 1050px;
  margin: auto;
}

.back-link {
  display: inline-block;
  color: var(--color-primary);
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 25px;
}

.recipe-hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 35px;
  align-items: center;
  margin-bottom: 45px;
}

.recipe-image img {
  width: 100%;
  height: 390px;
  object-fit: cover;
  border-radius: var(--radius-lg);
}

.category {
  display: inline-block;
  background: #E8EEDC;
  color: var(--color-secondary);
  padding: 7px 15px;
  border-radius: var(--radius-full);
  font-size: 12px;
  font-weight: 700;
}

.recipe-info h1 {
  font-size: 38px;
  font-weight: 800;
  margin: 18px 0;
}

.country {
  color: var(--color-muted);
}

.meta-list {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  margin: 25px 0;
}

.meta-list > div {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 15px;
  min-width: 105px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.meta-list small {
  color: var(--color-muted);
  font-size: 11px;
}

.availability-box {
  background: #E8EEDC;
  color: #536443;
  border-radius: var(--radius-md);
  padding: 16px;
  font-size: 13px;
}

.availability-box p {
  margin-bottom: 0;
}

.details-content {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 25px;
}

.content-card {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 25px;
}

.content-card h2 {
  font-size: 21px;
  margin: 0 0 25px;
}

.ingredient-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.ingredient-list li {
  display: flex;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid var(--color-border);
  font-size: 14px;
}

.ingredient-list li strong {
  color: var(--color-primary);
}

.instructions-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.instructions-list li {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 22px;
}

.step-number {
  min-width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  background: #F5EBD8;
  color: var(--color-primary);
  border-radius: 50%;
  font-weight: 800;
}

.instructions-list p {
  margin: 3px 0;
  font-size: 14px;
  line-height: 1.9;
}

.not-found {
  text-align: center;
  padding: 100px 20px;
}

.not-found span {
  font-size: 55px;
}

@media (max-width: 750px) {
  .recipe-hero,
  .details-content {
    grid-template-columns: 1fr;
  }

  .recipe-image img {
    height: 270px;
  }

  .recipe-info h1 {
    font-size: 30px;
  }
}
</style>
