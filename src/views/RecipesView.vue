<script setup>
import { computed, watch } from "vue";
import { useRoute } from "vue-router";

import { useIngredientStore } from "../stores/ingredientStore";
import { useRecipeStore } from "../stores/recipeStore";

import RecipeMatchCard from "../components/recipe/RecipeMatchCard.vue";

import RecipeCard from "../components/recipe/RecipeCard.vue";

const route = useRoute();

const ingredientStore = useIngredientStore();
const recipeStore = useRecipeStore();

const selectedCategory = computed(() => route.query.category || "");

const filteredRecipes = computed(() => {
  let results = ingredientStore.ingredients.length
    ? recipeStore.searchResults
    : recipeStore.recipes;

  if (selectedCategory.value) {
    results = results.filter(
      (recipe) => recipe.category === selectedCategory.value,
    );
  }

  return results;
});

const hasIngredients = computed(() => ingredientStore.ingredients.length > 0);

const refreshResults = () => {
  if (hasIngredients.value) {
    recipeStore.searchRecipes(ingredientStore.ingredients);
  }
};

watch(() => ingredientStore.ingredients, refreshResults, { deep: true });

watch(() => route.query.category, refreshResults);

watch(() => recipeStore.recipes, refreshResults);

refreshResults();
</script>

<template>
  <section class="recipes-page">
    <div class="page-container">
      <div class="page-heading">
        <span>اكتشف وصفات جديدة</span>

        <h1>
          {{ hasIngredients ? "الوصفات المناسبة لمكوناتك" : "جميع الوصفات" }}
        </h1>

        <p>
          {{
            hasIngredients
              ? "هذه الوصفات التي يمكنك تحضيرها بالمكونات المتوفرة لديك."
              : "تصفح مجموعة متنوعة من الوصفات."
          }}
        </p>
      </div>

      <div v-if="hasIngredients" class="search-summary">
        <strong>المكونات التي اخترتها:</strong>

        <span
          v-for="ingredient in ingredientStore.ingredients"
          :key="ingredient"
          class="summary-chip">
          {{ ingredient }}
        </span>

        <span class="results-count"> {{ filteredRecipes.length }} وصفة </span>
      </div>

      <p v-if="recipeStore.isLoading">جاري تحميل الوصفات... قد يستغرق أول تحميل دقيقة.</p>
      <p v-else-if="recipeStore.loadError">{{ recipeStore.loadError }}</p>

      <div v-else-if="filteredRecipes.length" class="results-grid">
        <template v-if="hasIngredients">
          <RecipeMatchCard
            v-for="recipe in filteredRecipes"
            :key="recipe.id"
            :recipe="recipe" />
        </template>
        <template v-else>
          <RecipeCard
            v-for="recipe in filteredRecipes"
            :key="recipe.id"
            :recipe="recipe" />
        </template>
      </div>

      <div v-else class="empty-results">
        <span>🍽️</span>

        <h2>لم نجد وصفات مطابقة</h2>

        <p>جرّب إضافة مكونات أخرى أو تغيير التصنيف.</p>

        <RouterLink to="/" class="back-home">
          العودة إلى الصفحة الرئيسية
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.recipes-page {
  min-height: 500px;
  padding: 55px 24px;
}

.page-container {
  max-width: var(--container-width);
  margin: auto;
}

.page-heading {
  text-align: center;
  margin-bottom: 35px;
}

.page-heading > span {
  color: var(--color-secondary);
  font-size: 13px;
  font-weight: 700;
}

.page-heading h1 {
  font-size: 32px;
  margin: 10px 0;
  font-weight: 800;
}

.page-heading p {
  color: var(--color-muted);
  font-size: 14px;
}

.search-summary {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  background: white;
  padding: 18px;
  border-radius: var(--radius-md);
  margin-bottom: 25px;
}

.search-summary strong {
  font-size: 13px;
}

.summary-chip {
  background: #e8eedc;
  color: #536443;
  padding: 6px 12px;
  border-radius: var(--radius-full);
  font-size: 12px;
}

.results-count {
  margin-right: auto;
  color: var(--color-primary);
  font-weight: 700;
  font-size: 13px;
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.empty-results {
  text-align: center;
  padding: 70px 20px;
  background: white;
  border-radius: var(--radius-lg);
}

.empty-results > span {
  font-size: 50px;
}

.empty-results p {
  color: var(--color-muted);
}

.back-home {
  display: inline-block;
  margin-top: 15px;
  padding: 12px 22px;
  color: white;
  background: var(--color-primary);
  border-radius: var(--radius-full);
}

@media (max-width: 850px) {
  .results-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 550px) {
  .results-grid {
    grid-template-columns: 1fr;
  }
}
</style>
