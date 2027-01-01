function renderSheetStats(container, entries, type) {
  container.replaceChildren();
  for (const entry of entries) {
    const name = entry.name;
    const stat = document.createElement("div");
    stat.className = "sheet-stat";
    const label = document.createElement("span");
    label.textContent = name;
    const abilityName = type === "skill" ? entry.ability : name;
    const proficient = type === "skill"
      ? skillProficiencies[name] || hasRacialSkillProficiency(name)
      : saveProficiencies[name];
    const hasScore = values[abilityName] >= 1;
    const bonus = hasScore ? getRollBonus(abilityName, proficient) : null;
    const rollButton = document.createElement("button");
    rollButton.className = "sheet-roll-bonus";
    rollButton.type = "button";
    rollButton.textContent = bonus === null ? "—" : formatModifier(bonus);
    rollButton.disabled = bonus === null;
    if (bonus !== null) {
      rollButton.setAttribute("aria-label", `Tirar ${name}: 1d20 ${formatModifier(bonus)}`);
      rollButton.addEventListener("click", () => rollD20OverInterface(`Tirada de ${name}`, bonus));
    }
    stat.append(label, rollButton);
    container.append(stat);
  }
}

function openAbilityBreakdown(abilityName) {
  const baseScore = values[abilityName];
  const racialBonuses = getRacialAbilityBonusEntries()
    .filter(entry => entry.ability === abilityName);
  const racialTotal = racialBonuses.reduce((total, entry) => total + entry.amount, 0);
  const hasScore = baseScore >= 1;
  const effectiveScore = hasScore ? baseScore + racialTotal : null;
  document.querySelector("#ability-breakdown-title").textContent =
    `${abilityName}: ${effectiveScore ?? "sin asignar"}`;

  const list = document.querySelector("#ability-breakdown-list");
  list.replaceChildren();
  const addRow = (labelText, valueText, isTotal = false) => {
    const row = document.createElement("div");
    row.className = isTotal ? "ability-breakdown-row is-total" : "ability-breakdown-row";
    const label = document.createElement("dt");
    label.textContent = labelText;
    const value = document.createElement("dd");
    value.textContent = valueText;
    row.append(label, value);
    list.append(row);
  };

  addRow("Puntuación base", hasScore ? String(baseScore) : "Sin asignar");
  if (racialBonuses.length) {
    for (const entry of racialBonuses) {
      const label = entry.source === "race"
        ? `Aumento racial (${entry.sourceName})`
        : `Aumento de subraza (${entry.sourceName})`;
      addRow(label, formatModifier(entry.amount));
    }
  } else {
    addRow("Aumentos raciales", "Ninguno asignado a esta característica");
  }
  addRow("Puntuación total", effectiveScore === null ? "Sin calcular" : String(effectiveScore), true);
  addRow(
    "Modificador para tiradas",
    effectiveScore === null ? "Sin calcular" : formatModifier(abilityModifier(effectiveScore)),
    true
  );
  abilityBreakdownDialog.showModal();
}

