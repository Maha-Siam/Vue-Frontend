
<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) =>
      ['primary', 'secondary', 'outline', 'danger'].includes(value)
  },

  size: {
    type: String,
    default: 'medium',
    validator: (value) =>
      ['small', 'medium', 'large'].includes(value)
  },

  type: {
    type: String,
    default: 'button'
  },

  disabled: {
    type: Boolean,
    default: false
  },

  loading: {
    type: Boolean,
    default: false
  },

  block: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'app-button',
      `button-${variant}`,
      `button-${size}`,
      { 'button-block': block }
    ]"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="loader"></span>

    <slot />
  </button>
</template>

<style scoped>
.app-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  border-radius: var(--radius-full);
  font-weight: 700;
  transition: all 0.2s ease;
  cursor: pointer;
}

.app-button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.button-primary {
  background: var(--color-primary);
  color: white;
}

.button-primary:hover:not(:disabled) {
  background: var(--color-primary-hover);
}

.button-secondary {
  background: var(--color-secondary);
  color: white;
}

.button-secondary:hover:not(:disabled) {
  background: var(--color-secondary-hover);
}

.button-outline {
  background: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.button-outline:hover:not(:disabled) {
  background: var(--color-primary);
  color: white;
}

.button-danger {
  background: #B83D3D;
  color: white;
}

.button-small {
  padding: 7px 16px;
  font-size: 12px;
}

.button-medium {
  padding: 11px 22px;
  font-size: 14px;
}

.button-large {
  padding: 14px 30px;
  font-size: 16px;
}

.button-block {
  width: 100%;
}

.loader {
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-left-color: transparent;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
