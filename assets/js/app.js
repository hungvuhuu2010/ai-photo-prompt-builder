import { initFormManager } from "./form-manager.js";
import { buildPrompt } from "./prompt-builder.js";
import { copyText, downloadText, showToast, setStatus } from "./clipboard.js";
import { loadForm, saveForm, clearForm } from "./storage.js";

const form = document.querySelector("#promptForm");
const output = document.querySelector("#generatedPrompt");
const status = document.querySelector("#status");

initFormManager();
loadForm(form);

function getValues() {
  const data = new FormData(form);
  return Object.fromEntries(data.entries());
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const values = getValues();
  const prompt = buildPrompt(values);
  output.value = prompt;
  saveForm(form);
  setStatus(status, "Đã tạo prompt", "success");
});

form.addEventListener("input", () => saveForm(form));
form.addEventListener("change", () => saveForm(form));

document.querySelector("#copyButton").addEventListener("click", async () => {
  if (!output.value.trim()) return showToast("Hãy tạo prompt trước.");
  try {
    await copyText(output.value);
    showToast("Đã sao chép prompt.");
  } catch {
    output.focus();
    output.select();
    showToast("Không thể sao chép tự động. Hãy nhấn Ctrl+C.");
  }
});

document.querySelector("#downloadButton").addEventListener("click", () => {
  if (!output.value.trim()) return showToast("Hãy tạo prompt trước.");
  downloadText("ai-image-prompt.txt", output.value);
});

document.querySelector("#resetButton").addEventListener("click", () => {
  form.reset();
  clearForm();
  output.value = "";
  setStatus(status, "Chưa tạo prompt", "");
  showToast("Đã đặt lại biểu mẫu.");
});

document.querySelectorAll(".tab-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.getElementById(button.dataset.tab).classList.add("active");
  });
});