function renderCharacterSheet(character) {
  document.querySelector("#sheet-name").textContent = character.name || "Personaje sin nombre";
  const profileContainer = document.querySelector("#sheet-profile-image");
  profileContainer.replaceChildren();
  if (character.profileImage) {
    const profile = document.createElement("img");
    profile.src = character.profileImage;
    profile.alt = `Foto de perfil de ${character.name || "personaje"}`;
    profileContainer.append(profile);
  } else {
    profileContainer.textContent = "Sin foto de perfil";
  }

  const attributeContainer = document.querySelector("#sheet-attributes");
  attributeContainer.replaceChildren();
  const racialBonuses = getRacialAbilityBonuses();
  for (const ability of abilities) {
    const stat = document.createElement("div");
    stat.className = "sheet-stat sheet-stat-ability";
    const name = document.createElement("span");
    name.textContent = ability.name;
    const baseScore = values[ability.name];
    const racialBonus = racialBonuses[ability.name];
    const hasScore = baseScore >= 1;
    const effectiveScore = hasScore ? baseScore + racialBonus : 0;
    const score = document.createElement("button");
    score.className = "sheet-score-details";
    score.type = "button";
    score.textContent = hasScore ? String(effectiveScore) : "—";
    score.title = "Ver cómo se calcula esta característica";
    score.setAttribute(
      "aria-label",
      `Ver el desglose de ${ability.name}: ${hasScore ? effectiveScore : "sin puntuación asignada"}`
    );
    score.addEventListener("click", () => openAbilityBreakdown(ability.name));
    const modifier = document.createElement("button");
    modifier.className = "sheet-roll-bonus";
    modifier.type = "button";
    modifier.textContent = hasScore ? formatModifier(abilityModifier(effectiveScore)) : "—";
    modifier.disabled = !hasScore;
    if (hasScore) {
      modifier.setAttribute("aria-label", `Tirar prueba de ${ability.name}: 1d20 ${formatModifier(abilityModifier(effectiveScore))}`);
      modifier.addEventListener("click", () => rollD20OverInterface(
        `Prueba de ${ability.name}`,
        abilityModifier(effectiveScore)
      ));
    }
    stat.append(name, score, modifier);
    attributeContainer.append(stat);
  }
  renderSheetStats(document.querySelector("#sheet-skills"), skills, "skill");
  renderSheetStats(document.querySelector("#sheet-saves"), abilities, "save");
  renderSheetAttacks();
  renderSheetArmorClass(attributeContainer);
  const raceFields = normalizeRaceFields(character.fields);
  const race = racialTraitCatalog[raceFields.race];
  const subrace = race?.subraces[raceFields.subrace];
  const raceName = subrace?.name || race?.name || raceFields["custom-race"] || "Raza sin definir";
  document.querySelector("#sheet-race-name").textContent = raceName;
  document.querySelector("#sheet-race-icon").textContent = race?.icon || "◇";
  const raceDescription = raceFields["race-description"]?.trim() || subrace?.overview || "";
  document.querySelector("#sheet-race-description").textContent = [
    raceDescription,
    race?.source ? `Fuente: ${race.source}` : "Raza personalizada para esta ambientación"
  ].filter(Boolean).join(" · ");
  const traitsContainer = document.querySelector("#sheet-racial-traits");
  traitsContainer.replaceChildren();
  if (subrace) {
    const subraceModifiers = [...subrace.modifiers];
    const subraceBonus = getRacialAbilityBonusEntries(raceFields)
      .find(entry => entry.source === "subrace");
    if (subraceBonus) {
      subraceModifiers.unshift(`+${subraceBonus.amount} a ${subraceBonus.ability}`);
    }
    appendRacialTraitGroup(
      traitsContainer,
      `Rasgos raciales ${subrace.name}`,
      subrace.traits,
      subraceModifiers
    );
  }
  if (race) {
    const raceModifiers = [...race.modifiers];
    const raceBonus = getRacialAbilityBonusEntries(raceFields)
      .find(entry => entry.source === "race");
    if (raceBonus) raceModifiers.unshift(`+${raceBonus.amount} a ${raceBonus.ability}`);
    appendRacialTraitGroup(
      traitsContainer,
      `Rasgos raciales ${race.name}`,
      race.traits,
      raceModifiers
    );
  }
  const customTraits = raceFields["racial-traits"]?.trim();
  if (customTraits) {
    appendRacialTraitGroup(
      traitsContainer,
      race ? "Rasgos adicionales" : `Rasgos raciales ${raceName}`,
      parseCustomTraitLines(customTraits),
      []
    );
  }
  if (!race && !customTraits) {
    traitsContainer.textContent = "Todavía no se han registrado rasgos.";
  }
  const imageContainer = document.querySelector("#sheet-image");
  imageContainer.replaceChildren();
  const imageSource = character.largeImage || character.profileImage;
  if (imageSource) {
    const image = document.createElement("img");
    image.src = imageSource;
    image.alt = `Imagen de ${character.name || "personaje"}`;
    imageContainer.append(image);
  } else {
    imageContainer.textContent = "Este personaje aún no tiene una imagen.";
  }

  const storyContainer = document.querySelector("#sheet-story");
  storyContainer.replaceChildren();
  for (const group of fieldGroups) {
    for (const [field, label] of group.fields) {
      if ([
        "race",
        "subrace",
        ...racialBonusFieldIds,
        "racial-bonus-primary",
        "racial-bonus-secondary",
        "custom-race",
        "race-description",
        "racial-traits"
      ].includes(field)) continue;
      const article = document.createElement("article");
      article.className = "sheet-story-card";
      const heading = document.createElement("h4");
      heading.textContent = label;
      const text = document.createElement("p");
      text.textContent = character.fields?.[field] || "Sin completar.";
      article.append(heading, text);
      storyContainer.append(article);
    }
  }
  renderInventory();
}

