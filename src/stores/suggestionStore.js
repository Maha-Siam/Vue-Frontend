import { defineStore } from "pinia";
import { ref } from "vue";

import { watch } from "vue";

import { loadStoredState, saveStoredState } from "../utils/storage";

export const useSuggestionStore = defineStore("suggestions", () => {
  const suggestions = ref(loadStoredState("tabkha_suggestions", []));

  watch(
    suggestions,
    (value) => {
      saveStoredState("tabkha_suggestions", value);
    },
    { deep: true },
  );

  const addSuggestion = (suggestion) => {
    const newSuggestion = {
      id: Date.now(),

      ...suggestion,

      status: "pending",

      createdAt: new Date().toISOString(),
    };

    suggestions.value.unshift(newSuggestion);

    return newSuggestion;
  };

  const approveSuggestion = (id) => {
    const suggestion = suggestions.value.find((item) => item.id === id);

    if (suggestion) {
      suggestion.status = "approved";
    }
  };

  const rejectSuggestion = (id) => {
    const suggestion = suggestions.value.find((item) => item.id === id);

    if (suggestion) {
      suggestion.status = "rejected";
    }
  };

  const deleteSuggestion = (id) => {
    suggestions.value = suggestions.value.filter((item) => item.id !== id);
  };

  return {
    suggestions,
    addSuggestion,
    approveSuggestion,
    rejectSuggestion,
    deleteSuggestion,
  };
});
