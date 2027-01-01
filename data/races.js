window.raceSubraces = {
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
    { value: "human-alt", label: "Humano alternativo (D&D 2014)" }
  ],
  kobold: [],
  "half-orc": [],
  orc: [],
  demonio: []
};
window.racialTraitCatalog = {
  elf: {
    name: "Elfo",
    source: "D&D 5e, Manual del Jugador (2014)",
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
    source: "D&D 5e, Manual del Jugador (2014)",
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
    source: "D&D 5e, Manual del Jugador (2014)",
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
    source: "D&D 5e, Volo's Guide to Monsters (2016); versión adaptada",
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
    source: "D&D 5e, Manual del Jugador (2014)",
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
    source: "Personalizada para esta ficha; aumentos flexibles inspirados en D&D 5e",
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
  },

    demonio: {
    name: "Tiefling",
    source: "D&D 5e, Manual del Jugador (2014)",
    icon: "⊗",
    abilityBonus: { amount: 2, defaultAbility: "Carisma" },
    secondaryAbilityBonus: { amount: 1, defaultAbility: "Inteligencia" },
    traits: [
      { name: "Velocidad", description: "30 pies." },
      { name: "Visión en la Oscuridad", description: "Gracias a tu herencia infernal, tienes una visión superior en la oscuridad y en la penumbra. Puedes ver en la penumbra a una distancia de 60 pies como si fuera luz brillante, y en la oscuridad como si fuera penumbra. En la oscuridad no puedes distinguir colores, solo tonos de gris." },
      { name: "Legado infernal", description: "Conoces el truco Taumaturgia. Cuando alcanzas el nivel 3, puedes lanzar el conjuro Represión infernal como un conjuro de nivel 2 una vez con este rasgo y volver a utilizarlo cuando completes un descanso prolongado. Cuando alcanzas el nivel 5, puedes lanzar el conjuro Oscuridad una vez con este rasgo y volver a utilizarlo cuando completes un descanso prolongado. La característica con la que lanzas estos conjuros es Carisma." },
      { name: "Resistencia inferna", description: "Tienes resistencia al daño por fuego." },
      { name: "Idiomas", description: "Puedes hablar, leer y escribir común e infernal." }
    ],
    modifiers: ["+1 a Inteligencia. "],
    subraces: {}
    },
};