function appendRacialTraitGroup(container, title, traits, modifiers) {
  const section = document.createElement("section");
  section.className = "sheet-trait-group";
  const heading = document.createElement("h4");
  heading.textContent = title;
  section.append(heading);
  for (const trait of traits) {
    const entry = document.createElement("article");
    entry.className = "sheet-trait-entry";
    const name = document.createElement("h5");
    name.textContent = trait.name;
    entry.append(name);
    if (trait.description) {
      const description = document.createElement("p");
      description.textContent = trait.description;
      entry.append(description);
    }
    section.append(entry);
  }
  if (modifiers.length) {
    const modifierSection = document.createElement("div");
    modifierSection.className = "sheet-trait-modifiers";
    const modifierHeading = document.createElement("h5");
    modifierHeading.textContent = "Modificadores y competencias";
    const list = document.createElement("ul");
    for (const modifier of modifiers) {
      const item = document.createElement("li");
      item.textContent = modifier;
      list.append(item);
    }
    modifierSection.append(modifierHeading, list);
    section.append(modifierSection);
  }
  container.append(section);
}

function parseCustomTraitLines(text) {
  return text.split(/\r?\n/).map(line => {
    const value = line.trim();
    const separator = value.indexOf(":");
    return separator > 0
      ? { name: value.slice(0, separator).trim(), description: value.slice(separator + 1).trim() }
      : { name: value, description: "" };
  }).filter(trait => trait.name);
}

function calculateArmorClass() {
  const dexterityModifier = values.Destreza >= 1
    ? abilityModifier(getEffectiveAbilityScore("Destreza"))
    : 0;
  const equippedProtection = inventoryItems.filter(item =>
    item.providesProtection && item.location === "equipped" && item.armorClass !== null
  );
  const armors = equippedProtection.filter(item => item.armorType === "armor");
  const armorClass = armors.length
    ? Math.max(...armors.map(item => {
      const dexterityBonus = item.dexterity === "full"
        ? dexterityModifier
        : item.dexterity === "limited"
          ? Math.min(dexterityModifier, 2)
          : 0;
      return item.armorClass + dexterityBonus;
    }))
    : 10 + dexterityModifier;
  const shieldBonus = Math.max(
    0,
    ...equippedProtection
      .filter(item => item.armorType === "shield")
      .map(item => item.armorClass)
  );
  const otherBonus = equippedProtection
    .filter(item => item.armorType === "other")
    .reduce((total, item) => total + item.armorClass, 0);
  return armorClass + shieldBonus + otherBonus;
}

function renderSheetArmorClass(container) {
  const stat = document.createElement("div");
  stat.className = "sheet-stat sheet-stat-armor-class";
  const label = document.createElement("span");
  label.textContent = "Clase de armadura (AC)";
  const value = document.createElement("strong");
  value.textContent = String(calculateArmorClass());
  stat.title = "Sin armadura: 10 + modificador de Destreza. Se aplican las protecciones equipadas.";
  stat.append(label, value);
  container.append(stat);
}

function renderSheetAttacks() {
  const container = document.querySelector("#sheet-attacks");
  container.replaceChildren();
  const attacks = inventoryItems.filter(item => item.allowsAttack);
  if (!attacks.length) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "inventory-empty";
    emptyMessage.textContent = "Añade un arma o un objeto que permita atacar desde Equipo.";
    container.append(emptyMessage);
    return;
  }

  for (const item of attacks) {
    const row = document.createElement("article");
    row.className = "sheet-attack-row";
    const name = document.createElement("strong");
    name.textContent = item.name;
    const bonus = values[item.attackAbility] >= 1
      ? getRollBonus(item.attackAbility, item.competency === "proficient")
      : null;
    const roll = document.createElement("button");
    roll.className = "sheet-roll-bonus";
    roll.type = "button";
    roll.textContent = bonus === null ? "—" : formatModifier(bonus);
    roll.disabled = bonus === null;
    if (bonus !== null) {
      roll.setAttribute("aria-label", `Tirar ataque con ${item.name}: 1d20 ${formatModifier(bonus)}`);
      roll.addEventListener("click", () => rollD20OverInterface(`Ataque con ${item.name}`, bonus));
    }
    const damage = document.createElement("span");
    damage.textContent = item.damage
      ? `${item.damage}${item.damageType ? ` ${item.damageType}` : ""}`
      : "Daño sin definir";
    const range = document.createElement("span");
    range.textContent = item.range || "—";
    row.append(name, roll, damage, range);
    container.append(row);
  }
}

function getInventoryWeight() {
  return inventoryItems.reduce((total, item) => total + item.weight * item.quantity, 0);
}

function formatWeight(weight) {
  return new Intl.NumberFormat("es", { maximumFractionDigits: 2 }).format(weight);
}

