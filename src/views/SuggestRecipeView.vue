
<script setup>
import { reactive, ref } from 'vue'

import { useSuggestionStore } from '../stores/suggestionStore'

import AppInput from '../components/common/AppInput.vue'
import AppButton from '../components/common/AppButton.vue'

import { categories } from '../data/categories'
import { errorMessage as apiError } from '../services/errors'

const suggestionStore = useSuggestionStore()

const success = ref(false)
const errorMessage = ref('')
const sending = ref(false)

const form = reactive({
  authorName: '',
  recipeName: '',
  country: '',
  category: '',
  ingredients: [
    { name: '', quantity: '' }
  ],
  instructions: ''
})

const addIngredientField = () => {
  form.ingredients.push({
    name: '',
    quantity: ''
  })
}

const removeIngredientField = (index) => {
  if (form.ingredients.length > 1) {
    form.ingredients.splice(index, 1)
  }
}

const resetForm = () => {
  form.authorName = ''
  form.recipeName = ''
  form.country = ''
  form.category = ''
  form.ingredients = [{ name: '', quantity: '' }]
  form.instructions = ''
}

const submitSuggestion = async () => {
  if (sending.value) return


  errorMessage.value = ''
  success.value = false

  const validIngredients = form.ingredients.filter(
    item => item.name.trim() && item.quantity.trim()
  )

  if (
    !form.authorName.trim() ||
    !form.recipeName.trim() ||
    !form.category ||
    !form.instructions.trim() ||
    !validIngredients.length
  ) {
    errorMessage.value = 'يرجى تعبئة جميع الحقول المطلوبة وإضافة مكوّن واحد على الأقل.'
    return
  }

  sending.value = true

  try {
    await suggestionStore.addSuggestion({
    authorName: form.authorName.trim(),
    recipeName: form.recipeName.trim(),
    country: form.country.trim(),
    category: form.category,
    ingredients: validIngredients.map(item => ({
      name: item.name.trim(),
      quantity: item.quantity.trim()
    })),
    instructions: form.instructions
      .split('\n')
      .map(item => item.trim())
      .filter(Boolean)
    })
  } catch (error) {
    errorMessage.value = apiError(error)
    return
  } finally {
    sending.value = false
  }

  resetForm()

  success.value = true

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}
</script>

<template>
  <section class="suggest-page">

    <div class="form-container">

      <div class="page-heading">
        <span>شاركنا إبداعك 🍲</span>
        <h1>اقترح وصفة جديدة</h1>
        <p>
          ساهم في إثراء مكتبة وصفاتنا وشاركنا
          وصفاتك المفضلة.
        </p>
      </div>

      <div v-if="success" class="success-message">
        ✓ تم إرسال اقتراحك بنجاح، وهو الآن بانتظار المراجعة.
      </div>

      <div v-if="errorMessage" class="error-message">
        {{ errorMessage }}
      </div>

      <form class="suggest-form" @submit.prevent="submitSuggestion">

        <h2>المعلومات الأساسية</h2>

        <div class="form-grid">

          <AppInput
            v-model="form.authorName"
            id="author"
            label="اسم صاحب الاقتراح"
            placeholder="أدخل اسمك"
            required
          />

          <AppInput
            v-model="form.recipeName"
            id="recipe-name"
            label="اسم الوصفة"
            placeholder="مثلاً: مقلوبة"
            required
          />

          <AppInput
            v-model="form.country"
            id="country"
            label="بلد الوصفة"
            placeholder="مثلاً: فلسطين"
          />

          <div class="field-group">
            <label for="category">تصنيف الوصفة *</label>

            <select
              id="category"
              v-model="form.category"
              required
            >
              <option value="" disabled>
                اختر التصنيف
              </option>

              <option
                v-for="category in categories"
                :key="category.id"
                :value="category.slug"
              >
                {{ category.name }}
              </option>
            </select>
          </div>

        </div>

        <div class="form-divider"></div>

        <div class="section-title">
          <h2>مكونات الوصفة</h2>

          <AppButton
            type="button"
            variant="outline"
            size="small"
            @click="addIngredientField"
          >
            + إضافة مكوّن
          </AppButton>
        </div>

        <div
          v-for="(item, index) in form.ingredients"
          :key="index"
          class="ingredient-row"
        >

          <AppInput
            v-model="item.name"
            :id="`ingredient-${index}`"
            :label="`المكوّن ${index + 1}`"
            placeholder="اسم المكوّن"
          />

          <AppInput
            v-model="item.quantity"
            :id="`quantity-${index}`"
            label="الكمية"
            placeholder="مثلاً: كوب"
          />

          <button
            type="button"
            class="remove-button"
            :disabled="form.ingredients.length === 1"
            @click="removeIngredientField(index)"
          >
            حذف
          </button>

        </div>

        <div class="form-divider"></div>

        <h2>طريقة التحضير</h2>

        <textarea
          v-model="form.instructions"
          rows="7"
          placeholder="اكتب خطوات تحضير الوصفة، كل خطوة في سطر..."
          required
        ></textarea>

        <AppButton
          type="submit"
          size="large"
          block
        >
          إرسال اقتراح الوصفة
        </AppButton>

        <p class="form-note">
          سيتم إرسال الوصفة إلى قائمة المراجعة قبل نشرها.
        </p>

      </form>

    </div>

  </section>
</template>

<style scoped>
.suggest-page {
  padding: 55px 20px;
  min-height: 600px;
}

.form-container {
  max-width: 850px;
  margin: auto;
}

.page-heading {
  text-align: center;
  margin-bottom: 35px;
}

.page-heading > span {
  color: var(--color-secondary);
  font-weight: 700;
}

.page-heading h1 {
  font-size: 32px;
  margin: 10px 0;
}

.page-heading p {
  color: var(--color-muted);
}

.suggest-form {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.suggest-form h2 {
  font-size: 18px;
  margin: 0;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field-group label {
  font-size: 14px;
  font-weight: 700;
}

.field-group select,
.suggest-form textarea {
  width: 100%;
  padding: 13px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-family: inherit;
  font-size: 14px;
  outline: none;
  background: white;
}

.suggest-form textarea:focus,
.field-group select:focus {
  border-color: var(--color-primary);
}

.form-divider {
  height: 1px;
  background: var(--color-border);
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.ingredient-row {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 12px;
  align-items: end;
}

.remove-button {
  background: #F8E6DD;
  color: #A65335;
  border: none;
  padding: 12px;
  border-radius: var(--radius-md);
  font-family: inherit;
  margin-bottom: 1px;
}

.remove-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.success-message {
  background: #E8EEDC;
  color: #536443;
  padding: 15px;
  border-radius: var(--radius-md);
  margin-bottom: 20px;
}

.error-message {
  background: #F8E6DD;
  color: #A65335;
  padding: 15px;
  border-radius: var(--radius-md);
  margin-bottom: 20px;
}

.form-note {
  text-align: center;
  color: var(--color-muted);
  font-size: 12px;
}

@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .ingredient-row {
    grid-template-columns: 1fr 1fr;
  }

  .remove-button {
    grid-column: 1 / -1;
  }

  .suggest-form {
    padding: 18px;
  }
}
</style>
