
<script setup>
import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue'

import { useRecipeStore } from '../stores/recipeStore'
import { useSuggestionStore } from '../stores/suggestionStore'
import { useAuthStore } from '../stores/authStore'

import AppButton from '../components/common/AppButton.vue'
import AppInput from '../components/common/AppInput.vue'

import { categories } from '../data/categories'
import { errorMessage } from '../services/errors'

const recipeStore = useRecipeStore()
const suggestionStore = useSuggestionStore()
const authStore = useAuthStore()

const activeTab = ref('overview')
const editingId = ref(null)
const message = ref('')
const recipeSearch = ref('')
const recipeNameInput = ref(null)
const loginEmail = ref('')
const loginPassword = ref('')
const checkingSession = ref(true)

onMounted(async () => {
  await authStore.restoreSession()
  checkingSession.value = false
})

// نحمّل اقتراحات الزوار بعد تسجيل الدخول (أو استعادة الجلسة)
watch(
  () => authStore.isAuthenticated,
  async (loggedIn) => {
    if (!loggedIn) return

    try {
      await suggestionStore.fetchSuggestions()
    } catch (error) {
      message.value = errorMessage(error)
    }
  },
  { immediate: true }
)

const submitLogin = async () => {
  await authStore.signIn(loginEmail.value, loginPassword.value)
  loginPassword.value = ''
}

const submitLogout = async () => {
  await authStore.signOut()
}

const emptyForm = () => ({
  name: '',
  country: '',
  category: '',
  image: '',
  preparationTime: 30,
  servings: 2,
  ingredients: [{ name: '', quantity: '' }],
  instructions: ['']
})

const form = reactive(emptyForm())

const pendingSuggestions = computed(() =>
  suggestionStore.suggestions.filter(
    item => item.status === 'pending'
  )
)

const filteredRecipes = computed(() => {
  const query = recipeSearch.value.trim().toLocaleLowerCase()

  if (!query) return recipeStore.recipes

  return recipeStore.recipes.filter(recipe =>
    [recipe.name, recipe.country, recipe.categoryName]
      .filter(Boolean)
      .some(value => value.toLocaleLowerCase().includes(query))
  )
})

const categoryStats = computed(() =>
  categories
    .map(category => ({
      ...category,
      count: recipeStore.recipes.filter(
        recipe => recipe.category === category.slug
      ).length
    }))
    .sort((first, second) => second.count - first.count)
)

const categoryChartMax = computed(() =>
  Math.max(...categoryStats.value.map(category => category.count), 1)
)

const suggestionStatusStats = computed(() => [
  {
    status: 'pending',
    label: 'بانتظار المراجعة',
    count: suggestionStore.suggestions.filter(item => item.status === 'pending').length
  },
  {
    status: 'approved',
    label: 'مقبول',
    count: suggestionStore.suggestions.filter(item => item.status === 'approved').length
  },
  {
    status: 'rejected',
    label: 'مرفوض',
    count: suggestionStore.suggestions.filter(item => item.status === 'rejected').length
  }
])

const setActiveTab = (tab) => {
  activeTab.value = tab
  message.value = ''
}

const resetForm = () => {
  Object.assign(form, emptyForm())
  editingId.value = null
}

const addIngredient = () => {
  form.ingredients.push({
    name: '',
    quantity: ''
  })
}

const removeIngredient = (index) => {
  if (form.ingredients.length > 1) {
    form.ingredients.splice(index, 1)
  }
}

const addInstruction = () => {
  form.instructions.push('')
}

const removeInstruction = (index) => {
  if (form.instructions.length > 1) {
    form.instructions.splice(index, 1)
  }
}

const saveRecipe = async () => {
  const validIngredients = form.ingredients.filter(
    item => item.name.trim() && item.quantity.trim()
  )

  const validInstructions = form.instructions.filter(
    item => item.trim()
  )

  if (
    !form.name.trim() ||
    !form.category ||
    !validIngredients.length ||
    !validInstructions.length
  ) {
    message.value = 'يرجى تعبئة اسم الوصفة والتصنيف والمكونات وطريقة التحضير.'
    return
  }

  const selectedCategory = categories.find(
    item => item.slug === form.category
  )

  const recipeData = {
    name: form.name.trim(),
    country: form.country.trim() || 'غير محدد',
    category: form.category,
    categoryName: selectedCategory?.name || '',
    image: form.image.trim() ||
      'https://images.unsplash.com/photo-1547592180-85f173990554?w=600',
    preparationTime: Number(form.preparationTime),
    servings: Number(form.servings),
    ingredients: validIngredients.map(item => ({
      name: item.name.trim(),
      quantity: item.quantity.trim()
    })),
    instructions: validInstructions.map(
      item => item.trim()
    )
  }

  try {
    if (editingId.value) {
      await recipeStore.updateRecipe(editingId.value, recipeData)
      message.value = 'تم تعديل الوصفة بنجاح.'
    } else {
      await recipeStore.addRecipe(recipeData)
      message.value = 'تمت إضافة الوصفة بنجاح.'
    }

    resetForm()
  } catch (error) {
    message.value = errorMessage(error)
  }
}

