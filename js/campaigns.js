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
  let token = localStorage.getItem(tokenKey) || "";
  let apiBase = localStorage.getItem(apiKey) || "http://localhost:3000";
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
    if (!response.ok) throw new Error(result.error || "No se pudo completar la solicitud.");
    return result;
  }

  function say(message, error = false) {
    status.textContent = message;
    status.classList.toggle("error", error);
    status.classList.toggle("success", !error && Boolean(message));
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
          characterStore.saveCharacters(current);
          characterStore.refreshSavedCharacters(result.character.id);
          characterStore.loadCharacter(result.character);
          say(`Ficha de ${summary.ownerName} importada a este navegador.`);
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
        say(`Se compartió «${character.name}» con el grupo.`);
        await refresh();
      } catch (error) { say(error.message, true); }
    });
    card.append(heading, members, characters, publish);
    return card;
  }

  async function refresh() {
    if (!token) {
      authView.hidden = false;
      panel.hidden = true;
      return;
    }
    try {
      const result = await api("/api/me");
      authView.hidden = true;
      panel.hidden = false;
      document.querySelector("#account-current-name").textContent = result.user.name;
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
    } catch {
      token = "";
      localStorage.removeItem(tokenKey);
      authView.hidden = false;
      panel.hidden = true;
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
    } catch (error) { say(error.message, true); }
  });
  document.querySelector("#group-create-form").addEventListener("submit", async event => {
    event.preventDefault();
    try {
      await api("/api/groups", { method: "POST", body: JSON.stringify({ name: document.querySelector("#group-new-name").value }) });
      event.currentTarget.reset();
      await refresh();
      say("Grupo creado. Comparte su código con tus amigos.");
    } catch (error) { say(error.message, true); }
  });
  document.querySelector("#group-join-form").addEventListener("submit", async event => {
    event.preventDefault();
    try {
      await api("/api/groups/join", { method: "POST", body: JSON.stringify({ code: document.querySelector("#group-invite-code").value }) });
      event.currentTarget.reset();
      await refresh();
      say("Ya formas parte del grupo.");
    } catch (error) { say(error.message, true); }
  });
  document.querySelector("#account-logout").addEventListener("click", async () => {
    try { await api("/api/logout", { method: "POST" }); } catch {}
    token = "";
    localStorage.removeItem(tokenKey);
    await refresh();
  });
  refresh();
})();
