
<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  recipe: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="recipe-card">

    <RouterLink :to="`/recipes/${recipe.id}`">
      <div class="recipe-image">
        <img
          :src="recipe.image"
          :alt="recipe.name"
          loading="lazy"
        />

        <span class="recipe-category">
          {{ recipe.categoryName }}
        </span>
      </div>
    </RouterLink>

    <div class="recipe-content">

      <div class="recipe-location">
        📍 {{ recipe.country }}
      </div>

      <RouterLink
        :to="`/recipes/${recipe.id}`"
        class="recipe-title"
      >
        {{ recipe.name }}
      </RouterLink>

      <div class="recipe-info">

        <span>🕒 {{ recipe.preparationTime }} دقيقة</span>

        <span>👥 {{ recipe.servings }} أشخاص</span>

      </div>

      <RouterLink
        :to="`/recipes/${recipe.id}`"
        class="recipe-link"
      >
        عرض الوصفة ←
      </RouterLink>

    </div>

  </article>
</template>

<style scoped>
.recipe-card {
  background: white;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--color-border);
  transition: 0.25s;
}

.recipe-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-card);
}

.recipe-image {
  height: 210px;
  position: relative;
  overflow: hidden;
}

.recipe-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.recipe-card:hover img {
  transform: scale(1.05);
}

.recipe-category {
  position: absolute;
  top: 12px;
  right: 12px;
  background: white;
  padding: 6px 12px;
  border-radius: var(--radius-full);
  color: var(--color-primary);
  font-size: 11px;
  font-weight: 700;
}

.recipe-content {
  padding: 18px;
}

.recipe-location {
  color: var(--color-muted);
  font-size: 12px;
}

.recipe-title {
  display: block;
  margin: 10px 0;
  font-size: 18px;
  font-weight: 800;
  color: var(--color-text);
}

.recipe-info {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  color: var(--color-muted);
  font-size: 12px;
  padding: 12px 0;
  border-top: 1px solid var(--color-border);
}

.recipe-link {
  display: block;
  color: var(--color-primary);
  font-weight: 700;
  font-size: 13px;
  margin-top: 8px;
}
</style>