const editRecipe = async (recipe) => {
  editingId.value = recipe.id

  Object.assign(form, {
    ...recipe,
    ingredients: recipe.ingredients.map(item => ({
      ...item
    })),
    instructions: [...recipe.instructions]
  })

  activeTab.value = 'recipes'
  message.value = 'أنت الآن تعدّل الوصفة المحددة.'

  await nextTick()
  recipeNameInput.value?.focusAtEnd()
}

const deleteRecipe = async (id) => {
  const confirmed = window.confirm(
    'هل أنت متأكد من حذف هذه الوصفة؟'
  )

  if (!confirmed) return

  try {
    await recipeStore.deleteRecipe(id)

    if (editingId.value === id) {
      resetForm()
    }

    message.value = 'تم حذف الوصفة.'
  } catch (error) {
    message.value = errorMessage(error)
  }
}

const approveSuggestion = async (suggestion) => {
  try {
    await suggestionStore.approveSuggestion(suggestion.id)
    await recipeStore.fetchRecipes()
    message.value = 'تم قبول الاقتراح وإضافة الوصفة إلى المكتبة.'
  } catch (error) {
    message.value = errorMessage(error)
  }
}

const rejectSuggestion = async (id) => {
  try {
    await suggestionStore.rejectSuggestion(id)
    message.value = 'تم رفض الاقتراح.'
  } catch (error) {
    message.value = errorMessage(error)
  }
}
</script>

