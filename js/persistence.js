function normalizeInventory(items) {
  if (items === undefined) return [];
  if (!Array.isArray(items)) {
    throw new Error("El inventario de la ficha no tiene un formato válido.");
  }

  const text = (item, key, maxLength, fallback = "") => {
    const value = item[key] ?? fallback;
    if (typeof value !== "string" || value.length > maxLength) {
      throw new Error("La ficha contiene propiedades de objeto no válidas.");
    }
    return value.trim();
  };
  const checkbox = (item, key, fallback = false) => {
    const value = item[key] ?? fallback;
    if (typeof value !== "boolean") {
      throw new Error("La ficha contiene propiedades de objeto no válidas.");
    }
    return value;
  };
  const enumValue = (item, key, values, fallback) => {
    const value = item[key] ?? fallback;
    if (!values.includes(value)) {
      throw new Error("La ficha contiene propiedades de objeto no válidas.");
    }
    return value;
  };
  const ids = new Set();
  let totalWeight = 0;
  return items.map(item => {
    if (
      !item ||
      typeof item !== "object" ||
      typeof item.id !== "string" ||
      !item.id ||
      typeof item.name !== "string" ||
      !item.name.trim() ||
      item.name.length > 80 ||
      !Object.prototype.hasOwnProperty.call(inventoryTypeLabels, item.type) ||
      !Number.isFinite(item.weight) ||
      item.weight < 0 ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      ids.has(item.id)
    ) {
      throw new Error("La ficha contiene un objeto de inventario no válido.");
    }

    const description = text(item, "description", 1000, item.details || "");
    const tags = item.tags === undefined
      ? []
      : Array.isArray(item.tags)
        ? item.tags
        : typeof item.tags === "string"
          ? item.tags.split(",")
          : null;
    if (!tags || tags.length > 30 || tags.some(tag => typeof tag !== "string" || tag.length > 40)) {
      throw new Error("La ficha contiene etiquetas de objeto no válidas.");
    }

    const itemWeight = item.weight * item.quantity;
    totalWeight += itemWeight;
    if (!Number.isFinite(itemWeight) || !Number.isFinite(totalWeight)) {
      throw new Error("El peso total del inventario no es válido.");
    }
    const armorClass = item.armorClass ?? null;
    if (armorClass !== null && (!Number.isInteger(armorClass) || armorClass < 0 || armorClass > 40)) {
      throw new Error("La clase de armadura del objeto no es válida.");
    }
    ids.add(item.id);
    return {
      id: item.id,
      name: item.name.trim(),
      type: item.type,
      weight: item.weight,
      quantity: item.quantity,
      base: text(item, "base", 80, item.name),
      subtype: text(item, "subtype", 60),
      description,
      icon: text(item, "icon", 8, item.type === "weapon" ? "⚔" : item.type === "armor" ? "🛡" : "◇"),
      competency: enumValue(item, "competency", ["default", "proficient", "not-proficient"], "default"),
      allowsAttack: checkbox(item, "allowsAttack", item.type === "weapon"),
      providesProtection: checkbox(item, "providesProtection", item.type === "armor"),
      attackAbility: enumValue(item, "attackAbility", abilities.map(ability => ability.name), "Fuerza"),
      range: text(item, "range", 40),
      target: text(item, "target", 80),
      damageType: text(item, "damageType", 40),
      damage: text(item, "damage", 40),
      alternateDamage: text(item, "alternateDamage", 40),
      versatile: text(item, "versatile", 40),
      ammunition: text(item, "ammunition", 60),
      critical: text(item, "critical", 60),
      armorType: enumValue(item, "armorType", ["armor", "shield", "other"], "armor"),
      armorClass,
      dexterity: enumValue(item, "dexterity", ["full", "limited", "none"], "full"),
      armorPenalty: enumValue(item, "armorPenalty", ["none", "stealth"], "none"),
      speedPenalty: text(item, "speedPenalty", 40),
      strength: text(item, "strength", 30),
      price: text(item, "price", 30),
      slot: text(item, "slot", 40),
      location: enumValue(item, "location", ["carried", "equipped", "stored"], "carried"),
      tags: tags.map(tag => tag.trim()).filter(Boolean),
      rarity: enumValue(item, "rarity", ["", "common", "uncommon", "rare", "very-rare", "legendary"], ""),
      effect: text(item, "effect", 1000),
      requiresAttunement: checkbox(item, "requiresAttunement")
    };
  });
}

