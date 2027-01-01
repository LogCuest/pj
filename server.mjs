import { createServer } from "node:http";
import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scrypt = promisify(scryptCallback);
const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(root, "data");
const storeFile = path.join(dataDir, "accounts.json");
const port = Number(process.env.PORT || 3000);
const sessions = new Map();

async function readStore() {
  try { return JSON.parse(await readFile(storeFile, "utf8")); }
  catch (error) {
    if (error.code === "ENOENT") return { users: [], groups: [] };
    throw error;
  }
}

async function saveStore(store) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(storeFile, JSON.stringify(store, null, 2), "utf8");
}

function send(response, status, payload) {
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "access-control-allow-origin": "*",
    "access-control-allow-headers": "content-type, authorization",
    "access-control-allow-methods": "GET, POST, PUT, DELETE, OPTIONS"
  });
  response.end(JSON.stringify(payload));
}

async function body(request) {
  let text = "";
  for await (const chunk of request) {
    text += chunk;
    if (text.length > 2_000_000) throw Object.assign(new Error("La solicitud es demasiado grande."), { status: 413 });
  }
  try { return text ? JSON.parse(text) : {}; }
  catch { throw Object.assign(new Error("El JSON enviado no es válido."), { status: 400 }); }
}

function cleanName(value) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

async function hashPassword(password, salt = randomBytes(16).toString("hex")) {
  const key = await scrypt(password, salt, 64);
  return { salt, hash: Buffer.from(key).toString("hex") };
}

async function authenticate(request, store) {
  const token = request.headers.authorization?.replace(/^Bearer\s+/i, "");
  const userId = token && sessions.get(token);
  return store.users.find(user => user.id === userId) || null;
}

function publicUser(user) { return { id: user.id, name: user.name }; }
function publicGroup(group) {
  return {
    id: group.id, name: group.name, ownerId: group.ownerId,
    members: group.members.map(member => ({ id: member.id, name: member.name })),
    characters: group.characters.map(({ id, name, ownerName, updatedAt }) => ({ id, name, ownerName, updatedAt }))
  };
}