<template>
  <section class="admin-page">

    <div v-if="checkingSession" class="admin-login-card">
      جاري التحقق من الجلسة...
    </div>

    <div v-else-if="!authStore.isAuthenticated" class="admin-login-card">
      <span class="brand-mark">ط</span>
      <h1>دخول المشرف</h1>
      <p>سجّل الدخول للوصول إلى لوحة إدارة المحتوى.</p>
      <form class="login-form" @submit.prevent="submitLogin">
        <AppInput
          v-model="loginEmail"
          id="admin-login-email"
          label="البريد الإلكتروني"
          type="email"
          required
        />
        <AppInput
          v-model="loginPassword"
          id="admin-login-password"
          label="كلمة المرور"
          type="password"
          required
        />
        <p v-if="authStore.error" class="login-error" role="alert">
          {{ authStore.error }}
        </p>
        <AppButton type="submit" block>تسجيل الدخول</AppButton>
      </form>
    </div>

    <div v-else class="admin-container">
      <aside class="admin-sidebar">
        <RouterLink to="/" class="admin-brand">
          <span class="brand-mark">ط</span>
          <span>
            <strong>طبخة عَ القَدّ</strong>
            <small>مساحة الإدارة</small>
          </span>
        </RouterLink>

        <p class="sidebar-label">القائمة الرئيسية</p>
        <nav class="admin-nav" aria-label="قائمة لوحة التحكم">
          <button
            :class="{ active: activeTab === 'overview' }"
            @click="setActiveTab('overview')"
          >
            <span class="nav-icon">⌂</span> نظرة عامة
          </button>
          <button
            :class="{ active: activeTab === 'recipes' }"
            @click="setActiveTab('recipes')"
          >
            <span class="nav-icon">▤</span> إدارة الوصفات
            <span class="nav-count">{{ recipeStore.recipes.length }}</span>
          </button>
          <button
            :class="{ active: activeTab === 'suggestions' }"
            @click="setActiveTab('suggestions')"
          >
            <span class="nav-icon">✉</span> اقتراحات الزوار
            <span v-if="pendingSuggestions.length" class="nav-count pending-count">
              {{ pendingSuggestions.length }}
            </span>
          </button>
        </nav>

        <div class="sidebar-bottom">
          <span class="admin-avatar">م</span>
          <span>
            <strong>{{ authStore.user.name }}</strong>
            <small>{{ authStore.user.role === 'admin' ? 'مسؤول' : 'محرر' }}</small>
          </span>
          <button class="back-link" type="button" @click="submitLogout" aria-label="تسجيل الخروج">↪</button>
          <RouterLink to="/" class="back-link" aria-label="العودة للموقع">↩</RouterLink>
        </div>
      </aside>

      <div class="admin-content">
        <header class="admin-topbar">
          <div>
            <span class="eyebrow">مساحة الإدارة</span>
            <h1>
              {{ activeTab === 'overview' ? 'نظرة عامة' : activeTab === 'recipes' ? 'إدارة الوصفات' : 'اقتراحات الزوار' }}
            </h1>
          </div>
          <span class="topbar-status"><i></i> متصل بالخادم</span>
        </header>

        <div v-if="message" class="admin-message" role="status">
          {{ message }}
        </div>

        <section v-if="activeTab === 'overview'" class="dashboard-overview">
          <div class="welcome-banner">
            <div>
              <span>أهلاً بك في مطبخك الرقمي</span>
              <h2>إدارة المحتوى، بكل سهولة.</h2>
              <p>تابع مكتبة الوصفات وراجع مشاركات مجتمعك من مكان واحد.</p>
            </div>
            <span class="welcome-illustration" aria-hidden="true">🍲</span>
          </div>

          <div class="stats-grid">
            <article class="stat-card">
              <span class="stat-icon recipes-icon">▤</span>
              <div>
                <small>إجمالي الوصفات</small>
                <strong>{{ recipeStore.recipes.length }}</strong>
                <span class="stat-note">وصفة في المكتبة</span>
              </div>
            </article>
            <article class="stat-card">
              <span class="stat-icon categories-icon">◈</span>
              <div>
                <small>التصنيفات النشطة</small>
                <strong>{{ categoryStats.filter(category => category.count > 0).length }}</strong>
                <span class="stat-note">من {{ categories.length }} تصنيفات</span>
              </div>
            </article>
            <article class="stat-card">
              <span class="stat-icon suggestions-icon">✉</span>
              <div>
                <small>إجمالي الاقتراحات</small>
                <strong>{{ suggestionStore.suggestions.length }}</strong>
                <span class="stat-note">مشاركة من الزوار</span>
              </div>
            </article>
            <article class="stat-card">
              <span class="stat-icon pending-icon">◷</span>
              <div>
                <small>بانتظار المراجعة</small>
                <strong>{{ pendingSuggestions.length }}</strong>
                <span class="stat-note">اقتراحات تحتاج انتباهك</span>
              </div>
            </article>
          </div>

          <div class="report-heading">
            <div>
              <h2>تقارير وإحصاءات</h2>
              <p>ملخص مباشر لمحتوى الموقع ومساهمات الزوار</p>
            </div>
          </div>

          <div class="overview-grid">
            <section class="overview-card category-card">
              <div class="section-title">
                <div>
                  <h2>الوصفات حسب التصنيف</h2>
                  <p>عدد الوصفات المسجلة لكل تصنيف</p>
                </div>
                <button class="text-action" @click="setActiveTab('recipes')">عرض الوصفات</button>
              </div>
              <div
                class="category-chart"
                role="list"
                aria-label="مخطط أعمدة يوضح عدد الوصفات في كل تصنيف"
              >
                <div
                  v-for="category in categoryStats"
                  :key="category.id"
                  class="chart-column"
                  role="listitem"
                  :aria-label="`${category.name}: ${category.count} وصفة`"
                >
                  <strong class="chart-value">{{ category.count }}</strong>
                  <div class="chart-bar-track" aria-hidden="true">
                    <span
                      class="chart-bar"
                      :style="{ height: `${category.count ? Math.max(8, (category.count / categoryChartMax) * 100) : 0}%` }"
                    ></span>
                  </div>
                  <span class="category-emoji">{{ category.icon }}</span>
                  <span class="category-name">{{ category.name }}</span>
                </div>
              </div>
            </section>

            <section class="overview-card recent-card">
              <div class="section-title">
                <div>
                  <h2>أحدث الوصفات</h2>
                  <p>آخر ما أضيف إلى مكتبتك</p>
                </div>
                <button class="text-action" @click="setActiveTab('recipes')">عرض الكل</button>
              </div>
              <div v-if="!recipeStore.recipes.length" class="empty-state">لا توجد وصفات حتى الآن.</div>
              <div
                v-for="recipe in recipeStore.recipes.slice(0, 5)"
                :key="recipe.id"
                class="recent-recipe"
              >
                <img :src="recipe.image" :alt="recipe.name" />
                <div>
                  <strong>{{ recipe.name }}</strong>
                  <small>{{ recipe.categoryName || 'بدون تصنيف' }}</small>
                </div>
                <span class="recipe-time">{{ recipe.preparationTime }} د</span>
              </div>
            </section>
          </div>

          <section class="overview-card suggestion-report">
            <div class="section-title">
              <div>
                <h2>حالة اقتراحات الزوار</h2>
                <p>توزيع الاقتراحات حسب نتيجة المراجعة</p>
              </div>
              <button class="text-action" @click="setActiveTab('suggestions')">مراجعة الاقتراحات</button>
            </div>

            <div
              v-if="suggestionStore.suggestions.length"
              class="status-chart"
              role="img"
              :aria-label="`إجمالي الاقتراحات: ${suggestionStore.suggestions.length}`"
            >
              <span
                v-for="item in suggestionStatusStats"
                :key="item.status"
                :class="['status-segment', `segment-${item.status}`]"
                :style="{ width: `${(item.count / suggestionStore.suggestions.length) * 100}%` }"
                :title="`${item.label}: ${item.count}`"
              ></span>
            </div>
            <div v-else class="status-chart status-chart-empty">
              لا توجد اقتراحات مسجلة بعد
            </div>

            <div class="status-legend">
              <div v-for="item in suggestionStatusStats" :key="item.status" class="status-legend-item">
                <span :class="['status-dot', `dot-${item.status}`]"></span>
                <span>{{ item.label }}</span>
                <strong>{{ item.count }}</strong>
                <small>
                  {{ suggestionStore.suggestions.length
                    ? Math.round((item.count / suggestionStore.suggestions.length) * 100)
                    : 0 }}%
                </small>
              </div>
            </div>
          </section>

          <section class="overview-card quick-actions">
            <div>
              <h2>إجراءات سريعة</h2>
              <p>ابدأ بإدارة محتوى موقعك</p>
            </div>
            <button class="quick-action primary-action" @click="setActiveTab('recipes')">
              <span>＋</span> إضافة أو تعديل وصفة
            </button>
            <button class="quick-action" @click="setActiveTab('suggestions')">
              <span>✉</span> مراجعة الاقتراحات
              <b v-if="pendingSuggestions.length">{{ pendingSuggestions.length }}</b>
            </button>
          </section>
        </section>

      <!-- Recipes Management -->

      <div v-else-if="activeTab === 'recipes'" class="admin-panel">

        <div class="panel-heading">
          <h2>
            {{ editingId ? 'تعديل الوصفة' : 'إضافة وصفة جديدة' }}
          </h2>

          <AppButton
            v-if="editingId"
            variant="outline"
            size="small"
            @click="resetForm"
          >
            إلغاء التعديل
          </AppButton>
        </div>

        <form class="recipe-form" @submit.prevent="saveRecipe">

          <div class="form-grid">

            <AppInput
              ref="recipeNameInput"
              v-model="form.name"
              id="admin-recipe-name"
              label="اسم الوصفة"
              required
            />

            <AppInput
              v-model="form.country"
              id="admin-country"
              label="بلد الوصفة"
            />

            <div class="field">
              <label for="admin-category">التصنيف</label>

              <select
                id="admin-category"
                v-model="form.category"
                required
              >
                <option value="">اختر التصنيف</option>

                <option
                  v-for="category in categories"
                  :key="category.id"
                  :value="category.slug"
                >
                  {{ category.name }}
                </option>
              </select>
            </div>

            <AppInput
              v-model="form.image"
              id="admin-image"
              label="رابط صورة الوصفة"
              placeholder="https://..."
            />

            <AppInput
              v-model="form.preparationTime"
              id="admin-time"
              label="مدة التحضير بالدقائق"
              type="number"
            />

            <AppInput
              v-model="form.servings"
              id="admin-servings"
              label="عدد الأشخاص"
              type="number"
            />

          </div>

          <div class="editor-section">

            <h3>المكونات والكميات</h3>

            <div
              v-for="(item, index) in form.ingredients"
              :key="index"
              class="editor-row"
            >
              <AppInput
                v-model="item.name"
                :id="`admin-ing-${index}`"
                label="المكوّن"
              />

              <AppInput
                v-model="item.quantity"
                :id="`admin-qty-${index}`"
                label="الكمية"
              />

              <button
                type="button"
                class="remove-action"
                :disabled="form.ingredients.length === 1"
                @click="removeIngredient(index)"
              >
                حذف
              </button>
            </div>

            <AppButton
              type="button"
              variant="outline"
              size="small"
              @click="addIngredient"
            >
              + إضافة مكوّن
            </AppButton>

          </div>

          <div class="editor-section">

            <h3>خطوات التحضير</h3>

            <div
              v-for="(instruction, index) in form.instructions"
              :key="index"
              class="instruction-row"
            >
              <AppInput
                v-model="form.instructions[index]"
                :id="`admin-step-${index}`"
                :label="`الخطوة ${index + 1}`"
              />

              <button
                type="button"
                class="remove-action"
                :disabled="form.instructions.length === 1"
                @click="removeInstruction(index)"
              >
                حذف
              </button>
            </div>

            <AppButton
              type="button"
              variant="outline"
              size="small"
              @click="addInstruction"
            >
              + إضافة خطوة
            </AppButton>

          </div>

          <AppButton type="submit" size="large">
            {{ editingId ? 'حفظ التعديلات' : 'إضافة الوصفة' }}
          </AppButton>

        </form>

        <div class="recipe-management">

          <div class="section-title recipe-list-heading">
            <div>
              <h2>الوصفات الحالية</h2>
              <p>{{ filteredRecipes.length }} وصفة</p>
            </div>
            <input
              v-model="recipeSearch"
              class="recipe-search"
              type="search"
              placeholder="ابحث عن وصفة أو تصنيف..."
              aria-label="البحث في الوصفات"
            />
          </div>

          <div v-if="!filteredRecipes.length" class="empty-state">
            {{ recipeSearch ? 'لا توجد وصفات تطابق البحث.' : 'لا توجد وصفات حتى الآن.' }}
          </div>

          <div
            v-for="recipe in filteredRecipes"
            :key="recipe.id"
            class="management-row"
          >

            <div>
              <strong>{{ recipe.name }}</strong>
              <small>{{ recipe.categoryName }}</small>
            </div>

            <div class="row-actions">

              <button
                class="edit-action"
                @click="editRecipe(recipe)"
              >
                تعديل
              </button>

              <button
                class="delete-action"
                @click="deleteRecipe(recipe.id)"
              >
                حذف
              </button>

            </div>
            </div>

          </div>

        </div>

      <!-- Suggestions Management -->

      <div v-else class="admin-panel">

        <h2>اقتراحات الزوار</h2>

        <div
          v-if="!suggestionStore.suggestions.length"
          class="empty-state"
        >
          لا توجد اقتراحات حتى الآن.
        </div>

        <div
          v-for="suggestion in suggestionStore.suggestions"
          :key="suggestion.id"
          class="suggestion-card"
        >

          <div class="suggestion-header">

            <div>
              <h3>{{ suggestion.recipeName }}</h3>
              <small>بواسطة: {{ suggestion.authorName }}</small>
            </div>

            <span :class="['status', suggestion.status]">
              {{
                suggestion.status === 'pending'
                  ? 'بانتظار المراجعة'
                  : suggestion.status === 'approved'
                    ? 'مقبول'
                    : 'مرفوض'
              }}
            </span>

          </div>

          <p>
            التصنيف:
            {{ categories.find(c => c.slug === suggestion.category)?.name }}
          </p>

          <div class="suggestion-ingredients">
            <strong>المكونات:</strong>

            <ul>
              <li
                v-for="item in suggestion.ingredients"
                :key="item.name"
              >
                {{ item.name }} — {{ item.quantity }}
              </li>
            </ul>
          </div>

          <div class="suggestion-instructions">
            <strong>طريقة التحضير:</strong>

            <ol>
              <li
                v-for="(step, index) in suggestion.instructions"
                :key="index"
              >
                {{ step }}
              </li>
            </ol>
          </div>

          <div
            v-if="suggestion.status === 'pending'"
            class="suggestion-actions"
          >
            <AppButton
              variant="secondary"
              size="small"
              @click="approveSuggestion(suggestion)"
            >
              قبول ونشر الوصفة
            </AppButton>

            <AppButton
              variant="danger"
              size="small"
              @click="rejectSuggestion(suggestion.id)"
            >
              رفض الاقتراح
            </AppButton>
          </div>

        </div>

      </div>

      </div>
    </div>

  </section>
