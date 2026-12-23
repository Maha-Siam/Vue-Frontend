export function loadStoredState(key, fallback) {
  try {
    if (typeof localStorage === "undefined") {
      return fallback;
    }

    const saved = localStorage.getItem(key);

    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error("Storage loading error:", error);
    return fallback;
  }
}

export function saveStoredState(key, value) {
  try {
    if (typeof localStorage === "undefined") return;

    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Storage saving error:", error);
  }
}
