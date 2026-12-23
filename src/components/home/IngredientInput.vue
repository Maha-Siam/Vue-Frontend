
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useIngredientStore } from '../../stores/ingredientStore'
import AppButton from '../common/AppButton.vue'

const router = useRouter()
const ingredientStore = useIngredientStore()

const ingredientName = ref('')

const addIngredient = () => {
  ingredientStore.addIngredient(ingredientName.value)
  ingredientName.value = ''
}

const removeIngredient = (ingredient) => {
  ingredientStore.removeIngredient(ingredient)
}

const searchRecipes = () => {
  if (ingredientStore.ingredients.length === 0) return

  router.push('/recipes')
}
</script>

<template>
  <section id="ingredient-section" class="ingredient-section">
    <div class="section-container">

      <div class="section-heading">
        <span class="section-label">ابدأ من مطبخك</span>

        <h2>شو المكونات الموجودة عندك؟</h2>

        <p>
          اكتب المكونات المتوفرة لديك وسنبحث لك
          عن وصفات يمكنك تحضيرها.
        </p>
      </div>

      <div class="ingredient-card">

        <div class="input-area">
          <input
            v-model="ingredientName"
            type="text"
            placeholder="مثلاً: بطاطا، بندورة، أرز..."
            @keydown.enter.prevent="addIngredient"
          />

          <AppButton
            variant="secondary"
            @click="addIngredient"
          >
            + إضافة
          </AppButton>
        </div>

        <div class="ingredients-area">

          <div class="ingredients-heading">
            <strong>المكونات التي أضفتها</strong>

            <button
              v-if="ingredientStore.ingredients.length"
              class="clear-button"
              @click="ingredientStore.clearIngredients"
            >
              حذف الكل
            </button>
          </div>

          <div
            v-if="ingredientStore.ingredients.length"
            class="ingredients-list"
          >
            <span
              v-for="ingredient in ingredientStore.ingredients"
              :key="ingredient"
              class="ingredient-chip"
            >
              {{ ingredient }}

              <button
                type="button"
                :aria-label="`حذف ${ingredient}`"
                @click="removeIngredient(ingredient)"
              >
                ×
              </button>
            </span>
          </div>

          <div v-else class="empty-ingredients">
            <span>🥕</span>
            <p>لم تضف أي مكونات بعد</p>
          </div>

        </div>

        <AppButton
          block
          size="large"
          :disabled="ingredientStore.ingredients.length === 0"
          @click="searchRecipes"
        >
          ماذا أطبخ اليوم؟ 🍽️
        </AppButton>

      </div>

    </div>
  </section>
</template>

<style scoped>
.ingredient-section {
  padding: 65px 24px;
  background: #FFFFFF;
}

.section-container {
  max-width: 850px;
  margin: auto;
}

.section-heading {
  text-align: center;
  margin-bottom: 30px;
}

.section-label {
  color: var(--color-secondary);
  font-size: 13px;
  font-weight: 700;
}

.section-heading h2 {
  font-size: 30px;
  font-weight: 800;
  margin: 10px 0;
}

.section-heading p {
  color: var(--color-muted);
  font-size: 14px;
}

.ingredient-card {
  background: #FAF7F0;
  padding: 30px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
}

.input-area {
  display: flex;
  gap: 12px;
}

.input-area input {
  flex: 1;
  min-width: 0;
  padding: 14px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: white;
  outline: none;
  font-family: inherit;
  font-size: 14px;
}

.input-area input:focus {
  border-color: var(--color-primary);
}

.ingredients-area {
  margin: 25px 0;
}

.ingredients-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 15px;
  font-size: 13px;
}

.clear-button {
  border: none;
  background: transparent;
  color: #B83D3D;
  font-family: inherit;
  cursor: pointer;
}

.ingredients-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ingredient-chip {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border-radius: var(--radius-full);
  background: #E8EEDC;
  color: #536443;
  font-size: 13px;
  font-weight: 600;
}

.ingredient-chip button {
  border: none;
  background: transparent;
  color: #536443;
  font-size: 18px;
  line-height: 1;
}

.empty-ingredients {
  text-align: center;
  padding: 20px;
  color: var(--color-muted);
}

.empty-ingredients span {
  font-size: 32px;
}

.empty-ingredients p {
  font-size: 13px;
}

@media (max-width: 550px) {
  .ingredient-card {
    padding: 18px;
  }

  .input-area {
    flex-direction: column;
  }

  .section-heading h2 {
    font-size: 23px;
  }
}
</style>