</template>

<style scoped>
.admin-login-card {
  width: min(420px, calc(100% - 32px));
  margin: 10vh auto;
  padding: 32px;
  border: 1px solid var(--color-border);
  border-radius: 24px;
  background: var(--color-surface);
  box-shadow: var(--shadow-lg);
  text-align: center;
}

.login-form {
  display: grid;
  gap: 16px;
  margin-top: 24px;
  text-align: right;
}

.login-error {
  color: #b42318;
  font-size: 14px;
}

.admin-page {
  padding: 45px 20px;
  min-height: 650px;
}

.admin-container {
  max-width: 1150px;
  margin: auto;
}

.admin-heading {
  margin-bottom: 30px;
}

.admin-heading span {
  color: var(--color-secondary);
  font-weight: 700;
}

.admin-heading h1 {
  font-size: 30px;
  margin: 8px 0;
}

.admin-heading p {
  color: var(--color-muted);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin-bottom: 30px;
}

.stat-card {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 22px;
  display: flex;
  align-items: center;
  gap: 15px;
}

.stat-card > span {
  font-size: 30px;
}

.stat-card strong,
.stat-card small {
  display: block;
}

.stat-card strong {
  font-size: 25px;
}

.stat-card small {
  color: var(--color-muted);
  font-size: 12px;
}

