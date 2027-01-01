document.querySelector("#save-character").addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (!name) {
    setStatus("Escribe un nombre antes de guardar el personaje.", "error");
    nameInput.focus();
    return;
  }
  if (!validateRaceFieldsInEditor()) return;

  try {
    const characters = getCharacters();
    const character = characterData();
    const existingIndex = characters.findIndex(item => item.id === character.id);
    if (existingIndex === -1) characters.push(character);
    else characters[existingIndex] = character;
    saveCharacters(characters);
    const draftError = clearDraft();
    currentCharacterId = character.id;
    updateCharacterCode(character);
    refreshSavedCharacters(currentCharacterId);
    renderCharacterSheet(character);
    setViewMode(true);
    setStatus(
      draftError
        ? `"${name}" se guardó, pero ${draftError}`
        : `"${name}" se guardó correctamente. ID: ${character.id}. Ya puedes copiar el código para compartirlo.`,
      draftError ? "error" : "success"
    );
  } catch (error) {
    setStatus(`No se pudo guardar el personaje: ${error.message}`, "error");
  }
});

document.querySelector("#new-character").addEventListener("click", () => {
  const draftError = resetForm();
  setStatus(draftError ? `Ficha nueva lista, pero ${draftError}` : "Ficha nueva lista.", draftError ? "error" : "");
});

document.querySelector("#edit-character").addEventListener("click", () => {
  setViewMode(false);
  updateCharacterCode(null);
  setStatus("Editando la ficha. Guarda los cambios para actualizarla.");
});

document.querySelector("#load-character").addEventListener("click", () => {
  if (!savedSelect.value) {
    setStatus("Selecciona un personaje para cargarlo.", "error");
    return;
  }
  try {
    const character = getCharacters().find(item => item.id === savedSelect.value);
    if (!character) {
      refreshSavedCharacters("");
      setStatus("No se encontró ese personaje guardado. Actualicé la lista.", "error");
      return;
    }
    loadCharacter(character);
  } catch (error) {
    setStatus(`No se pudo cargar el personaje: ${error.message}`, "error");
  }
});

savedSelect.addEventListener("change", () => {
  document.querySelector("#load-character").disabled = !savedSelect.value;
  document.querySelector("#delete-character").disabled = !savedSelect.value;
  if (!savedSelect.value) {
    updateCharacterCode(null);
    return;
  }
  try {
    const character = getCharacters().find(item => item.id === savedSelect.value);
    updateCharacterCode(character || null);
  } catch (error) {
    updateCharacterCode(null);
    setStatus(`No se pudo preparar el código del personaje: ${error.message}`, "error");
  }
});

document.querySelector("#delete-character").addEventListener("click", () => {
  if (!savedSelect.value) return;
  try {
    const character = getCharacters().find(item => item.id === savedSelect.value);
    if (!character) {
      refreshSavedCharacters("");
      setStatus("No se encontró ese personaje guardado. Actualicé la lista.", "error");
      return;
    }
    pendingDeleteId = character.id;
    deleteConfirmTitle.textContent = `¿Quieres deshacerte de «${character.name || "Personaje sin nombre"}»? ¿Estás seguro?`;
    deleteConfirmDialog.showModal();
    document.querySelector("#cancel-delete").focus();
  } catch (error) {
    setStatus(`No se pudo preparar la eliminación: ${error.message}`, "error");
  }
});

document.querySelector("#cancel-delete").addEventListener("click", () => {
  deleteConfirmDialog.close();
});

deleteConfirmDialog.addEventListener("close", () => {
  pendingDeleteId = null;
});

document.querySelector("#confirm-delete").addEventListener("click", () => {
  if (!pendingDeleteId) return;
  const characterId = pendingDeleteId;
  try {
    const characters = getCharacters();
    const character = characters.find(item => item.id === characterId);
    if (!character) {
      refreshSavedCharacters("");
      deleteConfirmDialog.close();
      setStatus("No se encontró ese personaje guardado. Actualicé la lista.", "error");
      return;
    }
    const remaining = characters.filter(item => item.id !== characterId);
    saveCharacters(remaining);
    const draftError = character?.id === currentCharacterId ? resetForm() : "";
    refreshSavedCharacters("");
    deleteConfirmDialog.close();
    setStatus(
      draftError
        ? `"${character.name || "Personaje"}" se eliminó, pero ${draftError}`
        : `"${character.name || "Personaje"}" se eliminó de este navegador.`,
      draftError ? "error" : "success"
    );
  } catch (error) {
    deleteConfirmDialog.close();
    setStatus(`No se pudo eliminar el personaje: ${error.message}`, "error");
  }
});

document.querySelector("#reset-values").addEventListener("click", () => {
  for (const ability of abilities) {
    values[ability.name] = 0;
    saveProficiencies[ability.name] = false;
  }
  for (const skill of skills) skillProficiencies[skill.name] = false;
  document.querySelector("#proficiency-bonus").value = "0";
  renderAttributes();
  renderChecks();
  renderInventory();
  scheduleDraftSave();
  setStatus("Se reiniciaron las características y competencias. Guarda para conservar los cambios.");
});

document.querySelector("#roll-attributes").addEventListener("click", rollAttributes);
document.querySelector("#proficiency-bonus").addEventListener("input", renderChecks);
document.querySelector("#edit-racial-bonuses").addEventListener("click", () => racialBonusDialog.showModal());
document.querySelector("#close-racial-bonus-dialog").addEventListener("click", () => racialBonusDialog.close());
document.querySelector("#close-ability-breakdown").addEventListener("click", () => abilityBreakdownDialog.close());

renderFields();
renderAttributes();
renderChecks();
renderInventory();

try {
  refreshSavedCharacters("");
} catch (error) {
  setStatus(`No se pudo leer la lista de personajes: ${error.message}`, "error");
}
try {
  const savedTheme = localStorage.getItem(themeStorageKey);
  hasThemePreference = savedTheme === "dark" || savedTheme === "light" || savedTheme === null;
  const initialTheme = hasThemePreference ? savedTheme : "dark";
  setTheme(initialTheme, false);
} catch (error) {
  setTheme("dark", false);
  setStatus(`No se pudo leer la preferencia de tema: ${error.message}`, "error");
}
setImages();
restoreDraft();
