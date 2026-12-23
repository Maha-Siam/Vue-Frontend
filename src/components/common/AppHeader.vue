
<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const navLinks = [
  { name: 'الرئيسية', path: '/' },
  { name: 'الوصفات', path: '/recipes' },
  { name: 'اقترح وصفة', path: '/suggest' }
]

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<template>
  <header class="header">
    <div class="header-container">

      <RouterLink to="/" class="brand">
        <span class="brand-icon">🍲</span>

        <div class="brand-text">
          <h1>طبخة عَ القَدّ</h1>
          <span>من مكوناتك تبدأ الحكاية</span>
        </div>
      </RouterLink>

      <nav class="navigation">
        <RouterLink
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="nav-link"
          :class="{ active: isActive(link.path) }"
        >
          {{ link.name }}
        </RouterLink>
      </nav>

      <div class="header-actions">
        <RouterLink to="/suggest" class="header-action">
          شاركنا وصفتك
        </RouterLink>

        <RouterLink
          v-if="route.path === '/'"
          to="/admin"
          class="admin-login"
        >
          دخول المشرف
        </RouterLink>
      </div>

    </div>
  </header>
</template>

<style scoped>
.header {
  width: 100%;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-container {
  max-width: var(--container-width);
  margin: auto;
  padding: 14px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-icon {
  font-size: 36px;
}

.brand-text h1 {
  margin: 0;
  font-size: 20px;
  font-weight: 800;
  color: var(--color-primary);
}

.brand-text span {
  font-size: 11px;
  color: var(--color-muted);
}

.navigation {
  display: flex;
  align-items: center;
  gap: 28px;
}

.nav-link {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  transition: color 0.2s;
}

.nav-link:hover,
.nav-link.active {
  color: var(--color-primary);
}

.header-action {
  background: var(--color-primary);
  color: white;
  padding: 10px 18px;
  border-radius: var(--radius-full);
  font-size: 13px;
  font-weight: 700;
  transition: background 0.2s;
}

.header-action:hover {
  background: var(--color-primary-hover);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.admin-login {
  padding: 9px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  color: var(--color-text);
  font-size: 13px;
  font-weight: 700;
  transition: border-color 0.2s, color 0.2s;
}

.admin-login:hover {
  border-color: var(--color-secondary);
  color: var(--color-secondary);
}

@media (max-width: 700px) {
  .header-container {
    flex-wrap: wrap;
    padding: 12px 16px;
    gap: 12px;
  }

  .navigation {
    order: 3;
    width: 100%;
    justify-content: center;
    gap: 22px;
  }

  .header-action {
    font-size: 11px;
    padding: 8px 12px;
  }

  .header-actions {
    gap: 6px;
  }

  .admin-login {
    padding: 7px 10px;
    font-size: 11px;
  }

  .brand-text h1 {
    font-size: 17px;
  }
}
</style>