.admin-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--color-border);
}

.admin-tabs button {
  padding: 13px 20px;
  border: none;
  background: transparent;
  color: var(--color-muted);
  font-family: inherit;
  font-weight: 700;
  border-bottom: 3px solid transparent;
}

.admin-tabs button.active {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
}

.admin-panel {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 25px;
}

.panel-heading,
.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.recipe-form {
  display: flex;
  flex-direction: column;
  gap: 25px;
  margin: 25px 0;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field select {
  padding: 13px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-family: inherit;
}

.editor-section {
  display: flex;
  flex-direction: column;
  gap: 15px;
  border-top: 1px solid var(--color-border);
  padding-top: 20px;
}

.editor-row {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 12px;
  align-items: end;
}

.instruction-row {
  display: flex;
  align-items: end;
  gap: 12px;
}

.remove-action,
.edit-action,
.delete-action {
  border: none;
  border-radius: var(--radius-sm);
  padding: 9px 13px;
  font-family: inherit;
  font-weight: 600;
  cursor: pointer;
}

.remove-action,
.delete-action {
  background: #F8E6DD;
  color: var(--color-primary);
}

.edit-action {
  background: #E8EEDC;
  color: var(--color-secondary);
}

.remove-action:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.recipe-management {
  border-top: 1px solid var(--color-border);
  padding-top: 25px;
}

.management-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding: 15px 0;
  border-bottom: 1px solid var(--color-border);
}

