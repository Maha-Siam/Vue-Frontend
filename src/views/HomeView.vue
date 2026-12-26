
<script setup>
import HeroSection from '../components/home/HeroSection.vue'
import IngredientInput from '../components/home/IngredientInput.vue'
import CategorySection from '../components/home/CategorySection.vue'
import RecipeGrid from '../components/recipe/RecipeGrid.vue'

import { useRecipeStore } from '../stores/recipeStore'

const recipeStore = useRecipeStore()
</script>

<template>
  <div class="home-view">

    <!-- Hero Section -->
    <HeroSection />

    <!-- Ingredient Input Section -->
    <IngredientInput />

    <!-- Categories Section -->
    <CategorySection />

    <!-- Featured Recipes Section -->
    <section class="featured-section">

      <div class="featured-container">

        <div class="featured-heading">

          <div>
            <span>اخترنا لك</span>
            <h2>وصفات تستحق التجربة</h2>
            <p>
              اكتشف بعض الوصفات المميزة من مطبخنا.
            </p>
          </div>

          <RouterLink to="/recipes" class="view-all">
            جميع الوصفات ←
          </RouterLink>

        </div>

        <p v-if="recipeStore.isLoading">جاري تحميل الوصفات... قد يستغرق أول تحميل دقيقة.</p>
        <p v-else-if="recipeStore.loadError">{{ recipeStore.loadError }}</p>
        <RecipeGrid :recipes="recipeStore.featuredRecipes" />

      </div>

    </section>

  </div>
</template>

<style scoped>
.featured-section {
  padding: 65px 24px;
  background: white;
}

.featured-container {
  max-width: var(--container-width);
  margin: auto;
}

.featured-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 30px;
}

.featured-heading span {
  color: var(--color-secondary);
  font-size: 13px;
  font-weight: 700;
}

.featured-heading h2 {
  font-size: 27px;
  font-weight: 800;
  margin: 8px 0;
}

.featured-heading p {
  font-size: 13px;
  color: var(--color-muted);
}

.view-all {
  color: var(--color-primary);
  font-weight: 700;
  font-size: 13px;
  white-space: nowrap;
}

@media (max-width: 550px) {
  .featured-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .featured-heading h2 {
    font-size: 22px;
  }
}
</style>
