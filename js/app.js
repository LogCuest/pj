  const fields = Object.fromEntries(
    [...document.querySelectorAll("[data-character-field]")].map(input => [
      input.dataset.characterField,
      input.value
    ])
  );
  return {
    id,
    name: nameInput.value.trim(),
    profileImage,
    largeImage,
    fields,
    inventory: normalizeInventory(inventoryItems),
    abilityScores: { ...values },
    skillProficiencies: { ...skillProficiencies },
    saveProficiencies: { ...saveProficiencies },
    proficiencyBonus: getProficiencyBonus(),
    updatedAt: new Date().toISOString()
  };
}

function validateRaceFieldsInEditor() {
  const fields = Object.fromEntries(
    [...document.querySelectorAll("[data-character-field]")].map(input => [
      input.dataset.characterField,
      input.value
    ])
  );
  if (!isRaceSelectionValid(fields)) {
    if (fields.race === "custom") {
      setStatus("Escribe el nombre de la raza personalizada.", "error");
      document.querySelector("#field-custom-race").focus();
    } else {
      setStatus("Elige una subraza para continuar.", "error");
      document.querySelector("#field-subrace").focus();
    }
    return false;
  }
  if (!hasValidRacialBonusTargets(fields)) {
    setStatus(
      "Con la opción de Tasha, asigna cada aumento racial a una característica distinta.",
      "error"
    );
    const target = racialBonusFieldIds.find(id => fields[id] && document.querySelector(`#field-${id}`).required);
    if (target) document.querySelector(`#field-${target}`).focus();
    return false;
  }
  return true;
}

function persistCurrentCharacter() {
  if (!currentCharacterId) {
    throw new Error("No hay un personaje guardado para actualizar.");
  }
  const characters = getCharacters();
  const character = characterData(currentCharacterId);
  const existingIndex = characters.findIndex(item => item.id === currentCharacterId);
  if (existingIndex === -1) {
    throw new Error("El personaje ya no existe en la lista guardada. Vuelve a cargarlo antes de editarlo.");
  }
  characters[existingIndex] = character;
  saveCharacters(characters);
  updateCharacterCode(character);
  refreshSavedCharacters(currentCharacterId);
  renderCharacterSheet(character);
}

function loadCharacter(character, preserveDraft = false) {
  const draftError = preserveDraft ? "" : clearDraft();
  nameInput.value = character.name || "";
  const fields = normalizeRaceFields(character.fields);
  for (const input of document.querySelectorAll("[data-character-field]")) {
    input.value = fields[input.dataset.characterField] || "";
  }
  updateRaceFields(fields.subrace || "");
  for (const ability of abilities) {
    const score = character.abilityScores?.[ability.name];
    values[ability.name] = Number.isInteger(score) && score >= 1 && score <= 12 ? score : 0;
    saveProficiencies[ability.name] = Boolean(character.saveProficiencies?.[ability.name]);
  }
  for (const skill of skills) {
    skillProficiencies[skill.name] = Boolean(character.skillProficiencies?.[skill.name]);
  }
  inventoryItems = normalizeInventory(character.inventory);
  resetInventoryForm();
  document.querySelector("#proficiency-bonus").value = Math.max(
    0,
    Math.min(9, Number(character.proficiencyBonus) || 0)
  );
  renderAttributes();
  renderChecks();
  profileImage = character.profileImage || "";
  largeImage = character.largeImage || "";
  setImages();
  currentCharacterId = character.id;
  updateCharacterCode(character);
  refreshSavedCharacters(currentCharacterId);
  renderCharacterSheet(character);
  setViewMode(true);
  setStatus(draftError
    ? `Se cargó "${character.name || "Personaje sin nombre"}", pero ${draftError}`
    : `Se cargó "${character.name || "Personaje sin nombre"}". Puedes editarlo y guardar los cambios.`,
    draftError ? "error" : ""
  );
  return draftError;
}

function resetForm() {
  const draftError = clearDraft();
  currentCharacterId = null;
  updateCharacterCode(null);
  setViewMode(false);
  nameInput.value = "";
  for (const input of document.querySelectorAll("[data-character-field]")) {
    input.value = "";
  }
  updateRaceFields("");
  for (const ability of abilities) {
    values[ability.name] = 0;
    saveProficiencies[ability.name] = false;
  }
  for (const skill of skills) {
    skillProficiencies[skill.name] = false;
  }
  inventoryItems = [];
  resetInventoryForm();
  document.querySelector("#proficiency-bonus").value = "0";
  renderAttributes();
  renderChecks();
  profileImage = "";
  largeImage = "";
  document.querySelector("#profile-file").value = "";
  document.querySelector("#large-file").value = "";
  setImages();
  renderInventory();
  refreshSavedCharacters("");
  return draftError;
}

function clearDraft() {
  window.clearTimeout(draftSaveTimer);
  draftSaveTimer = null;
  draftCharacterId = null;
  try {
    localStorage.removeItem(draftStorageKey);
    draftStatus.textContent = "";
    return "";
  } catch (error) {
    return `no se pudo borrar el borrador automático: ${error.message}`;
  }
}