.management-row strong,
.management-row small {
  display: block;
}

.management-row small {
  color: var(--color-muted);
  margin-top: 5px;
}

.row-actions {
  display: flex;
  gap: 8px;
}

.admin-message {
  background: #E8EEDC;
  color: #536443;
  padding: 13px;
  border-radius: var(--radius-md);
  margin-bottom: 20px;
}

.suggestion-card {
  padding: 22px 0;
  border-bottom: 1px solid var(--color-border);
}

.suggestion-header {
  display: flex;
  justify-content: space-between;
  gap: 15px;
}

.suggestion-header h3 {
  margin: 0 0 6px;
}

.suggestion-header small {
  color: var(--color-muted);
}

.status {
  padding: 6px 12px;
  border-radius: var(--radius-full);
  font-size: 11px;
  height: fit-content;
}

.status.pending {
  background: #FFF1D9;
  color: #96621B;
}

.status.approved {
  background: #E8EEDC;
  color: #536443;
}

.status.rejected {
  background: #F8E6DD;
  color: #A65335;
}

.suggestion-card li {
  font-size: 13px;
  line-height: 1.9;
}

.suggestion-actions {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}

.empty-state {
  text-align: center;
  color: var(--color-muted);
  padding: 40px;
}

@media (max-width: 700px) {
  .stats-grid,
  .form-grid {
    grid-template-columns: 1fr;
  }

  .editor-row {
    grid-template-columns: 1fr 1fr;
  }

  .instruction-row {
    flex-wrap: wrap;
  }

  .suggestion-actions {
    flex-wrap: wrap;
  }

  .admin-panel {
    padding: 16px;
  }
}

.admin-page {
  min-height: 100vh;
  padding: 0;
  background: #f7f7f3;
}

.admin-container {
  display: flex;
  width: 100%;
  max-width: none;
  min-height: 100vh;
  margin: 0;
}

.admin-sidebar {
  position: sticky;
  top: 0;
  display: flex;
  flex: 0 0 250px;
  flex-direction: column;
  min-height: 100vh;
  height: 100vh;
  padding: 28px 18px 20px;
  background: #292e27;
  color: #fff;
}

.admin-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 8px 30px;
  color: #fff;
}

.brand-mark,
.admin-avatar {
  display: grid;
  flex: 0 0 42px;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 14px;
  background: var(--color-primary);
  color: #fff;
  font-size: 21px;
  font-weight: 800;
}

.admin-brand strong,
.admin-brand small,
.sidebar-bottom strong,
.sidebar-bottom small {
  display: block;
}

.admin-brand strong {
  font-size: 14px;
}

.admin-brand small,
.sidebar-bottom small {
  margin-top: 2px;
  color: #adb4a7;
  font-size: 11px;
}

.sidebar-label {
  margin: 0 10px 12px;
  color: #9ca496;
  font-size: 11px;
  font-weight: 700;
}

.admin-nav {
  display: grid;
  gap: 7px;
}

.admin-nav button {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 11px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: #d3d8d0;
  font-size: 13px;
  font-weight: 600;
  text-align: right;
  transition: background 0.2s, color 0.2s;
}

.admin-nav button:hover,
.admin-nav button.active {
  background: #3a4337;
  color: #fff;
}

.admin-nav button.active {
  box-shadow: inset -3px 0 #d8926d;
}

.nav-icon {
  width: 22px;
  color: #c3cdb8;
  font-size: 18px;
  text-align: center;
}

.nav-count {
  margin-inline-start: auto;
  padding: 2px 8px;
  border-radius: var(--radius-full);
  background: #485044;
  color: #fff;
  font-size: 10px;
}

.pending-count {
  background: #a65335;
}

.sidebar-bottom {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  padding: 16px 4px 0;
  border-top: 1px solid #444a41;
}

.sidebar-bottom strong {
  font-size: 12px;
}

.admin-avatar {
  width: 36px;
  height: 36px;
  flex-basis: 36px;
  border-radius: 50%;
  background: #536247;
  font-size: 15px;
}

.back-link {
  margin-inline-start: auto;
  color: #d3d8d0;
  font-size: 20px;
}

.admin-content {
  flex: 1;
  min-width: 0;
  padding: 34px clamp(20px, 4vw, 58px) 50px;
}

.admin-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  margin: 0 auto 28px;
}

.admin-topbar .eyebrow {
  color: var(--color-secondary);
  font-size: 11px;
  font-weight: 700;
}

.admin-topbar h1 {
  margin: 3px 0 0;
  color: #30362e;
  font-size: 26px;
}

.topbar-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #6b7565;
  font-size: 12px;
}

.topbar-status i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #789260;
}

.dashboard-overview {
  display: grid;
  gap: 20px;
}

