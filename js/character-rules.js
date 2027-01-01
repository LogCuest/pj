function rollD20OverInterface(name, bonus, diceNotation = "1d20", onComplete = null) {
  if (diceBox?.rolling) return;

  diceTitle.textContent = name;
  diceTotal.textContent = "El dado está rodando...";
  diceClose.hidden = true;
  diceDialog.showModal();

  try {
    if (!diceBox) diceBox = new DICE.dice_box(diceStage);
    else diceBox.reinit(diceStage);
    diceBox.setDice(diceNotation);
    diceBox.start_throw(
      () => null,
      notation => {
        const dieValues = notation.result;
        const validResult = Array.isArray(dieValues) && dieValues.length > 0 &&
          dieValues.every(value => Number.isInteger(value) && value >= 1 && value <= 20);
        if (notation.error || !validResult) {
          diceTotal.textContent = "No se pudo determinar el resultado del dado.";
          setStatus("La tirada no terminó correctamente. Inténtalo de nuevo.", "error");
        } else if (onComplete) {
          onComplete(dieValues);
        } else {
          const dieValue = dieValues[0];
          const outcome = `1d20 (${dieValue}) ${bonus < 0 ? "−" : "+"} ${Math.abs(bonus)} = ${dieValue + bonus}`;
          diceTotal.textContent = outcome;
        }
        diceClose.hidden = false;
        diceClose.focus();
      }
    );
  } catch (error) {
    diceDialog.close();
    setStatus(`No se pudo iniciar el dado 3D: ${error.message}`, "error");
  }
}

diceClose.addEventListener("click", () => diceDialog.close());
diceDialog.addEventListener("cancel", event => {
  if (diceClose.hidden) event.preventDefault();
});
window.addEventListener("resize", () => {
  if (diceBox && diceDialog.open) diceBox.reinit(diceStage);
});

function abilityModifier(score) {
  return Math.floor((score - 10) / 2);
}

function formatModifier(modifier) {
  return modifier >= 0 ? `+${modifier}` : `${modifier}`;
}

function getProficiencyBonus() {
  const bonus = Math.trunc(Number(document.querySelector("#proficiency-bonus").value) || 0);
  return Math.max(0, Math.min(9, bonus));
}

function getRollBonus(abilityName, proficient) {
  return abilityModifier(getEffectiveAbilityScore(abilityName)) +
    (proficient ? getProficiencyBonus() : 0);
}

const racialBonusFieldIds = [
  "racial-bonus-race-primary",
  "racial-bonus-race-secondary",
  "racial-bonus-subrace-primary",
  "racial-bonus-subrace-secondary"
];

function populateRacialBonusOptions() {
  for (const id of racialBonusFieldIds) {
    const select = document.querySelector(`#field-${id}`);
    select.replaceChildren(new Option("Elige una característica", ""));
    for (const ability of abilities) select.add(new Option(ability.name, ability.name));
  }
}

function renderFields() {
  const container = document.querySelector("#character-fields");
  container.replaceChildren();
  for (const group of fieldGroups) {
    const section = document.createElement("section");
    section.className = "crow-field-group";
    const heading = document.createElement("h3");
    heading.textContent = group.title;
    section.append(heading);
    if (group.description) {
      const description = document.createElement("p");
      description.className = "field-description";
      description.textContent = group.description;
      section.append(description);
    }
    const grid = document.createElement("div");
    grid.className = "crow-field-grid";
    for (const [id, labelText] of group.fields) {
      const field = document.createElement("label");
      field.className = "story-field";
      field.htmlFor = `field-${id}`;
      const label = document.createElement("span");
      label.className = "field-label";
      label.textContent = labelText;
      const input = document.createElement(id === "race" || id === "subrace" ? "select" : "textarea");
      input.id = `field-${id}`;
      input.dataset.characterField = id;
      if (id === "race") {
        input.add(new Option("Elige una raza", ""));
        input.add(new Option("Personalizada", "custom"));
        input.add(new Option("Elfo", "elf"));
        input.add(new Option("Enano", "dwarf"));
        input.add(new Option("Humano", "human"));
        input.add(new Option("Kobold", "kobold"));
        input.add(new Option("Semiorco", "half-orc"));
        input.add(new Option("Orco", "orc"));
        input.add(new Option("Tielfing", "demonio"));
      } else if (id === "subrace") {
        input.add(new Option("Elige una subraza", ""));
      } else {
        input.rows = 2;
        if (id === "custom-race") input.maxLength = 80;
        if (id === "race-description") input.rows = 3;
        if (id === "racial-traits") input.placeholder = "Un rasgo por línea: Nombre: descripción";
      }
      field.append(label, input);
      grid.append(field);
    }
    section.append(grid);
    container.append(section);
  }
  populateRacialBonusOptions();
  document.querySelector("#field-race").addEventListener("change", () => {
    if (document.querySelector("#field-race").value !== "custom") {
      document.querySelector("#field-custom-race").value = "";
    }
    updateRaceFields("", true);
    renderAttributes();
    renderChecks();
    renderInventory();
  });
  document.querySelector("#field-subrace").addEventListener("change", event => {
    updateRaceFields(event.currentTarget.value, true);
    renderAttributes();
    renderChecks();
    renderInventory();
  });
  for (const id of racialBonusFieldIds) {
    document.querySelector(`#field-${id}`).addEventListener("change", () => {
      renderAttributes();
      renderChecks();
      renderInventory();
      scheduleDraftSave();
    });
  }
  updateRaceFields("", true);
}