function updateInventorySummary(element) {
  const totalWeight = getInventoryWeight();
  const capacity = values.Fuerza >= 1 ? getEffectiveAbilityScore("Fuerza") * 15 : 0;
  const overloaded = totalWeight > capacity;
  element.textContent = `Carga: ${formatWeight(totalWeight)} / ${formatWeight(capacity)} lbs (Fuerza × 15)${
    overloaded ? ` — Excedes el límite por ${formatWeight(totalWeight - capacity)} lbs.` : ""
  }`;
  element.classList.toggle("over-capacity", overloaded);
}

function renderInventoryList(container, editable = true) {
  container.replaceChildren();
  if (!inventoryItems.length) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "inventory-empty";
    emptyMessage.textContent = "Todavía no hay objetos en el inventario.";
    container.append(emptyMessage);
    return;
  }

  for (const item of inventoryItems) {
    const article = document.createElement("article");
    article.className = "inventory-item";
    const icon = document.createElement("span");
    icon.className = "inventory-item-icon";
    icon.textContent = item.icon;
    icon.setAttribute("aria-hidden", "true");
    const content = document.createElement("div");
    content.className = "inventory-item-content";
    const heading = document.createElement("div");
    heading.className = "inventory-item-heading";
    const name = document.createElement("h4");
    name.textContent = item.name;
    const type = document.createElement("span");
    type.className = "inventory-type";
    type.textContent = inventoryTypeLabels[item.type];
    heading.append(name, type);

    const base = document.createElement("p");
    base.className = "inventory-item-base";
    base.textContent = [item.base, item.subtype].filter(Boolean).join(" · ");
    const meta = document.createElement("p");
    meta.className = "inventory-item-meta";
    meta.textContent = `${item.quantity} × ${formatWeight(item.weight)} lbs · ${
      formatWeight(item.weight * item.quantity)
    } lbs total`;
    content.append(heading, base, meta);
    const properties = [];
    if (item.providesProtection && item.armorClass !== null) {
      properties.push(`CA ${item.armorClass}`);
    }
    if (item.allowsAttack && item.damage) {
      properties.push(`${item.damage}${item.damageType ? ` ${item.damageType}` : ""}`);
    }
    if (item.location === "equipped") properties.push("Equipado");
    if (item.requiresAttunement) properties.push("Sintonización");
    for (const tag of item.tags) properties.push(tag);
    if (properties.length) {
      const badges = document.createElement("div");
      badges.className = "inventory-item-properties";
      for (const property of properties) {
        const badge = document.createElement("span");
        badge.className = "inventory-property";
        badge.textContent = property;
        badges.append(badge);
      }
      content.append(badges);
    }
    if (item.description) {
      const details = document.createElement("p");
      details.className = "inventory-item-details";
      details.textContent = item.description;
      content.append(details);
    }
    if (item.effect) {
      const effect = document.createElement("p");
      effect.className = "inventory-item-effect";
      effect.textContent = item.effect;
      content.append(effect);
    }

    article.append(icon, content);
    if (editable) {
      const actions = document.createElement("div");
      actions.className = "inventory-item-actions";
      for (const [action, label] of [["edit", "Editar"], ["delete", "Eliminar"]]) {
        const button = document.createElement("button");
        button.className = "button inventory-item-action";
        button.type = "button";
        button.dataset.inventoryAction = action;
        button.dataset.inventoryId = item.id;
        button.textContent = label;
        button.setAttribute("aria-label", `${label} ${item.name}`);
        actions.append(button);
      }
      article.append(actions);
    }
    container.append(article);
  }
}

function renderInventory() {
  renderInventoryList(document.querySelector("#inventory-list"));
  renderInventoryList(document.querySelector("#sheet-inventory-list"));
  updateInventorySummary(document.querySelector("#inventory-summary"));
  updateInventorySummary(document.querySelector("#sheet-inventory-summary"));
}

function resetInventoryForm() {
  document.querySelector("#inventory-form").reset();
  document.querySelector("#inventory-quantity").value = "1";
  editingInventoryId = null;
  document.querySelector("#inventory-dialog-title").textContent = "Añadir objeto";
  document.querySelector("#inventory-submit").textContent = "Añadir al inventario";
  document.querySelector("#inventory-attack-fields").hidden = true;
  document.querySelector("#inventory-protection-fields").hidden = true;
}