.welcome-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  overflow: hidden;
  min-height: 170px;
  padding: 28px 34px;
  border-radius: 18px;
  background: linear-gradient(110deg, #3c4937, #65754f);
  color: white;
}

.welcome-banner > div > span {
  color: #d6e0cb;
  font-size: 12px;
  font-weight: 700;
}

.welcome-banner h2 {
  margin: 7px 0;
  font-size: 25px;
}

.welcome-banner p {
  margin: 0;
  color: #e0e5dc;
  font-size: 13px;
}

.welcome-illustration {
  margin-inline-end: 30px;
  font-size: 90px;
  opacity: 0.9;
}

.stats-grid {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin: 0;
}

.stat-card {
  min-width: 0;
  padding: 18px;
  border: 1px solid #ecece5;
  border-radius: 14px;
  box-shadow: 0 5px 16px rgba(32, 38, 29, 0.03);
}

.stat-icon {
  display: grid;
  flex: 0 0 42px;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 13px;
  font-size: 19px !important;
}

.recipes-icon {
  background: #f8e9df;
  color: #a65335;
}

.categories-icon {
  background: #eaf0e4;
  color: #71805a;
}

.suggestions-icon {
  background: #e8edf5;
  color: #66789b;
}

.pending-icon {
  background: #fbf0d9;
  color: #b68228;
}

.stat-card small {
  color: #7d8277;
  font-size: 11px;
}

.stat-card strong {
  margin: 3px 0 0;
  color: #30362e;
  font-size: 25px;
  line-height: 1.2;
}

.stat-note {
  display: block;
  margin-top: 5px;
  color: #9a9d94;
  font-size: 10px;
}

.overview-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  gap: 16px;
}

.overview-card {
  min-width: 0;
  padding: 22px;
  border: 1px solid #ecece5;
  border-radius: 15px;
  background: #fff;
  box-shadow: 0 5px 16px rgba(32, 38, 29, 0.03);
}

.section-title h2,
.quick-actions h2 {
  margin: 0;
  color: #343a32;
  font-size: 15px;
}

.section-title p,
.quick-actions p {
  margin: 4px 0 0;
  color: #8c9087;
  font-size: 11px;
}

.text-action {
  border: 0;
  background: transparent;
  color: var(--color-primary);
  font-size: 11px;
  font-weight: 700;
}

.category-list {
  display: grid;
  gap: 15px;
  margin-top: 22px;
}

.category-row {
  display: grid;
  grid-template-columns: 24px minmax(64px, 1fr) minmax(50px, 1.2fr) 22px;
  align-items: center;
  gap: 9px;
}

.category-emoji {
  font-size: 16px;
}

.category-name {
  overflow: hidden;
  color: #555b52;
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.category-row > strong {
  color: #555b52;
  font-size: 11px;
  text-align: left;
}

.category-progress {
  overflow: hidden;
  height: 6px;
  border-radius: var(--radius-full);
  background: #f0f0eb;
}

.category-progress span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: #87976f;
}

.report-heading {
  margin: 4px 0 -8px;
}

.report-heading h2 {
  margin: 0;
  color: #343a32;
  font-size: 17px;
}

.report-heading p {
  margin: 4px 0 0;
  color: #8c9087;
  font-size: 11px;
}

.category-chart {
  display: flex;
  align-items: stretch;
  gap: 8px;
  height: 205px;
  margin-top: 20px;
  padding: 8px 0 0;
  border-bottom: 1px solid #e9ebe4;
}

.chart-column {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  align-items: center;
  min-width: 0;
}

.chart-value {
  height: 17px;
  color: #626b58;
  font-size: 11px;
}

.chart-bar-track {
  display: flex;
  flex: 1;
  align-items: flex-end;
  justify-content: center;
  width: 100%;
  min-height: 90px;
  margin: 7px 0 9px;
  border-radius: 6px 6px 0 0;
  background: repeating-linear-gradient(
    to top,
    transparent 0,
    transparent 31px,
    #eef0ea 32px,
    transparent 33px
  );
}

