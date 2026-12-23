
<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import AppHeader from './AppHeader.vue'
import AppFooter from './AppFooter.vue'

const route = useRoute()
const isAdminRoute = computed(() => route.path === '/admin')
</script>

<template>
  <div class="app-layout">
    <AppHeader v-if="!isAdminRoute" />

    <main class="app-main">
      <slot />
    </main>

    <AppFooter v-if="!isAdminRoute" />
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-main {
  flex: 1;
  width: 100%;
}
</style>
