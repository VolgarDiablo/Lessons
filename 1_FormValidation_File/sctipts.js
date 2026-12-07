let form = document.querySelector("form");
let fileInput = document.getElementById("file");
let fileSizeOutput = document.getElementById("fileSize");
let preview = document.getElementById("preview");
let previewUrl = null;
const MAX_BYTES = 5 * 1024 * 1024;

function returnFileSize(number) {
  if (number < 1024) {
    return number + " bytes";
  } else if (number < 1048576) {
    return (number / 1024).toFixed(2) + " KB";
  }

  return (number / 1048576).toFixed(1) + " MB";
}

function showErrors(errors) {
  const places = document.querySelectorAll(".field-error");
  for (let i = 0; i < places.length; i++) {
    places[i].textContent = "";
  }

  const invalidInputs = document.querySelectorAll("input.invalid");
  for (let i = 0; i < invalidInputs.length; i++) {
    invalidInputs[i].classList.remove("invalid");
  }

  for (const field in errors) {
    const place = document.querySelector('[data-field="' + field + '"]');
    const input = document.querySelector('[name="' + field + '"]');

    if (place) {
      place.textContent = errors[field];
    }
    if (input) {
      input.classList.add("invalid");
    }
  }
}

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];

  if (!file) {
    fileSizeOutput.textContent = "0";
    preview.removeAttribute("src");
    return;
  }

  if (file.size > MAX_BYTES) {
    fileInput.value = "";
    preview.removeAttribute("src");
    fileSizeOutput.textContent = "Изображение весит больше 5 МБ";
    return;
  }

  fileSizeOutput.textContent = returnFileSize(file.size);

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }

  previewUrl = URL.createObjectURL(file);
  preview.src = previewUrl;
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  let data = new FormData(form);

  const file = fileInput.files[0];
  let fileInfo = null;

  if (file) {
    fileInfo = {
      name: file.name,
      type: file.type,
      size: file.size,
    };
  }

  let response = await fetch("http://localhost:3000/upload", {
    method: "POST",
    body: data,
  });

  let result = await response.json();

  if (!response.ok) {
    showErrors(result.errors);
    return;
  }

  showErrors({});
});
