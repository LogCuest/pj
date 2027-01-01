const abilities = [
  { name: "Fuerza", code: "FUE" },
  { name: "Destreza", code: "DES" },
  { name: "Constitución", code: "CON" },
  { name: "Inteligencia", code: "INT" },
  { name: "Sabiduría", code: "SAB" },
  { name: "Carisma", code: "CAR" }
];
const inventoryTypeLabels = {
  armor: "Armadura",
  equipment: "Equipo",
  item: "Objeto normal",
  effect: "Objeto con efecto",
  weapon: "Arma"
};
const skills = [
  { name: "Acrobacias", ability: "Destreza" },
  { name: "Arcanismo", ability: "Inteligencia" },
  { name: "Atletismo", ability: "Fuerza" },
  { name: "Engaño", ability: "Carisma" },
  { name: "Historia", ability: "Inteligencia" },
  { name: "Interpretación", ability: "Carisma" },
  { name: "Intimidación", ability: "Carisma" },
  { name: "Investigación", ability: "Inteligencia" },
  { name: "Juego de manos", ability: "Destreza" },
  { name: "Medicina", ability: "Sabiduría" },
  { name: "Naturaleza", ability: "Inteligencia" },
  { name: "Percepción", ability: "Sabiduría" },
  { name: "Perspicacia", ability: "Sabiduría" },
  { name: "Persuasión", ability: "Carisma" },
  { name: "Religión", ability: "Inteligencia" },
  { name: "Sigilo", ability: "Destreza" },
  { name: "Supervivencia", ability: "Sabiduría" },
  { name: "Trato con animales", ability: "Sabiduría" }
];
const raceSubraces = window.raceSubraces;
const racialTraitCatalog = window.racialTraitCatalog;

const fieldGroups = [
  { title: "1. Información personal", description: "Los aumentos raciales configurables se encuentran en la sección Características.", fields: [
    ["nickname", "Apodo, si tiene uno"], ["age", "Edad"],
    ["race", "Raza"], ["subrace", "Subraza (elfo, enano o humano)"],
    ["custom-race", "Nombre de raza personalizada"], ["race-description", "Descripción breve de la raza"],
    ["pronouns", "Pronombres"], ["appearance", "¿Cómo es físicamente? ¿Tiene alguna marca o detalle distintivo?"],
    ["clothing", "¿Cómo suele vestir?"]
  ] },
  { title: "2. Mi familia", fields: [
    ["family", "¿Quiénes forman tu familia o viven contigo?"],
    ["closest-relative", "¿Con quién tienes la relación más cercana? ¿Por qué?"],
    ["family-conflict", "¿Hay algún problema o conflicto en tu familia?"],
    ["winter-home", "¿Cómo ha afectado el invierno a tu hogar?"]
  ] },
  { title: "3. El oficio de mi familia", description: "Ejemplos: costura, carpintería, agricultura, cocina, herrería, pesca, cuidado de enfermos, alfarería o recolección de hierbas. Cazador y guardabosques no pueden elegirse como oficio inicial.", fields: [
    ["family-trade", "¿A qué se dedica tu familia?"],
    ["daily-work", "¿Cómo ayudas con ese oficio y qué tarea cotidiana se te da mejor?"],
    ["teacher", "¿Quién te enseñó lo que sabes?"],
    ["village-work", "¿Qué trabajo hace tu familia por el pueblo que casi nadie reconoce?"]
  ] },
  { title: "4. Alguien depende de mí", fields: [
    ["dependent", "Nombre y relación contigo"],
    ["dependent-needs", "¿Por qué depende de ti? ¿Qué podría pasarle este invierno?"]
  ] },
  { title: "5. Mi pequeña pertenencia", description: "Elige un objeto sencillo aprobado por el DM: una herramienta, una prenda, una carta o un recuerdo.", fields: [
    ["belonging", "¿Qué objeto tienes y qué aspecto tiene?"],
    ["belonging-origin", "¿De dónde lo sacaste y por qué es importante para ti?"]
  ] },
  { title: "6. Mi vida en la tribu", fields: [
    ["favourite-place", "¿Cuál es tu lugar favorito de la Tribu Crow?"],
    ["friend", "¿A quién aprecias fuera de tu familia? ¿Por qué?"],
    ["rival", "¿Hay alguien del pueblo con quien tengas problemas? ¿Por qué?"],
    ["resources", "¿Qué opinas de la manera en que se reparten los recursos?"],
    ["loss", "¿Qué es lo que más te dolería perder?"]
  ] },
  { title: "Deseos y temores", fields: [
    ["future", "¿Qué deseas para tu futuro?"], ["fear", "¿Qué es lo que más temes?"],
    ["protect-family", "¿Qué estarías dispuesto a hacer para proteger a tu familia?"],
    ["limit", "¿Hay algo que no harías, incluso en una situación desesperada?"],
    ["leave-tribe", "¿Sueñas con abandonar la tribu o prefieres quedarte? ¿Por qué?"]
  ] },
  { title: "7. Mi historia", fields: [
    ["story", "Escribe un párrafo corto sobre tu vida antes de la aventura."],
    ["winter-promise", "Completa: Soy... y este invierno debo..."]
  ] },
  { title: "Datos de juego y notas", description: "Completa estos datos con ayuda del DM. Tu personaje comienza en nivel 0 y sin clase. Registra el equipo con peso en la sección Inventario.", fields: [
    ["game-stats", "Puntos de golpe, clase de armadura, velocidad y otros datos"],
    ["languages-tools", "Habilidades, herramientas e idiomas autorizados"],
    ["racial-traits", "Rasgos de raza y subraza"],
    ["equipment", "Notas adicionales de equipo"],
    ["adventure-notes", "Personas, lugares, pistas, secretos, deudas, promesas y otras notas"]
  ] }
];

