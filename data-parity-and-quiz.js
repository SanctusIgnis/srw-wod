/* =============================================================================
 * SRW WoD — PARIDAD INTERNA (54/54 keyCharacters), HOTSPOTS 30+ Y MODO ACE PILOT
 * 1. Completa los 19 juegos de la expansión Akurasu en LORE_DB.keyCharacters (54/54)
 * 2. Expande WEAPON_HOTSPOTS de 10 a 30+ mechas icónicos OG y Crossover
 * 3. Define ACE_QUIZ_DB: Quiz de Rango Ace Pilot (12 preguntas) + Recomendador
 *    interactivo "¿Por cuál SRW empiezo?"
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};

  // 1. PARIDAD 54/54 EN LORE_DB.keyCharacters (19 juegos Akurasu)
  NS.LORE_DB = NS.LORE_DB || {};
  NS.LORE_DB.keyCharacters = NS.LORE_DB.keyCharacters || {};

  var EXTRA_KEY_CHARS = {
    srwoe: [
      { name: 'Kusanagi (Exert)', role: 'Protagonista Original OE', summary: 'Piloto del mecha original Exert en la campaña episódica de 8 capítulos de PSP.' },
      { name: 'Amuro Ray & Koji Kabuto', role: 'Veteranos de la Coalición', summary: 'Lideran el masivo elenco de +40 series incluyendo Zoids, Keroro y Patlabor.' }
    ],
    srwz3: [
      { name: 'Hibiki Kamishiro', role: 'Protagonista Z3 (Genion)', summary: 'Estudiante reclutado por DEM Corporation para pilotar el misterioso Genion equipado con la Esfera del Gemelo.' },
      { name: 'Crow Broust & Setsuko Ohara', role: 'Portadores de Esferas', summary: 'Veteranos de Z y Z2 que se reúnen en Z-BLUE para el desenlace multiversal.' }
    ],
    srwshin: [
      { name: 'Ryusei Date', role: 'Debut Histórico del Equipo SRX', summary: 'Shin SRW en PS1 fue el juego donde nacieron Ryusei, Rai, Aya y el Proyecto SRX antes de OG.' },
      { name: 'Domon Kasshu & Uso Ewin', role: 'Ases Terrestres y Espaciales', summary: 'Protagonistas de las rutas divididas Tierra/Espacio en proporción Real-Scale.' }
    ],
    srw64: [
      { name: 'Brad / Rich / Manami / Selena', role: '4 Protagonistas Originales', summary: 'Cuatro rutas distintas (Super y Real Robot) que luego inspiraron el diseño de SRW A y OG.' },
      { name: 'Amuro Ray & Heero Yuy', role: 'Coalición N64', summary: 'Columnas vertebrales del crossover más ambicioso de Nintendo 64.' }
    ],
    srwcompact: [
      { name: 'Koji Kabuto & Show Zama', role: 'Frente de Escenas Libres', summary: 'Lideran el innovador sistema de selección libre de escenarios de WonderSwan.' },
      { name: 'Heero Yuy & Amuro Ray', role: 'Vanguardia Real Robot', summary: 'Esenciales para superar los jefes finales en los mapas portátiles.' }
    ],
    srwcompact2: [
      { name: 'Kyosuke Nanbu & Excellen Browning', role: 'Debut Histórico del Equipo ATX', summary: 'Compact 2 (Partes 1–3) es la cuna absoluta de Alteisen, Weissritter y los Einst.' },
      { name: 'Alfimi', role: 'Heraldo de los Einst', summary: 'Antagonista y luego aliada misteriosa nacida en esta trilogía portátil.' }
    ],
    srwimpact: [
      { name: 'Kyosuke Nanbu & Excellen Browning', role: 'Protagonistas Remake PS2', summary: 'Impact reunió las 3 partes de Compact 2 en 101 escenarios masivos en PlayStation 2.' },
      { name: 'Alfimi & Einst Regisseur', role: 'Eje Einst', summary: 'Culminación dramática de la amenaza dimensional en la campaña más larga de PS2.' }
    ],
    srwcompact3: [
      { name: 'Folka Albark', role: 'Protagonista Original (Ialdabaoth)', summary: 'Guerrero de Shura que debutó en WonderSwan Color antes de unirse a SRW OG Gaiden.' },
      { name: 'Fernando Albark & Alkaid', role: 'Ejército de Shura', summary: 'Rivales marciales cuyo código de honor define el tono único de Compact 3.' }
    ],
    srwmx: [
      { name: 'Hugo Medio & Aqua Centrum', role: 'Protagonistas Originales (Cerberus / Garmraid)', summary: 'Pilotos de pruebas de Tsentr Project que luego se integraron al canon de 2nd SRW OG.' },
      { name: 'Ayato Kamina & Akira Hibiki', role: 'Eje RahXephon / Raideen', summary: 'Protagonizan uno de los crossovers temáticos más aplaudidos de toda la saga.' }
    ],
    srwgc: [
      { name: 'Akimi & Akemi Akatsuki', role: 'Protagonistas Originales (Soul Saber)', summary: 'Hermanos pilotos del Soul Saber FF/GG, luego integrados en SRW OG: The Moon Dwellers.' },
      { name: 'Amuro Ray (0079)', role: 'Eje Guerra de Un Año', summary: 'Destaca en el sistema 3D de captura y daño por extremidades de GameCube.' }
    ],
    srwap: [
      { name: 'Axel Almer & Lamia Loveless', role: 'Protagonistas Shadow-Mirror', summary: 'Remake exigente en PSP del clásico de GBA que dio origen a Soulgain, Angelg y Vysaga.' },
      { name: 'Domon Kasshu & Akito Tenkawa', role: 'Ases del Roster Advance', summary: 'Piezas clave para sobrevivir a la altísima evasión y blindaje de los jefes en A Portable.' }
    ],
    srwk: [
      { name: 'Mist Rex', role: 'Protagonista Original (Rebrias)', summary: 'Superviviente del planeta Atreem que pilota el sistema combinado Solvrias.' },
      { name: 'Van (Gun x Sword) & Kira Yamato', role: 'Estrellas de Nintendo DS', summary: 'Acompañan el ágil sistema de escuadrones Partner Battle de SRW K.' }
    ],
    srwneo: [
      { name: 'Inazuma & Sigzar', role: 'Protagonistas Originales (Signum)', summary: 'Defensores del mundo de Erdos en el primer SRW 3D sin cuadrícula de Wii.' },
      { name: 'Jin Hyuga (Raijin-Oh) & Ryu (Gosaurer)', role: 'Trilogía Eldran', summary: 'Gran enfoque en Super Robots clásicos y la serie Eldran en combate libre 3D.' }
    ],
    srwl: [
      { name: 'Ichitaka Nagumo & AL-3 Alice', role: 'Protagonistas Originales (Rushbird)', summary: 'Dúo que pilota el Rushbird y el Straybird con fuerte sinergia Partner en DS.' },
      { name: 'Alto Saotome & Shinji Ikari', role: 'Debut Macross F / Rebuild', summary: 'Hitos del catálogo portátil con animaciones 2D sobresalientes.' }
    ],
    srwbx: [
      { name: 'Yota Hiiragi & Yuki', role: 'Protagonistas Originales (Falセイバー / Falsaber)', summary: 'Joven piloto vinculado al robot consciente Falsaber en una historia estilo Brave.' },
      { name: 'Banagher Links & Guy Shishioh', role: 'Pilares de 3DS', summary: 'Unicorn Gundam y GaoGaiGar brillan junto a Knight Gundam y Mazinkaiser SKL.' }
    ],
    srwxo: [
      { name: 'Asahi Inui & Shatte Judwesten', role: 'Protagonistas Originales (Van Ein)', summary: 'Pilotos del sistema Van Ein en el exitoso título móvil de acción táctica en tiempo real.' },
      { name: 'Invitados Especiales X-Ω', role: 'Crossovers Históricos', summary: 'Reunió invitados inéditos como Mega Man, Godzilla, Crayon Shin-chan y Sakura Wars.' }
    ],
    srwdd: [
      { name: 'Dido (Didarion)', role: 'Protagonista Original DD', summary: 'Gigante alienígena amnésico que lucha junto a la humanidad en el universo multi-mundo de SRW DD.' },
      { name: 'Meguru, Yunah & Mai', role: 'Equipo Mart', summary: 'Pilotos humanos que guían a Dido a través de los mundos crossover móviles.' }
    ],
    srwsc: [
      { name: 'Kei Minami', role: 'Comandante Original 3D', summary: 'Dirige escuadrones en tiempo real 3D a proporción realista en PlayStation 2.' },
      { name: 'Amuro Ray & Koji Kabuto', role: 'Escuadrones Real-Scale', summary: 'Combates en tiempo real con proporciones fieles entre Gundam, Mazinger y Macross.' }
    ],
    srwgakuen: [
      { name: 'Touya Sakuragi', role: 'Estudiante Táctico', summary: 'Protagonista del spin-off escolar de cartas tácticas en Nintendo DS.' },
      { name: 'Sakuya & Rogues', role: 'Club de Combate Simulado', summary: 'Duelos de estrategia por turnos usando cartas de mechas clásicos y OG.' }
    ]
  };

  Object.keys(EXTRA_KEY_CHARS).forEach(function (gid) {
    if (!NS.LORE_DB.keyCharacters[gid]) NS.LORE_DB.keyCharacters[gid] = EXTRA_KEY_CHARS[gid];
  });

  // 2. EXPANSIÓN WEAPON_HOTSPOTS (DE 10 A 30+ MECHAS ICÓNICOS)
  NS.WEAPON_HOTSPOTS = NS.WEAPON_HOTSPOTS || {};
  var EXTRA_HOTSPOTS = {
    'srx': [
      { id: 'zo-sword', weaponMatch: 'Z-O Sword', partName: 'Z-O Sword (Espada Telekinética)', x: 22, y: 52, zoom: 2.2, zone: 'Mano Derecha', engineering: 'Hoja de energía generada con aleación Zol Orichalconium que amplifica la telequinesis de Ryusei.' },
      { id: 'htb-cannon', weaponMatch: 'HTB Cannon', partName: 'Hyper Tronium Buster Cannon', x: 50, y: 36, zoom: 2.0, zone: 'Núcleo Torácico / R-GUN', engineering: 'Arma definitiva de combinación: transforma al R-GUN Powered en un cañón colosal disparado por el SRX.' },
      { id: 'gaun-genocider', weaponMatch: 'Gaun Genocider', partName: 'Gaun Genocider (Visor Óptico)', x: 50, y: 15, zoom: 2.3, zone: 'Cabeza / Visor', engineering: 'Haz de alta energía disparado directamente desde las lentes frontales del SRX.' }
    ],
    'dygenguar': [
      { id: 'zankantou', weaponMatch: 'Zankantou', partName: 'Type-3 Zankantou (Colossal Blade)', x: 20, y: 45, zoom: 2.2, zone: 'Espada Colosal', engineering: 'Espada metálica gigante que cambia de forma en combate para ejecutar el Unyou no Tachi y el Tatsumaki Zankantou.' },
      { id: 'general-blaster', weaponMatch: 'General Blaster', partName: 'General Blaster (Visor)', x: 50, y: 16, zoom: 2.3, zone: 'Cabeza', engineering: 'Único ataque a distancia de Dygenguar, integrado en la frente para no comprometer su enfoque de espadachín.' },
      { id: 'dynamic-knuckle', weaponMatch: 'Dynamic Knuckle', partName: 'Dynamic Knuckle (Puño Cohete)', x: 78, y: 52, zoom: 2.2, zone: 'Antebrazo', engineering: 'Puño propulsado de impacto directo en homenaje a los Super Robots clásicos de Go Nagai.' }
    ],
    'granzon': [
      { id: 'worm-smasher', weaponMatch: 'Worm Smasher', partName: 'Worm Smasher (Espacio-Tiempo)', x: 26, y: 44, zoom: 2.1, zone: 'Brazos / Campo Gravitatorio', engineering: 'Abre micro-agujeros de gusano alrededor del enemigo para aplastarlo desde múltiples dimensiones.' },
      { id: 'black-hole', weaponMatch: 'Black Hole Cluster', partName: 'Black Hole Cluster', x: 50, y: 34, zoom: 2.2, zone: 'Reactor de Antimateria', engineering: 'Singularidad artificial lanzada desde el pecho que aniquila cualquier blindaje conocido.' }
    ],
    'ryukooh': [
      { id: 'dragon-king-blade', weaponMatch: 'Dragon King', partName: 'Dragon King\'s Blade (RyuOh Haja Ken)', x: 22, y: 48, zoom: 2.2, zone: 'Espada Choukijin', engineering: 'Espada espiritual invocada por RyuOhKi capaz de invocar relámpagos y llamas místicas.' },
      { id: 'mountain-pressure', weaponMatch: 'Mountain', partName: 'Talismanes Choukijin', x: 50, y: 28, zoom: 2.1, zone: 'Pecho / Hombreras', engineering: 'Sellos místicos ancestrales que permiten a RyuKoOh manipular los elementos naturales.' }
    ],
    'alteisen-riese': [
      { id: 'revolving-bunker', weaponMatch: 'Revolving Bunker', partName: 'Revolving Bunker (Estaca Pesada)', x: 20, y: 48, zoom: 2.3, zone: 'Brazo Derecho', engineering: 'Versión ampliada del Revolving Stake con calibre colosal capaz de atravesar acorazados.' },
      { id: 'avalanche-claymore', weaponMatch: 'Avalanche Claymore', partName: 'Avalanche Claymore', x: 68, y: 26, zoom: 2.2, zone: 'Hombreras Reforzadas', engineering: 'Doble carga de rodamientos de tungsteno de saturación masiva a quemarropa.' }
    ],
    'rein-weissritter': [
      { id: 'howling-launcher', weaponMatch: 'Howling Launcher', partName: 'Howling Launcher (Fusión Einst)', x: 78, y: 46, zoom: 2.2, zone: 'Brazo Derecho', engineering: 'Evolución orgánica del Oxtongue Launcher capaz de disparar haces concentrados de energía Einst.' },
      { id: 'einst-wings', weaponMatch: 'Rampage Ghost', partName: 'Alas Biomórficas Einst', x: 50, y: 24, zoom: 2.0, zone: 'Propulsores Dorsales', engineering: 'Otorgan movilidad superior y regeneración automática en combate.' }
    ],
    'nu-gundam': [
      { id: 'fin-funnel', weaponMatch: 'Fin Funnel', partName: 'Fin Funnels (6 Unidades)', x: 76, y: 28, zoom: 2.2, zone: 'Mochila Dorsal Izquierda', engineering: 'Armas remotas controladas por Psycommu Newtype capaces de rodear al enemigo o proyectar una barrera de haces.' },
      { id: 'beam-rifle-nu', weaponMatch: 'Beam Rifle', partName: 'RX-93 Beam Rifle & Hyper Bazooka', x: 24, y: 50, zoom: 2.1, zone: 'Brazo Derecho', engineering: 'Rifle de alta potencia con modo ráfaga y disparo concentrado calibrado para Amuro Ray.' }
    ],
    'hi-nu-gundam': [
      { id: 'hi-fin-funnel', weaponMatch: 'Fin Funnel', partName: 'Fin Funnels Recargables (Ala Simétrica)', x: 75, y: 24, zoom: 2.2, zone: 'Estabilizadores Dorsales', engineering: 'Disposición en alas que permite recargar energía directamente desde el reactor del Hi-Nu.' },
      { id: 'hyper-mega-bazooka', weaponMatch: 'Hyper Mega', partName: 'Hyper Mega Bazooka Launcher', x: 28, y: 48, zoom: 2.0, zone: 'Armamento Pesado', engineering: 'Cañón de largo alcance alimentado por la nave Ra Cailum.' }
    ],
    'mazinger-z': [
      { id: 'breast-fire', weaponMatch: 'Breast Fire', partName: 'Breast Fire (Placas Torácicas)', x: 50, y: 32, zoom: 2.3, zone: 'Pecho', engineering: 'Descarga térmica de energía fotónica a 30,000 grados capaz de fundir monstruos mecánicos.' },
      { id: 'rocket-punch', weaponMatch: 'Rocket Punch', partName: 'Rocket Punch (Puños Cohete)', x: 22, y: 50, zoom: 2.2, zone: 'Antebrazos', engineering: 'El ataque más icónico de la historia del anime mecha.' }
    ],
    'mazinkaiser': [
      { id: 'fire-blaster', weaponMatch: 'Fire Blaster', partName: 'Fire Blaster (Emblema Z)', x: 50, y: 32, zoom: 2.3, zone: 'Pecho', engineering: 'Versión amplificada del Breast Fire impulsada por el reactor fotónico supremo de Mazinkaiser.' },
      { id: 'kaiser-blade', weaponMatch: 'Kaiser Blade', partName: 'Final Kaiser Blade', x: 24, y: 48, zoom: 2.2, zone: 'Espada Torácica', engineering: 'Espada gigantesca emergida del emblema del pecho para rematar dioses y demonios.' }
    ],
    'shin-getter-1': [
      { id: 'stoner-sunshine', weaponMatch: 'Stoner Sunshine', partName: 'Stoner Sunshine (Energía Getter)', x: 50, y: 36, zoom: 2.2, zone: 'Reactor Getter / Manos', engineering: 'Esfera solar de radiación Getter pura lanzada a máxima potencia por Ryoma Nagare.' },
      { id: 'getter-tomahawk', weaponMatch: 'Tomahawk', partName: 'Getter Tomahawk & Battle Wings', x: 22, y: 45, zoom: 2.1, zone: 'Brazos / Alas', engineering: 'Hacha colosal combinada con alas de combate supersónico.' }
    ],
    'gaogaigar': [
      { id: 'hell-and-heaven', weaponMatch: 'Hell and Heaven', partName: 'Hell and Heaven (G-Stone)', x: 50, y: 38, zoom: 2.2, zone: 'Brazos Combinados', engineering: 'Fusión de energía ofensiva (mano derecha) y defensiva (mano izquierda) para arrancar núcleos enemigos.' },
      { id: 'goldion-hammer', weaponMatch: 'Goldion Hammer', partName: 'Goldion Hammer', x: 20, y: 46, zoom: 2.1, zone: 'Brazo Derecho', engineering: 'Martillo de gravedad que convierte la materia enemiga en luz pura ("¡Hikari ni nare!").' }
    ],
    'eva-01': [
      { id: 'prog-knife', weaponMatch: 'Progressive', partName: 'Progressive Knife & AT Field', x: 24, y: 50, zoom: 2.2, zone: 'Hombro / Mano', engineering: 'Cuchillo de alta frecuencia guardado en el pilón del hombro, respaldado por el Campo AT absoluto.' },
      { id: 'berserk-core', weaponMatch: 'Berserk', partName: 'Núcleo S² / Modo Berserk', x: 50, y: 34, zoom: 2.3, zone: 'Torso Central', engineering: 'Despertar incontrolable de la Unidad-01 que desgarra campos enemigos sin energía externa.' }
    ],
    'wing-zero': [
      { id: 'twin-buster', weaponMatch: 'Twin Buster', partName: 'Twin Buster Rifle (Rolling MAP)', x: 25, y: 48, zoom: 2.2, zone: 'Rifles Gemelos', engineering: 'Cañón capaz de destruir una colonia espacial entera de un solo disparo sincronizado.' },
      { id: 'zero-system', weaponMatch: 'ZERO', partName: 'ZERO System & Alas de Plumas', x: 50, y: 24, zoom: 2.1, zone: 'Cabina / Alas', engineering: 'Interfaz predictiva de combate que proyecta todos los futuros posibles en la mente del piloto.' }
    ],
    'strike-freedom': [
      { id: 'super-dragoon', weaponMatch: 'DRAGOON', partName: '8 Super DRAGOON & Full Burst', x: 74, y: 26, zoom: 2.2, zone: 'Alas Doradas', engineering: 'Descarga simultánea de todos los cañones de haz y unidades DRAGOON con precisión quirúrgica.' },
      { id: 'callidus', weaponMatch: 'Callidus', partName: 'Callidus Multi-Phase Beam Cannon', x: 50, y: 38, zoom: 2.2, zone: 'Abdomen', engineering: 'Cañón de haz de alta potencia integrado en el torso dorado.' }
    ],
    'god-gundam': [
      { id: 'god-finger', weaponMatch: 'God Finger', partName: 'Bakunetsu God Finger', x: 22, y: 48, zoom: 2.3, zone: 'Guantelete Derecho', engineering: 'Concentra energía ardiente en la mano derecha de Domon Kasshu para pulverizar el núcleo rival.' },
      { id: 'energy-multiplier', weaponMatch: 'Sekiha', partName: 'Hyper Mode & Sekiha Tenkyoken', x: 50, y: 30, zoom: 2.1, zone: 'Pecho / Aro Solar', engineering: 'Despliegue del anillo dorado dorsal y energía del Rey de Corazones.' }
    ],
    'unicorn-gundam': [
      { id: 'ntd-psycho', weaponMatch: 'NT-D', partName: 'Full Psycho-Frame (Modo Destroy)', x: 50, y: 32, zoom: 2.2, zone: 'Armadura Completa', engineering: 'La armadura se separa revelando el Psycho-Frame brillante que secuestra armas remotas enemigas.' },
      { id: 'beam-magnum', weaponMatch: 'Beam Magnum', partName: 'Beam Magnum (5 Cartuchos)', x: 24, y: 50, zoom: 2.2, zone: 'Brazo Derecho', engineering: 'Cada disparo consume un E-Pack completo con potencia equivalente a un cañón de acorazado.' }
    ],
    'gurren-lagann': [
      { id: 'giga-drill', weaponMatch: 'Giga Drill', partName: 'Giga Drill Break (Energía Espiral)', x: 22, y: 46, zoom: 2.2, zone: 'Taladro Colosal', engineering: 'Materializa un taladro más grande que el propio mecha impulsado por la voluntad infinita de Simon.' },
      { id: 'sunglasses', weaponMatch: 'Boomerang', partName: 'Gurren Boomerang (Gafas Torácicas)', x: 50, y: 34, zoom: 2.2, zone: 'Pecho', engineering: 'Gafas icónicas de Kamina usadas como búmeran cortante.' }
    ],
    'lancelot': [
      { id: 'mvs-swords', weaponMatch: 'MVS', partName: 'Maser Vibration Swords & Energy Wings', x: 74, y: 26, zoom: 2.2, zone: 'Alas de Energía / Espadas', engineering: 'Alas luminosas de alta velocidad combinadas con espadas de vibración molecular.' },
      { id: 'varis', weaponMatch: 'VARIS', partName: 'Super VARIS Rifle', x: 24, y: 48, zoom: 2.2, zone: 'Brazo Derecho', engineering: 'Rifle de munición variable con modo hadron de penetración masiva.' }
    ],
    'gunbuster': [
      { id: 'inazuma-kick', weaponMatch: 'Inazuma', partName: 'Super Inazuma Kick', x: 50, y: 74, zoom: 2.2, zone: 'Piernas / Propulsores', engineering: 'Patada descendente a velocidad relativista envuelta en relámpagos.' },
      { id: 'buster-beam', weaponMatch: 'Buster Beam', partName: 'Buster Beam & Homing Laser', x: 50, y: 18, zoom: 2.2, zone: 'Frente / Manos', engineering: 'Haz de energía degenerada disparado desde la frente de Gunbuster.' }
    ],
    'daitarn-3': [
      { id: 'sun-attack', weaponMatch: 'Sun Attack', partName: 'Sun Attack (Energía Solar)', x: 50, y: 16, zoom: 2.3, zone: 'Emblema Frontal', engineering: 'Esfera solar concentrada que derrite el blindaje enemigo antes de la patada Daitarn Crash.' }
    ],
    'combattler-v': [
      { id: 'chodenji-spin', weaponMatch: 'Chodenji', partName: 'Chodenji Yo-Yo & Chodenji Spin', x: 50, y: 42, zoom: 2.1, zone: 'Cintura / Brazos', engineering: 'Ataque electromagnético rotativo definitivo ejecutado por los 5 pilotos.' }
    ]
  };

  Object.keys(EXTRA_HOTSPOTS).forEach(function (k) {
    if (!NS.WEAPON_HOTSPOTS[k]) NS.WEAPON_HOTSPOTS[k] = EXTRA_HOTSPOTS[k];
  });

  // 3. MODO ACE PILOT: TRIVIA OFICIAL + RECOMENDADOR "¿POR CUÁL SRW EMPIEZO?"
  NS.ACE_QUIZ_DB = {
    meta: {
      title: 'Academia Ace Pilot — Trivia SRW & Asistente "¿Por Cuál Empiezo?"',
      subtitle: 'Pon a prueba tu rango de piloto veterano con 12 preguntas de historia, música, secretos y mechas, o deja que el curador te recomiende tu primer Super Robot Wars perfecto.'
    },
    questions: [
      {
        q: '¿Qué famoso Super Robot nació PRIMERO dentro de un videojuego de Super Robot Wars (F Final, 1998) antes de tener su propio anime OVA?',
        options: ['Mazinkaiser', 'Shin Getter-1', 'Genesic GaoGaiGar', 'Dygenguar'],
        answer: 0,
        explain: '¡Correcto! Mazinkaiser fue diseñado junto a Go Nagai como mejora secreta de Mazinger Z en SRW F Final (1998) y su éxito generó la famosa serie de OVAs de 2001.'
      },
      {
        q: '¿Qué significa el legendario fenómeno "Trombe! Override" en la saga SRW Original Generation?',
        options: [
          'Un truco para duplicar dinero en OG1',
          'Que el tema musical de Elzam/Ratsel sobreescribe incluso la música del jefe final',
          'La transformación oculta de Alteisen',
          'Un ataque combinado secreto de Masaki y Shu'
        ],
        answer: 1,
        explain: 'Exacto: en el código de SRW OG, "Trombe!" tiene prioridad absoluta sobre la música de jefes finales, convirtiéndose en el meme más querido del fandom.'
      },
      {
        q: '¿En qué orden cronológico correcto deben verse las 3 producciones de anime de SRW Original Generation?',
        options: [
          'The Animation (2005) → Divine Wars → The Inspector',
          'Divine Wars → The Inspector → The Animation (2005)',
          'The Inspector → Divine Wars → The Animation',
          'Son 3 universos independientes sin relación'
        ],
        answer: 1,
        explain: 'Aunque The Animation se estrenó primero en 2005, narra el Incidente Bartoll que ocurre DESPUÉS de OG2 / The Inspector.'
      },
      {
        q: '¿Quién dirigió el aclamado anime SRW OG: The Inspector (2010–2011) devolviendo la animación 100% 2D a la saga?',
        options: ['Yoshiyuki Tomino', 'Hideaki Anno', 'Masami Obari', 'Shoji Kawamori'],
        answer: 2,
        explain: 'Masami Obari dirigió The Inspector y dejó escenas legendarias en 2D como el debut de Dygenguar (Ep. 15) y RyuKoOh (Ep. 19).'
      },
      {
        q: '¿Qué tres franquicias formaron el reparto fundacional del primer Super Robot Wars en Game Boy (1991)?',
        options: [
          'Gundam, Mazinger Z y Getter Robo',
          'Evangelion, Gundam y Macross',
          'Cybuster, Alteisen y SRX',
          'Voltes V, Combattler V y Daimos'
        ],
        answer: 0,
        explain: 'La Santa Trinidad de 1991 en Game Boy fue Mobile Suit Gundam, Mazinger Z y Getter Robo (¡todavía sin pilotos humanos!).'
      },
      {
        q: '¿Qué trío de máquinas se combina mediante "Variable Formation" para formar al SRX?',
        options: [
          'Alteisen, Weissritter y Wildschwein',
          'R-1, R-2 Powered y R-3 Powered',
          'Grungust Type-1, Type-2 y Type-3',
          'Huckebein 008L, Mk-II y Mk-III'
        ],
        answer: 1,
        explain: 'Ryusei (R-1), Raidiese (R-2 Powered) y Aya (R-3 Powered) se combinan en el SRX, y junto al R-GUN Powered disparan el HTB Cannon.'
      },
      {
        q: '¿Cuál fue el PRIMER tema de JAM Project para un videojuego de Super Robot Wars?',
        options: ['SKILL (Alpha 2)', 'GONG (Alpha 3)', 'Hagane no Messiah (Alpha Gaiden, 2001)', 'MAXON (The Inspector)'],
        answer: 2,
        explain: '"Hagane no Messiah" en SRW Alpha Gaiden (PS1, 2001) inauguró la histórica alianza entre JAM Project y Super Robot Wars.'
      },
      {
        q: '¿Cómo se llama el reino subterráneo donde fueron forjados el Cybuster y los Elemental Lords?',
        options: ['Isla Aidoneus', 'La Gias', 'White Star', 'Earth Cradle'],
        answer: 1,
        explain: 'La Gias es el mundo subterráneo de Masou Kishin, hogar de Masaki Andoh, Shu Shirakawa y los cuatro Señores Elementales.'
      },
      {
        q: '¿Qué diseñador mecánico creó al legendario Huckebein y al Proyecto SRX?',
        options: ['Hajime Katoki', 'Kazue Saito', 'Kunio Okawara', 'Yutaka Izubuchi'],
        answer: 0,
        explain: 'Hajime Katoki (Ver.Ka) diseñó la línea Huckebein y el Proyecto SRX, mientras que Kazue Saito diseñó a Alteisen, Weissritter, Cybuster y Granzon.'
      },
      {
        q: '¿Cuál fue el primer Super Robot Wars principal en llegar oficialmente a Occidente en Steam?',
        options: ['SRW V', 'SRW T', 'SRW 30 (2021)', 'SRW OG: Moon Dwellers'],
        answer: 2,
        explain: 'Super Robot Wars 30 (2021) rompió la barrera histórica llegando oficialmente a Steam en Occidente (V y X llegaron antes solo en Asia).'
      },
      {
        q: '¿En qué videojuego debutaron por primera vez Kyosuke Nanbu, Excellen Browning y el Alteisen?',
        options: ['SRW OG1 (GBA)', 'SRW Compact 2 (WonderSwan)', 'SRW Alpha (PS1)', 'SRW 4 (SNES)'],
        answer: 1,
        explain: 'Kyosuke, Excellen y los Einst nacieron en la trilogía SRW Compact 2 (WonderSwan, 2000), remasterizada luego en SRW Impact (PS2).'
      },
      {
        q: '¿Qué Spirit Command clásico multiplica el daño de tu próximo ataque por x2.0 en casi toda la saga?',
        options: ['Valor (Hot Blood / Nekketsu)', 'Focus (Shuchu)', 'Flash (Hirameki)', 'Mercy (Tekagen)'],
        answer: 0,
        explain: 'Valor (Nekketsu) otorga x2.0 de daño (y Soul / Tamashii x2.2–x2.5). La base de todo derribo de jefe en un solo turno.'
      }
    ],
    recommender: [
      { id: 'rec-modern', label: 'Quiero empezar HOY en PC / Switch / PS4 en inglés oficial', gameId: 'srw30', altId: 'srwv', reason: 'SRW 30 (Steam/Switch/PS4) y SRW V son accesibles, espectaculares en HD, 100% en inglés oficial y sin necesidad de saber historia previa.' },
      { id: 'rec-og', label: 'Quiero historia 100% original (sin ver 20 animes antes)', gameId: 'ogs', altId: 'og1', reason: 'SRW Original Generations (PS2, con parche inglés 100%) o SRW OG1 (GBA, inglés oficial) son la mejor puerta de entrada al universo Banpresto OG.' },
      { id: 'rec-retro', label: 'Amo los clásicos portátiles pixel art (GBA / DS / PSP)', gameId: 'srwj', altId: 'srww', reason: 'SRW J (GBA) y SRW W (DS) tienen parches completos al inglés, animaciones pixel-art increíbles y rosters inolvidables.' },
      { id: 'rec-hardcore', label: 'Soy veterano y busco un reto táctico exigente', gameId: 'srwap', altId: 'srwag', reason: 'SRW A Portable (PSP) y SRW Alpha Gaiden (PS1) son famosos por su dificultad estratégica, recursos medidos y parches completos al inglés.' },
      { id: 'rec-latest', label: 'Quiero lo más reciente de la saga (Gundam Witch from Mercury / Macross Delta)', gameId: 'srwy', altId: 'srw30', reason: 'Super Robot Wars Y (2025) estrena Gundam Aerial, Macross Delta, Dynazenon y Getter Arc con localización oficial global.' }
    ]
  };
})(window);