function normalizeRaceFields(fields = {}) {
  const normalized = { ...fields };
  const legacySpecies = typeof normalized.species === "string" ? normalized.species.trim() : "";
  if (!["", "custom", "elf", "dwarf", "human", "kobold", "half-orc", "orc","demonio"].includes(normalized.race || "")) {
    normalized["custom-race"] ||= normalized.race;
    normalized.race = "custom";
  } else if (!normalized.race && legacySpecies) {
    normalized.race = "custom";
    normalized["custom-race"] ||= legacySpecies;
  }
  if (!raceSubraces[normalized.race]?.some(option => option.value === normalized.subrace)) {
    normalized.subrace = "";
  }
  const race = racialTraitCatalog[normalized.race];
  const subrace = race?.subraces[normalized.subrace];

  // Compatibilidad con fichas anteriores: el selector principal antiguo se
  // conserva para el aumento de raza; si no existía, se usa el de subraza.
  if (normalized["racial-bonus-race-primary"] === undefined) {
    normalized["racial-bonus-race-primary"] = race?.abilityBonus && !race.abilityBonus.abilities
      ? (normalized["racial-bonus-primary"] || race.abilityBonus.defaultAbility)
      : "";
  }
  if (normalized["racial-bonus-subrace-primary"] === undefined) {
    normalized["racial-bonus-subrace-primary"] = !race?.abilityBonus && subrace?.abilityBonus && !subrace.abilityBonus.abilities
      ? (normalized["racial-bonus-primary"] || subrace.abilityBonus.defaultAbility)
      : (subrace?.abilityBonus && !subrace.abilityBonus.abilities ? subrace.abilityBonus.defaultAbility : "");
  }
  if (normalized["racial-bonus-race-secondary"] === undefined) {
    normalized["racial-bonus-race-secondary"] = race?.secondaryAbilityBonus
      ? (normalized["racial-bonus-secondary"] || race.secondaryAbilityBonus.defaultAbility)
      : "";
  }
  if (normalized["racial-bonus-subrace-secondary"] === undefined) {
    normalized["racial-bonus-subrace-secondary"] = subrace?.secondaryAbilityBonus
      ? (normalized["racial-bonus-secondary"] || subrace.secondaryAbilityBonus.defaultAbility)
      : "";
  }

  const bonusFields = [
    ["racial-bonus-race-primary", race?.abilityBonus],
    ["racial-bonus-race-secondary", race?.secondaryAbilityBonus],
    ["racial-bonus-subrace-primary", subrace?.abilityBonus],
    ["racial-bonus-subrace-secondary", subrace?.secondaryAbilityBonus]
  ];
  for (const [field, bonus] of bonusFields) {
    if (!bonus || bonus.abilities) normalized[field] = "";
    else if (!abilities.some(ability => ability.name === normalized[field])) normalized[field] = bonus.defaultAbility;
  }
  // Los nombres antiguos ya no se usan internamente.
  delete normalized["racial-bonus-primary"];
  delete normalized["racial-bonus-secondary"];
  return normalized;
}

function isRaceSelectionValid(fields) {
  const normalized = normalizeRaceFields(fields);
  if (normalized.race === "custom") return Boolean(normalized["custom-race"]?.trim());
  if (raceSubraces[normalized.race]?.length) return Boolean(normalized.subrace);
  return !normalized.subrace;
}