function scheduleDraftSave() {
  if (characterEditor.hidden) return;
  window.clearTimeout(draftSaveTimer);
  draftStatus.textContent = "Guardando borrador…";
  draftSaveTimer = window.setTimeout(() => {
    try {
      const draft = characterData();
      localStorage.setItem(draftStorageKey, JSON.stringify(draft));
      draftCharacterId = draft.id;
      draftStatus.textContent = "Borrador guardado automáticamente.";
    } catch (error) {
      setStatus(`No se pudo guardar el borrador automático: ${error.message}`, "error");
      draftStatus.textContent = "";
    }
  }, 600);
}

function restoreDraft() {
  try {
    const stored = localStorage.getItem(draftStorageKey);
    if (!stored) return;
    const draft = parseCharacterCode(createCharacterCode(JSON.parse(stored)), {
      allowIncompleteRace: true
    });
    loadCharacter(draft, true);
    draftCharacterId = draft.id;
    setViewMode(false);
    draftStatus.textContent = "Borrador recuperado automáticamente.";
    setStatus("Se recuperó tu borrador automático. Guárdalo para añadirlo o actualizarlo en tus personajes.");
  } catch (error) {
    setStatus(`No se pudo recuperar el borrador automático: ${error.message}`, "error");
  }
}

characterEditor.addEventListener("input", scheduleDraftSave);
characterEditor.addEventListener("change", scheduleDraftSave);

document.querySelector("#inventory-form").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.querySelector("#inventory-name").value.trim();
  const wasEditing = editingInventoryId !== null;
  const previousInventory = inventoryItems;
  const editingFromSheet = !characterSheet.hidden;
  const item = {
    id: editingInventoryId || crypto.randomUUID(),
    name,
    type: document.querySelector("#inventory-type").value,
    weight: Number(document.querySelector("#inventory-weight").value),
    quantity: Number(document.querySelector("#inventory-quantity").value),
    base: document.querySelector("#inventory-base").value.trim(),
    subtype: document.querySelector("#inventory-subtype").value.trim(),
    description: document.querySelector("#inventory-description").value.trim(),
    icon: document.querySelector("#inventory-icon").value,
    competency: document.querySelector("#inventory-competency").value,
    allowsAttack: document.querySelector("#inventory-allows-attack").checked,
    providesProtection: document.querySelector("#inventory-provides-protection").checked,
    attackAbility: document.querySelector("#inventory-attack-ability").value,
    range: document.querySelector("#inventory-range").value.trim(),
    target: document.querySelector("#inventory-target").value.trim(),
    damageType: document.querySelector("#inventory-damage-type").value.trim(),
    damage: document.querySelector("#inventory-damage").value.trim(),
    alternateDamage: document.querySelector("#inventory-alternate-damage").value.trim(),
    versatile: document.querySelector("#inventory-versatile").value.trim(),
    ammunition: document.querySelector("#inventory-ammunition").value.trim(),
    critical: document.querySelector("#inventory-critical").value.trim(),
    armorType: document.querySelector("#inventory-armor-type").value,
    armorClass: document.querySelector("#inventory-armor-class").value === ""
      ? null
      : Number(document.querySelector("#inventory-armor-class").value),
    dexterity: document.querySelector("#inventory-dexterity").value,
    armorPenalty: document.querySelector("#inventory-armor-penalty").value,
    speedPenalty: document.querySelector("#inventory-speed-penalty").value.trim(),
    strength: document.querySelector("#inventory-strength").value.trim(),
    price: document.querySelector("#inventory-price").value.trim(),
    slot: document.querySelector("#inventory-slot").value.trim(),
    location: document.querySelector("#inventory-location").value,
    tags: document.querySelector("#inventory-tags").value.split(",").map(tag => tag.trim()).filter(Boolean),
    rarity: document.querySelector("#inventory-rarity").value,
    effect: document.querySelector("#inventory-effect").value.trim(),
    requiresAttunement: document.querySelector("#inventory-attunement").checked
  };

  try {
    inventoryItems = normalizeInventory([
      ...inventoryItems.filter(entry => entry.id !== item.id),
      item
    ]);
    if (editingFromSheet) persistCurrentCharacter();
    else renderInventory();
    document.querySelector("#inventory-dialog").close();
    resetInventoryForm();
    if (!editingFromSheet) scheduleDraftSave();
    setStatus(`"${name}" se ${wasEditing ? "actualizó" : "añadió"} al inventario${
      editingFromSheet ? " y se guardó en la ficha" : ""
    }.`);
  } catch (error) {
    inventoryItems = previousInventory;
    renderInventory();
    setStatus(`No se pudo guardar el objeto: ${error.message}`, "error");
  }
});