const storageKey = "forja-personajes-v1";
const themeStorageKey = "forja-tema-v1";
const draftStorageKey = "forja-personajes-borrador-v1";
const systemThemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
const values = Object.fromEntries(abilities.map(ability => [ability.name, 0]));
const skillProficiencies = Object.fromEntries(skills.map(skill => [skill.name, false]));
const saveProficiencies = Object.fromEntries(abilities.map(ability => [ability.name, false]));

let currentCharacterId = null;
let hasThemePreference = false;
let draftCharacterId = null;
let draftSaveTimer = null;
let profileImage = "";
let largeImage = "";
let inventoryItems = [];
let editingInventoryId = null;

const nameInput = document.querySelector("#character-name");
const profilePreview = document.querySelector("#profile-preview");
const largePreview = document.querySelector("#large-preview");
const savedSelect = document.querySelector("#saved-characters");
const characterCodeInput = document.querySelector("#character-code");
const copyCharacterCodeButton = document.querySelector("#copy-character-code");
const backupFileInput = document.querySelector("#backup-file");
const draftStatus = document.querySelector("#draft-status");
const statusMessage = document.querySelector("#status-message");
const characterEditor = document.querySelector("#character-editor");
const characterSheet = document.querySelector("#character-sheet");
const diceDialog = document.querySelector("#dice-dialog");
const diceStage = document.querySelector("#dice-stage");
const diceTitle = document.querySelector("#dice-title");
const diceTotal = document.querySelector("#dice-total");
const diceClose = document.querySelector("#dice-close");
const cropDialog = document.querySelector("#crop-dialog");
const cropStage = document.querySelector("#crop-stage");
const cropElement = document.querySelector("#crop-image");
const cropZoom = document.querySelector("#crop-zoom");
const cropZoomValue = document.querySelector("#crop-zoom-value");
const deleteConfirmDialog = document.querySelector("#delete-confirm-dialog");
const deleteConfirmTitle = document.querySelector("#delete-confirm-title");
const racialBonusDialog = document.querySelector("#racial-bonus-dialog");
const abilityBreakdownDialog = document.querySelector("#ability-breakdown-dialog");
let pendingDeleteId = null;
let cropSource = null;
let cropBaseScale = 1;
let cropOffsetX = 0;
let cropOffsetY = 0;
let dragPosition = null;
let diceBox = null;

