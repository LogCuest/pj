(() => {
  const characterStore = window.crowCharacterStore;
  const authView = document.querySelector("#account-auth");
  const panel = document.querySelector("#account-panel");
  const form = document.querySelector("#account-form");
  const nameInput = document.querySelector("#account-name");
  const passwordInput = document.querySelector("#account-password");
  const apiInput = document.querySelector("#account-api-url");
  const status = document.querySelector("#account-status");
  const groupList = document.querySelector("#group-list");
  const tokenKey = "crow-account-token-v1";
  const apiKey = "crow-api-url-v1";
  const characterOwnerKey = "crow-characters-owner-v1";
  const activeRoomKey = "crow-active-room-v1";
  const activeRoomCharacterKey = "crow-active-room-character-v1";
  let token = localStorage.getItem(tokenKey) || "";
  let apiBase = localStorage.getItem(apiKey) || "http://localhost:3000";
  let currentUser = null;
  let loadedCharacterAccountId = null;
  let accountCharacters = new Map();
  let accountCharacterQueue = Promise.resolve();
  let activeRoomTimer = null;
  let activeRoomGroupId = null;
  apiInput.value = apiBase;

  async function api(route, options = {}) {
    apiBase = apiInput.value.trim().replace(/\/$/, "");
    localStorage.setItem(apiKey, apiBase);
    const response = await fetch(`${apiBase}${route}`, {
      ...options,
      headers: {
        "content-type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
        ...options.headers
      }
    });
    const result = response.status === 204 ? {} : await response.json();
    if (!response.ok) {
      const error = new Error(result.error || `El servidor respondió con el código ${response.status}.`);
      error.status = response.status;
      throw error;
    }
    return result;
  }

  function say(message, error = false) {
    status.textContent = message;
    status.classList.toggle("error", error);
    status.classList.toggle("success", !error && Boolean(message));
  }

  function syncAccountCharacters(characters) {
    const snapshot = JSON.parse(JSON.stringify(characters));
    const target = new Map();
    for (const character of snapshot) {
      if (!character || typeof character.id !== "string" || !character.id || target.has(character.id)) {
        return Promise.reject(new Error("La lista de personajes tiene un ID vacío o repetido."));
      }
      target.set(character.id, character);
    }

    const sync = async () => {
      const next = new Map(accountCharacters);
      for (const [id, character] of target) {
        if (JSON.stringify(next.get(id)) === JSON.stringify(character)) continue;
        await api(`/api/characters/${encodeURIComponent(id)}`, {
          method: "PUT",
          body: JSON.stringify({ character })
        });
        next.set(id, character);
      }
      for (const id of next.keys()) {
        if (target.has(id)) continue;
        await api(`/api/characters/${encodeURIComponent(id)}`, { method: "DELETE" });
        next.delete(id);
      }
      accountCharacters = target;
    };

    const task = accountCharacterQueue.catch(() => {}).then(sync);
    accountCharacterQueue = task;
    return task;
  }

  async function loadAccountCharacters(user) {
    const result = await api("/api/characters");
    if (!Array.isArray(result.characters)) throw new Error("La cuenta devolvió una lista de personajes no válida.");
    const localOwner = localStorage.getItem(characterOwnerKey);
    const localCharacters = characterStore.getCharacters();
    const merged = new Map();
    for (const character of result.characters) {
      if (!character || typeof character.id !== "string" || !character.id) {
        throw new Error("La cuenta contiene una ficha con un ID no válido.");
      }
      merged.set(character.id, character);
    }
    if (!localOwner || localOwner === user.id) {
      for (const character of localCharacters) {
        if (!character || typeof character.id !== "string" || !character.id) {
          throw new Error("Hay una ficha local con un ID no válido.");
        }
        const accountCharacter = merged.get(character.id);
        const localIsNewer = localOwner === user.id && accountCharacter &&
          (Date.parse(character.updatedAt) || 0) > (Date.parse(accountCharacter.updatedAt) || 0);
        if (!accountCharacter || localIsNewer) merged.set(character.id, character);
      }
    }
    accountCharacters = new Map(result.characters.map(character => [character.id, character]));
    await syncAccountCharacters([...merged.values()]);
    characterStore.replaceAccountCharacters([...merged.values()]);
    localStorage.setItem(characterOwnerKey, user.id);
    characterStore.setAccountCharacterSaver(syncAccountCharacters);
  }

  function stopRoom() {
    if (activeRoomTimer) clearInterval(activeRoomTimer);
    activeRoomTimer = null;
    activeRoomGroupId = null;
    window.crowGroupRoom = null;
    document.body.classList.remove("room-open");
    sessionStorage.removeItem(activeRoomKey);
    sessionStorage.removeItem(activeRoomCharacterKey);
  }

  async function deleteGroup(group) {
    if (!confirm(`¿Borrar «${group.name}» y todo su contenido? Esta acción no se puede deshacer.`)) return;
    try {
      await api(`/api/groups/${group.id}`, { method: "DELETE" });
      stopRoom();
      if (!await refresh()) return;
      say("Grupo borrado.");
    } catch (error) {
      say(error.message, true);
    }
  }

  async function leaveGroup(group) {
    if (!confirm(`¿Salir de «${group.name}»? El grupo seguirá disponible para sus demás miembros.`)) return;
    try {
      await api(`/api/groups/${group.id}/leave`, { method: "POST" });
      stopRoom();
      if (!await refresh()) return;
      say("Saliste del grupo.");
    } catch (error) {
      say(error.message, true);
    }
  }

  function groupCard(group, inviteCode) {
    const card = document.createElement("article");
    card.className = "group-card";
    const heading = document.createElement("div");
    heading.className = "group-card-heading";
    const title = document.createElement("h3");
    title.textContent = group.name;
    const invite = document.createElement("p");
    invite.textContent = inviteCode ? `Código para invitar: ${inviteCode}` : "Comparte el código del creador para invitar a otras personas.";
    heading.append(title, invite);
    const members = document.createElement("p");
    members.className = "group-members";
    members.textContent = `Miembros: ${group.members.map(member => member.name).join(", ")}`;
    const characters = document.createElement("div");
    characters.className = "group-character-list";
    const characterTitle = document.createElement("h4");
    characterTitle.textContent = `Personajes (${group.characters.length})`;
    characters.append(characterTitle);
    for (const summary of group.characters) {
      const row = document.createElement("div");
      row.className = "group-character-row";
      const label = document.createElement("span");
      label.textContent = `${summary.name} · ${summary.ownerName}`;
      const open = document.createElement("button");
      open.className = "button";
      open.type = "button";
      open.textContent = "Importar ficha";
      open.addEventListener("click", async () => {
        try {
          const result = await api(`/api/groups/${group.id}/characters/${summary.id}`);
          const current = characterStore.getCharacters();
          const index = current.findIndex(character => character.id === result.character.id);
          if (index >= 0) current[index] = result.character;
          else current.push(result.character);
          await characterStore.saveCharacters(current);
          characterStore.refreshSavedCharacters(result.character.id);
          characterStore.loadCharacter(result.character);
          say(`Ficha de ${summary.ownerName} guardada en tu cuenta.`);
        } catch (error) { say(error.message, true); }
      });
      row.append(label, open);
      characters.append(row);
    }
    if (!group.characters.length) {
      const empty = document.createElement("p");
      empty.textContent = "Todavía no hay fichas compartidas.";
      characters.append(empty);
    }
    const publish = document.createElement("button");
    publish.className = "button primary";
    publish.type = "button";
    publish.textContent = "Compartir personaje guardado";
    publish.addEventListener("click", async () => {
      const choices = characterStore.getCharacters();
      if (!choices.length) return say("Primero guarda un personaje en este navegador.", true);
      const menu = choices.map((character, index) => `${index + 1}. ${character.name}`).join("\n");
      const selected = Number(prompt(`¿Qué ficha quieres compartir?\n${menu}`));
      if (!Number.isInteger(selected) || selected < 1 || selected > choices.length) return;
      try {
        const character = choices[selected - 1];
        await api(`/api/groups/${group.id}/characters`, { method: "POST", body: JSON.stringify({ character }) });
        if (await refresh()) say(`Se compartió «${character.name}» con el grupo.`);
      } catch (error) { say(error.message, true); }
    });
    const actions = document.createElement("div");
    actions.className = "group-card-actions";
    const enterRoom = document.createElement("button");
    enterRoom.className = "button primary";
    enterRoom.type = "button";
    enterRoom.textContent = "Entrar a la sala";
    enterRoom.addEventListener("click", () => openRoom(group));
    actions.append(enterRoom, publish);
    if (group.ownerId === currentUser?.id) {
      const remove = document.createElement("button");
      remove.className = "button danger";
      remove.type = "button";
      remove.textContent = "Borrar grupo";
      remove.addEventListener("click", () => deleteGroup(group));
      actions.append(remove);
    } else {
      const leave = document.createElement("button");
      leave.className = "button";
      leave.type = "button";
      leave.textContent = "Salir del grupo";
      leave.addEventListener("click", () => leaveGroup(group));
      actions.append(leave);
    }
    card.append(heading, members, characters, actions);
    return card;
  }

  function openRoom(group) {
    if (activeRoomTimer) clearInterval(activeRoomTimer);
    activeRoomGroupId = group.id;
    sessionStorage.setItem(activeRoomKey, group.id);
    window.crowGroupRoom = {
      recordRoll: content => api(`/api/groups/${group.id}/room`, {
        method: "POST", body: JSON.stringify({ type: "roll", content })
      }).then(() => undefined).catch(error => say(error.message, true))
    };
    document.body.classList.add("room-open");
    groupList.replaceChildren();
    const room = document.createElement("section");
    room.className = "campaign-room";
    const header = document.createElement("header");
    header.className = "room-heading";
    const back = document.createElement("button");
    back.className = "button";
    back.type = "button";
    back.textContent = "← Volver a grupos";
    back.addEventListener("click", () => {
      stopRoom();
      refresh().catch(error => say(error.message, true));
    });
    const title = document.createElement("h3");
    title.textContent = `Sala: ${group.name}`;
    const headingActions = document.createElement("div");
    headingActions.className = "room-heading-actions";
    headingActions.append(back);
    if (group.ownerId === currentUser?.id) {
      const remove = document.createElement("button");
      remove.className = "button danger";
      remove.type = "button";
      remove.textContent = "Borrar grupo";
      remove.addEventListener("click", () => deleteGroup(group));
      headingActions.append(remove);
    } else {
      const leave = document.createElement("button");
      leave.className = "button";
      leave.type = "button";
      leave.textContent = "Salir del grupo";
      leave.addEventListener("click", () => leaveGroup(group));
      headingActions.append(leave);
    }
    header.append(headingActions, title);

    const layout = document.createElement("div");
    layout.className = "room-layout";
    const main = document.createElement("div");
    main.className = "room-main";
    const log = document.createElement("div");
    log.className = "room-log";
    log.setAttribute("aria-live", "polite");
    const controls = document.createElement("div");
    controls.className = "room-controls";
    const chatForm = document.createElement("form");
    chatForm.className = "room-chat-form";
    const text = document.createElement("input");
    text.maxLength = 500;
    text.placeholder = "Escribe al grupo…";
    text.setAttribute("aria-label", "Mensaje para el grupo");
    text.required = true;
    const send = document.createElement("button");
    send.className = "button primary";
    send.type = "submit";
    send.textContent = "Enviar";
    chatForm.append(text, send);
    const rollForm = document.createElement("form");
    rollForm.className = "room-roll-form";
    const notation = document.createElement("input");
    notation.value = "1d20";
    notation.maxLength = 12;
    notation.setAttribute("aria-label", "Dados a tirar");
    const roll = document.createElement("button");
    roll.className = "button";
    roll.type = "submit";
    roll.textContent = "Tirar dados";
    rollForm.append(notation, roll);
    controls.append(chatForm, rollForm);
    main.append(log, controls);
    const characterPanel = document.createElement("aside");
    characterPanel.className = "room-character-panel";
    const characterHeading = document.createElement("h3");
    characterHeading.textContent = "Personajes de la sala";
    const characterSelect = document.createElement("select");
    characterSelect.className = "room-character-select";
    characterSelect.setAttribute("aria-label", "Ficha para ver en la sala");
    const characterContent = document.createElement("div");
    characterContent.className = "room-character-content";
    characterPanel.append(characterHeading, characterSelect, characterContent);

    let roomCharacters = [];
    let activeCharacterOption = "";
    let previewRequest = 0;
    const showCharacter = async selection => {
      const requestId = ++previewRequest;
      characterContent.replaceChildren();
      if (!selection) {
        const empty = document.createElement("p");
        empty.textContent = "No hay fichas disponibles. Comparte una ficha con el grupo para que aparezca aquí.";
        characterContent.append(empty);
        return;
      }
      try {
        const [kind, characterId] = selection.split(":", 2);
        const isShared = kind === "shared";
        const character = isShared
          ? (await api(`/api/groups/${group.id}/characters/${encodeURIComponent(characterId)}`)).character
          : roomCharacters.find(item => item.id === characterId);
        if (requestId !== previewRequest || activeRoomGroupId !== group.id) return;
        if (!character) throw new Error("No se encontró la ficha seleccionada.");
        const preview = characterStore.createRoomCharacterPreview(character, isShared);
        if (isShared) {
          const note = document.createElement("p");
          note.className = "room-readonly-note";
          note.textContent = "Ficha compartida · solo lectura";
          characterContent.append(note);
        }
        characterContent.append(preview);
      } catch (error) {
        if (requestId !== previewRequest) return;
        const message = document.createElement("p");
        message.className = "status error";
        message.textContent = `No se pudo cargar la ficha: ${error.message}`;
        characterContent.append(message);
      }
    };
    try {
      roomCharacters = characterStore.getCharacters();
      const savedSelection = document.querySelector("#saved-characters").value;
      const localGroup = document.createElement("optgroup");
      localGroup.label = "Mis personajes";
      for (const character of roomCharacters) {
        localGroup.append(new Option(character.name || "Personaje sin nombre", `local:${character.id}`));
      }
      if (localGroup.childElementCount) characterSelect.append(localGroup);
      const sharedGroup = document.createElement("optgroup");
      sharedGroup.label = "Compartidos por el grupo";
      for (const character of Array.isArray(group.characters) ? group.characters : []) {
        sharedGroup.append(new Option(
          `${character.name || "Personaje sin nombre"} · ${character.ownerName}`,
          `shared:${character.id}`
        ));
      }
      if (sharedGroup.childElementCount) characterSelect.append(sharedGroup);
      const savedRoomCharacter = sessionStorage.getItem(activeRoomCharacterKey);
      activeCharacterOption = [...characterSelect.options].some(option => option.value === savedRoomCharacter)
        ? savedRoomCharacter
        : roomCharacters.some(item => item.id === savedSelection)
        ? `local:${savedSelection}`
        : roomCharacters[0]
          ? `local:${roomCharacters[0].id}`
          : sharedGroup.firstElementChild?.value || "";
      characterSelect.value = activeCharacterOption;
      characterSelect.disabled = !activeCharacterOption;
      showCharacter(activeCharacterOption);
    } catch (error) {
      const message = document.createElement("p");
      message.className = "status error";
      message.textContent = `No se pudieron leer tus personajes: ${error.message}`;
      characterContent.append(message);
    }
    characterSelect.addEventListener("change", () => {
      sessionStorage.setItem(activeRoomCharacterKey, characterSelect.value);
      showCharacter(characterSelect.value);
    });
    layout.append(main, characterPanel);
    room.append(header, layout);
    groupList.append(room);

    let drawing = false;
    const draw = async () => {
      if (drawing || activeRoomGroupId !== group.id) return;
      drawing = true;
      try {
        const result = await api(`/api/groups/${group.id}/room`);
        if (activeRoomGroupId !== group.id) return;
        const bottom = log.scrollHeight - log.scrollTop - log.clientHeight < 80;
        if (!Array.isArray(result.messages) || result.messages.some(message => typeof message.id !== "string")) {
          throw new Error("El servidor devolvió un registro de sala no válido.");
        }
        const messages = result.messages;
        const messageIds = new Set(messages.map(message => message.id));
        for (const entry of [...log.children]) {
          if (!messageIds.has(entry.dataset.messageId)) entry.remove();
        }
        const renderedIds = new Set([...log.children].map(entry => entry.dataset.messageId));
        for (const message of messages) {
          if (renderedIds.has(message.id)) continue;
          const entry = document.createElement("article");
          entry.className = `room-entry ${message.type === "roll" ? "is-roll" : ""}`;
          entry.dataset.messageId = message.id;
          const author = document.createElement("strong");
          author.textContent = message.author;
          const content = document.createElement("p");
          content.textContent = message.content;
          const time = document.createElement("time");
          time.dateTime = message.createdAt;
          time.textContent = new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          entry.append(author, content, time);
          log.append(entry);
        }
        if (bottom) log.scrollTop = log.scrollHeight;
      } catch (error) {
        say(error.message, true);
      } finally {
        drawing = false;
      }
    };
    chatForm.addEventListener("submit", async event => {
      event.preventDefault();
      send.disabled = true;
      try {
        await api(`/api/groups/${group.id}/room`, { method: "POST", body: JSON.stringify({ type: "text", content: text.value }) });
        text.value = "";
        await draw();
      } catch (error) {
        say(error.message, true);
      } finally {
        send.disabled = false;
        text.focus();
      }
    });
    rollForm.addEventListener("submit", async event => {
      event.preventDefault();
      const requestedNotation = notation.value.trim();
      const match = requestedNotation.match(/^(\d{1,2})d(4|6|8|10|12|20|100)([+-]\d{1,3})?$/i);
      if (!match || Number(match[1]) < 1 || Number(match[1]) > 20) return say("Formato válido: 1d20, 2d6+3, etc. (máximo 20 dados).", true);
      const count = Number(match[1]);
      const sides = Number(match[2]);
      const modifier = Number(match[3] || 0);
      const diceNotation = sides === 100
        ? `${count}d100+${count}d10${modifier ? `${modifier > 0 ? "+" : ""}${modifier}` : ""}`
        : `${count}d${sides}${modifier ? `${modifier > 0 ? "+" : ""}${modifier}` : ""}`;
      rollD20OverInterface(`Tirada ${requestedNotation}`, modifier, diceNotation, dieValues => {
        const dice = sides === 100
          ? Array.from({ length: count }, (_, index) => {
            const percentile = dieValues[index * 2] + dieValues[index * 2 + 1];
            return percentile || 100;
          })
          : dieValues;
        const total = dice.reduce((sum, die) => sum + die, modifier);
        const resultText = `${requestedNotation} → [${dice.join(", ")}] ${modifier ? `${modifier > 0 ? "+" : "−"} ${Math.abs(modifier)} ` : ""}= ${total}`;
        diceTotal.textContent = resultText;
        window.crowGroupRoom?.recordRoll(resultText);
      });
    });
    draw();
    activeRoomTimer = setInterval(draw, 2500);
  }

  async function refresh() {
    if (!token) {
      document.body.classList.add("account-locked");
      authView.hidden = false;
      panel.hidden = true;
      currentUser = null;
      loadedCharacterAccountId = null;
      characterStore.setAccountCharacterSaver(null);
      say("Inicia sesión o crea una cuenta para usar tus personajes.");
      return false;
    }
    try {
      const result = await api("/api/me");
      currentUser = result.user;
      authView.hidden = true;
      panel.hidden = false;
      document.querySelector("#account-current-name").textContent = result.user.name;
      if (loadedCharacterAccountId !== result.user.id) {
        document.body.classList.add("account-locked");
        characterStore.setAccountCharacterSaver(null);
        try {
          await loadAccountCharacters(result.user);
        } catch (error) {
          say(`No se pudieron cargar los personajes de tu cuenta: ${error.message}`, true);
          return false;
        }
        loadedCharacterAccountId = result.user.id;
        document.body.classList.remove("account-locked");
      }
      groupList.replaceChildren();
      if (!result.groups.length) {
        const empty = document.createElement("p");
        empty.textContent = "Todavía no tienes grupos. Crea uno o únete con un código.";
        groupList.append(empty);
      }
      for (const summary of result.groups) {
        const detail = await api(`/api/groups/${summary.id}`);
        groupList.append(groupCard(detail.group, detail.inviteCode));
      }
      const savedRoomId = sessionStorage.getItem(activeRoomKey);
      const savedRoom = result.groups.find(group => group.id === savedRoomId);
      if (savedRoom) {
        const detail = await api(`/api/groups/${savedRoom.id}`);
        openRoom(detail.group);
      } else if (savedRoomId) stopRoom();
      return true;
    } catch (error) {
      if (error.status === 401) {
        token = "";
        localStorage.removeItem(tokenKey);
        loadedCharacterAccountId = null;
        accountCharacters = new Map();
        characterStore.setAccountCharacterSaver(null);
        document.body.classList.add("account-locked");
        authView.hidden = false;
        panel.hidden = true;
        say("La sesión expiró. Inicia sesión de nuevo.", true);
        return false;
      }
      say(`No se pudieron cargar los grupos: ${error.message}`, true);
      throw error;
    }
  }

  form.addEventListener("click", event => {
    const button = event.target.closest("[data-account-action]");
    if (button) form.dataset.action = button.dataset.accountAction;
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    try {
      const endpoint = form.dataset.action === "register" ? "/api/register" : "/api/login";
      const result = await api(endpoint, { method: "POST", body: JSON.stringify({ name: nameInput.value, password: passwordInput.value }) });
      token = result.token;
      localStorage.setItem(tokenKey, token);
      passwordInput.value = "";
      say("");
      await refresh();
    } catch (error) {
      say(error instanceof TypeError
        ? `No se pudo conectar con ${apiBase}. Enciende el servidor con «npm start» o revisa la dirección.`
        : error.message, true);
    }
  });
  document.querySelector("#group-create-form").addEventListener("submit", async event => {
    event.preventDefault();
    const createForm = event.currentTarget;
    try {
      await api("/api/groups", { method: "POST", body: JSON.stringify({ name: document.querySelector("#group-new-name").value }) });
      createForm.reset();
      if (await refresh()) say("Grupo creado. Comparte su código con tus amigos.");
    } catch (error) { say(error.message, true); }
  });
  document.querySelector("#group-join-form").addEventListener("submit", async event => {
    event.preventDefault();
    const joinForm = event.currentTarget;
    try {
      await api("/api/groups/join", { method: "POST", body: JSON.stringify({ code: document.querySelector("#group-invite-code").value }) });
      joinForm.reset();
      if (await refresh()) say("Ya formas parte del grupo.");
    } catch (error) { say(error.message, true); }
  });
  document.querySelector("#account-logout").addEventListener("click", async () => {
    try {
      await accountCharacterQueue;
    } catch (error) {
      say(`No se puede cerrar la sesión todavía: primero sincroniza tus personajes. ${error.message}`, true);
      return;
    }
    stopRoom();
    let logoutError = null;
    try {
      await api("/api/logout", { method: "POST" });
    } catch (error) {
      logoutError = error;
    }
    token = "";
    localStorage.removeItem(tokenKey);
    loadedCharacterAccountId = null;
    accountCharacters = new Map();
    accountCharacterQueue = Promise.resolve();
    let cacheError = "";
    try {
      cacheError = characterStore.clearAccountCharacters();
      localStorage.removeItem(characterOwnerKey);
    } catch (error) {
      cacheError = error.message;
    }
    await refresh();
    if (cacheError) say(`Se cerró la sesión, pero no se pudo limpiar la copia local: ${cacheError}`, true);
    else if (logoutError) say(`Se cerró la sesión en este navegador; el servidor no confirmó el cierre: ${logoutError.message}`, true);
  });
  refresh().catch(error => say(error.message, true));
})();
