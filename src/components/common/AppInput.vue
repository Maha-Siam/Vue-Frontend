
<script setup>
import { ref } from 'vue'

defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },

  label: {
    type: String,
    default: ''
  },

  placeholder: {
    type: String,
    default: ''
  },

  type: {
    type: String,
    default: 'text'
  },

  id: {
    type: String,
    default: undefined
  },

  error: {
    type: String,
    default: ''
  },

  disabled: {
    type: Boolean,
    default: false
  },

  required: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'input', 'blur'])
const inputElement = ref(null)

const handleInput = (event) => {
  emit('update:modelValue', event.target.value)
  emit('input', event)
}

const focusAtEnd = () => {
  const input = inputElement.value

  if (!input) return

  input.focus()
  input.setSelectionRange(input.value.length, input.value.length)
}

defineExpose({ focusAtEnd })
</script>

<template>
  <div class="app-input-wrapper">

    <label
      v-if="label"
      :for="id"
      class="input-label"
    >
      {{ label }}

      <span v-if="required" class="required">*</span>
    </label>

    <input
      ref="inputElement"
      :id="id"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      :aria-invalid="!!error"
      :aria-describedby="error && id ? `${id}-error` : undefined"
      class="app-input"
      :class="{ 'input-error': error }"
      @input="handleInput"
      @blur="emit('blur', $event)"
    />

    <span
      v-if="error"
      :id="id ? `${id}-error` : undefined"
      class="error-message"
      role="alert"
    >
      {{ error }}
    </span>

  </div>
</template>

<style scoped>
.app-input-wrapper {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.input-label {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text);
}

.required {
  color: #B83D3D;
}

.app-input {
  width: 100%;
  padding: 13px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: white;
  color: var(--color-text);
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.app-input::placeholder {
  color: #A79C90;
}

.app-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(166, 83, 53, 0.1);
}

.app-input:disabled {
  background: #F1EDE7;
  cursor: not-allowed;
}

.app-input.input-error {
  border-color: #B83D3D;
}

.error-message {
  color: #B83D3D;
  font-size: 12px;
}
</style>