function updateRaceFields(selectedSubrace, resetBonusTargets = false) {
  const race = document.querySelector("#field-race").value;
  const subraceSelect = document.querySelector("#field-subrace");
  const subraceField = subraceSelect.closest(".story-field");
  const customRace = document.querySelector("#field-custom-race");
  const customRaceField = customRace.closest(".story-field");
  const options = raceSubraces[race] || [];
  const currentValue = selectedSubrace ?? subraceSelect.value;
  subraceSelect.replaceChildren(new Option("Elige una subraza", ""));
  for (const option of options) subraceSelect.add(new Option(option.label, option.value));
  subraceSelect.value = options.some(option => option.value === currentValue) ? currentValue : "";
  subraceSelect.required = options.length > 0;
  subraceField.hidden = options.length === 0;
  customRace.required = race === "custom";
  customRaceField.hidden = race !== "custom";

  const raceData = racialTraitCatalog[race];
  const subraceData = raceData?.subraces[subraceSelect.value];
  const definitions = [
    { id: "racial-bonus-race-primary", label: "Bonificador de raza", bonus: raceData?.abilityBonus },
    { id: "racial-bonus-race-secondary", label: "Segundo bonificador de raza", bonus: raceData?.secondaryAbilityBonus },
    { id: "racial-bonus-subrace-primary", label: "Bonificador de subraza", bonus: subraceData?.abilityBonus },
    { id: "racial-bonus-subrace-secondary", label: "Segundo bonificador de subraza", bonus: subraceData?.secondaryAbilityBonus }
  ];
  document.querySelector("#edit-racial-bonuses").disabled = !definitions.some(item => item.bonus && !item.bonus.abilities);
  for (const { id, label, bonus } of definitions) {
    const input = document.querySelector(`#field-${id}`);
    const field = input.closest(".story-field");
    field.hidden = !bonus || Boolean(bonus.abilities);
    field.querySelector(".field-label").textContent = bonus ? `${label} +${bonus.amount}` : label;
    input.required = Boolean(bonus && !bonus.abilities);
    if (!bonus || bonus.abilities) input.value = "";
    else if (resetBonusTargets || !abilities.some(ability => ability.name === input.value)) input.value = bonus.defaultAbility;
  }
}

function getRacialAbilityBonusEntries(fields) {
  const currentFields = fields || Object.fromEntries(
    ["race", "subrace", ...racialBonusFieldIds].map(name => [name, document.querySelector(`#field-${name}`).value])
  );
  const normalized = normalizeRaceFields(currentFields);
  const race = racialTraitCatalog[normalized.race];
  const subrace = race?.subraces[normalized.subrace];
  const entries = [];
  const addBonus = (bonus, source, sourceName, field) => {
    if (!bonus) return;
    if (bonus.abilities) {
      for (const ability of bonus.abilities) entries.push({ source, sourceName, amount: bonus.amount, ability, fixed: true });
      return;
    }
    const selected = normalized[field];
    entries.push({
      source, sourceName, amount: bonus.amount,
      ability: abilities.some(item => item.name === selected) ? selected : bonus.defaultAbility,
      field
    });
  };
  addBonus(race?.abilityBonus, "race", race?.name, "racial-bonus-race-primary");
  addBonus(race?.secondaryAbilityBonus, "race", race?.name, "racial-bonus-race-secondary");
  addBonus(subrace?.abilityBonus, "subrace", subrace?.name, "racial-bonus-subrace-primary");
  addBonus(subrace?.secondaryAbilityBonus, "subrace", subrace?.name, "racial-bonus-subrace-secondary");
  return entries;
}

function getRacialAbilityBonuses(fields) {
  const bonuses = Object.fromEntries(abilities.map(ability => [ability.name, 0]));
  for (const entry of getRacialAbilityBonusEntries(fields)) {
    bonuses[entry.ability] += entry.amount;
  }
  return bonuses;
}

function getEffectiveAbilityScore(abilityName) {
  return values[abilityName] + getRacialAbilityBonuses()[abilityName];
}

function hasRacialSkillProficiency(skillName) {
  const race = document.querySelector("#field-race").value;
  return (race === "elf" && skillName === "Percepción")
    || (race === "half-orc" && skillName === "Intimidación");
}

function hasDistinctRacialBonusTargets(fields) {
  const entries = getRacialAbilityBonusEntries(fields);
  return new Set(entries.map(entry => entry.ability)).size === entries.length;
}

function hasValidRacialBonusTargets(fields) {
  const entries = getRacialAbilityBonusEntries(fields);
  return entries.every(entry => entry.fixed || abilities.some(ability => ability.name === fields[entry.field]))
    && hasDistinctRacialBonusTargets(fields);
}