.chart-bar {
  width: min(28px, 60%);
  min-height: 0;
  border-radius: 6px 6px 2px 2px;
  background: linear-gradient(180deg, #a4b18e, #71805a);
  transition: height 0.25s ease;
}

.chart-column:first-child .chart-bar {
  background: linear-gradient(180deg, #d69a7c, #a65335);
}

.category-emoji {
  flex: 0 0 auto;
  line-height: 18px;
}

.category-name {
  width: 100%;
  margin-top: 3px;
  text-align: center;
}

.suggestion-report {
  display: grid;
  gap: 18px;
}

.status-chart {
  display: flex;
  overflow: hidden;
  height: 15px;
  border-radius: var(--radius-full);
  background: #f0f0eb;
}

.status-segment {
  height: 100%;
  transition: width 0.25s ease;
}

.segment-pending,
.dot-pending {
  background: #d7a648;
}

.segment-approved,
.dot-approved {
  background: #7d9664;
}

.segment-rejected,
.dot-rejected {
  background: #bd7658;
}

.status-chart-empty {
  align-items: center;
  justify-content: center;
  color: #93978e;
  font-size: 10px;
}

.status-legend {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.status-legend-item {
  display: grid;
  grid-template-columns: 9px 1fr auto;
  align-items: center;
  gap: 7px;
  color: #686e63;
  font-size: 11px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.status-legend-item strong {
  color: #343a32;
  font-size: 13px;
}

.status-legend-item small {
  grid-column: 2 / -1;
  color: #969a91;
  font-size: 10px;
}

.recent-recipe {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0eb;
}

.recent-recipe:last-child {
  border-bottom: 0;
}

.recent-recipe img {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  object-fit: cover;
}

.recent-recipe > div {
  min-width: 0;
}

.recent-recipe strong,
.recent-recipe small {
  display: block;
}

.recent-recipe strong {
  overflow: hidden;
  color: #42483f;
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.recent-recipe small,
.recipe-time {
  margin-top: 3px;
  color: #969a91;
  font-size: 10px;
}

.recipe-time {
  margin-inline-start: auto;
  white-space: nowrap;
}

.quick-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.quick-actions > div {
  margin-inline-end: auto;
}

.quick-action {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 8px 14px;
  border: 1px solid #e8e9e2;
  border-radius: 10px;
  background: #fff;
  color: #58604f;
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
}

.quick-action > span {
  color: var(--color-primary);
  font-size: 17px;
}

.quick-action b {
  display: grid;
  width: 19px;
  height: 19px;
  place-items: center;
  border-radius: 50%;
  background: #f8e9df;
  color: var(--color-primary);
  font-size: 10px;
}

.quick-action.primary-action {
  border-color: #a65335;
  background: #a65335;
  color: #fff;
}

.quick-action.primary-action > span {
  color: #fff;
}

.admin-panel {
  border-color: #ecece5;
  border-radius: 15px;
  box-shadow: 0 5px 16px rgba(32, 38, 29, 0.03);
}

.recipe-list-heading {
  margin-bottom: 12px;
}

.recipe-search {
  width: min(280px, 48%);
  padding: 10px 13px;
  border: 1px solid #e6e8df;
  border-radius: 9px;
  outline: 0;
  background: #fbfbf9;
  color: var(--color-text);
  font: inherit;
  font-size: 12px;
}

.recipe-search:focus {
  border-color: var(--color-secondary);
  box-shadow: 0 0 0 3px rgba(113, 128, 90, 0.12);
}

.admin-message {
  border: 1px solid #dfe8d6;
}

.management-row {
  border-color: #efefe9;
}

.suggestion-card {
  border-color: #efefe9;
}

@media (max-width: 1050px) {
  .admin-sidebar {
    flex-basis: 220px;
  }

  .overview-grid {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .admin-container {
    display: block;
  }

  .admin-sidebar {
    position: static;
    width: 100%;
    min-height: auto;
    height: auto;
    padding: 14px 16px;
  }

  .admin-brand {
    padding: 0 2px 14px;
  }

  .sidebar-label,
  .sidebar-bottom {
    display: none;
  }

  .admin-nav {
    display: flex;
    gap: 5px;
    overflow-x: auto;
  }

  .admin-nav button {
    flex: 0 0 auto;
    width: auto;
    padding: 9px 10px;
    font-size: 11px;
    white-space: nowrap;
  }

  .admin-nav button.active {
    box-shadow: inset 0 -3px #d8926d;
  }

  .admin-content {
    padding: 24px 16px 36px;
  }

  .overview-grid {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .welcome-banner {
    min-height: 145px;
    padding: 22px;
  }

  .welcome-banner h2 {
    font-size: 20px;
  }

  .welcome-illustration {
    margin-inline-end: 0;
    font-size: 64px;
  }

  .quick-actions {
    flex-wrap: wrap;
  }

  .quick-actions > div {
    flex: 1 0 100%;
  }
}

@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: 1fr 1fr;
    gap: 9px;
  }

  .stat-card {
    gap: 9px;
    padding: 12px 9px;
  }

  .stat-icon {
    flex-basis: 34px;
    width: 34px;
    height: 34px;
    border-radius: 10px;
    font-size: 16px !important;
  }

  .stat-card strong {
    font-size: 21px;
  }

  .stat-card small {
    font-size: 10px;
  }

  .welcome-banner p {
    max-width: 225px;
    font-size: 11px;
  }

  .welcome-illustration {
    font-size: 48px;
  }

  .admin-topbar h1 {
    font-size: 21px;
  }

  .topbar-status {
    font-size: 10px;
  }

  .category-row {
    grid-template-columns: 20px minmax(60px, 1fr) minmax(42px, 1.2fr) 18px;
    gap: 6px;
  }

  .recipe-list-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .recipe-search {
    width: 100%;
  }
}
</style>
