
<script setup>
import { categories } from '../../data/categories'
</script>

<template>
  <section class="category-section">
    <div class="category-container">

      <div class="section-heading">
        <span>اكتشف عالم الطبخ</span>
        <h2>تصفح حسب نوع الطبق</h2>
        <p>اختر التصنيف الذي تشتهي تناوله اليوم</p>
      </div>

      <div class="category-grid">

        <RouterLink
          v-for="category in categories"
          :key="category.id"
          :to="{
            name: 'recipes',
            query: { category: category.slug }
          }"
          class="category-card"
        >

          <div class="category-icon">
            {{ category.icon }}
          </div>

          <h3>{{ category.name }}</h3>

          <p>{{ category.description }}</p>

          <span class="category-arrow">←</span>

        </RouterLink>

      </div>

    </div>
  </section>
</template>

<style scoped>
.category-section {
  padding: 65px 24px;
  background: var(--color-background);
}

.category-container {
  max-width: var(--container-width);
  margin: auto;
}

.section-heading {
  text-align: center;
  margin-bottom: 35px;
}

.section-heading > span {
  color: var(--color-secondary);
  font-size: 13px;
  font-weight: 700;
}

.section-heading h2 {
  font-size: 28px;
  font-weight: 800;
  margin: 10px 0;
}

.section-heading p {
  color: var(--color-muted);
  font-size: 14px;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.category-card {
  background: white;
  padding: 25px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  text-align: center;
  transition: 0.25s;
  position: relative;
}

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-card);
  border-color: var(--color-primary);
}

.category-icon {
  width: 65px;
  height: 65px;
  display: grid;
  place-items: center;
  margin: auto;
  background: #F5EBD8;
  border-radius: 50%;
  font-size: 30px;
}

.category-card h3 {
  font-size: 16px;
  margin: 15px 0 5px;
}

.category-card p {
  color: var(--color-muted);
  font-size: 12px;
}

.category-arrow {
  display: inline-block;
  margin-top: 8px;
  color: var(--color-primary);
}

@media (max-width: 650px) {
  .category-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .category-card {
    padding: 18px 10px;
  }
}
</style>