function renderAttributes() {
  const container = document.querySelector("#attributes-grid");
  container.replaceChildren();
  const racialBonuses = getRacialAbilityBonuses();
  for (const ability of abilities) {
    const row = document.createElement("div");
    row.className = "ability-row";
    const label = document.createElement("label");
    label.htmlFor = `ability-${ability.code}`;
    const racialBonus = racialBonuses[ability.name];
    label.textContent = `${ability.name}${racialBonus ? ` (${formatModifier(racialBonus)} racial)` : ""}`;
    const input = document.createElement("input");
    input.id = `ability-${ability.code}`;
    input.type = "number";
    input.min = "1";
    input.max = "12";
    input.step = "1";
    input.value = values[ability.name] || "";
    input.setAttribute("aria-label", `Puntuación de ${ability.name}`);
    input.addEventListener("input", () => {
      const score = Number(input.value);
      if (Number.isInteger(score) && score >= 1 && score <= 12) {
        values[ability.name] = score;
        const modifier = row.querySelector(".ability-modifier");
        modifier.textContent = formatModifier(abilityModifier(
          score + getRacialAbilityBonuses()[ability.name]
        ));
        renderChecks();
        renderInventory();
      }
    });
    input.addEventListener("change", () => {
      if (values[ability.name] < 1) input.value = "";
      else if (Number(input.value) !== values[ability.name]) input.value = values[ability.name];
    });
    const modifier = document.createElement("span");
    modifier.className = "ability-modifier";
    modifier.textContent = values[ability.name]
      ? formatModifier(abilityModifier(values[ability.name] + racialBonus))
      : "—";
    row.append(label, input, modifier);
    container.append(row);
  }
}

function renderCheckList(container, entries, type) {
  container.replaceChildren();
  for (const entry of entries) {
    const row = document.createElement("div");
    row.className = "check-row";
    const proficiency = document.createElement("input");
    proficiency.type = "checkbox";
    const racialProficiency = type === "skill" && hasRacialSkillProficiency(entry.name);
    proficiency.checked = type === "skill"
      ? skillProficiencies[entry.name] || racialProficiency
      : saveProficiencies[entry.name];
    proficiency.disabled = racialProficiency;
    if (racialProficiency) proficiency.title = "Competencia otorgada por la raza";
    proficiency.setAttribute("aria-label", `Competente en ${entry.name}`);
    proficiency.addEventListener("change", () => {
      if (type === "skill") skillProficiencies[entry.name] = proficiency.checked;
      else saveProficiencies[entry.name] = proficiency.checked;
      renderChecks();
    });
    const label = document.createElement("span");
    label.className = "check-name";
    label.textContent = entry.name;
    const abilityName = type === "skill" ? entry.ability : entry.name;
    const ability = document.createElement("span");
    ability.className = "check-ability";
    ability.textContent = type === "skill"
      ? abilities.find(item => item.name === abilityName).code
      : entry.code;
    const hasScore = values[abilityName] >= 1;
    const bonus = hasScore ? getRollBonus(abilityName, proficiency.checked) : null;
    const roll = document.createElement("button");
    roll.className = "check-roll";
    roll.type = "button";
    roll.textContent = bonus === null ? "—" : formatModifier(bonus);
    roll.disabled = bonus === null;
    if (bonus !== null) {
      roll.setAttribute("aria-label", `Tirar ${entry.name}: 1d20 ${formatModifier(bonus)}`);
      roll.addEventListener("click", () => rollD20OverInterface(`Tirada de ${entry.name}`, bonus));
    }
    row.append(proficiency, label, ability, roll);
    container.append(row);
  }
}

function renderChecks() {
  renderCheckList(document.querySelector("#skills-list"), skills, "skill");
  renderCheckList(document.querySelector("#saves-list"), abilities, "save");
}

function rollAttributes() {
  rollD20OverInterface("Tirada de 6d12", 0, "6d12", dieValues => {
    if (dieValues.length !== abilities.length || dieValues.some(value => value > 12)) {
      diceTotal.textContent = "No se pudieron determinar los seis resultados.";
      setStatus("La tirada de características no terminó correctamente. Inténtalo de nuevo.", "error");
      return;
    }
    const normalizedValues = dieValues.map(value => value <= 4 ? 4 : value);
    abilities.forEach((ability, index) => {
      values[ability.name] = normalizedValues[index];
    });
    renderAttributes();
    renderChecks();
    renderInventory();
    scheduleDraftSave();
    diceTotal.textContent = `${normalizedValues.join(", ")} — asignados en orden; puedes cambiar cada puntuación`;
  });
}

function setStatus(message, type = "") {
  statusMessage.textContent = message;
  statusMessage.className = `status${type ? ` ${type}` : ""}`;
}

function setTheme(theme, persist = true) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  const toggle = document.querySelector("#theme-toggle");
  toggle.textContent = isDark ? "Modo claro" : "Modo oscuro";
  toggle.setAttribute("aria-pressed", String(isDark));
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#171717" : "#eeeae1";
  if (persist) localStorage.setItem(themeStorageKey, isDark ? "dark" : "light");
}

function updateCharacterCode(character) {
  characterCodeInput.value = character ? createCharacterCode(character) : "";
  copyCharacterCodeButton.disabled = !character;
}

function encodeBase64Url(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodeBase64Url(encoded) {
  const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
  const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function createCharacterCode(character) {
  return `CROW1.${encodeURIComponent(character.id)}.${encodeBase64Url(JSON.stringify({
    version: 1,
    character
  }))}`;
}

