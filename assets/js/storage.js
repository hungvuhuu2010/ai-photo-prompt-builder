const STORAGE_KEY = "ai-prompt-builder-v1";

export function saveForm(form) {
  const values = Object.fromEntries(new FormData(form).entries());
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
  } catch (error) {
    console.warn("Không thể lưu cấu hình:", error);
  }
}

export function loadForm(form) {
  try {
    const values = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    Object.entries(values).forEach(([key, value]) => {
      const field = form.elements.namedItem(key);
      if (field) field.value = value;
    });
  } catch (error) {
    console.warn("Không thể khôi phục cấu hình:", error);
  }
}

export function clearForm() {
  localStorage.removeItem(STORAGE_KEY);
}