const server = createServer(async (request, response) => {
  if (request.method === "OPTIONS") return send(response, 204, {});
  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
  try {
    const store = await readStore();
    if (request.method === "POST" && url.pathname === "/api/register") {
      const input = await body(request);
      const name = cleanName(input.name);
      if (name.length < 3 || name.length > 24 || !/^[\p{L}\p{N}_ -]+$/u.test(name)) {
        return send(response, 400, { error: "El nombre debe tener 3–24 caracteres: letras, números, espacios, guion o _." });
      }
      if (typeof input.password !== "string" || input.password.length < 8 || input.password.length > 128) {
        return send(response, 400, { error: "La contraseña debe tener entre 8 y 128 caracteres." });
      }
      if (store.users.some(user => user.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
        return send(response, 409, { error: "Ese nombre ya está en uso." });
      }
      const credentials = await hashPassword(input.password);
      const user = { id: randomBytes(12).toString("hex"), name, ...credentials, createdAt: new Date().toISOString() };
      store.users.push(user);
      await saveStore(store);
      const token = randomBytes(32).toString("hex");
      sessions.set(token, user.id);
      return send(response, 201, { token, user: publicUser(user) });
    }
    if (request.method === "POST" && url.pathname === "/api/login") {
      const input = await body(request);
      const user = store.users.find(candidate => candidate.name.toLocaleLowerCase() === cleanName(input.name).toLocaleLowerCase());
      if (!user || typeof input.password !== "string") return send(response, 401, { error: "Nombre o contraseña incorrectos." });
      const candidate = await hashPassword(input.password, user.salt);
      if (!timingSafeEqual(Buffer.from(candidate.hash, "hex"), Buffer.from(user.hash, "hex"))) {
        return send(response, 401, { error: "Nombre o contraseña incorrectos." });
      }
      const token = randomBytes(32).toString("hex");
      sessions.set(token, user.id);
      return send(response, 200, { token, user: publicUser(user) });
    }

    const user = await authenticate(request, store);
    if (request.method === "POST" && url.pathname === "/api/logout") {
      const token = request.headers.authorization?.replace(/^Bearer\s+/i, "");
      if (token) sessions.delete(token);
      return send(response, 200, { ok: true });
    }
    if (!user) return send(response, 401, { error: "Inicia sesión para continuar." });

    if (request.method === "GET" && url.pathname === "/api/me") {
      return send(response, 200, { user: publicUser(user), groups: store.groups.filter(group => group.members.some(member => member.id === user.id)).map(publicGroup) });
    }
    if (request.method === "POST" && url.pathname === "/api/groups") {
      const input = await body(request);
      const name = cleanName(input.name);
      if (!name || name.length > 60) return send(response, 400, { error: "El grupo necesita un nombre de hasta 60 caracteres." });
      const group = {
        id: randomBytes(12).toString("hex"), name, ownerId: user.id,
        inviteCode: randomBytes(6).toString("hex").toUpperCase(),
        members: [publicUser(user)], characters: [], createdAt: new Date().toISOString()
      };
      store.groups.push(group);
      await saveStore(store);
      return send(response, 201, { group: publicGroup(group), inviteCode: group.inviteCode });
    }
    if (request.method === "POST" && url.pathname === "/api/groups/join") {
      const input = await body(request);
      const group = store.groups.find(item => item.inviteCode === String(input.code || "").trim().toUpperCase());
      if (!group) return send(response, 404, { error: "No se encontró un grupo con ese código." });
      if (!group.members.some(member => member.id === user.id)) group.members.push(publicUser(user));
      await saveStore(store);
      return send(response, 200, { group: publicGroup(group) });
    }
    const match = url.pathname.match(/^\/api\/groups\/([a-f0-9]+)(?:\/characters(?:\/([a-f0-9-]+))?)?$/);
    if (match) {
      const group = store.groups.find(item => item.id === match[1] && item.members.some(member => member.id === user.id));
      if (!group) return send(response, 404, { error: "No se encontró el grupo." });
      if (request.method === "GET" && !match[2]) return send(response, 200, { group: publicGroup(group), inviteCode: group.ownerId === user.id ? group.inviteCode : undefined });
      if (request.method === "POST" && url.pathname.endsWith("/characters")) {
        const input = await body(request);
        if (!input.character || typeof input.character.id !== "string" || typeof input.character.name !== "string") {
          return send(response, 400, { error: "La ficha enviada no es válida." });
        }
        const existing = group.characters.findIndex(item => item.id === input.character.id);
        const record = { id: input.character.id, name: input.character.name, ownerId: user.id, ownerName: user.name, character: input.character, updatedAt: new Date().toISOString() };
        if (existing >= 0 && group.characters[existing].ownerId !== user.id) return send(response, 403, { error: "Solo quien subió esta ficha puede actualizarla." });
        if (existing >= 0) group.characters[existing] = record;
        else group.characters.push(record);
        await saveStore(store);
        return send(response, 200, { ok: true });
      }
      if (request.method === "GET" && match[2]) {
        const character = group.characters.find(item => item.id === match[2]);
        return character ? send(response, 200, { character: character.character }) : send(response, 404, { error: "Ficha no encontrada." });
      }
      if (request.method === "DELETE" && match[2]) {
        const index = group.characters.findIndex(item => item.id === match[2]);
        if (index < 0) return send(response, 404, { error: "Ficha no encontrada." });
        if (group.characters[index].ownerId !== user.id && group.ownerId !== user.id) return send(response, 403, { error: "No tienes permiso para eliminar esa ficha." });
        group.characters.splice(index, 1);
        await saveStore(store);
        return send(response, 200, { ok: true });
      }
    }
    return send(response, 404, { error: "Ruta no encontrada." });
  } catch (error) {
    console.error(error);
    return send(response, error.status || 500, { error: error.status ? error.message : "Error interno del servidor." });
  }
});

server.listen(port, () => console.log(`API de Canal Estelar disponible en http://localhost:${port}`));
