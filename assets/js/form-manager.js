async function populateSelect(id, items) {
  const select = document.getElementById(id);
  items.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.value;
    option.textContent = item.label;
    select.append(option);
  });
}

export async function initFormManager() {
  const response = await fetch("./data/options.json");
  if (!response.ok) throw new Error("Không tải được thư viện lựa chọn.");
  const options = await response.json();
  await Promise.all([
    populateSelect("lighting", options.lighting),
    populateSelect("camera", options.camera),
    populateSelect("style", options.styles),
    populateSelect("aspectRatio", options.aspectRatios)
  ]);
}
