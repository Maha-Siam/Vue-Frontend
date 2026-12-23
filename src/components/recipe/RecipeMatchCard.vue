
<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  recipe: {
    type: Object,
    required: true,
    default: () => ({
      matchedIngredients: [],
      missingIngredients: [],
      missingCount: 0,
      matchPercentage: 0
    })
  }
})
</script>

<template>
  <article class="match-card">

    <RouterLink :to="`/recipes/${recipe.id}`">
      <div class="image-wrapper">
        <img :src="recipe.image" :alt="recipe.name" loading="lazy">

        <span class="match-badge">
          {{ recipe.matchPercentage }}% تطابق
        </span>
      </div>
    </RouterLink>

    <div class="card-body">

      <span class="category">
        {{ recipe.categoryName }}
      </span>

      <h3>
        <RouterLink :to="`/recipes/${recipe.id}`">
          {{ recipe.name }}
        </RouterLink>
      </h3>

      <div class="recipe-meta">
        <span>🕒 {{ recipe.preparationTime }} دقيقة</span>
        <span>👥 {{ recipe.servings }} أشخاص</span>
      </div>

      <div class="ingredients-status">

        <div class="status-row">
          <strong>المكونات المتوفرة</strong>
          <span class="available-count">
            {{ recipe.matchedIngredients.length }}
          </span>
        </div>

        <div class="ingredient-tags">
          <span
            v-for="item in recipe.matchedIngredients"
            :key="item"
            class="available-tag"
          >
            {{ item }}
          </span>
        </div>

        <div
          v-if="recipe.missingIngredients.length"
          class="missing-section"
        >
          <div class="status-row">
            <strong>المكونات الناقصة</strong>
            <span class="missing-count">
              {{ recipe.missingCount }}
            </span>
          </div>

          <div class="ingredient-tags">
            <span
              v-for="item in recipe.missingIngredients"
              :key="item"
              class="missing-tag"
            >
              {{ item }}
            </span>
          </div>
        </div>

        <div v-else class="complete-message">
          ✓ جميع المكونات متوفرة لديك!
        </div>

      </div>

      <RouterLink
        :to="`/recipes/${recipe.id}`"
        class="details-link"
      >
        عرض تفاصيل الوصفة ←
      </RouterLink>

    </div>
  </article>
</template>

<style scoped>
.match-card {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: 0.2s;
}

.match-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card);
}

.image-wrapper {
  position: relative;
  height: 205px;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.match-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 7px 12px;
  background: var(--color-secondary);
  color: white;
  border-radius: var(--radius-full);
  font-size: 12px;
  font-weight: 700;
}

.card-body {
  padding: 18px;
}

.category {
  font-size: 11px;
  color: var(--color-secondary);
  font-weight: 700;
}

.card-body h3 {
  margin: 8px 0 12px;
  font-size: 19px;
}

.recipe-meta {
  display: flex;
  gap: 14px;
  font-size: 12px;
  color: var(--color-muted);
  margin-bottom: 18px;
}

.ingredients-status {
  border-top: 1px solid var(--color-border);
  padding-top: 14px;
}

.status-row {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  margin-bottom: 10px;
}

.available-count {
  color: var(--color-secondary);
}

.missing-count {
  color: #B66A30;
}

.ingredient-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}

.available-tag,
.missing-tag {
  padding: 5px 9px;
  border-radius: var(--radius-full);
  font-size: 11px;
}

.available-tag {
  color: #536443;
  background: #E8EEDC;
}

.missing-tag {
  color: #A65335;
  background: #F8E6DD;
}

.complete-message {
  color: var(--color-secondary);
  font-size: 12px;
  font-weight: 700;
  padding: 8px 0;
}

.details-link {
  display: block;
  color: var(--color-primary);
  font-size: 13px;
  font-weight: 700;
  margin-top: 15px;
}
</style>