document.querySelector("#new-inventory-item").addEventListener("click", openNewInventoryItem);
document.querySelector("#sheet-add-equipment").addEventListener("click", openNewInventoryItem);
document.querySelector("#inventory-cancel").addEventListener("click", () => {
  document.querySelector("#inventory-dialog").close();
  resetInventoryForm();
});
document.querySelector("#inventory-close").addEventListener("click", () => {
  document.querySelector("#inventory-dialog").close();
  resetInventoryForm();
});
document.querySelector("#inventory-dialog").addEventListener("cancel", resetInventoryForm);
document.querySelector("#inventory-allows-attack").addEventListener("change", updateInventoryPropertyVisibility);
document.querySelector("#inventory-provides-protection").addEventListener("change", updateInventoryPropertyVisibility);
document.querySelector("#inventory-type").addEventListener("change", event => {
  const type = event.currentTarget.value;
  if (type === "weapon") {
    document.querySelector("#inventory-allows-attack").checked = true;
    document.querySelector("#inventory-icon").value = "⚔";
  } else if (type === "armor") {
    document.querySelector("#inventory-provides-protection").checked = true;
    document.querySelector("#inventory-icon").value = "🛡";
  } else if (!editingInventoryId) {
    document.querySelector("#inventory-icon").value = type === "effect" ? "✦" : "◇";
  }
  updateInventoryPropertyVisibility();
});
document.querySelector("#inventory-list").addEventListener("click", handleInventoryListAction);
document.querySelector("#sheet-inventory-list").addEventListener("click", handleInventoryListAction);
document.querySelector("#sheet-tabs").addEventListener("click", event => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("[data-sheet-tab]");
  if (button) setActiveSheetTab(button.dataset.sheetTab);
});
document.querySelector("#sheet-edit-traits").addEventListener("click", () => {
  setViewMode(false);
  updateCharacterCode(null);
  document.querySelector("#field-race").scrollIntoView({ behavior: "smooth", block: "center" });
  document.querySelector("#field-race").focus();
});

document.querySelector("#theme-toggle").addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  hasThemePreference = true;
  try {
    setTheme(nextTheme);
  } catch (error) {
    setTheme(nextTheme, false);
    setStatus(`El tema cambió, pero no se pudo guardar la preferencia: ${error.message}`, "error");
  }
});

const handleSystemThemeChange = event => {
  if (!hasThemePreference) setTheme(event.matches ? "dark" : "light", false);
};
if (typeof systemThemeQuery.addEventListener === "function") {
  systemThemeQuery.addEventListener("change", handleSystemThemeChange);
} else {
  systemThemeQuery.addListener(handleSystemThemeChange);
}

document.querySelector("#copy-character-code").addEventListener("click", async () => {
  if (!characterCodeInput.value) return;
  try {
    await navigator.clipboard.writeText(characterCodeInput.value);
    setStatus("Código copiado. Pégalo en otro equipo para importar la ficha y sus imágenes.", "success");
  } catch (error) {
    setStatus(`No se pudo copiar automáticamente. Selecciona el código y cópialo manualmente. ${error.message}`, "error");
  }
});

document.querySelector("#import-character-code").addEventListener("click", () => {
  try {
    const character = parseCharacterCode(characterCodeInput.value);
    const characters = getCharacters();
    const existingIndex = characters.findIndex(item => item.id === character.id);
    if (existingIndex === -1) characters.push(character);
    else characters[existingIndex] = character;
    saveCharacters(characters);
    const draftError = loadCharacter(character);
    setStatus(
      draftError
        ? `Se importó "${character.name || "Personaje sin nombre"}", pero ${draftError}`
        : `Se importó "${character.name || "Personaje sin nombre"}" (ID: ${character.id}) con su configuración e imágenes.`,
      draftError ? "error" : "success"
    );
  } catch (error) {
    setStatus(`No se pudo importar el personaje: ${error.message}`, "error");
  }
});

document.querySelector("#export-backup").addEventListener("click", () => {
  try {
    const backup = {
      format: "forja-personajes",
      version: 1,
      exportedAt: new Date().toISOString(),
      characters: getCharacters()
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tribu-crow-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus(`Se descargó una copia de seguridad con ${backup.characters.length} personaje(s).`, "success");
  } catch (error) {
    setStatus(`No se pudo crear la copia de seguridad: ${error.message}`, "error");
  }
});

document.querySelector("#import-backup").addEventListener("click", () => backupFileInput.click());
backupFileInput.addEventListener("change", async event => {
  const [file] = event.currentTarget.files;
  if (!file) return;
  try {
    const imported = parseBackupCharacters(await file.text());
    const characters = getCharacters();
    const merged = new Map(characters.map(character => [character.id, character]));
    let added = 0;
    let updated = 0;
    for (const character of imported) {
      if (merged.has(character.id)) updated += 1;
      else added += 1;
      merged.set(character.id, character);
    }
    saveCharacters([...merged.values()]);
    refreshSavedCharacters(currentCharacterId);
    setStatus(
      `Copia restaurada: ${added} personaje(s) añadido(s) y ${updated} actualizado(s). Los demás se conservaron.`,
      "success"
    );
  } catch (error) {
    setStatus(`No se pudo restaurar la copia: ${error.message}`, "error");
  } finally {
    backupFileInput.value = "";
  }
});

document.querySelector("#print-sheet").addEventListener("click", () => window.print());

