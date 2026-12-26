import { defineStore } from 'pinia'
import { ref } from 'vue'

import api from '../services/api'

export const useSuggestionStore = defineStore('suggestions', () => {
  const suggestions = ref([])

  // للمشرف فقط
  const fetchSuggestions = async () => {
    const { data } = await api.get('/admin/suggestions')
    suggestions.value = data
  }

  const addSuggestion = async (suggestion) => {
    await api.post('/suggestions', suggestion)
  }

  const approveSuggestion = async (id) => {
    await api.patch(`/admin/suggestions/${id}/approve`)
    await fetchSuggestions()
  }

  const rejectSuggestion = async (id) => {
    await api.patch(`/admin/suggestions/${id}/reject`)
    await fetchSuggestions()
  }

  return {
    suggestions,
    fetchSuggestions,
    addSuggestion,
    approveSuggestion,
    rejectSuggestion
  }
})
