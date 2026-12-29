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
const raceSubraces = {
  elf: [
    { value: "high-elf", label: "Alto elfo (2014)" },
    { value: "wood-elf", label: "Elfo de los bosques (2014)" },
    { value: "drow", label: "Elfo oscuro / drow (2014)" }
  ],
  dwarf: [
    { value: "hill-dwarf", label: "Enano de las colinas (2014)" },
    { value: "mountain-dwarf", label: "Enano de las montañas (2014)" },
    { value: "duergar", label: "Duergar" }
  ],
  human: [
    { value: "human-2014", label: "Humano (2014)" },
    { value: "human-alt", label: "Humano alternativo" }
  ],
  kobold: [],
  "half-orc": [],
  orc: []
};
const racialTraitCatalog = {
  elf: {
    name: "Elfo",
    icon: "✦",
    abilityBonus: { amount: 2, defaultAbility: "Destreza" },
    traits: [
      { name: "Visión en la oscuridad", description: "Estás acostumbrado a la luz crepuscular de los bosques y al cielo nocturno. Puedes ver en la penumbra a una distancia de 60 pies como si fuera luz brillante y, en la oscuridad como si fuera penumbra. En la oscuridad no puedes distinguir colores, solo tonos de gris." },
      { name: "Linaje feérico", description: "Tienes ventaja en las tiradas de salvación para no quedar hechizado y no puedes quedarte dormido por ningún efecto mágico." },
      { name: "Trance", description: "Los elfos no necesitan dormir, en lugar de ello meditan profundamente y permanecen semiinconscientes durante cuatro horas al día (conocido como «trance»). Descansar de este modo te otorga los mismos beneficios que dormir ocho horas a un humano." },
      { name: "Idiomas", description: " Puedes hablar, leer y escribir común y élfico. El élfico es un idioma fluido, con entonaciones sutiles y una gramática intrincada. La literatura élfica es rica y variada, y sus poemas y canciones son famosos entre el resto de razas. Muchos bardos aprenden este idioma para incluir poemas élficos a sus repertorios." }
    ],
    modifiers: ["Competencia: Percepción"],
    subraces: {
      "high-elf": {
        name: "Alto elfo",
        overview: "Una tradición de estudio arcano que combina curiosidad mágica con conocimientos diversos.",
        traits: [
          { name: "Velocidad", description: "30 pies." },
          { name: "Truco", description: "Conoces un truco de tu elección de la lista de conjuros de mago. La característica que usas para lanzarlo es Inteligencia." },
          { name: "Idioma adicional", description: "Puedes hablar, leer y escribir un idioma adicional de tu elección." }
        ],
        abilityBonus: { amount: 1, defaultAbility: "Inteligencia" },
        modifiers: [
          "Competencias: arco corto, espada corta, espada larga y arco largo"
        ]
      },
      "wood-elf": {
        name: "Elfo de los bosques",
        overview: "Una subraza ágil y perceptiva, acostumbrada a desplazarse con sigilo por entornos naturales.",
        traits: [
          { name: "Pies veloces", description: "Tu velocidad base andando aumenta a 35 pies" },
          { name: "Máscara de la naturaleza", description: "Puedes intentar esconderte incluso cuando sólo estás ligeramente cubierto por el follaje, una lluvia fuerte, la nieve que cae, niebla y otros fenómenos naturales." }
        ],
        abilityBonus: { amount: 1, defaultAbility: "Sabiduría" },
        modifiers: [
          "Competencias: arco corto, espada corta, espada larga y arco largo"
        ]
      },
      drow: {
        name: "Elfo oscuro (drow)",
        overview: "Un linaje de la Infraoscuridad con sentidos excepcionales y magia innata, menos adaptado a la luz solar.",
        traits: [
          { name: "Velocidad", description: "30 pies." },
          { name: "Visión en la oscuridad superior", description: " Tu visión en la oscuridad tiene un radio de 120 pies" },
          { name: "Sensibilidad a la luz solar", description: " Tienes desventaja en las tiradas de ataque y en las pruebas de Sabiduría (Percepción) basadas en la vista cuando el objetivo de tu ataque o lo que sea que intentes percibir está bajo luz del Sol directa." },
          { name: "Magia drow", description: " Conoces el truco luces danzantes. Cuando alcances el tercer nivel puedes conjurar fuego feérico una vez por día. Cuando alcances el quinto nivel también puedes conjurar oscuridad una vez al día. Carisma es la característica de lanzamiento de conjuros para estos hechizos." }
        ],
        abilityBonus: { amount: 1, defaultAbility: "Carisma" },
        modifiers: [
          "Competencias: espada corta, estoque y ballesta de mano"
        ]
      }
    }
  },
  dwarf: {
    name: "Enano",
    icon: "⚒",
    abilityBonus: { amount: 2, defaultAbility: "Constitución" },
    traits: [
      { name: "velocidad", description: "velocidad caminando de 25 pies." },
      { name: "Visión en la oscuridad", description: "Tienes una visión superior en la oscuridad y en la penumbra. Puedes ver en la penumbra a una distancia de 60 pies como si fuera luz brillante, y en la oscuridad como si fuera penumbra. En la oscuridad no puedes distinguir colores, solo tonos de gris." },
      { name: "Fortaleza enana", description: "Tienes ventaja en las tiradas de salvación contra venenos y eres resistente al daño por veneno." },
      { name: "Afinidad con la piedra", description: "Cuando realices una prueba de Inteligencia (Historia) relacionada con el origen de una obra de mampostería, se considera que tienes competencia con la habilidad de Historia y añades a la prueba tu bonificador por competencia multiplicado por 2 en lugar del bonificador habitual." },
      { name: "Idiomas", description: " Puedes hablar, leer y escribir común y enano. El idioma enano está lleno de consonantes duras y sonidos guturales, características que se aplican también a cualquier otra lengua que hable un enano." },
      { name: "Velocidad enana", description: "Tu velocidad no se reduce por llevar armadura pesada." }
    ],
      modifiers: [
          "Competencias: herramientas de artesano que elijas entre: armero, cervecero o albañil. Hacha de mano, Hacha de batalla, Martillo de guerra y Martillo ligero"
        ],
    
    subraces: {
      "hill-dwarf": {
        name: "Enano de las colinas",
        overview: "Un linaje tenaz, conocido por su resistencia y capacidad para soportar heridas.",
        traits: [
          { name: "Aguante enano", description: "Tus puntos de golpe máximos se incrementan en 1 y aumentarán en 1 más cada vez que subas un nivel." }
        ],
        abilityBonus: { amount: 1, defaultAbility: "Sabiduría" },
        modifiers: []
      },
      "mountain-dwarf": {
        name: "Enano de las montañas",
        overview: "Un linaje robusto con formación marcial y experiencia en el uso de armaduras.",
        traits: [
        ],
        abilityBonus: { amount: 2, defaultAbility: "Fuerza" },
        modifiers: ["Competencia con armaduras ligeras y medias."]
      },
      duergar: {
        name: "Duergar",
        overview: "Un linaje enano de la Infraoscuridad con sentidos agudos y aptitudes mágicas propias.",
        traits: [
          { name: "Visión en la oscuridad superior", description: " Tu visión en la oscuridad tiene un radio de 120 pies" },
          { name: "Resiliencia duergar", description: " Tienes ventaja en tiradas de salvación contra ilusionismo y contra ser hechizado o paralizado." },
          { name: "Sensibilidad a la luz solar", description: " Tienes desventaja en las tiradas de ataque y las pruebas de Sabiduría (Percepción) que dependan de la vista hechas cuando tú, el objetivo de tu ataque o lo que sea que intentas percibir, esté bajo la luz directa del sol." },
          { name: "Magia duergar", description: "Cuando llegas al nivel 3, obtienes la capacidad de lanzar sobre ti mismo el conjuro agrandar/reducir con este atributo, usando solo la opción de agrandar del conjuro. Cuando alcanzas el nivel 5, consigues la capacidad de lanzar sobre ti mismo el conjuro invisibilidad con este atributo. No necesitas componentes materiales para ninguno de esos conjuros y no puedes lanzarlos cuando te encuentras bajo la luz directa del sol, aunque esta última no les afecte una vez los hayas empleado. Recuperas la capacidad para lanzar estos conjuros tras hacer un descanso largo. La Inteligencia es tu aptitud mágica para estos conjuros ." },
          { name: " Idioma Adicional", description: " Puedes hablar, leer y escribir en infracomún." },
        ],
        abilityBonus: { amount: 1, defaultAbility: "Fuerza" },
        modifiers: []
      }
    }
  },
  human: {
    name: "Humano",
    icon: "●",
    traits: [
      { name: "Velocidad", description: "30 pies." },
      { name: "Edad", description: "Alcanzan la madurez poco antes de los veinte años y viven menos de un siglo." },
      { name: "Alineamiento", description: "Los humanos no tienen tendencia a ningún alineamiento en particular. Entre ellos puede encontrarse tanto lo mejor como lo peor." },
      { name: "Tamaño", description: "La altura y complexión de los humanos varían enormemente de un individuo a otro, midiendo entre un poco menos de 5 pies y algo más de 6 pies de altura. Independientemente de cuál sea tu altura concreta, tu tamaño es Mediano." },
      { name: "Idiomas", description: "Puedes hablar, leer y escribir común y un idioma adicional de tu elección. Los humanos normalmente aprenden los idiomas de aquellos con los que se relacionan, aunque sean dialectos poco conocidos." }
    ],
    modifiers: [],
    subraces: {
      "human-2014": {
        name: "Humano (2014)",
        overview: "Un humano versátil cuyos atributos están distribuidos de manera equilibrada.",
        traits: [],
        abilityBonus: {
          amount: 1,
          abilities: ["Fuerza", "Destreza", "Constitución", "Inteligencia", "Sabiduría", "Carisma"]
        },
        modifiers: ["+1 a Fuerza, Destreza, Constitución, Inteligencia, Sabiduría y Carisma"]
      },
      "human-alt": {
        name: "Humano (alternativo)",
        overview: "Una variante humana que intercambia la mejora fija por dos aumentos configurables, una competencia adicional y una dote.",
        traits: [
          { name: "Velocidad", description: "30 pies." },
          { name: "Competencia adicional", description: "Elige una competencia." },
          { name: "Dote adicional", description: "Elige 1 dote entre las dotes generales." }
        ],
        abilityBonus: { amount: 1, defaultAbility: "Fuerza" },
        secondaryAbilityBonus: { amount: 1, defaultAbility: "Destreza" },
        modifiers: ["+1 a dos características a escoger", "Competencia a escoger", "Dote adicional: elige una dote general"]
      }
    }
  },
  kobold: {
    name: "Kobold",
    icon: "♨",
    abilityBonus: { amount: 2, defaultAbility: "Destreza" },
    traits: [
      { name: "Velocidad", description: "30 pies." },
      { name: "Edad", description: "Los kobolds alcanzan la edad adulta a los 6 años y pueden vivir hasta 120 años, pero rara vez lo hacen." },
      { name: "Alineamiento", description: "Los kobolds son fundamentalmente egoístas, lo que los hace malvados, mientras su dependencia de la fuerza de su grupo provoca que tiendan a ser legales." },
      { name: "Tamaño", description: "Los kobolds miden entre 2 y 3 pies de alto y pesan entre 25 y 35 libras. Tu tamaño es Pequeño." },
      { name: "Visión en la Oscuridad", description: "Eres capaz de ver hasta 60 pies con luz tenue como si hubiera luz brillante y, además, esa misma distancia en la oscuridad como si se tratara de luz tenue. Eso sí, no puedes distinguir colores en la oscuridad, solo tonos de gris." },
      { name: "Humillarse, Arrastrarse y Suplicar", description: "Como acción en tu turno, puedes arrastrarte patéticamente para distraer a los enemigos cercanos. Hasta el final de tu próximo turno, tus aliados obtienen ventaja en las tiradas de ataque contra enemigos situados a 10 pies o menos de ti que puedan verte. Una vez uses este atributo, no podrás volver a emplearlo hasta finalizar un descanso corto o largo." },
      { name: "Atacar en Manada", description: "Cuentas con ventaja en una tirada de ataque contra una criatura si al menos uno de tus aliados que no esté incapacitado se encuentra a 5 pies o menos del objetivo." },
      { name: "Sensibilidad a la Luz Solar", description: "Tienes desventaja en las tiradas de ataque y las pruebas de Sabiduría (Percepción) que dependen de la vista cuando tú, el objetivo de tu ataque o lo que sea que intentas percibir estéis bajo la luz directa del sol." },
      { name: "Idiomas", description: "Puedes hablar, leer y escribir en común y dracónico." }
    ],
    modifiers: ["+2 Destreza"],
    subraces: {}
  },
  "half-orc": {
    name: "Semiorco",
    icon: "◆",
    abilityBonus: { amount: 2, defaultAbility: "Fuerza" },
    secondaryAbilityBonus: { amount: 1, defaultAbility: "Constitución" },
    traits: [
      { name: "Velocidad", description: "30 pies." },
      { name: "Visión en la oscuridad", description: "Gracias a tu sangre orca, tienes una visión superior en la oscuridad y en la penumbra. Puedes ver en la penumbra a una distancia de 60 pies como si fuera luz brillante, y en la oscuridad como si fuera penumbra. En la oscuridad no puedes distinguir colores, solo tonos de gris." },
      { name: "Aguante incansable", description: "Cuando tus puntos de golpe se reducen a 0 pero no mueres inmediatamente, puedes quedarte con 1 punto de golpe. No puedes volver a utilizar esta característica hasta que completes un descanso prolongado." },
      { name: "Ataques salvajes", description: "Cuando saques un crítico en un ataque con un arma cuerpo a cuerpo, puedes volver a tirar uno de los dados de daño del arma y añadirlo al daño adicional del golpe crítico." },
      { name: "Idiomas", description: "Puedes hablar, leer y escribir común y orco. El orco es un idioma áspero, chirriante y con consonantes duras. No tiene grafía propia, se escribe con la grafía enana." },
      { name: "Edad", description: "Los semiorcos maduran un poco más rápido que los humanos, llegando a la edad adulta en torno a los catorce años. También envejecen visiblemente más deprisa y rara vez viven más de setenta y cinco años." },
      { name: "Tamaño", description: "Los semiorcos son ligeramente más altos y corpulentos que los humanos, midiendo desde 5 hasta bastante por encima de 6 pies de altura. Eres de tamaño Mediano." },
      { name: "Competencia", description: "Intimidar." }
    ],
    modifiers: ["Competencia: Intimidación", "+2 Fuerza", "+1 Constitución"],
    subraces: {}
  },
  orc: {
    name: "Orco",
    icon: "▲",
    abilityBonus: { amount: 2, defaultAbility: "Fuerza" },
    secondaryAbilityBonus: { amount: 1, defaultAbility: "Constitución" },
    traits: [
      { name: "Velocidad", description: "30 pies." },
      { name: "Tipo de criatura", description: "Eres humanoide." },
      { name: "Tamaño", description: "Eres Mediano." },
      { name: "Aguante Incansable", description: "Cuando tus puntos de golpe se reducen a 0 pero no mueres instantáneamente, puedes volver a tener 1 punto de golpe. Cuando uses este atributo, no podrás volver a hacerlo hasta que finalices un descanso largo." },
      { name: "Constitución Poderosa", description: "Cuentas como un tamaño mayor cuando determinas tu capacidad de carga y el peso que puedes empujar, arrastrar o levantar." },
      { name: "Descarga de Adrenalina", description: "Puedes usar la acción de Correr como acción adicional. Puedes usar este atributo una cantidad de veces igual a tu bonificador por competencia y recuperas todos los usos tras finalizar un descanso largo. Siempre que uses este atributo, ganarás una cantidad de puntos de golpe temporales igual a tu bonificador por competencia." },
      { name: "Visión en la Oscuridad", description: "Puedes ver con luz tenue a 60 pies o menos de ti como si hubiera luz brillante, y en la oscuridad como si hubiera luz tenue. En esa oscuridad, solo disciernes los colores como tonos de gris." },
      { name: "Idiomas", description: "Tu personaje puede hablar, leer y escribir en común y en otro idioma que tu DM y tú acordéis que es apropiado para el personaje." }
    ],
    modifiers: ["+2 a 1 característica a escoger", "+1 a 1 característica a escoger"],
    subraces: {}
  }
};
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
  if (!["", "custom", "elf", "dwarf", "human", "kobold", "half-orc", "orc"].includes(normalized.race || "")) {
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
  document.querySelector("#sheet-race-description").textContent =
    raceFields["race-description"]?.trim() || subrace?.overview || "";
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

function characterData(id = currentCharacterId || draftCharacterId || crypto.randomUUID()) {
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