function parseCharacterCode(code, { allowIncompleteRace = false } = {}) {
  const parts = code.trim().split(".");
  if (parts.length !== 3 || parts[0] !== "CROW1") {
    throw new Error("El código no tiene un formato reconocido.");
  }

  let payload;
  try {
    payload = JSON.parse(decodeBase64Url(parts[2]));
  } catch {
    throw new Error("El código está incompleto o dañado.");
  }

  const character = payload?.character;
  let codeId;
  try {
    codeId = decodeURIComponent(parts[1]);
  } catch {
    throw new Error("El ID del código no es válido.");
  }
  if (
    payload?.version !== 1 ||
    !character ||
    typeof character.id !== "string" ||
    !character.id ||
    character.id !== codeId ||
    typeof character.name !== "string" ||
    !character.fields ||
    typeof character.fields !== "object" ||
    !character.abilityScores ||
    typeof character.abilityScores !== "object"
  ) {
    throw new Error("El código no contiene una ficha válida.");
  }

  const allowedFields = new Set([
    ...fieldGroups.flatMap(group => group.fields.map(([field]) => field)),
    ...racialBonusFieldIds,
    "racial-bonus-primary",
    "racial-bonus-secondary",
    "species"
  ]);
  const rawFields = Object.fromEntries(
    Object.entries(character.fields)
      .filter(([field, value]) => allowedFields.has(field) && typeof value === "string")
  );
  const fields = normalizeRaceFields(rawFields);
  if (!allowIncompleteRace && !isRaceSelectionValid(fields)) {
    throw new Error("El código debe incluir una subraza válida para elfo o enano.");
  }
  if (!allowIncompleteRace && !hasDistinctRacialBonusTargets(fields)) {
    throw new Error("El código debe asignar los aumentos raciales a características distintas.");
  }
  delete fields.species;
  const image = value => {
    if (value === "") return "";
    if (typeof value !== "string" || !/^data:image\/(?:jpeg|png|webp);base64,/i.test(value)) {
      throw new Error("La ficha contiene una imagen no válida.");
    }
    return value;
  };
  const inventory = normalizeInventory(character.inventory);
  const imported = {
    id: character.id,
    name: character.name,
    profileImage: image(character.profileImage || ""),
    largeImage: image(character.largeImage || ""),
    fields,
    inventory,
    abilityScores: Object.fromEntries(abilities.map(({ name }) => {
      const score = character.abilityScores[name];
      return [name, Number.isInteger(score) && score >= 1 && score <= 12 ? score : 0];
    })),
    skillProficiencies: Object.fromEntries(skills.map(({ name }) => [
      name,
      Boolean(character.skillProficiencies?.[name])
    ])),
    saveProficiencies: Object.fromEntries(abilities.map(({ name }) => [
      name,
      Boolean(character.saveProficiencies?.[name])
    ])),
    proficiencyBonus: Math.max(0, Math.min(9, Number(character.proficiencyBonus) || 0)),
    updatedAt: typeof character.updatedAt === "string" ? character.updatedAt : new Date().toISOString()
  };
  return imported;
}

function parseBackupCharacters(contents) {
  let backup;
  try {
    backup = JSON.parse(contents);
  } catch {
    throw new Error("El archivo no contiene un JSON válido.");
  }
  if (
    backup?.format !== "forja-personajes" ||
    backup.version !== 1 ||
    !Array.isArray(backup.characters)
  ) {
    throw new Error("El archivo no es una copia de seguridad compatible.");
  }

  const ids = new Set();
  return backup.characters.map(character => {
    if (!character || typeof character !== "object") {
      throw new Error("La copia contiene un personaje no válido.");
    }
    const normalized = parseCharacterCode(createCharacterCode(character));
    if (ids.has(normalized.id)) {
      throw new Error(`La copia repite el ID "${normalized.id}".`);
    }
    ids.add(normalized.id);
    return normalized;
  });
}

function getCharacters() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return [];

    const characters = JSON.parse(stored);
    if (!Array.isArray(characters)) {
      throw new Error("El archivo de personajes guardado no tiene un formato válido.");
    }
    return characters;
  } catch (error) {
    if (error?.name === "SecurityError") {
      throw new Error("El navegador bloqueó el almacenamiento local. Permite los datos del sitio e inténtalo de nuevo.");
    }
    if (error instanceof SyntaxError) {
      throw new Error("Los personajes guardados están dañados o tienen un formato no válido.");
    }
    throw error;
  }
}

function saveCharacters(characters) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(characters));
  } catch (error) {
    if (error?.name === "QuotaExceededError" || error?.code === 22 || error?.code === 1014) {
      throw new Error("El navegador no tiene suficiente espacio de almacenamiento. Prueba con imágenes más pequeñas.");
    }
    if (error?.name === "SecurityError") {
      throw new Error("El navegador bloqueó el almacenamiento local. Permite los datos del sitio e inténtalo de nuevo.");
    }
    throw new Error("El navegador no pudo guardar los datos. Comprueba la configuración de almacenamiento del sitio.");
  }
}

function refreshSavedCharacters(selectedId = currentCharacterId) {
  const characters = getCharacters();
  savedSelect.replaceChildren(new Option("Selecciona un personaje guardado", ""));
  for (const character of characters) {
    savedSelect.add(new Option(character.name || "Personaje sin nombre", character.id));
  }
  savedSelect.value = characters.some(character => character.id === selectedId) ? selectedId : "";
  document.querySelector("#load-character").disabled = !savedSelect.value;
  document.querySelector("#delete-character").disabled = !savedSelect.value;
}

function setViewMode(viewing) {
  characterSheet.hidden = !viewing;
  characterEditor.hidden = viewing;
  document.querySelector("#save-character").hidden = viewing;
  document.body.classList.toggle("sheet-open", viewing);
  if (viewing) setActiveSheetTab("info");
}

function setActiveSheetTab(name) {
  for (const button of document.querySelectorAll("[data-sheet-tab]")) {
    const active = button.dataset.sheetTab === name;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  }
  for (const panel of document.querySelectorAll("[data-sheet-panel]")) {
    panel.hidden = panel.dataset.sheetPanel !== name;
  }
}

