function compressImage(file, maxDimension) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("No se pudo leer la imagen."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("El archivo seleccionado no es una imagen válida."));
      image.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("No se pudo procesar la imagen en este navegador."));
          return;
        }
        context.fillStyle = "#1b211b";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function handleImageUpload(input, maxDimension, setImage) {
  const [file] = input.files;
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    setStatus("Elige un archivo de imagen válido.", "error");
    input.value = "";
    return;
  }
  try {
    const image = await compressImage(file, maxDimension);
    setImage(image);
    setImages();
    scheduleDraftSave();
    setStatus("Imagen añadida. Guarda el personaje para conservarla.");
  } catch (error) {
    setStatus(error.message, "error");
  }
}

document.querySelector("#profile-file").addEventListener("change", event =>
  openProfileCrop(event.currentTarget)
);
document.querySelector("#large-file").addEventListener("change", event =>
  handleImageUpload(event.currentTarget, 1400, image => { largeImage = image; })
);

function loadImageFile(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("No se pudo abrir la imagen seleccionada."));
    };
    image.src = objectUrl;
  });
}

async function openProfileCrop(input) {
  const [file] = input.files;
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    setStatus("Elige un archivo de imagen válido.", "error");
    input.value = "";
    return;
  }

  try {
    cropSource = await loadImageFile(file);
    cropElement.src = cropSource.src;
    cropOffsetX = 0;
    cropOffsetY = 0;
    cropZoom.value = "1";
    cropDialog.showModal();
    renderCropPreview();
    cropZoom.focus();
  } catch (error) {
    setStatus(error.message, "error");
    input.value = "";
  }
}

function renderCropPreview() {
  if (!cropSource || !cropDialog.open) return;
  const stageWidth = cropStage.clientWidth;
  const stageHeight = cropStage.clientHeight;
  cropBaseScale = Math.max(
    stageWidth / cropSource.naturalWidth,
    stageHeight / cropSource.naturalHeight
  );
  const zoom = Number(cropZoom.value);
  const imageWidth = cropSource.naturalWidth * cropBaseScale * zoom;
  const imageHeight = cropSource.naturalHeight * cropBaseScale * zoom;
  cropOffsetX = Math.max(
    (stageWidth - imageWidth) / 2,
    Math.min((imageWidth - stageWidth) / 2, cropOffsetX)
  );
  cropOffsetY = Math.max(
    (stageHeight - imageHeight) / 2,
    Math.min((imageHeight - stageHeight) / 2, cropOffsetY)
  );
  cropElement.style.width = `${imageWidth}px`;
  cropElement.style.height = `${imageHeight}px`;
  cropElement.style.left = `${(stageWidth - imageWidth) / 2 + cropOffsetX}px`;
  cropElement.style.top = `${(stageHeight - imageHeight) / 2 + cropOffsetY}px`;
  cropZoomValue.value = `${Math.round(zoom * 100)}%`;
}

function cleanupCrop() {
  if (cropSource?.src.startsWith("blob:")) URL.revokeObjectURL(cropSource.src);
  cropElement.removeAttribute("src");
  document.querySelector("#profile-file").value = "";
  cropSource = null;
  dragPosition = null;
}

async function applyProfileCrop() {
  if (!cropSource) return;
  try {
    const stageWidth = cropStage.clientWidth;
    const stageHeight = cropStage.clientHeight;
    const zoom = Number(cropZoom.value);
    const scale = cropBaseScale * zoom;
    const left = (stageWidth - cropSource.naturalWidth * scale) / 2 + cropOffsetX;
    const top = (stageHeight - cropSource.naturalHeight * scale) / 2 + cropOffsetY;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("No se pudo preparar el recorte en este navegador.");

    context.drawImage(
      cropSource,
      -left / scale,
      -top / scale,
      stageWidth / scale,
      stageHeight / scale,
      0,
      0,
      canvas.width,
      canvas.height
    );
    profileImage = canvas.toDataURL("image/jpeg", 0.88);
    setImages();
    scheduleDraftSave();
    cropDialog.close("apply");
    cleanupCrop();
    setStatus("Foto de perfil recortada. Guarda el personaje para conservarla.");
  } catch (error) {
    setStatus(error.message, "error");
  }
}

cropZoom.addEventListener("input", renderCropPreview);
cropStage.addEventListener("pointerdown", event => {
  if (!cropSource) return;
  cropStage.setPointerCapture(event.pointerId);
  dragPosition = { x: event.clientX, y: event.clientY };
});
cropStage.addEventListener("pointermove", event => {
  if (!dragPosition) return;
  cropOffsetX += event.clientX - dragPosition.x;
  cropOffsetY += event.clientY - dragPosition.y;
  dragPosition = { x: event.clientX, y: event.clientY };
  renderCropPreview();
});
cropStage.addEventListener("pointerup", () => { dragPosition = null; });
cropStage.addEventListener("pointercancel", () => { dragPosition = null; });
document.querySelector("#apply-crop").addEventListener("click", applyProfileCrop);
cropDialog.querySelectorAll('[value="cancel"]').forEach(button =>
  button.addEventListener("click", cleanupCrop)
);
cropDialog.addEventListener("cancel", cleanupCrop);
cropDialog.addEventListener("close", cleanupCrop);
window.addEventListener("resize", renderCropPreview);