function editInventoryItem(item) {
  resetInventoryForm();
  document.querySelector("#inventory-name").value = item.name;
  document.querySelector("#inventory-type").value = item.type;
  document.querySelector("#inventory-base").value = item.base;
  document.querySelector("#inventory-subtype").value = item.subtype;
  document.querySelector("#inventory-icon").value = item.icon;
  document.querySelector("#inventory-description").value = item.description;
  document.querySelector("#inventory-competency").value = item.competency;
  document.querySelector("#inventory-allows-attack").checked = item.allowsAttack;
  document.querySelector("#inventory-provides-protection").checked = item.providesProtection;
  document.querySelector("#inventory-attack-ability").value = item.attackAbility;
  document.querySelector("#inventory-range").value = item.range;
  document.querySelector("#inventory-target").value = item.target;
  document.querySelector("#inventory-damage-type").value = item.damageType;
  document.querySelector("#inventory-damage").value = item.damage;
  document.querySelector("#inventory-alternate-damage").value = item.alternateDamage;
  document.querySelector("#inventory-versatile").value = item.versatile;
  document.querySelector("#inventory-ammunition").value = item.ammunition;
  document.querySelector("#inventory-critical").value = item.critical;
  document.querySelector("#inventory-armor-type").value = item.armorType;
  document.querySelector("#inventory-armor-class").value = item.armorClass ?? "";
  document.querySelector("#inventory-dexterity").value = item.dexterity;
  document.querySelector("#inventory-armor-penalty").value = item.armorPenalty;
  document.querySelector("#inventory-speed-penalty").value = item.speedPenalty;
  document.querySelector("#inventory-strength").value = item.strength;
  document.querySelector("#inventory-price").value = item.price;
  document.querySelector("#inventory-weight").value = item.weight;
  document.querySelector("#inventory-quantity").value = item.quantity;
  document.querySelector("#inventory-slot").value = item.slot;
  document.querySelector("#inventory-location").value = item.location;
  document.querySelector("#inventory-tags").value = item.tags.join(", ");
  document.querySelector("#inventory-rarity").value = item.rarity;
  document.querySelector("#inventory-effect").value = item.effect;
  document.querySelector("#inventory-attunement").checked = item.requiresAttunement;
  editingInventoryId = item.id;
  document.querySelector("#inventory-dialog-title").textContent = "Modificar equipo";
  document.querySelector("#inventory-submit").textContent = "Actualizar equipo";
  updateInventoryPropertyVisibility();
  document.querySelector(".item-editor-scroll").scrollTop = 0;
  document.querySelector("#inventory-dialog").showModal();
  document.querySelector("#inventory-base").focus();
}

function updateInventoryPropertyVisibility() {
  document.querySelector("#inventory-attack-fields").hidden =
    !document.querySelector("#inventory-allows-attack").checked;
  document.querySelector("#inventory-protection-fields").hidden =
    !document.querySelector("#inventory-provides-protection").checked;
}

function openNewInventoryItem() {
  resetInventoryForm();
  document.querySelector("#inventory-type").value = "item";
  document.querySelector("#inventory-icon").value = "◇";
  document.querySelector(".item-editor-scroll").scrollTop = 0;
  document.querySelector("#inventory-dialog").showModal();
  document.querySelector("#inventory-base").focus();
}

function handleInventoryListAction(event) {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("button[data-inventory-action]");
  if (!button) return;
  const item = inventoryItems.find(entry => entry.id === button.dataset.inventoryId);
  if (!item) return;

  if (button.dataset.inventoryAction === "edit") {
    editInventoryItem(item);
    return;
  }
  if (button.dataset.inventoryAction === "delete") {
    const previousInventory = inventoryItems;
    const editingFromSheet = !characterSheet.hidden;
    inventoryItems = inventoryItems.filter(entry => entry.id !== item.id);
    if (editingInventoryId === item.id) resetInventoryForm();
    try {
      if (editingFromSheet) persistCurrentCharacter();
      else {
        renderInventory();
        scheduleDraftSave();
      }
      setStatus(`Se eliminó "${item.name}" del inventario${
        editingFromSheet ? " y se guardó la ficha" : ""
      }.`);
    } catch (error) {
      inventoryItems = previousInventory;
      renderInventory();
      setStatus(`No se pudo eliminar "${item.name}": ${error.message}`, "error");
    }
  }
}

function renderImage(container, data, placeholder, altText) {
  container.replaceChildren();
  if (!data) {
    container.textContent = placeholder;
    return;
  }
  const image = document.createElement("img");
  image.src = data;
  image.alt = altText;
  container.append(image);
}

function setImages() {
  renderImage(profilePreview, profileImage, "Sin foto", "Foto de perfil del personaje");
  renderImage(largePreview, largeImage, "Aún no hay una imagen grande", "Imagen grande del personaje");
}

