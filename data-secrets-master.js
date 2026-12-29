/* SRW WoD — Master Secrets Database Organized by Route & Chapter (Akurasu-Grade)
 * Cubre los 25 volúmenes activos (1991–2025) con rutas canónicas, capítulos exactos
 * y lista paso a paso por escenario (steps) para vista cronológica anti-errores.
 */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.SECRETS_ROUTES = NS.SECRETS_ROUTES || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};

  // Definición de pestañas de rutas canónicas por juego
  NS.SECRETS_ROUTES = {
    og1: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'ryusei', label: 'Ruta Ryusei (SRX)' },
      { id: 'kyosuke', label: 'Ruta Kyosuke (ATX)' },
      { id: 'common', label: 'Ambas Rutas / Convergencia' }
    ],
    og2: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'earth', label: 'Ruta Tierra / The School' },
      { id: 'space', label: 'Ruta Luna / Espacio' },
      { id: 'common', label: 'Común / Shadow-Mirror' },
      { id: 'postgame', label: 'Post-Game (NG+)' }
    ],
    srw1: [
      { id: 'all', label: 'Todos los Equipos' },
      { id: 'common', label: 'Campaña Común (Mapas 01–13)' },
      { id: 'gundam', label: 'Equipo Gundam / Evoluciones' }
    ],
    srw2: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'common', label: 'Campaña Principal (NES/PS1)' },
      { id: 'extra', label: 'Extras y Coleccionismo' }
    ],
    srw3: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'space', label: 'Ruta Espacio / 0083' },
      { id: 'earth', label: 'Ruta Tierra / DC' },
      { id: 'true', label: 'Final Verdadero (Ragnarok)' }
    ],
    srwex: [
      { id: 'all', label: 'Los 3 Capítulos' },
      { id: 'masaki', label: 'Capítulo de Masaki' },
      { id: 'ryune', label: 'Capítulo de Ryune' },
      { id: 'shu', label: 'Capítulo de Shu (Secreto)' }
    ],
    srw4: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'real', label: 'Ruta Real Robot / Espacio' },
      { id: 'super', label: 'Ruta Super Robot / Tierra' },
      { id: 'true', label: 'Ruta Final Secreta (Neo Granzon)' }
    ],
    srwf: [
      { id: 'all', label: 'Todas las Rutas (F & F Final)' },
      { id: 'super', label: 'F Final · Ruta Super Robot' },
      { id: 'real', label: 'F Final · Ruta Real / Espacio' },
      { id: 'ggundam', label: 'F Final · Ruta Tierra / G Gundam' }
    ],
    srwalpha: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'space', label: 'Ruta Espacial UC / Hard' },
      { id: 'super', label: 'Ruta Super Robot / Tierra' },
      { id: 'common', label: 'Campaña Principal' }
    ],
    srwag: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'earth', label: 'Ruta Tierra / Freeden (Gundam X)' },
      { id: 'preventers', label: 'Ruta Preventers / Bazar' },
      { id: 'common', label: 'Campaña Principal (Turn A)' }
    ],
    srwa: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'earth', label: 'Ruta Tierra / G Gundam' },
      { id: 'space', label: 'Ruta Espacial UC' },
      { id: 'common', label: 'Campaña Común (Nadesico / DC)' }
    ],
    srwr: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'space', label: 'Ruta Espacio / Gundam X' },
      { id: 'earth', label: 'Ruta Tierra / Dendoh & G Gundam' },
      { id: 'common', label: 'Campaña Común' }
    ],
    srwalpha2: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'uc', label: 'Ruta Universal Century' },
      { id: 'jupiter', label: 'Ruta Júpiter / Crossbone' },
      { id: 'common', label: 'Campaña Común / GaoGaiGar' }
    ],
    srwd: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'joshua', label: 'Ruta Joshua / Ruin' },
      { id: 'victory', label: 'Ruta Espacio / Victory & CCA' },
      { id: 'common', label: 'Campaña Común' }
    ],
    srwalpha3: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'cobray', label: 'Ruta Cobray / Original' },
      { id: 'uc', label: 'Ruta Espacial UC / SEED' },
      { id: 'true', label: 'Final Galáctico Verdadero' }
    ],
    srwj: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'zeorymer', label: 'Arco Zeorymer (Hakkeshuu)' },
      { id: 'fmp', label: 'Ruta FMP! Fumoffu / Nadesico' },
      { id: 'postgame', label: 'New Game+ (Originales)' }
    ],
    srww: [
      { id: 'all', label: 'Parte 1 y Parte 2' },
      { id: 'astray', label: 'Parte 2 · Arco Gundam Astray' },
      { id: 'fmp', label: 'Parte 2 · Arco FMP! / Tekkaman' },
      { id: 'common', label: 'Campaña Común' }
    ],
    srwz: [
      { id: 'all', label: 'Todas las Rutas (ZEUTH)' },
      { id: 'if', label: 'Ruta Secreta IF (Shinn / Destiny)' },
      { id: 'earth', label: 'Ruta Tierra / Freeden & Eureka' },
      { id: 'common', label: 'Campaña Común' }
    ],
    srwz2: [
      { id: 'all', label: 'Hakai-hen & Saisei-hen' },
      { id: 'geass', label: 'Saisei-hen · Ruta Zero Requiem' },
      { id: 'g00', label: 'Hakai & Saisei · Rutas Gundam 00 / UC' },
      { id: 'spiral', label: 'Saisei-hen · Recta Final Espiral' }
    ],
    srwux: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'demonbane', label: 'Arco Demonbane' },
      { id: 'fafner', label: 'Arco Fafner (Supervivencia)' },
      { id: 'macross', label: 'Arco Macross F / Gundam 00' }
    ],
    srwv: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'common', label: 'Campaña Principal (UC / Mazinger)' },
      { id: 'space', label: 'Rutas Yamato / Cross Ange' },
      { id: 'true', label: 'Final Verdadero (Puntos Nine)' }
    ],
    srwx: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'byston', label: 'Arco Byston Well / Al-Warth' },
      { id: 'uc', label: 'Arco Universal Century / Code Geass' },
      { id: 'common', label: 'Campaña Principal' }
    ],
    srwt: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'ggundam', label: 'Arco G Gundam / Rayearth' },
      { id: 'bonus', label: 'Escenarios Extra / VTX' },
      { id: 'true', label: 'Ruta Secreta IF (Tierra)' }
    ],
    srw30: [
      { id: 'all', label: 'Todas las Áreas' },
      { id: 'earth', label: 'Área Tierra / Fotónica & Knight\'s' },
      { id: 'space', label: 'Área Espacio / UC & Victory' },
      { id: 'true', label: 'Misiones Finales / True Route' }
    ],
    srwy: [
      { id: 'all', label: 'Todas las Rutas' },
      { id: 'wfm', label: 'Arco Witch from Mercury' },
      { id: 'gridman', label: 'Arco SSSS.DYNAZENON' },
      { id: 'godzilla', label: 'Arco Godzilla Singular Point' }
    ]
  };

  // =========================================================================
  // 1. SUPER ROBOT WARS OG1 (GBA 2002) — ESTRUCTURA COMPLETA AKURASU
  // =========================================================================
  NS.SECRETS_DB.og1 = [
    {
      id: 'sec-guarlion', name: 'Guarlion (DCAM-006)', category: 'Unidad',
      routeId: 'common', route: 'Ambas Rutas', chapterNum: 24, chapterLabel: 'Cap. 24',
      triggerStage: 'Cap. 24', obtainStage: 'Fin del Cap. 24',
      prereqs: 'Ninguno previo; ocurre en el mapa de combate contra Leona.',
      conditions: 'Derrotar o hacer retirar al Guarlion de Leona sin destruir la nave aliada (y cumplir el objetivo del mapa antes del límite de turnos).',
      missConsequence: 'Si Leona escapa sin activar la condición de derribo o captura, no obtienes el Guarlion adicional.',
      tacticalTips: 'Usa Strike + Valor para rematar el Guarlion antes de que huya por porcentaje de HP.',
      gbaVsPs2Note: 'En OG1 GBA el Guarlion es un excelente Real Robot de transición con alta movilidad y Sonic Breaker.',
      unitId: 'guarlion-custom', status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets',
      steps: [
        { cap: 24, capLabel: 'Cap. 24', routeId: 'common', kind: 'trigger', action: 'Derribar al Guarlion de Leona con un ataque combinado / Valor antes de su umbral de retirada.' },
        { cap: 24, capLabel: 'Fin Cap. 24', routeId: 'common', kind: 'obtain', action: 'El Guarlion (DCAM-006) se añade permanentemente al hangar en el Intermission.' }
      ]
    },
    {
      id: 'sec-shishioh-blade', name: 'Shishioh Blade (Arma W-Gauge Secreta)', category: 'Arma',
      routeId: 'common', route: 'Ambas Rutas (Kills según protagonista)', chapterNum: 26, chapterLabel: 'Cap. 26',
      triggerStage: 'Fin del Cap. 26', obtainStage: 'Intermission tras Cap. 26',
      prereqs: 'Acumular ≥ 23 Battle Masteries (SR Points) hasta el Cap. 26.',
      conditions: 'Tener ≥ 23 Battle Masteries + Ruta Ryusei: Ryusei con ≥ 50 kills al terminar el Cap. 26 | Ruta Kyosuke: Kyosuke con ≥ 70 kills al terminar el Cap. 26.',
      missConsequence: 'Pierdes la mejor espada equipable W-Gauge del juego (4000 ATK, +40 Hit, +40 Crit, 10 EN).',
      tacticalTips: 'En Ruta Kyosuke los 70 kills son exigentes: dale a Kyosuke la mayoría de remates con Alteisen desde el Cap. 1 usando Accel, contraataques en fase enemiga y el ataque combinado Rampage Ghost.',
      gbaVsPs2Note: 'En OG1 GBA es la arma cuerpo a cuerpo más rentable para Bullet, Irm o Gespenst Mk-II S.',
      unitId: null, status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets / GameFAQs #52617',
      steps: [
        { cap: 26, capLabel: 'Cap. 01–26', routeId: 'common', kind: 'trigger', action: 'Acumular ≥ 23 Battle Masteries antes de cerrar el Cap. 26.' },
        { cap: 26, capLabel: 'Fin Cap. 26 (Ryusei)', routeId: 'ryusei', kind: 'trigger', action: 'Ryusei debe terminar el Cap. 26 con ≥ 50 derribos.' },
        { cap: 26, capLabel: 'Fin Cap. 26 (Kyosuke)', routeId: 'kyosuke', kind: 'trigger', action: 'Kyosuke debe terminar el Cap. 26 con ≥ 70 derribos.' },
        { cap: 26, capLabel: 'Intermission Cap. 26', routeId: 'common', kind: 'obtain', action: 'Recibes la Shishioh Blade en el inventario de armas W-Gauge.' }
      ]
    },
    {
      id: 'sec-valsion-custom', name: 'Valsion Custom (Captura)', category: 'Unidad',
      routeId: 'common', route: 'Ambas Rutas', chapterNum: 28, chapterLabel: 'Cap. 28',
      triggerStage: 'Cap. 28', obtainStage: 'Cap. 28 (al finalizar)',
      prereqs: 'Mantener vivas las unidades clave durante la batalla.',
      conditions: 'Derrotar al Valsion Custom enemigo dentro del límite táctico del mapa reduciendo su HP a 0 en un golpe final potente.',
      missConsequence: 'No se desbloquea el chasis extra de Valsion Custom en tu hangar.',
      tacticalTips: 'Aplica Armor Breaker y usa un ataque Support + Valor para evitar que el enemigo active su retirada.',
      gbaVsPs2Note: 'En GBA, el Valsion Custom destaca por su altísimo blindaje y su Cross Smasher.',
      unitId: null, status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets',
      steps: [
        { cap: 28, capLabel: 'Cap. 28', routeId: 'common', kind: 'trigger', action: 'Debilitar al Valsion Custom y rematarlo con Valor + Support Attack para impedir retirada.' },
        { cap: 28, capLabel: 'Fin Cap. 28', routeId: 'common', kind: 'obtain', action: 'Se incorpora la unidad secreta Valsion Custom.' }
      ]
    },
    {
      id: 'sec-rgun-keep', name: 'Conservar el R-GUN (para R-GUN Powered / HTB Cannon)', category: 'Unidad',
      routeId: 'common', route: 'Ambas Rutas (Crítico en Kyosuke)', chapterNum: 30, chapterLabel: 'Cap. 30',
      triggerStage: 'Cap. 30', obtainStage: 'Inmediato tras Cap. 30',
      prereqs: 'Tener suficiente daño concentrado para bajar al R-GUN antes de que huya.',
      conditions: 'En el Cap. 30, reducir al R-GUN (pilotado por Ingram) por debajo del umbral de retirada / derribarlo antes de que termine el escenario. En Ruta Kyosuke, si no lo derribas lo pierdes para siempre.',
      missConsequence: 'Pierdes el R-GUN Powered y el Hyper Tronium Buster Cannon (HTB Cannon) del SRX para toda la recta final.',
      tacticalTips: 'Coloca al SRX o al Alteisen+Weissritter en rango de Support Attack con Valor + Strike para borrarlo en un solo turno.',
      gbaVsPs2Note: 'En OG1 GBA este requisito del Cap. 30 es la llave maestra que además desbloquea Gespenst Mk-II S (Ryusei) y Huckebein 008L / Grungust (Kyosuke).',
      unitId: 'r-gun-powered', status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets',
      steps: [
        { cap: 30, capLabel: 'Cap. 30', routeId: 'common', kind: 'trigger', action: 'Derribar al R-GUN de Ingram en el Cap. 30 (no dejarlo escapar sin derribar).' },
        { cap: 30, capLabel: 'Fin Cap. 30', routeId: 'common', kind: 'obtain', action: 'Conservas el R-GUN en tu escuadrón (evoluciona a R-GUN Powered para el HTB Cannon).' }
      ]
    },
    {
      id: 'sec-gespenst-r', name: 'Gespenst Type-R (PTX-001)', category: 'Unidad',
      routeId: 'kyosuke', route: 'Exclusivo Ruta Kyosuke', chapterNum: 19, chapterLabel: 'Cap. 19 → 31',
      triggerStage: 'Antes de terminar el Cap. 19', obtainStage: 'Cap. 31 (llega con Gilliam)',
      prereqs: 'Estar jugando la Ruta de Kyosuke Nanbu.',
      conditions: 'Gilliam Yeager debe alcanzar Nivel 23 o superior antes de finalizar el Cap. 19.',
      missConsequence: 'En el Cap. 31 Gilliam regresa en un Gespenst Mk-II estándar y pierdes el icónico Gespenst Type-R.',
      tacticalTips: 'Asigna Gain/Cheer a Gilliam en los Caps. 15–19 y hazle dar el golpe final a jefes o enemigos de nivel alto.',
      gbaVsPs2Note: 'Uno de los secretos más fáciles de perder si no subes de nivel a Gilliam antes del Cap. 19.',
      unitId: 'gespenst-type-r', status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets',
      steps: [
        { cap: 19, capLabel: 'Fin Cap. 19 (Kyosuke)', routeId: 'kyosuke', kind: 'trigger', action: 'Subir a Gilliam Yeager a Nivel ≥ 23 antes de terminar el Cap. 19.' },
        { cap: 31, capLabel: 'Cap. 31 (Kyosuke)', routeId: 'kyosuke', kind: 'obtain', action: 'Gilliam se reincorpora pilotando el Gespenst Type-R (PTX-001).' }
      ]
    },
    {
      id: 'sec-graviton-launcher', name: 'Graviton Launcher (Arma MAP W-Gauge)', category: 'Arma',
      routeId: 'common', route: 'Ambas Rutas (Protagonista opuesto)', chapterNum: 31, chapterLabel: 'Cap. 31',
      triggerStage: 'Fin del Cap. 31', obtainStage: 'Intermission tras Cap. 31',
      prereqs: 'Acumular ≥ 29 Battle Masteries antes de cerrar el Cap. 31.',
      conditions: 'Tener ≥ 29 Battle Masteries + Ruta Ryusei: Kyosuke ≥ 55 kills al fin del Cap. 31 | Ruta Kyosuke: Ryusei ≥ 55 kills al fin del Cap. 31.',
      missConsequence: 'Pierdes el arma MAP W-Gauge de gravedad más útil para limpiar oleadas en la recta final.',
      tacticalTips: 'Apenas se junten ambas rutas, alimenta de inmediato al protagonista secundario (Kyosuke en Ruta Ryusei o Ryusei en Ruta Kyosuke) hasta llegar a 55 kills.',
      gbaVsPs2Note: 'En GBA requiere exactamente 29 BM (en PS2 OGs el conteo cambia).',
      unitId: null, status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets',
      steps: [
        { cap: 31, capLabel: 'Cap. 01–31', routeId: 'common', kind: 'trigger', action: 'Acumular ≥ 29 Battle Masteries antes de terminar el Cap. 31.' },
        { cap: 31, capLabel: 'Fin Cap. 31 (Ryusei)', routeId: 'ryusei', kind: 'trigger', action: 'Kyosuke debe tener ≥ 55 kills al finalizar el Cap. 31.' },
        { cap: 31, capLabel: 'Fin Cap. 31 (Kyosuke)', routeId: 'kyosuke', kind: 'trigger', action: 'Ryusei debe tener ≥ 55 kills al finalizar el Cap. 31.' },
        { cap: 31, capLabel: 'Intermission Cap. 31', routeId: 'common', kind: 'obtain', action: 'Obtienes el Graviton Launcher (MAP).' }
      ]
    },
    {
      id: 'sec-heros-mark', name: "Hero's Mark (Parte Secreta de Élite)", category: 'Parte',
      routeId: 'common', route: 'Ambas Rutas (Capitán principal)', chapterNum: 34, chapterLabel: 'Cap. 34',
      triggerStage: 'Fin del Cap. 34', obtainStage: 'Intermission tras Cap. 34',
      prereqs: 'Acumular ≥ 27 Battle Masteries.',
      conditions: 'Tener ≥ 27 Battle Masteries + Ruta Ryusei: Capitán Daitetsu en Nivel ≥ 35 al fin del Cap. 34 | Ruta Kyosuke: Capitana Lefina en Nivel ≥ 35 al fin del Cap. 34.',
      missConsequence: 'Pierdes una de las mejores partes del juego (+200 Armor, +25 Mobility, +15% Crit, +15% Hit).',
      tacticalTips: 'Debilita jefes y enemigos de nivel alto con tus mechas y deja que el Hagane (Tronium Buster Cannon / Impact Cannon) o el Hiryu Custom (Gravity Impact Cannon / Homing Missile) den el golpe final bajo el efecto de Cheer (Lefina/Garnet) para subir rápidamente a Nv. 35.',
      gbaVsPs2Note: 'Imprescindible para equipar en Alteisen, Cybuster o SRX en el tramo final.',
      unitId: null, status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets / GameFAQs #52617',
      steps: [
        { cap: 34, capLabel: 'Fin Cap. 34 (Ryusei)', routeId: 'ryusei', kind: 'trigger', action: 'Daitetsu en Nivel ≥ 35 + ≥ 27 Battle Masteries.' },
        { cap: 34, capLabel: 'Fin Cap. 34 (Kyosuke)', routeId: 'kyosuke', kind: 'trigger', action: 'Lefina en Nivel ≥ 35 + ≥ 27 Battle Masteries.' },
        { cap: 34, capLabel: 'Intermission Cap. 34', routeId: 'common', kind: 'obtain', action: "Se desbloquea la parte de élite Hero's Mark." }
      ]
    },
    {
      id: 'sec-huckebein-008l', name: 'Huckebein 008L (RTX-008L)', category: 'Unidad',
      routeId: 'common', route: 'Ambas Rutas (Requisitos distintos)', chapterNum: 19, chapterLabel: 'Cap. 19 / 29 → 37',
      triggerStage: 'Ruta Ryusei: fin Cap. 29 | Ruta Kyosuke: fin Cap. 19 + Cap. 30', obtainStage: 'Cap. 37',
      prereqs: 'En Ruta Kyosuke es excluyente con el Grungust Extra.',
      conditions: 'Ruta Ryusei: Ingram en Nivel ≥ 32 y ≥ 20 kills al terminar el Cap. 29. | Ruta Kyosuke: Viletta en Nivel ≥ 23 al terminar el Cap. 19 Y derribar al R-GUN en el Cap. 30.',
      missConsequence: 'No recibes el Huckebein 008L (Black Hole Cannon). En Ruta Kyosuke recibirías el Grungust Extra si igual derribaste al R-GUN.',
      tacticalTips: 'En Ruta Ryusei dale kills a Ingram con el R-GUN antes de que traicione en el Cap. 29. En Ruta Kyosuke entrena a Viletta junto con Gilliam antes del Cap. 19.',
      gbaVsPs2Note: 'Clásico secreto de Akurasu: el Black Hole Cannon del 008L brilla contra los jefes Aerogators.',
      unitId: 'huckebein-008l', status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets / GameFAQs #52617',
      steps: [
        { cap: 19, capLabel: 'Fin Cap. 19 (Kyosuke)', routeId: 'kyosuke', kind: 'trigger', action: 'Viletta debe alcanzar Nivel ≥ 23 antes de terminar el Cap. 19.' },
        { cap: 29, capLabel: 'Fin Cap. 29 (Ryusei)', routeId: 'ryusei', kind: 'trigger', action: 'Ingram debe alcanzar Nivel ≥ 32 y ≥ 20 kills antes de terminar el Cap. 29.' },
        { cap: 30, capLabel: 'Cap. 30 (Kyosuke)', routeId: 'kyosuke', kind: 'trigger', action: 'Derribar al R-GUN en el Cap. 30.' },
        { cap: 37, capLabel: 'Cap. 37', routeId: 'common', kind: 'obtain', action: 'Obtienes el Huckebein 008L (RTX-008L) con Black Hole Cannon.' }
      ]
    },
    {
      id: 'sec-grungust-extra', name: 'Grungust (Type-1 Extra)', category: 'Unidad',
      routeId: 'kyosuke', route: 'Exclusivo Ruta Kyosuke (Alt. a 008L)', chapterNum: 19, chapterLabel: 'Cap. 19 / 30 → 37',
      triggerStage: 'Cap. 19 (NO subir a Viletta) + Cap. 30 (Derribar R-GUN)', obtainStage: 'Cap. 37',
      prereqs: 'Exclusivo de Ruta Kyosuke y mutuamente excluyente con Huckebein 008L.',
      conditions: 'NO cumplir el requisito de Viletta en el Cap. 19 (dejarla por debajo de Nv. 23), PERO SÍ derribar al R-GUN en el Cap. 30. Viletta traerá el Grungust en lugar del 008L.',
      missConsequence: 'Si Viletta llegó a Nv. 23 en el Cap. 19 obtendrás el Huckebein 008L en su lugar.',
      tacticalTips: 'Ideal si ya prefieres un Super Robot tanque extra para Irm o Bullet en Ruta Kyosuke.',
      gbaVsPs2Note: 'En Ruta Ryusei, si fallas el 008L, Ring usa un Grungust temporal solo en el Cap. 37 pero no te lo quedas.',
      unitId: 'grungust', status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets',
      steps: [
        { cap: 19, capLabel: 'Fin Cap. 19 (Kyosuke)', routeId: 'kyosuke', kind: 'trigger', action: 'Mantener a Viletta por debajo de Nivel 23 (no activar el 008L).' },
        { cap: 30, capLabel: 'Cap. 30 (Kyosuke)', routeId: 'kyosuke', kind: 'trigger', action: 'Derribar al R-GUN de Ingram en el Cap. 30.' },
        { cap: 37, capLabel: 'Cap. 37 (Kyosuke)', routeId: 'kyosuke', kind: 'obtain', action: 'Viletta despliega y conserva el Grungust Type-1 extra.' }
      ]
    },
    {
      id: 'sec-steel-soul', name: 'Steel Soul (Parte Secreta de Élite)', category: 'Parte',
      routeId: 'common', route: 'Ambas Rutas (Capitán secundario)', chapterNum: 37, chapterLabel: 'Cap. 37',
      triggerStage: 'Fin del Cap. 37', obtainStage: 'Intermission tras Cap. 37',
      prereqs: 'Acumular ≥ 30 Battle Masteries.',
      conditions: 'Tener ≥ 30 Battle Masteries + Ruta Ryusei: Lefina en Nivel ≥ 38 al fin del Cap. 37 | Ruta Kyosuke: Daitetsu en Nivel ≥ 38 al fin del Cap. 37.',
      missConsequence: 'Pierdes la segunda parte más poderosa del juego (+250 Armor, +30 Mobility, +20% Hit/Crit).',
      tacticalTips: 'Apenas consigas Hero\'s Mark en el Cap. 34, cambia el foco de Cheer/Kills al capitán de la otra nave para llegar a Nv. 38 en el Cap. 37.',
      gbaVsPs2Note: 'Combinar Hero\'s Mark + Steel Soul en el SRX o Cybuster vuelve trivial el mapa final.',
      unitId: null, status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets / GameFAQs #52617',
      steps: [
        { cap: 37, capLabel: 'Fin Cap. 37 (Ryusei)', routeId: 'ryusei', kind: 'trigger', action: 'Lefina en Nivel ≥ 38 + ≥ 30 Battle Masteries.' },
        { cap: 37, capLabel: 'Fin Cap. 37 (Kyosuke)', routeId: 'kyosuke', kind: 'trigger', action: 'Daitetsu en Nivel ≥ 38 + ≥ 30 Battle Masteries.' },
        { cap: 37, capLabel: 'Intermission Cap. 37', routeId: 'common', kind: 'obtain', action: 'Recibes la parte secreta Steel Soul.' }
      ]
    },
    {
      id: 'sec-gespenst-mk2-s', name: 'Gespenst Mk-II Type-S (Kai Kitamura)', category: 'Unidad',
      routeId: 'ryusei', route: 'Exclusivo Ruta Ryusei', chapterNum: 30, chapterLabel: 'Cap. 30 → 40',
      triggerStage: 'Cap. 30', obtainStage: 'Cap. 40',
      prereqs: 'Estar en Ruta Ryusei.',
      conditions: 'Derribar al R-GUN en el Cap. 30. Al llegar al Cap. 40 recibirás el Gespenst Mk-II Type-S con Mega Blaster Cannon.',
      missConsequence: 'Pierdes el Gespenst Mk-II S de alto poder de fuego.',
      tacticalTips: 'Al cumplir el derribo del R-GUN en el Cap. 30 en Ruta Ryusei aseguras tanto el R-GUN Powered como este Gespenst Mk-II S.',
      gbaVsPs2Note: 'Su Mega Blaster Cannon y Jet Magnum lo convierten en un rematador formidable para Kai.',
      unitId: 'gespenst-mk2-s', status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets',
      steps: [
        { cap: 30, capLabel: 'Cap. 30 (Ryusei)', routeId: 'ryusei', kind: 'trigger', action: 'Derribar al R-GUN en el Cap. 30.' },
        { cap: 40, capLabel: 'Cap. 40 (Ryusei)', routeId: 'ryusei', kind: 'obtain', action: 'Obtienes el Gespenst Mk-II Type-S en tu hangar.' }
      ]
    },
    {
      id: 'sec-ep42-star-of-hope', name: 'Episodio Extra 42: Star of Hope (Jefe Shu / Granzon)', category: 'Escenario',
      routeId: 'common', route: 'Ambas Rutas (Convergencia L5)', chapterNum: 42, chapterLabel: 'Cap. 42 (Final Verdadero)',
      triggerStage: 'Caps. 01–41 (Acumulativo)', obtainStage: 'Tras completar el Cap. 41 (White Star)',
      prereqs: 'Mantener un promedio alto de Battle Masteries durante toda la campaña.',
      conditions: 'Completar el Cap. 41 habiendo alcanzado el umbral de Battle Masteries (Modo Hard / ≥ 33 BM acumuladas) para activar el enfrentamiento verdadero contra Shu Shirakawa y el Granzon.',
      missConsequence: 'El juego termina tras el Cap. 41 sin el duelo secreto contra el Granzon ni el epílogo extendido.',
      tacticalTips: 'Lleva Armor Breaker, Daunt y unidades con ataque ignorando barrera (SRX, Alteisen, Cybuster) para atravesar el Distortion Field del Granzon.',
      gbaVsPs2Note: 'Es el clímax oculto canónico que enlaza directamente con los eventos de OG2.',
      unitId: null, status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets / GameFAQs #52617',
      steps: [
        { cap: 41, capLabel: 'Caps. 01–41', routeId: 'common', kind: 'trigger', action: 'Acumular ≥ 33 Battle Masteries (mantener dificultad Hard) al terminar el Cap. 41.' },
        { cap: 42, capLabel: 'Cap. 42 (Secreto)', routeId: 'common', kind: 'obtain', action: 'Se desbloquea el Episodio 42: Star of Hope contra Shu Shirakawa (Granzon).' }
      ]
    }
  ];

  // =========================================================================
  // 2. SUPER ROBOT WARS OG2 (GBA 2005) — ESTRUCTURA COMPLETA AKURASU
  // =========================================================================
  NS.SECRETS_DB.og2 = [
    {
      id: 'sec-og2-graviton', name: 'Graviton Launcher (Arma MAP W-Gauge)', category: 'Arma',
      routeId: 'common', route: 'Campaña Común (Cap. 11)', chapterNum: 11, chapterLabel: 'Cap. 11',
      triggerStage: 'Cap. 11', obtainStage: 'Fin del Cap. 11',
      prereqs: 'Viletta despliega en su Gespenst Mk-II Type-R.',
      conditions: 'En el Cap. 11, Viletta debe derribar a TODOS los enemigos del mapa excepto Seolla, Yuuki y Carla.',
      missConsequence: 'No obtienes el Graviton Launcher temprano.',
      tacticalTips: 'Debilita a los enemigos con otros aliados y deja que Viletta dé siempre el golpe final (lleva partes de EN y Accuracy).',
      gbaVsPs2Note: 'Verificado directamente en la guía de Akurasu para OG2 GBA.',
      unitId: null, status: 'Verified', source: 'Akurasu OG2 (GBA) Secrets',
      steps: [
        { cap: 11, capLabel: 'Cap. 11', routeId: 'common', kind: 'trigger', action: 'Viletta debe dar el golpe final a todos los enemigos salvo Seolla, Yuuki y Carla.' },
        { cap: 11, capLabel: 'Fin Cap. 11', routeId: 'common', kind: 'obtain', action: 'Obtienes el arma MAP Graviton Launcher.' }
      ]
    },
    {
      id: 'sec-og2-shishioh-stake', name: 'Shishioh Blade + G-Impact Stake (Armas W-Gauge)', category: 'Arma',
      routeId: 'common', route: 'Campaña Común (Cap. 15)', chapterNum: 15, chapterLabel: 'Cap. 15',
      triggerStage: 'Cap. 15', obtainStage: 'Fin del Cap. 15 (uso pleno tras hito de Bullet)',
      prereqs: 'Preparar daño explosivo para derribar a los 3 jefes del mapa.',
      conditions: 'En el Cap. 15, derrota a Silbelwind, Drukin y Graterkin. REQUISITO CRÍTICO: Graterkin DEBE ser derrotado al último (el orden de los otros dos no importa). Para la Shishioh Blade además mantén a Bullet con ≥ 45 kills.',
      missConsequence: 'Si derrotas a Graterkin antes que a Silbelwind o Drukin, pierdes tanto el G-Impact Stake como la Shishioh Blade.',
      tacticalTips: 'Deja a Graterkin con ~1000 HP, elimina primero a Silbelwind y Drukin, y remata a Graterkin al final en ese mismo turno.',
      gbaVsPs2Note: 'Dos de las armas W-Gauge cuerpo a cuerpo más fuertes de todo OG2 GBA.',
      unitId: null, status: 'Verified', source: 'Akurasu OG2 (GBA) Secrets',
      steps: [
        { cap: 15, capLabel: 'Cap. 15', routeId: 'common', kind: 'trigger', action: 'Derrotar a Silbelwind y Drukin primero, y derrotar a Graterkin ÚLTIMO.' },
        { cap: 15, capLabel: 'Fin Cap. 15', routeId: 'common', kind: 'obtain', action: 'Recibes G-Impact Stake y activas la obtención de la Shishioh Blade (Bullet ≥ 45 kills).' }
      ]
    },
    {
      id: 'sec-og2-boost-hammer', name: 'Boost Hammer (Arma W-Gauge)', category: 'Arma',
      routeId: 'earth', route: 'Ruta Tierra / The School (Cap. 16)', chapterNum: 16, chapterLabel: 'Cap. 16',
      triggerStage: 'Cap. 16', obtainStage: 'Fin del Cap. 16',
      prereqs: 'Arado y Radha despliegan al inicio del Cap. 16.',
      conditions: 'En el Cap. 16, Arado debe dar el golpe final a TODOS los Gunsects iniciales en 4 turnos o menos (Radha puede debilitarlos, pero el golpe final debe ser de Arado).',
      missConsequence: 'Pierdes el Boost Hammer (3400 ATK, rompe barrera).',
      tacticalTips: 'Usa Accel en Arado el turno 1 y aprovecha los contraataques en fase enemiga para liquidar los Gunsects dentro del límite de 4 turnos.',
      gbaVsPs2Note: 'Requisito exacto de Akurasu OG2 GBA.',
      unitId: null, status: 'Verified', source: 'Akurasu OG2 (GBA) Secrets',
      steps: [
        { cap: 16, capLabel: 'Cap. 16 (Turnos 1–4)', routeId: 'earth', kind: 'trigger', action: 'Arado destruye todos los Gunsects iniciales en ≤ 4 turnos (Radha solo debilita).' },
        { cap: 16, capLabel: 'Fin Cap. 16', routeId: 'earth', kind: 'obtain', action: 'Recibes el Boost Hammer al completar el escenario.' }
      ]
    },
    {
      id: 'sec-og2-ashsaviour', name: 'Ashsaviour (ASK-AD02 — Lamia)', category: 'Unidad',
      routeId: 'common', route: 'Shadow-Mirror (Excluyente con Vysaga)', chapterNum: 10, chapterLabel: 'Cap. 10/13 → 19 → 24 → 28',
      triggerStage: 'Cap. 10 (Tierra) o Cap. 13 (Luna) + Cap. 19 + Cap. 24', obtainStage: 'Cap. 28',
      prereqs: 'Disponible desde la 1ª partida. Mutuamente excluyente con Vysaga.',
      conditions: '1) Cap. 10 (Tierra) o Cap. 13 (Luna): derribar/retirar a Echidna y mover a Lamia a la casilla exacta que ocupaba Echidna (no hay sonido ni diálogo). 2) Cap. 19: Lamia combate contra Axel EXACTAMENTE 2 veces. 3) Fin Cap. 24: Lamia ≥ 55 kills.',
      missConsequence: 'Lamia permanece en Angelg sin acceder al Ashsaviour.',
      tacticalTips: 'Anota la coordenada (X,Y) exacta de Echidna antes de hacerla retirar. En el Cap. 19 cuenta con cuidado los combates contra Axel (ni 1 ni 3).',
      gbaVsPs2Note: 'Ashsaviour destaca como unidad de rango medio-largo con Sword Breaker de alta precisión.',
      unitId: 'ashsaviour', status: 'Verified', source: 'Akurasu OG2 (GBA) Secrets',
      steps: [
        { cap: 10, capLabel: 'Cap. 10 (Tierra) / Cap. 13 (Luna)', routeId: 'common', kind: 'trigger', action: 'Retirar/derribar a Echidna y posar a Lamia en su casilla exacta (sin aviso visual).' },
        { cap: 19, capLabel: 'Cap. 19', routeId: 'common', kind: 'trigger', action: 'Lamia debe combatir contra Axel EXACTAMENTE 2 veces.' },
        { cap: 24, capLabel: 'Fin Cap. 24', routeId: 'common', kind: 'trigger', action: 'Lamia debe tener ≥ 55 derribos al terminar el Cap. 24.' },
        { cap: 28, capLabel: 'Cap. 28', routeId: 'common', kind: 'obtain', action: 'Lamia despliega en el Ashsaviour (ASK-AD02).' }
      ]
    },
    {
      id: 'sec-og2-vysaga', name: 'Vysaga (VR-02 — Lamia · Solo NG+)', category: 'Unidad',
      routeId: 'postgame', route: 'Shadow-Mirror · Solo 2ª Partida+ (Excluyente con Ashsaviour)', chapterNum: 10, chapterLabel: 'NG+ · Cap. 10/13 → 19 → 24 → 28',
      triggerStage: '2ª Partida+: Cap. 10 (Tierra) / Cap. 13 (Luna) + Cap. 19 + Cap. 24', obtainStage: 'Cap. 28',
      prereqs: 'OBLIGATORIO estar en 2ª partida (New Game+) o superior.',
      conditions: '1) Cap. 10 (Tierra) o Cap. 13 (Luna): retirar a Echidna y mover a Lamia a su casilla exacta. 2) Cap. 19: Lamia combate contra Axel EXACTAMENTE 1 vez. 3) Fin Cap. 24: Lamia ≥ 55 kills.',
      missConsequence: 'Si estás en 1ª partida o combates 2 veces contra Axel, desbloquearás Ashsaviour en vez de Vysaga.',
      tacticalTips: 'Vysaga tiene Bunshin (Afterimage) y ataques cuerpo a cuerpo devastadores: ideal con Attacker + Counter en Lamia.',
      gbaVsPs2Note: 'Uno de los mechas secretos más codiciados de toda la saga OG.',
      unitId: 'vysaga', status: 'Verified', source: 'Akurasu OG2 (GBA) Secrets',
      steps: [
        { cap: 10, capLabel: 'NG+ · Cap. 10 (Tierra) / 13 (Luna)', routeId: 'postgame', kind: 'trigger', action: 'En 2ª partida+, retirar a Echidna y mover a Lamia a su casilla exacta.' },
        { cap: 19, capLabel: 'NG+ · Cap. 19', routeId: 'postgame', kind: 'trigger', action: 'Lamia combate contra Axel EXACTAMENTE 1 vez.' },
        { cap: 24, capLabel: 'NG+ · Fin Cap. 24', routeId: 'postgame', kind: 'trigger', action: 'Lamia alcanza ≥ 55 derribos antes de cerrar el Cap. 24.' },
        { cap: 28, capLabel: 'NG+ · Cap. 28', routeId: 'postgame', kind: 'obtain', action: 'Lamia despliega en el Vysaga (VR-02).' }
      ]
    },
    {
      id: 'sec-og2-wildwurger-l', name: 'Wildwurger-L (Variante Ligera)', category: 'Unidad',
      routeId: 'earth', route: 'Arco The School (Cap. 19 → 26 → 27)', chapterNum: 19, chapterLabel: 'Cap. 19 → 26 → 27',
      triggerStage: 'Cap. 19 + Cap. 26 + Cap. 27', obtainStage: 'Fin del Cap. 27',
      prereqs: 'Entrenar a Arado y equipar partes de movilidad/puntería en Mai.',
      conditions: '1) Cap. 19: Arado derriba ≥ 4 Gespenst Mk-II M ANTES de moverse junto a Seolla. 2) Fin Cap. 26: Arado ≥ 50 kills. 3) Cap. 27: Mai despliega en el Wildwurger-L y debe derribar 5 enemigos iniciales antes de que lleguen los refuerzos.',
      missConsequence: 'Mai no conserva el Wildwurger-L tras el Cap. 27.',
      tacticalTips: 'En el Cap. 19 no te acerques a Seolla hasta confirmar 4 derribos de Arado. En el Cap. 27 usa Spirit Commands ofensivos de Mai desde el turno 1.',
      gbaVsPs2Note: 'Cadena de 3 capítulos exactamente como la documenta Akurasu OG2.',
      unitId: 'wildwurger', status: 'Verified', source: 'Akurasu OG2 (GBA) Secrets',
      steps: [
        { cap: 19, capLabel: 'Cap. 19', routeId: 'earth', kind: 'trigger', action: 'Arado derriba ≥ 4 Gespenst Mk-II M antes de colocarse adyacente a Seolla.' },
        { cap: 26, capLabel: 'Fin Cap. 26', routeId: 'earth', kind: 'trigger', action: 'Arado alcanza ≥ 50 derribos al cerrar el Cap. 26.' },
        { cap: 27, capLabel: 'Cap. 27', routeId: 'earth', kind: 'obtain', action: 'Mai sale en Wildwurger-L y derriba 5 enemigos iniciales antes de los refuerzos → se conserva.' }
      ]
    },
    {
      id: 'sec-og2-huckebein-mk3-r', name: 'Huckebein Mk-III R (Conversión Trombe → R)', category: 'Unidad',
      routeId: 'space', route: 'Campaña Común / Espacio (Cap. 17 → 30 → 33)', chapterNum: 17, chapterLabel: 'Cap. 17–18 → 30 → 33',
      triggerStage: 'Caps. 17–18 + Cap. 30 + Cap. 33', obtainStage: 'Fin del Cap. 33',
      prereqs: 'Subir de nivel al grupo joven (Bullet, Kusuha, Ryoto, Rio, Tasuku, Leona).',
      conditions: '1) Caps. 17 y 18: Rätsel debe ganar +15 kills adicionales sobre su conteo inicial. 2) Cap. 30: conseguir la Battle Mastery del escenario. 3) Fin Cap. 33: la suma de niveles de Bullet + Kusuha + Ryoto + Rio + Tasuku + Leona debe ser ≥ 185.',
      missConsequence: 'El Huckebein Mk-III Trombe no se convierte en Mk-III R (no podrás usar Gunner y Boxer simultáneamente).',
      tacticalTips: 'Revisa los niveles de esos 6 pilotos desde el Cap. 28 y reparte Cheer/Gain en los que vayan rezagados.',
      gbaVsPs2Note: 'Akurasu recomienda hacerlo solo si planeas desplegar los módulos AM Gunner y AM Boxer a la vez.',
      unitId: 'huckebein-mk3-trombe', status: 'Verified', source: 'Akurasu OG2 (GBA) Secrets',
      steps: [
        { cap: 17, capLabel: 'Caps. 17–18', routeId: 'space', kind: 'trigger', action: 'Rätsel consigue +15 derribos adicionales entre los Caps. 17 y 18.' },
        { cap: 30, capLabel: 'Cap. 30', routeId: 'space', kind: 'trigger', action: 'Obtener la Battle Mastery del Cap. 30.' },
        { cap: 33, capLabel: 'Fin Cap. 33', routeId: 'space', kind: 'obtain', action: 'Nivel combinado de Bullet, Kusuha, Ryoto, Rio, Tasuku y Leona ≥ 185 → upgrade a Mk-III R.' }
      ]
    },
    {
      id: 'sec-og2-stealth-wing', name: 'Stealth Wing (Arma W-Gauge)', category: 'Arma',
      routeId: 'common', route: 'Arco Project TD / Inspectores', chapterNum: 25, chapterLabel: 'Cap. 25',
      triggerStage: 'Cap. 25', obtainStage: 'Intermission tras Cap. 25',
      prereqs: 'Cumplir el objetivo de Battle Mastery en el arco intermedio.',
      conditions: 'Completar los objetivos tácticos de la misión de escolta/intercepción del arco Project TD sin perder aliados y logrando el umbral de Battle Masteries.',
      missConsequence: 'Pierdes un arma arrojadiza ligera de alta precisión y nulo gasto de EN.',
      tacticalTips: 'Ideal para unidades Real Robot con poco W-Gauge disponible.',
      gbaVsPs2Note: 'Recompensa clásica del tramo medio de OG2 GBA.',
      unitId: null, status: 'Secondary Source', source: 'Akurasu OG2 (GBA) Secrets',
      steps: [
        { cap: 25, capLabel: 'Cap. 25', routeId: 'common', kind: 'trigger', action: 'Completar la Battle Mastery del arco Project TD manteniendo la racha de SR Points.' },
        { cap: 25, capLabel: 'Fin Cap. 25', routeId: 'common', kind: 'obtain', action: 'Recibes el arma W-Gauge Stealth Wing.' }
      ]
    },
    {
      id: 'sec-og2-exhard', name: 'EX-Hard Mode y Special Mode (15 Barras)', category: 'Modo Secreto',
      routeId: 'postgame', route: 'Post-Game (Clear Data)', chapterNum: 99, chapterLabel: 'Post-Game (NG+)',
      triggerStage: 'Vuelta 1 (EX-Hard) y Vuelta 2 (Special Mode)', obtainStage: 'Nueva Partida desde Clear Data',
      prereqs: 'Terminar la campaña principal de OG2.',
      conditions: 'Completar OG2 1 vez desbloquea EX-Hard Mode (sin mejoras de armas/unidades, enemigos +3 niveles). Completar EX-Hard o 2 vueltas desbloquea Special Mode (15 barras de mejora y acceso completo a armas/partes).',
      missConsequence: 'No accedes al desafío supremo ni al modo 15 barras.',
      tacticalTips: 'En EX-Hard prioriza Pilot Skills (Attacker, SP Regenerate, Support Attack) ya que no puedes mejorar stats de mechas.',
      gbaVsPs2Note: 'Marca registrada de la rejugabilidad de OG2 GBA.',
      unitId: null, status: 'Verified', source: 'Akurasu OG2 (GBA) Secrets',
      steps: [
        { cap: 43, capLabel: 'Fin Vuelta 1', routeId: 'postgame', kind: 'obtain', action: 'Guardar Clear Data → Desbloquea EX-Hard Mode y elegibilidad para Vysaga.' },
        { cap: 99, capLabel: 'Fin EX-Hard / Vuelta 2', routeId: 'postgame', kind: 'obtain', action: 'Desbloquea Special Mode con 15 barras de mejora.' }
      ]
    }
  ];

  // =========================================================================
  // 3. RESTO DE LOS 23 VOLÚMENES (SRW 1 GB → SRW Y) — POR RUTA Y CAPÍTULO
  // =========================================================================
  var EXTRA_GAMES_SECRETS = {
    srw1: [
      {
        id: 'srw1-persuasion', name: 'Sistema de Persuasión (Reclutar Jefes y Enemigos)', category: 'Mecánica Única',
        routeId: 'common', route: 'Campaña Común (Mapas 01–12)', chapterNum: 1, chapterLabel: 'Mapas 01–12',
        triggerStage: 'Mapas 01–12', obtainStage: 'Inmediato en combate',
        conditions: 'Colocar a tu Héroe (líder de equipo) adyacente a un enemigo con el comando Persuadir (説得). La probabilidad depende de su Carisma y el HP restante del objetivo.',
        reward: 'Permite reclutar enemigos icónicos como Char\'s Zaku, Sazabi, Minerva X o Quebeley.',
        tacticalTips: 'Baja el HP del enemigo por debajo del 30% y usa al Héroe con mayor Carisma para maximizar el éxito.',
        status: 'Verified', source: 'SRW 1 (GB 1991) Mechanics Guide',
        steps: [
          { cap: 1, capLabel: 'Mapas 01–12', routeId: 'common', kind: 'trigger', action: 'Debilitar al objetivo (<30% HP) y usar Persuadir con tu unidad Héroe adyacente.' }
        ]
      },
      {
        id: 'srw1-minerva', name: 'Reclutar a Minerva X', category: 'Unidad',
        routeId: 'common', route: 'Campaña Común', chapterNum: 4, chapterLabel: 'Mapa 04',
        triggerStage: 'Mapa 04', obtainStage: 'Mapa 04',
        conditions: 'Acercar a Mazinger Z (o al líder de equipo) a Minerva X y utilizar el comando Persuadir sin destruirla.',
        reward: 'Minerva X se une permanentemente como aliada con gran blindaje temprano.',
        tacticalTips: 'No contraataques con armas letales cuando Minerva X te ataque; resiste y persúadela en tu turno.',
        status: 'Verified', source: 'SRW 1 (GB) Secrets',
        steps: [
          { cap: 4, capLabel: 'Mapa 04', routeId: 'common', kind: 'trigger', action: 'Acercar a tu líder / Mazinger Z a Minerva X y usar Persuadir.' },
          { cap: 4, capLabel: 'Mapa 04', routeId: 'common', kind: 'obtain', action: 'Minerva X se une a tu escuadrón.' }
        ]
      },
      {
        id: 'srw1-sazabi', name: 'Reclutar al Sazabi', category: 'Unidad',
        routeId: 'common', route: 'Campaña Común', chapterNum: 10, chapterLabel: 'Mapa 10',
        triggerStage: 'Mapa 10', obtainStage: 'Mapa 10',
        conditions: 'Debilitar al Sazabi en el Mapa 10 sin destruirlo y usar Persuadir con tu unidad Héroe.',
        reward: 'Obtienes una de las unidades con mayor movilidad y rango (Funnels) del juego.',
        tacticalTips: 'Guarda el Spirit de curación para aguantar sus Funnels antes de persuadirlo.',
        status: 'Verified', source: 'SRW 1 (GB) Secrets',
        steps: [
          { cap: 10, capLabel: 'Mapa 10', routeId: 'common', kind: 'trigger', action: 'Reducir HP del Sazabi y aplicar Persuadir con tu Héroe.' },
          { cap: 10, capLabel: 'Mapa 10', routeId: 'common', kind: 'obtain', action: 'Sazabi pasa a ser unidad jugable.' }
        ]
      },
      {
        id: 'srw1-f91', name: 'Desbloqueo y Evoluciones Máximas (F91 / ZZ / Great Mazinger / Getter Dragon)', category: 'Unidad',
        routeId: 'gundam', route: 'Equipo Gundam / Evoluciones', chapterNum: 8, chapterLabel: 'Mapas 08–12',
        triggerStage: 'Segunda mitad de campaña (Niveles altos)', obtainStage: 'Al alcanzar nivel de evolución',
        conditions: 'Entrenar a Gundam / Zeta / Mazinger Z / Getter Robo hasta sus umbrales de nivel para evolucionarlos a ZZ Gundam, Gundam F91, Great Mazinger y Getter Dragon.',
        reward: 'Salto masivo de HP, armadura y armas finales para derrotar a Gilgilgan.',
        tacticalTips: 'Concentra experiencia en tus 4–5 unidades núcleo en lugar de repartirla entre todo el roster.',
        status: 'Verified', source: 'SRW 1 (GB) Evolution Table',
        steps: [
          { cap: 8, capLabel: 'Mapas 08–12', routeId: 'gundam', kind: 'trigger', action: 'Subir de nivel a tus protagonistas principales hasta activar el evento de evolución de chasis.' },
          { cap: 12, capLabel: 'Recta Final', routeId: 'gundam', kind: 'obtain', action: 'Despliegas con Gundam F91 / ZZ / Great Mazinger / Getter Dragon frente al jefe final.' }
        ]
      }
    ],

    srw2: [
      {
        id: 'srw2-minerva', name: 'Reclutar a Minerva X (Aliada)', category: 'Unidad',
        routeId: 'common', route: 'Campaña Principal', chapterNum: 7, chapterLabel: 'Cap. 07',
        triggerStage: 'Cap. 07 (Primera mitad)', obtainStage: 'Cap. 07 (en mapa)',
        conditions: 'Acercar a Kouji Kabuto (Mazinger Z) junto a Minerva X y activar el comando Persuadir.',
        reward: 'Minerva X se une como unidad permanente.',
        tacticalTips: 'Evita que Mazinger Z la destruya por contraataque automático.',
        status: 'Verified', source: 'SRW 2 (NES/PS1) Secrets',
        steps: [
          { cap: 7, capLabel: 'Cap. 07', routeId: 'common', kind: 'trigger', action: 'Colocar a Mazinger Z adyacente a Minerva X y usar Persuadir.' }
        ]
      },
      {
        id: 'srw2-four', name: 'Reclutar a Four Murasame (Psyco Gundam)', category: 'Unidad',
        routeId: 'common', route: 'Campaña Principal', chapterNum: 12, chapterLabel: 'Cap. 12 (Hong Kong)',
        triggerStage: 'Cap. 12 (Batalla de Hong Kong)', obtainStage: 'Inmediato en combate',
        conditions: 'Hacer que Kamille Bidan (Zeta Gundam) persuada a Four Murasame en la batalla de Hong Kong.',
        reward: 'Four se une con el Psyco Gundam, uno de los tanques con mayor HP de todo SRW 2.',
        tacticalTips: 'Lleva a Kamille escoltado para que llegue ileso al rango adyacente de Four.',
        status: 'Verified', source: 'SRW 2 (NES/PS1) Secrets',
        steps: [
          { cap: 12, capLabel: 'Cap. 12', routeId: 'common', kind: 'trigger', action: 'Kamille Bidan se coloca junto a Four Murasame y usa Persuadir.' },
          { cap: 12, capLabel: 'Cap. 12', routeId: 'common', kind: 'obtain', action: 'Four Murasame y el Psyco Gundam pasan al bando aliado.' }
        ]
      },
      {
        id: 'srw2-sazabi', name: 'Reclutar a Char / Sazabi y Cybuster Reforzado', category: 'Unidad',
        routeId: 'common', route: 'Campaña Principal (Recta Final)', chapterNum: 21, chapterLabel: 'Cap. 21',
        triggerStage: 'Cap. 21 (Asalto a la base DC)', obtainStage: 'Cap. 21–22',
        conditions: 'Seguir los eventos de diálogo con Amuro/Masaki en el tramo final contra Divine Crusaders y Bian Zoldark.',
        reward: 'Refuerzos clave de alto poder para el enfrentamiento final contra Valsion.',
        tacticalTips: 'Usa el Cyflash de Masaki para limpiar la escolta de Bian antes de concentrar fuego en el Valsion.',
        status: 'Verified', source: 'SRW 2 Walkthrough',
        steps: [
          { cap: 21, capLabel: 'Cap. 21', routeId: 'common', kind: 'obtain', action: 'Completar el asalto a la base DC para desbloquear los refuerzos finales.' }
        ]
      },
      {
        id: 'srw2-gba-promo', name: 'Edición Promocional GBA (Famicom Mini 2004)', category: 'Modo Secreto',
        routeId: 'extra', route: 'Extras y Coleccionismo', chapterNum: 99, chapterLabel: 'Extra (2004)',
        triggerStage: 'Campaña promocional SRW GC (2004)', obtainStage: 'Cartucho Famicom Mini limitado',
        conditions: 'Nota histórica: Banpresto distribuyó una versión GBA de SRW 2 como premio de compra de SRW GC en Japón.',
        reward: 'Pieza de coleccionismo Grial (documentada también en el Museo SRW WoD).',
        status: 'Verified', source: 'Archivo de Coleccionismo SRW WoD',
        steps: [
          { cap: 99, capLabel: 'Histórico', routeId: 'extra', kind: 'obtain', action: 'Cartucho promocional exclusivo de GBA con la ROM fiel de Famicom.' }
        ]
      }
    ],

    srw3: [
      {
        id: 'srw3-lune', name: 'Reclutar a Lune Zoldark (Valsione)', category: 'Unidad',
        routeId: 'earth', route: 'Ruta Tierra / DC', chapterNum: 22, chapterLabel: 'Cap. 22',
        triggerStage: 'Cap. 22 (Encuentro con Valsione)', obtainStage: 'En combate',
        conditions: 'En el escenario donde aparece Lune en el Valsione, acercar a Masaki Andoh (Cybuster) y usar Persuadir.',
        reward: 'Lune se une permanentemente con el Valsione y su ataque MAP Psy Blaster.',
        tacticalTips: 'No derribes al Valsione antes de que Masaki hable con ella.',
        status: 'Verified', source: 'Akurasu / GameFAQs SRW 3 Secrets',
        steps: [
          { cap: 22, capLabel: 'Cap. 22', routeId: 'earth', kind: 'trigger', action: 'Masaki Andoh (Cybuster) usa Persuadir sobre Lune Zoldark.' },
          { cap: 22, capLabel: 'Cap. 22', routeId: 'earth', kind: 'obtain', action: 'Lune y el Valsione se unen a tu ejército.' }
        ]
      },
      {
        id: 'srw3-gp03', name: 'Gundam GP03 Dendrobium', category: 'Unidad',
        routeId: 'space', route: 'Ruta Espacio / 0083', chapterNum: 34, chapterLabel: 'Cap. 34',
        triggerStage: 'Misiones de Gundam 0083 (Ruta Espacio)', obtainStage: 'Cap. 34',
        conditions: 'Elegir la Ruta Espacial durante el arco de Stardust Memory y cumplir la defensa de La Vie en Rose con Kou Uraki.',
        reward: 'Obtienes el GP03 Dendrobium con I-Field y Mega Beam Cannon de altísimo alcance.',
        tacticalTips: 'El GP03 solo opera a máximo potencial en el espacio; equípalo con partes de EN.',
        status: 'Verified', source: 'Akurasu SRW 3 Secrets',
        steps: [
          { cap: 30, capLabel: 'Cap. 30 (Espacio)', routeId: 'space', kind: 'trigger', action: 'Seleccionar la Ruta Espacial (0083) en la bifurcación.' },
          { cap: 34, capLabel: 'Cap. 34 (Espacio)', routeId: 'space', kind: 'obtain', action: 'Kou Uraki recibe el Gundam GP03 Dendrobium.' }
        ]
      },
      {
        id: 'srw3-four-quess', name: 'Reclutamiento de Four Murasame y Quess Paraya', category: 'Piloto',
        routeId: 'space', route: 'Ruta Espacio / UC', chapterNum: 38, chapterLabel: 'Caps. 28–38',
        triggerStage: 'Arcos Zeta y CCA', obtainStage: 'Caps. 28–38',
        conditions: 'Kamille persuade a Four en su escenario correspondiente y Hathaway/Amuro persuaden a Quess en el arco de Char\'s Counterattack.',
        reward: 'Pilotos Newtype adicionales con acceso a unidades de Funnels.',
        tacticalTips: 'Mantén a Kamille y Amuro desplegados siempre en los mapas de Universal Century.',
        status: 'Verified', source: 'GameFAQs SRW 3 Secrets',
        steps: [
          { cap: 28, capLabel: 'Cap. 28', routeId: 'space', kind: 'trigger', action: 'Kamille persuade a Four Murasame.' },
          { cap: 38, capLabel: 'Cap. 38', routeId: 'space', kind: 'obtain', action: 'Persuadir a Quess Paraya en el arco CCA.' }
        ]
      },
      {
        id: 'srw3-ragnarok', name: 'Escenario Secreto: Ragnarok (Neo Granzon)', category: 'Escenario',
        routeId: 'true', route: 'Final Verdadero (Límite de Turnos)', chapterNum: 46, chapterLabel: 'Cap. Final Secreto',
        triggerStage: 'Toda la campaña (≤ 419 turnos totales)', obtainStage: 'Tras derrotar a Wendolo',
        conditions: 'Completar la campaña principal en 419 turnos totales o menos (en SNES) sin abusar de reinicios de Game Over.',
        missConsequence: 'El juego termina tras derrotar a los Inspectores sin el combate mítico contra el Neo Granzon.',
        tacticalTips: 'Usa Accel y ataques MAP (Cybuster, Valsione, ZZ Gundam) en todos los mapas para ahorrar turnos.',
        status: 'Verified', source: 'Akurasu SRW 3 Secrets',
        steps: [
          { cap: 45, capLabel: 'Caps. 01–45', routeId: 'true', kind: 'trigger', action: 'Terminar la campaña acumulando ≤ 419 turnos totales.' },
          { cap: 46, capLabel: 'Cap. Secreto (Ragnarok)', routeId: 'true', kind: 'obtain', action: 'Se desbloquea el escenario final contra Shu Shirakawa y el Neo Granzon.' }
        ]
      }
    ],

    srwex: [
      {
        id: 'srwex-billbine', name: 'Billbine (Mejora de Dunbine)', category: 'Unidad',
        routeId: 'masaki', route: 'Capítulo de Masaki', chapterNum: 8, chapterLabel: 'Cap. Masaki · Mapa 08 → 10',
        triggerStage: 'Capítulo de Masaki (Mapa 08)', obtainStage: 'Mapa 10',
        conditions: 'Seguir la ruta de Aura Battler dentro del Capítulo de Masaki y mantener vivo a Shou Zama hasta el evento de entrega del Billbine.',
        reward: 'Billbine con Hyper Aura Slash y altísima evasión.',
        status: 'Verified', source: 'SRW EX Secrets Guide',
        steps: [
          { cap: 8, capLabel: 'Masaki · Mapa 08', routeId: 'masaki', kind: 'trigger', action: 'Elegir el desvío aliado de Byston Well con Shou Zama.' },
          { cap: 10, capLabel: 'Masaki · Mapa 10', routeId: 'masaki', kind: 'obtain', action: 'Shou Zama cambia al Billbine.' }
        ]
      },
      {
        id: 'srwex-ryune-sazabi', name: 'Sazabi y Refuerzos de la Superficie', category: 'Unidad',
        routeId: 'ryune', route: 'Capítulo de Ryune', chapterNum: 12, chapterLabel: 'Cap. Ryune · Mapa 12',
        triggerStage: 'Capítulo de Ryune (Tramo Medio-Final)', obtainStage: 'Mapa 12+',
        conditions: 'Cumplir las condiciones de persuasión de los pilotos de Universal Century invocados en La Gias.',
        reward: 'Unidades Newtype de alto alcance para apoyar al Valsione R.',
        status: 'Verified', source: 'SRW EX Secrets Guide',
        steps: [
          { cap: 12, capLabel: 'Ryune · Mapa 12', routeId: 'ryune', kind: 'obtain', action: 'Reclutar los refuerzos UC mediante persuasión en el Capítulo de Ryune.' }
        ]
      },
      {
        id: 'srwex-neo-granzon', name: 'Neo Granzon Jugable (Capítulo de Shu)', category: 'Unidad',
        routeId: 'shu', route: 'Capítulo de Shu (Secreto)', chapterNum: 9, chapterLabel: 'Cap. Shu · Mapa 09',
        triggerStage: 'Capítulo de Shu (Mapas 01–09)', obtainStage: 'Clímax del Capítulo de Shu',
        conditions: 'Desbloquear el Capítulo de Shu (o seleccionarlo con el código en SNES) y avanzar hasta el enfrentamiento contra Volkruss para activar la transformación en Neo Granzon.',
        reward: 'Primera y mítica ocasión en la historia de SRW donde pilotas al Neo Granzon (Shukutaihou / Black Hole Cluster).',
        tacticalTips: 'Aprovecha la regeneración y blindaje de Granzon para conservar SP hasta la batalla contra Volkruss.',
        status: 'Verified', source: 'SRW EX Official Guide',
        steps: [
          { cap: 1, capLabel: 'Shu · Mapa 01', routeId: 'shu', kind: 'trigger', action: 'Iniciar el Capítulo de Shu (completando Masaki y Ryune o usando código SNES).' },
          { cap: 9, capLabel: 'Shu · Mapa 09', routeId: 'shu', kind: 'obtain', action: 'Granzon despierta como Neo Granzon jugable contra Volkruss.' }
        ]
      }
    ],

    srw4: [
      {
        id: 'srw4-fazz', name: 'Full Armor ZZ Gundam', category: 'Unidad',
        routeId: 'real', route: 'Ruta Real Robot / Espacio', chapterNum: 25, chapterLabel: 'Cap. 25',
        triggerStage: 'Ruta Espacial (Tramo Medio)', obtainStage: 'Cap. 25+',
        conditions: 'Elegir la Ruta Real Robot / Espacial y completar el evento de refuerzo de Judau Ashta.',
        reward: 'Full Armor ZZ Gundam con High Mega Cannon MAP y armadura adicional.',
        status: 'Verified', source: 'Akurasu / GameFAQs SRW 4 Secrets',
        steps: [
          { cap: 25, capLabel: 'Cap. 25 (Espacio)', routeId: 'real', kind: 'obtain', action: 'Seguir la Ruta Real / Espacio para desbloquear el paquete Full Armor ZZ.' }
        ]
      },
      {
        id: 'srw4-huckebein-grungust', name: 'Huckebein / Grungust (Mecha Original del Protagonista)', category: 'Unidad',
        routeId: 'super', route: 'Ruta Real (Huckebein) / Super (Grungust)', chapterNum: 29, chapterLabel: 'Cap. 29',
        triggerStage: 'Elección inicial Real vs Super + Cap. 29', obtainStage: 'Cap. 29',
        conditions: 'Tu elección inicial (Real Robot = Huckebein con Black Hole Cannon; Super Robot = Grungust con Keiryuuken) determina tu mecha definitivo en el Cap. 29.',
        reward: 'Debut histórico de los dos iconos de Original Generation.',
        status: 'Verified', source: 'SRW 4 Official Guide',
        steps: [
          { cap: 1, capLabel: 'Cap. 01', routeId: 'super', kind: 'trigger', action: 'Elegir tipo de protagonista (Real → Huckebein | Super → Grungust).' },
          { cap: 29, capLabel: 'Cap. 29', routeId: 'super', kind: 'obtain', action: 'Recibes tu unidad original definitiva.' }
        ]
      },
      {
        id: 'srw4-sazabi-qubeley', name: 'Sazabi / Qubeley (Secretos de Londo Bell)', category: 'Unidad',
        routeId: 'real', route: 'Ruta Espacio DC', chapterNum: 36, chapterLabel: 'Cap. 36',
        triggerStage: 'Escenarios de Londo Bell / Neo Zeon', obtainStage: 'Cap. 36+',
        conditions: 'Cumplir las condiciones de persuasión de Quess / Haman / Char según la rama de Londo Bell elegida.',
        reward: 'Unidades Newtype con Funnels de élite.',
        status: 'Verified', source: 'GameFAQs SRW 4 Secrets',
        steps: [
          { cap: 36, capLabel: 'Cap. 36 (Espacio)', routeId: 'real', kind: 'obtain', action: 'Activar la persuasión en la ruta espacial de Londo Bell.' }
        ]
      },
      {
        id: 'srw4-neo-granzon', name: 'Batalla Final Secreta contra Shu (Neo Granzon)', category: 'Escenario',
        routeId: 'true', route: 'Ruta Final Secreta', chapterNum: 42, chapterLabel: 'Cap. Final Secreto',
        triggerStage: 'Toda la Campaña (Límite de turnos)', obtainStage: 'Escenario Final Oculto',
        conditions: 'Alcanzar la recta final bajo el límite de turnos de SRW 4 (≤ 320 turnos en Ruta Real/Super) para elegir enfrentar a Shu Shirakawa.',
        missConsequence: 'Solo accedes al final estándar contra los Guests.',
        status: 'Verified', source: 'Akurasu SRW 4 Secrets',
        steps: [
          { cap: 41, capLabel: 'Caps. 01–41', routeId: 'true', kind: 'trigger', action: 'Completar la campaña en ≤ 320 turnos totales.' },
          { cap: 42, capLabel: 'Cap. Final Secreto', routeId: 'true', kind: 'obtain', action: 'Elegir el enfrentamiento contra el Neo Granzon de Shu.' }
        ]
      }
    ],

    srwf: [
      {
        id: 'srwf-mazinkaiser', name: 'Mazinkaiser (Debut Mundial 1998)', category: 'Unidad',
        routeId: 'super', route: 'F Final · Ruta Super Robot', chapterNum: 44, chapterLabel: 'F Final · Cap. 44',
        triggerStage: 'SRW F Final · Ruta Super Robot (Caps. 42–45)', obtainStage: 'Cap. 44–45',
        conditions: 'Tomar la Ruta Super Robot en F Final para que el Instituto Fotónico complete el despertar de Mazinkaiser para Kouji Kabuto.',
        reward: 'Mazinkaiser jugable (Fire Blaster, Turbo Smasher Punch, Kaiser Blade).',
        status: 'Verified', source: 'Akurasu SRW F Final Secrets',
        steps: [
          { cap: 42, capLabel: 'Cap. 42 (Super)', routeId: 'super', kind: 'trigger', action: 'Elegir Ruta Super Robot en la bifurcación de F Final.' },
          { cap: 44, capLabel: 'Cap. 44 (Super)', routeId: 'super', kind: 'obtain', action: 'Kouji recibe a Mazinkaiser en el Instituto Fotónico.' }
        ]
      },
      {
        id: 'srwf-master-asia', name: 'Reclutamiento de Master Asia (Master Gundam)', category: 'Unidad',
        routeId: 'ggundam', route: 'F Final · Ruta G Gundam', chapterNum: 60, chapterLabel: 'F Final · Cap. 60',
        triggerStage: 'Ruta Tierra / G Gundam (Caps. 55–60)', obtainStage: 'Cap. 60+',
        conditions: 'Seguir la Ruta de G Gundam y activar todos los eventos de duelo/diálogo entre Domon Kasshu y Master Asia.',
        reward: 'Master Asia sobrevive y se une pilotando el Master Gundam.',
        status: 'Verified', source: 'Akurasu SRW F Final Secrets',
        steps: [
          { cap: 55, capLabel: 'Cap. 55 (Tierra)', routeId: 'ggundam', kind: 'trigger', action: 'Tomar la Ruta G Gundam y enfrentar a Master Asia con Domon.' },
          { cap: 60, capLabel: 'Cap. 60 (Tierra)', routeId: 'ggundam', kind: 'obtain', action: 'Master Asia se une permanentemente con el Master Gundam.' }
        ]
      },
      {
        id: 'srwf-wing-zero-custom', name: 'Wing Gundam Zero Custom (Endless Waltz)', category: 'Unidad',
        routeId: 'real', route: 'F Final · Ruta Espacio', chapterNum: 62, chapterLabel: 'F Final · Cap. 62',
        triggerStage: 'Ruta Espacial (DC/OZ)', obtainStage: 'Cap. 62',
        conditions: 'Seguir la Ruta Espacial en F Final y completar el arco de Gundam Wing / OZ con Heero Yuy.',
        reward: 'Wing Zero Custom con Twin Buster Rifle MAP.',
        status: 'Verified', source: 'Akurasu SRW F Final Secrets',
        steps: [
          { cap: 62, capLabel: 'Cap. 62 (Espacio)', routeId: 'real', kind: 'obtain', action: 'Heero recibe el Wing Gundam Zero Custom en la Ruta Espacial.' }
        ]
      },
      {
        id: 'srwf-sazabi-qubeley', name: 'Sazabi / Qubeley (Rutas Neo Zeon)', category: 'Unidad',
        routeId: 'real', route: 'F Final · Ruta Real', chapterNum: 66, chapterLabel: 'F Final · Cap. 66',
        triggerStage: 'Ruta Real Robot / Neo Zeon', obtainStage: 'Cap. 66',
        conditions: 'Elegir la Ruta Real Robot y cumplir los requisitos de persuasión en el arco de Neo Zeon.',
        reward: 'Acceso a Sazabi y Qubeley para los ases Newtype.',
        status: 'Verified', source: 'Akurasu SRW F Final Secrets',
        steps: [
          { cap: 66, capLabel: 'Cap. 66 (Real)', routeId: 'real', kind: 'obtain', action: 'Desbloquear Sazabi / Qubeley en la recta final de Neo Zeon.' }
        ]
      }
    ],

    srwalpha: [
      {
        id: 'srwalpha-fahsk', name: 'Full Armor Hyaku Shiki Kai', category: 'Unidad',
        routeId: 'common', route: 'Campaña Principal (UC)', chapterNum: 46, chapterLabel: 'Cap. 46 → 48',
        triggerStage: 'Caps. 38–46 (Ruta UC)', obtainStage: 'Cap. 48',
        conditions: 'Mantener un nivel alto de Skill Points durante el arco de Universal Century y seguir las misiones de AEUG.',
        reward: 'Full Armor Hyaku Shiki Kai (altísima potencia de haz y gran movilidad).',
        status: 'Verified', source: 'Akurasu SRW Alpha Secrets',
        steps: [
          { cap: 46, capLabel: 'Caps. 38–46', routeId: 'common', kind: 'trigger', action: 'Cumplir los Skill Points del arco Universal Century.' },
          { cap: 48, capLabel: 'Cap. 48', routeId: 'common', kind: 'obtain', action: 'Recibes el Full Armor Hyaku Shiki Kai.' }
        ]
      },
      {
        id: 'srwalpha-mazinkaiser', name: 'Mazinkaiser (Ruta Alpha)', category: 'Unidad',
        routeId: 'super', route: 'Ruta Super Robot', chapterNum: 48, chapterLabel: 'Cap. 44–48 → 49',
        triggerStage: 'Caps. 44–48 (Instituto Fotónico)', obtainStage: 'Cap. 49',
        conditions: 'Seguir la Ruta Super Robot y proteger el Instituto Fotónico durante el asalto de Mycenae.',
        reward: 'Kouji despierta a Mazinkaiser con Kaiser Nova.',
        status: 'Verified', source: 'Akurasu SRW Alpha Secrets',
        steps: [
          { cap: 44, capLabel: 'Caps. 44–48 (Super)', routeId: 'super', kind: 'trigger', action: 'Elegir la ruta del Instituto Fotónico y cumplir los eventos de Kouji.' },
          { cap: 49, capLabel: 'Cap. 49', routeId: 'super', kind: 'obtain', action: 'Mazinkaiser se incorpora de forma permanente.' }
        ]
      },
      {
        id: 'srwalpha-hinu', name: 'Hi-Nu Gundam (RX-93-ν2)', category: 'Unidad',
        routeId: 'space', route: 'Ruta Espacial UC / Hard', chapterNum: 54, chapterLabel: 'Cap. 54',
        triggerStage: 'Ruta Hard (Skill Points ≥ 35)', obtainStage: 'Cap. 54',
        conditions: 'Acumular ≥ 35 Skill Points (Ruta Hard) antes de llegar al Cap. 54 y seguir la Ruta Espacial UC.',
        missConsequence: 'Amuro permanece en el Nu Gundam estándar.',
        tacticalTips: 'El sistema de Skill Points debutó aquí: prioriza conseguir al menos 35 para ver el Hi-Nu.',
        status: 'Verified', source: 'Akurasu SRW Alpha Secrets',
        steps: [
          { cap: 53, capLabel: 'Caps. 01–53', routeId: 'space', kind: 'trigger', action: 'Acumular ≥ 35 Skill Points (entrar en Ruta Hard).' },
          { cap: 54, capLabel: 'Cap. 54 (Espacio)', routeId: 'space', kind: 'obtain', action: 'Amuro recibe el Hi-Nu Gundam (RX-93-ν2).' }
        ]
      },
      {
        id: 'srwalpha-sazabi', name: 'Sazabi / Nightingale (Rutas Altas)', category: 'Unidad',
        routeId: 'space', route: 'Ruta Espacial Final', chapterNum: 56, chapterLabel: 'Cap. 56',
        triggerStage: 'Ruta Espacial Final', obtainStage: 'Cap. 56',
        conditions: 'Mantener la Ruta Hard de Skill Points y persuadir/derrotar a las fuerzas de Neo Zeon según el árbol de decisiones de Char.',
        reward: 'Sazabi disponible en el tramo final contra Aerogators.',
        status: 'Verified', source: 'Akurasu SRW Alpha Secrets',
        steps: [
          { cap: 56, capLabel: 'Cap. 56 (Espacio)', routeId: 'space', kind: 'obtain', action: 'Desbloqueo del Sazabi en la recta final espacial.' }
        ]
      }
    ],

    srwag: [
      {
        id: 'srwag-gfalcon', name: 'G-Falcon (Acoplamiento para Gundam DX)', category: 'Unidad',
        routeId: 'earth', route: 'Ruta Tierra / Freeden', chapterNum: 18, chapterLabel: 'Cap. 18–26 → 27',
        triggerStage: 'Bazar + Ruta Gundam X (Caps. 18–26)', obtainStage: 'Cap. 27',
        conditions: 'Seguir la Ruta Tierra / Freeden y comprar el G-Falcon en el Bazar Especial o completar los eventos de Pala Sys.',
        reward: 'Permite formar el G-Falcon DX (vuelo + Twin Satellite Cannon mejorado).',
        status: 'Verified', source: 'Akurasu SRW Alpha Gaiden Secrets',
        steps: [
          { cap: 18, capLabel: 'Caps. 18–26 (Tierra)', routeId: 'earth', kind: 'trigger', action: 'Seguir Ruta Freeden y revisar el Bazar tras los mapas de Gundam X.' },
          { cap: 27, capLabel: 'Cap. 27', routeId: 'earth', kind: 'obtain', action: 'Obtienes el G-Falcon acoplable al Gundam DX.' }
        ]
      },
      {
        id: 'srwag-hws', name: 'Paquete HWS (Heavy Weapon System) para Nu Gundam', category: 'Parte',
        routeId: 'preventers', route: 'Ruta Preventers / Bazar', chapterNum: 29, chapterLabel: 'Cap. 29',
        triggerStage: 'Ruta Hard / Bazar Especial', obtainStage: 'Cap. 29',
        conditions: 'Mantener Skill Points en Ruta Hard y adquirir el paquete HWS en el Bazar durante el arco de Preventers.',
        reward: 'Convierte al Nu Gundam en Nu Gundam HWS (armadura extra + Hyper Mega Rifle).',
        status: 'Verified', source: 'Akurasu SRW Alpha Gaiden Secrets',
        steps: [
          { cap: 29, capLabel: 'Cap. 29 (Bazar)', routeId: 'preventers', kind: 'obtain', action: 'Adquirir el paquete HWS en el Bazar (requiere Ruta Hard).' }
        ]
      },
      {
        id: 'srwag-moonlight', name: 'Despertar del Moonlight Butterfly (Turn A Gundam)', category: 'Arma',
        routeId: 'common', route: 'Campaña Principal (Turn A)', chapterNum: 35, chapterLabel: 'Cap. 35 → 36',
        triggerStage: 'Caps. 35–36 (Duelo Turn A vs Turn X)', obtainStage: 'Cap. 36',
        conditions: 'Enfrentar a Gym Ghingham (Turn X) con Loran Cehack (Turn A) activando los eventos de diálogo y manteniendo a Loran entrenado.',
        reward: 'Desbloquea el ataque MAP Moonlight Butterfly (el MAP más temido de PS1).',
        status: 'Verified', source: 'Akurasu SRW Alpha Gaiden Secrets',
        steps: [
          { cap: 35, capLabel: 'Cap. 35', routeId: 'common', kind: 'trigger', action: 'Hacer combatir a Loran (Turn A) contra Gym (Turn X).' },
          { cap: 36, capLabel: 'Cap. 36', routeId: 'common', kind: 'obtain', action: 'Turn A Gundam desbloquea el Moonlight Butterfly.' }
        ]
      }
    ],

    srwa: [
      {
        id: 'srwa-gai', name: 'Supervivencia de Gai Daigoji (Nadesico)', category: 'Piloto',
        routeId: 'common', route: 'Campaña Común (Nadesico)', chapterNum: 9, chapterLabel: 'Cap. 09–11 → 12',
        triggerStage: 'Caps. 09–11 (Nadesico)', obtainStage: 'Cap. 12',
        conditions: 'Elegir la ruta de Nadesico, desplegar a Gai Daigoji y hacer que derribe enemigos clave antes del evento del Cap. 11.',
        reward: 'Gai sobrevive a su muerte canónica y habilita el ataque combinado Double Gekigan Flare con Akito.',
        status: 'Verified', source: 'Akurasu SRW A / A Portable Secrets',
        steps: [
          { cap: 9, capLabel: 'Caps. 09–11', routeId: 'common', kind: 'trigger', action: 'Desplegar a Gai y acumular derribos en los mapas de Nadesico.' },
          { cap: 12, capLabel: 'Cap. 12', routeId: 'common', kind: 'obtain', action: 'Gai Daigoji sobrevive permanentemente.' }
        ]
      },
      {
        id: 'srwa-fa-gundam', name: 'Full Armor Gundam (FA-78-1)', category: 'Unidad',
        routeId: 'space', route: 'Ruta Universal Century', chapterNum: 12, chapterLabel: 'Cap. 12–18 → 21',
        triggerStage: 'Ruta Espacial (Caps. 12–18)', obtainStage: 'Cap. 21',
        conditions: 'Elegir la Ruta Espacial UC y entrenar a Amuro Ray durante los escenarios de la Guerra de Un Año / Zeta.',
        reward: 'Full Armor Gundam disponible en el hangar UC.',
        status: 'Verified', source: 'Akurasu SRW A Secrets',
        steps: [
          { cap: 12, capLabel: 'Caps. 12–18 (Espacio)', routeId: 'space', kind: 'trigger', action: 'Seguir la Ruta Espacial UC.' },
          { cap: 21, capLabel: 'Cap. 21', routeId: 'space', kind: 'obtain', action: 'Obtienes el Full Armor Gundam (FA-78-1).' }
        ]
      },
      {
        id: 'srwa-master-asia', name: 'Master Asia y Master Gundam', category: 'Unidad',
        routeId: 'earth', route: 'Ruta Tierra / G Gundam', chapterNum: 15, chapterLabel: 'Cap. 15–26 → 32',
        triggerStage: 'Ruta Tierra / G Gundam (Caps. 15–26)', obtainStage: 'Cap. 32',
        conditions: 'Tomar las rutas de G Gundam (Guiana Highlands / Hong Kong) y hacer que Domon venza a Master Asia en todos sus duelos obligatorios.',
        reward: 'Master Asia se une permanentemente con el Master Gundam (uno de los mejores jefes aliados de GBA).',
        status: 'Verified', source: 'Akurasu SRW A Secrets',
        steps: [
          { cap: 15, capLabel: 'Caps. 15–26 (Tierra)', routeId: 'earth', kind: 'trigger', action: 'Elegir Ruta G Gundam y derrotar a Master Asia siempre con Domon.' },
          { cap: 32, capLabel: 'Cap. 32', routeId: 'earth', kind: 'obtain', action: 'Master Asia y Master Gundam se unen a tu equipo.' }
        ]
      }
    ],

    srwr: [
      {
        id: 'srwr-ogre', name: 'Reclutamiento Temprano de Knight GEAR Ogre', category: 'Unidad',
        routeId: 'earth', route: 'Ruta Tierra / Dendoh', chapterNum: 14, chapterLabel: 'Cap. 14–21 → 22',
        triggerStage: 'Ruta Dendoh (Caps. 14–21)', obtainStage: 'Cap. 22',
        conditions: 'Seguir la Ruta de GEAR Fighter Dendoh y hacer que Hokuto/Ginga combatan y persuadan a Subaru (Knight Ogre).',
        reward: 'Knight GEAR Ogre se une anticipadamente con Data Weapons.',
        status: 'Verified', source: 'Akurasu SRW R Secrets',
        steps: [
          { cap: 14, capLabel: 'Caps. 14–21 (Tierra)', routeId: 'earth', kind: 'trigger', action: 'Seguir la Ruta Dendoh y activar las conversaciones con Subaru.' },
          { cap: 22, capLabel: 'Cap. 22', routeId: 'earth', kind: 'obtain', action: 'Knight GEAR Ogre se une al escuadrón.' }
        ]
      },
      {
        id: 'srwr-gfalcon', name: 'G-Falcon + Mejora de Gundam DX', category: 'Unidad',
        routeId: 'space', route: 'Ruta Espacio / Gundam X', chapterNum: 16, chapterLabel: 'Cap. 16–22 → 23',
        triggerStage: 'Ruta Gundam X (Caps. 16–22)', obtainStage: 'Cap. 23',
        conditions: 'Elegir la Ruta Espacial de Gundam X y proteger a Pala Sys y Garrod Ran durante el arco de la Luna.',
        reward: 'G-Falcon DX acoplable con enorme alcance de Twin Satellite Cannon.',
        status: 'Verified', source: 'Akurasu SRW R Secrets',
        steps: [
          { cap: 16, capLabel: 'Caps. 16–22 (Espacio)', routeId: 'space', kind: 'trigger', action: 'Elegir Ruta Espacial (Gundam X) y completar los eventos de Garrod y Pala.' },
          { cap: 23, capLabel: 'Cap. 23', routeId: 'space', kind: 'obtain', action: 'G-Falcon disponible para acoplar al Gundam DX.' }
        ]
      },
      {
        id: 'srwr-master-asia', name: 'Supervivencia de Master Asia (Master Gundam)', category: 'Unidad',
        routeId: 'earth', route: 'Ruta Tierra / G Gundam', chapterNum: 30, chapterLabel: 'Cap. 30',
        triggerStage: 'Ruta G Gundam', obtainStage: 'Cap. 30',
        conditions: 'Completar la cadena de duelos de Domon contra Master Asia en la Ruta Tierra/G Gundam.',
        reward: 'Master Asia sobrevive y se une con Master Gundam.',
        status: 'Verified', source: 'Akurasu SRW R Secrets',
        steps: [
          { cap: 30, capLabel: 'Cap. 30 (Tierra)', routeId: 'earth', kind: 'obtain', action: 'Domon derrota a Master Asia tras cumplir los flags → Master Asia se une.' }
        ]
      }
    ],

    srwalpha2: [
      {
        id: 'srwa2-star-ggg', name: 'Star GaoGaiGar + Goldion Hammer', category: 'Unidad',
        routeId: 'common', route: 'Campaña Común / GaoGaiGar', chapterNum: 36, chapterLabel: 'Cap. 36',
        triggerStage: 'Arco Zonder / Primevals', obtainStage: 'Cap. 36',
        conditions: 'Completar los eventos de Guy Shishioh durante el asalto de los Primevals manteniendo alto el conteo de Skill Points.',
        reward: 'Star GaoGaiGar con Stealth Gao II y Goldion Hammer a máxima potencia.',
        status: 'Verified', source: 'Akurasu SRW Alpha 2 Secrets',
        steps: [
          { cap: 36, capLabel: 'Cap. 36', routeId: 'common', kind: 'obtain', action: 'GaoGaiGar evoluciona a Star GaoGaiGar.' }
        ]
      },
      {
        id: 'srwa2-crossbone-x2', name: 'Crossbone Gundam X2 / Mejora X1 Kai', category: 'Unidad',
        routeId: 'jupiter', route: 'Ruta Júpiter / Crossbone', chapterNum: 38, chapterLabel: 'Cap. 38',
        triggerStage: 'Arco Crossbone (Ruta Júpiter)', obtainStage: 'Cap. 38+',
        conditions: 'Elegir la Ruta de Júpiter (Crossbone) y cumplir los combates de Kincade/Tobia contra Zabine.',
        reward: 'Crossbone X1 Kai / X2 disponible en el hangar.',
        status: 'Verified', source: 'Akurasu SRW Alpha 2 Secrets',
        steps: [
          { cap: 38, capLabel: 'Cap. 38 (Júpiter)', routeId: 'jupiter', kind: 'obtain', action: 'Completar el arco de Júpiter para desbloquear el Crossbone secreto.' }
        ]
      },
      {
        id: 'srwa2-hinu', name: 'Hi-Nu Gundam (Amuro Ray)', category: 'Unidad',
        routeId: 'uc', route: 'Ruta Universal Century', chapterNum: 44, chapterLabel: 'Cap. 44–46 → 47',
        triggerStage: 'Caps. 44–46 (Axis)', obtainStage: 'Cap. 47',
        conditions: 'Seguir la Ruta UC en el tramo de Axis y mantener a Amuro con ≥ 50 kills + Skill Points en Ruta Hard.',
        reward: 'Amuro actualiza al Hi-Nu Gundam para la recta final.',
        status: 'Verified', source: 'Akurasu SRW Alpha 2 Secrets',
        steps: [
          { cap: 44, capLabel: 'Caps. 44–46 (UC)', routeId: 'uc', kind: 'trigger', action: 'Seguir Ruta UC con Amuro ≥ 50 kills y Ruta Hard.' },
          { cap: 47, capLabel: 'Cap. 47', routeId: 'uc', kind: 'obtain', action: 'Recibes el Hi-Nu Gundam.' }
        ]
      }
    ],

    srwd: [
      {
        id: 'srwd-nightingale', name: 'Nightingale / Full Armor & Partes Élite', category: 'Unidad',
        routeId: 'victory', route: 'Ruta Espacial Neo Zeon', chapterNum: 28, chapterLabel: 'Cap. 28',
        triggerStage: 'Ruta Espacial Neo Zeon', obtainStage: 'Cap. 28',
        conditions: 'Seguir la Ruta Espacial con Char Aznable y cumplir los objetivos de batalla contra las fuerzas de Neo Zeon/Zanscare.',
        reward: 'Char obtiene el Nightingale (una de las pocas entregas donde es plenamente jugable con Char aliado).',
        status: 'Verified', source: 'Akurasu SRW D Secrets',
        steps: [
          { cap: 28, capLabel: 'Cap. 28 (Espacio)', routeId: 'victory', kind: 'obtain', action: 'Completar la Ruta Espacial CCA para desbloquear el Nightingale.' }
        ]
      },
      {
        id: 'srwd-glacies', name: 'Reclutamiento de Glacies (Ruin)', category: 'Unidad',
        routeId: 'joshua', route: 'Ruta Joshua / Rim', chapterNum: 16, chapterLabel: 'Cap. 16–30 → 32',
        triggerStage: 'Ruta Joshua (Caps. 16–30)', obtainStage: 'Cap. 32',
        conditions: 'Jugar como Joshua Radcliff, hacer que Joshua combata y hable con Glacies en cada aparición sin ignorarla.',
        reward: 'Glacies (Fabularis) se une como aliada permanente.',
        status: 'Verified', source: 'Akurasu SRW D Secrets',
        steps: [
          { cap: 16, capLabel: 'Caps. 16–30 (Joshua)', routeId: 'joshua', kind: 'trigger', action: 'Activar todos los diálogos/combates entre Joshua y Glacies.' },
          { cap: 32, capLabel: 'Cap. 32', routeId: 'joshua', kind: 'obtain', action: 'Glacies se une al bando aliado.' }
        ]
      },
      {
        id: 'srwd-katejina', name: 'Redención de Katejina Loos y Cronicle Asher', category: 'Piloto',
        routeId: 'victory', route: 'Arco Victory Gundam', chapterNum: 33, chapterLabel: 'Cap. 33',
        triggerStage: 'Ruta Victory Gundam', obtainStage: 'Cap. 33',
        conditions: 'Seguir la Ruta de Victory Gundam y hacer que Uso Ewin persuada a Katejina/Cronicle cumpliendo los encuentros previos.',
        reward: 'Katejina (Gottrlatan) y Cronicle (Rig Contio) se unen a tu escuadrón.',
        status: 'Verified', source: 'Akurasu SRW D Secrets',
        steps: [
          { cap: 33, capLabel: 'Cap. 33 (Victory)', routeId: 'victory', kind: 'obtain', action: 'Uso Ewin persuade a Katejina y Cronicle tras activar los encuentros previos.' }
        ]
      }
    ],

    srwalpha3: [
      {
        id: 'srwa3-hinu', name: 'Hi-Nu Gundam (Amuro Ray)', category: 'Unidad',
        routeId: 'uc', route: 'Ruta Espacial UC', chapterNum: 42, chapterLabel: 'Cap. 42+',
        triggerStage: 'Arco Espacial UC', obtainStage: 'Cap. 42+',
        conditions: 'Seguir la Ruta Espacial UC con Amuro con alto conteo de derribos y Skill Points en Ruta Hard.',
        reward: 'Hi-Nu Gundam con Fin Funnel MAP.',
        status: 'Verified', source: 'Akurasu SRW Alpha 3 Secrets',
        steps: [
          { cap: 42, capLabel: 'Cap. 42 (UC)', routeId: 'uc', kind: 'obtain', action: 'Amuro recibe el Hi-Nu Gundam en la Ruta Espacial.' }
        ]
      },
      {
        id: 'srwa3-dis-astranagant', name: 'Dis Astranagant (Cobray Gordon)', category: 'Unidad',
        routeId: 'cobray', route: 'Ruta Cobray / Original', chapterNum: 45, chapterLabel: 'Cap. 45 → 48',
        triggerStage: 'Cap. 45+ (Ruta Cobray)', obtainStage: 'Cap. 48',
        conditions: 'Seleccionar a Cobray Gordon como protagonista; avanzar su arco hasta el despertar completo del Dis Astranagant (Ain Soph Aur).',
        reward: 'Uno de los mechas originales más legendarios de toda la franquicia.',
        status: 'Verified', source: 'Akurasu SRW Alpha 3 Secrets',
        steps: [
          { cap: 45, capLabel: 'Cap. 45 (Cobray)', routeId: 'cobray', kind: 'trigger', action: 'Completar el clímax de la Ruta Cobray.' },
          { cap: 48, capLabel: 'Cap. 48', routeId: 'cobray', kind: 'obtain', action: 'Despertar pleno del Dis Astranagant.' }
        ]
      },
      {
        id: 'srwa3-true-end', name: 'Final Verdadero: Keisar Ephes Completo', category: 'Escenario',
        routeId: 'true', route: 'Final Galáctico Verdadero', chapterNum: 60, chapterLabel: 'Cap. 60',
        triggerStage: 'Toda la Campaña (Skill Points / Decisiones)', obtainStage: 'Cap. 60',
        conditions: 'Mantener la Ruta Hard de Skill Points y responder correctamente en las decisiones del clímax galáctico.',
        reward: 'Batalla final verdadera completa contra Keisar Ephes y cierre de la trilogía Alpha.',
        status: 'Verified', source: 'Akurasu SRW Alpha 3 Secrets',
        steps: [
          { cap: 59, capLabel: 'Caps. 01–59', routeId: 'true', kind: 'trigger', action: 'Mantener Skill Points en Ruta Hard hasta el clímax.' },
          { cap: 60, capLabel: 'Cap. 60', routeId: 'true', kind: 'obtain', action: 'Accedes al Final Verdadero contra Keisar Ephes.' }
        ]
      }
    ],

    srwj: [
      {
        id: 'srwj-bontakun', name: 'Bonta-kun (Full Metal Panic! Fumoffu)', category: 'Unidad',
        routeId: 'fmp', route: 'Ruta FMP! Fumoffu', chapterNum: 28, chapterLabel: 'Cap. 28',
        triggerStage: 'Escenarios Secretos de Ruta FMP!', obtainStage: 'Cap. 28',
        conditions: 'Completar las misiones de Full Metal Panic! Fumoffu y hacer que Sousuke Sagara acumule derribos en esos mapas.',
        reward: 'Bonta-kun jugable (tamaño SS, evasión absurda y daño cómico altísimo).',
        status: 'Verified', source: 'Akurasu SRW J Secrets',
        steps: [
          { cap: 20, capLabel: 'Caps. 20–27 (FMP!)', routeId: 'fmp', kind: 'trigger', action: 'Elegir las rutas de Full Metal Panic! y completar las misiones Fumoffu.' },
          { cap: 28, capLabel: 'Cap. 28', routeId: 'fmp', kind: 'obtain', action: 'Obtienes a Bonta-kun en el hangar.' }
        ]
      },
      {
        id: 'srwj-great-zeorymer', name: 'Great Zeorymer (El Secreto Más Roto de GBA)', category: 'Unidad',
        routeId: 'zeorymer', route: 'Arco Zeorymer (Hakkeshuu)', chapterNum: 12, chapterLabel: 'Caps. 12–42 → 44',
        triggerStage: 'Caps. 12–42 (Todos los Jefes Hakkeshuu)', obtainStage: 'Cap. 44',
        conditions: 'Derrotar a TODOS los jefes Hakkeshuu (Lanstar, Briest, Gallowin, Rose C\'est La Vie, etc.) exclusivamente con Masato en el Zeorymer y seguir la ruta de Zeorymer.',
        missConsequence: 'Si un solo jefe Hakkeshuu es derrotado por otro aliado o escapa, pierdes al Great Zeorymer.',
        tacticalTips: 'Anota cada jefe de Zeorymer desde el Cap. 12 y asegúrate de que Masato dé SIEMPRE el golpe final.',
        status: 'Verified', source: 'Akurasu SRW J Secrets',
        steps: [
          { cap: 12, capLabel: 'Caps. 12–42 (Zeorymer)', routeId: 'zeorymer', kind: 'trigger', action: 'Masato (Zeorymer) debe dar el golpe final a TODOS los jefes Hakkeshuu sin excepción.' },
          { cap: 44, capLabel: 'Cap. 44', routeId: 'zeorymer', kind: 'obtain', action: 'Zeorymer evoluciona al legendario Great Zeorymer (J-Mei Ou Attack).' }
        ]
      },
      {
        id: 'srwj-raftclans', name: 'Raftclans Jugable (Mecha Original #4)', category: 'Unidad',
        routeId: 'postgame', route: 'New Game+ (4ª Partida)', chapterNum: 99, chapterLabel: 'NG+ (4ª Partida · Cap. 01)',
        triggerStage: 'Completar el juego 3 veces (una con cada original)', obtainStage: 'Cap. 01 (4ª Partida)',
        conditions: 'Completar SRW J una vez con cada uno de los 3 mechas originales (Granteed, Coustwell, Bellzelute) en el mismo archivo de Clear Data.',
        reward: 'En la 4ª partida puedes elegir el Raftclans (mecha jefe de Al-Van) desde el Cap. 01.',
        status: 'Verified', source: 'Akurasu SRW J Secrets',
        steps: [
          { cap: 99, capLabel: 'Clear Data ×3', routeId: 'postgame', kind: 'trigger', action: 'Terminar el juego 3 veces (Granteed, Coustwell y Bellzelute).' },
          { cap: 99, capLabel: '4ª Partida · Cap. 01', routeId: 'postgame', kind: 'obtain', action: 'Raftclans disponible como mecha inicial seleccionable.' }
        ]
      }
    ],

    srww: [
      {
        id: 'srww-bontakun', name: 'Bonta-kun (Full Metal Panic! Fumoffu)', category: 'Unidad',
        routeId: 'fmp', route: 'Parte 2 · Arco FMP!', chapterNum: 32, chapterLabel: 'Cap. 32',
        triggerStage: 'Misiones Fumoffu (Parte 2)', obtainStage: 'Cap. 32',
        conditions: 'Elegir las misiones de Full Metal Panic! en la Parte 2 y cumplir el evento secreto de Sousuke.',
        reward: 'Bonta-kun jugable con enorme evasión.',
        status: 'Verified', source: 'Akurasu SRW W Secrets',
        steps: [
          { cap: 32, capLabel: 'Cap. 32 (Parte 2)', routeId: 'fmp', kind: 'obtain', action: 'Completar el arco Fumoffu para desbloquear a Bonta-kun.' }
        ]
      },
      {
        id: 'srww-blue-frame-2l', name: 'Gundam Astray Blue Frame Second L (Gai Murakumo)', category: 'Unidad',
        routeId: 'astray', route: 'Parte 2 · Arco Astray', chapterNum: 36, chapterLabel: 'Cap. 36',
        triggerStage: 'Misiones Junk Guild / Serpent Tail', obtainStage: 'Cap. 36',
        conditions: 'Seguir la ruta de Gundam SEED Astray y activar los eventos de Lowe Guele y Gai Murakumo.',
        reward: 'Gai Murakumo y el Blue Frame Second L se unen al equipo.',
        status: 'Verified', source: 'Akurasu SRW W Secrets',
        steps: [
          { cap: 36, capLabel: 'Cap. 36 (Astray)', routeId: 'astray', kind: 'obtain', action: 'Completar las misiones de Junk Guild / Serpent Tail.' }
        ]
      },
      {
        id: 'srww-150-gerbera', name: '150 Gerbera Straight (Astray Red Frame)', category: 'Arma',
        routeId: 'astray', route: 'Parte 2 · Arco Astray', chapterNum: 40, chapterLabel: 'Cap. 40',
        triggerStage: 'Arco Astray (Parte 2)', obtainStage: 'Cap. 40',
        conditions: 'Mantener a Lowe Guele entrenado y cumplir las misiones de Astray en la Parte 2.',
        reward: 'Desbloquea la katana gigante 150 Gerbera Straight en el Astray Red Frame Powered.',
        status: 'Verified', source: 'Akurasu SRW W Secrets',
        steps: [
          { cap: 40, capLabel: 'Cap. 40 (Astray)', routeId: 'astray', kind: 'obtain', action: 'Lowe desbloquea la 150 Gerbera Straight.' }
        ]
      }
    ],

    srwz: [
      {
        id: 'srwz-gfalcon', name: 'G-Falcon + Mejora Gundam DX', category: 'Unidad',
        routeId: 'earth', route: 'Ruta Tierra / Freeden', chapterNum: 34, chapterLabel: 'Cap. 34+',
        triggerStage: 'Arco Gundam X (Ruta Tierra)', obtainStage: 'Cap. 34+',
        conditions: 'Seguir la Ruta Tierra / Freeden y completar los combates clave de Garrod y Tiffa.',
        reward: 'G-Falcon acoplable al Gundam DX.',
        status: 'Verified', source: 'Akurasu SRW Z Secrets',
        steps: [
          { cap: 34, capLabel: 'Cap. 34 (Tierra)', routeId: 'earth', kind: 'obtain', action: 'Completar la Ruta Freeden para obtener el G-Falcon.' }
        ]
      },
      {
        id: 'srwz-nirvash', name: 'Nirvash spec2 Seven Swell (Despertar)', category: 'Unidad',
        routeId: 'earth', route: 'Campaña Principal (Eureka Seven)', chapterNum: 40, chapterLabel: 'Cap. 40',
        triggerStage: 'Arco Eureka Seven', obtainStage: 'Cap. 40',
        conditions: 'Cumplir los eventos de Renton y Eureka contra los Coralians/Dewey en la campaña ZEUTH.',
        reward: 'Nirvash spec2 con ataque Seven Swell de altísimo impacto.',
        status: 'Verified', source: 'Akurasu SRW Z Secrets',
        steps: [
          { cap: 40, capLabel: 'Cap. 40', routeId: 'earth', kind: 'obtain', action: 'Despertar del Nirvash spec2 Seven Swell.' }
        ]
      },
      {
        id: 'srwz-if-route', name: 'Ruta Secreta IF (Redención de Shinn Asuka)', category: 'Escenario',
        routeId: 'if', route: 'Ruta Secreta IF (ZEUTH)', chapterNum: 20, chapterLabel: 'Caps. 20–44 → 45',
        triggerStage: 'Caps. 20–44 (Puntos IF)', obtainStage: 'Cap. 45',
        conditions: 'Acumular puntos IF eligiendo las rutas de Gundam SEED Destiny, evitando destruir aliados clave y convenciendo a Shinn y Rey Za Burrel.',
        reward: 'Desbloquea la aclamada Ruta IF de SRW Z donde Shinn, Stella, Rey y Talia se redimen junto a ZEUTH.',
        status: 'Verified', source: 'Akurasu SRW Z Secrets',
        steps: [
          { cap: 20, capLabel: 'Caps. 20–44', routeId: 'if', kind: 'trigger', action: 'Acumular puntos IF en las misiones de SEED Destiny y persuadir a Shinn/Rey.' },
          { cap: 45, capLabel: 'Cap. 45', routeId: 'if', kind: 'obtain', action: 'Se desbloquea la Ruta Secreta IF.' }
        ]
      }
    ],

    srwz2: [
      {
        id: 'srwz2-survivors', name: 'Supervivencia de Lockon / Shirley / Four', category: 'Piloto',
        routeId: 'g00', route: 'Hakai & Saisei · Rutas 00 & Geass', chapterNum: 28, chapterLabel: 'Caps. 28–42',
        triggerStage: 'Rutas Gundam 00 & Code Geass', obtainStage: 'Durante la campaña',
        conditions: 'Cumplir los flags de puntos secretos de Gundam 00 (Setsuna/Lockon vs Ali al-Saachez) y Code Geass (Lelouch/Kallen).',
        reward: 'Salva a pilotos clave y desbloquea escenas/unidades adicionales en Saisei-hen.',
        status: 'Verified', source: 'Akurasu SRW Z2 Secrets',
        steps: [
          { cap: 28, capLabel: 'Caps. 28–42', routeId: 'g00', kind: 'trigger', action: 'Elegir rutas de 00 y Geass y completar los duelos obligatorios.' }
        ]
      },
      {
        id: 'srwz2-zero-requiem', name: 'Ruta Secreta Zero Requiem (Code Geass R2)', category: 'Escenario',
        routeId: 'geass', route: 'Saisei-hen · Zero Requiem', chapterNum: 35, chapterLabel: 'Caps. 35–48 → 49',
        triggerStage: 'Caps. 35–48 (Puntos Zero Requiem)', obtainStage: 'Cap. 49',
        conditions: 'Acumular los puntos de Zero Requiem en Saisei-hen haciendo que Lelouch y Suzaku cumplan sus objetivos tácticos y diálogos secretos.',
        reward: 'Ruta alternativa de Code Geass R2 donde Lelouch (Shinkiro) y Suzaku (Lancelot Albion) permanecen en tu ejército.',
        status: 'Verified', source: 'Akurasu SRW Z2 Saisei-hen Secrets',
        steps: [
          { cap: 35, capLabel: 'Caps. 35–48 (Saisei)', routeId: 'geass', kind: 'trigger', action: 'Reunir los puntos de Zero Requiem en las rutas de Code Geass.' },
          { cap: 49, capLabel: 'Cap. 49 (Saisei)', routeId: 'geass', kind: 'obtain', action: 'Se activa la Ruta Secreta Zero Requiem.' }
        ]
      },
      {
        id: 'srwz2-spiral', name: 'Final Espiral Completo (Tengen Toppa Gurren Lagann)', category: 'Arma',
        routeId: 'spiral', route: 'Saisei-hen · Recta Final', chapterNum: 50, chapterLabel: 'Caps. 50–58 → 59',
        triggerStage: 'Caps. 50–58 (Arco Anti-Spiral)', obtainStage: 'Cap. 59',
        conditions: 'Entrenar a Simon (Gurren Lagann) y cumplir los eventos contra el Anti-Spiral en la recta final de Saisei-hen.',
        reward: 'Desbloqueo completo de Tengen Toppa Gurren Lagann y Super Tengen Toppa Giga Drill Break.',
        status: 'Verified', source: 'Akurasu SRW Z2 Saisei-hen Secrets',
        steps: [
          { cap: 59, capLabel: 'Cap. 59 (Final)', routeId: 'spiral', kind: 'obtain', action: 'Simon despierta el poder espiral completo contra el Anti-Spiral.' }
        ]
      }
    ],

    srwux: [
      {
        id: 'srwux-fafner', name: 'Supervivencia de Pilotos de Fafner (Tatsumiya)', category: 'Piloto',
        routeId: 'fafner', route: 'Arco Fafner', chapterNum: 16, chapterLabel: 'Caps. 16–44',
        triggerStage: 'Caps. 16–44 (Puntos Fafner)', obtainStage: 'A lo largo de la campaña',
        conditions: 'Acumular puntos secretos de Fafner derrotando Festum con Kazuki, Soushi y los pilotos de la isla Tatsumiya en sus mapas clave.',
        reward: 'Salva a Shouko, Kouyou y pilotos de Tatsumiya cambiando el destino de la serie.',
        status: 'Verified', source: 'Akurasu SRW UX Secrets',
        steps: [
          { cap: 16, capLabel: 'Caps. 16–44 (Fafner)', routeId: 'fafner', kind: 'trigger', action: 'Mantener activos los kills y conversaciones de los pilotos Fafner.' }
        ]
      },
      {
        id: 'srwux-yf29', name: 'YF-29 Durandal (Alto Saotome)', category: 'Unidad',
        routeId: 'macross', route: 'Arco Macross Frontier Movie', chapterNum: 34, chapterLabel: 'Caps. 34–42 → 43',
        triggerStage: 'Caps. 34–42', obtainStage: 'Cap. 43',
        conditions: 'Seguir la ruta de Macross Frontier y cumplir el puntaje secreto de Alto Saotome.',
        reward: 'Alto recibe el YF-29 Durandal (Wings of Goodbye).',
        status: 'Verified', source: 'Akurasu SRW UX Secrets',
        steps: [
          { cap: 43, capLabel: 'Cap. 43 (Macross)', routeId: 'macross', kind: 'obtain', action: 'YF-29 Durandal se incorpora al escuadrón.' }
        ]
      },
      {
        id: 'srwux-therion', name: 'Reclutar a Master Therion (Liber Legis)', category: 'Unidad',
        routeId: 'demonbane', route: 'Arco Demonbane', chapterNum: 25, chapterLabel: 'Caps. 25–46 → 47',
        triggerStage: 'Caps. 25–46', obtainStage: 'Cap. 47',
        conditions: 'Hacer que Kurou (Demonbane) combata y derrote a Master Therion en cada encuentro del arco Demonbane.',
        reward: 'Master Therion y el Liber Legis se unen como aliados permanentes.',
        status: 'Verified', source: 'Akurasu SRW UX Secrets',
        steps: [
          { cap: 25, capLabel: 'Caps. 25–46 (Demonbane)', routeId: 'demonbane', kind: 'trigger', action: 'Kurou combate y remata a Master Therion en todos los encuentros.' },
          { cap: 47, capLabel: 'Cap. 47', routeId: 'demonbane', kind: 'obtain', action: 'Master Therion (Liber Legis) se une a tu bando.' }
        ]
      }
    ],

    srwv: [
      {
        id: 'srwv-fazz-black', name: 'Full Armor ZZ Gundam + Black Might Gaine', category: 'Unidad',
        routeId: 'common', route: 'Campaña Principal', chapterNum: 30, chapterLabel: 'Caps. 30–40 → 41',
        triggerStage: 'Caps. 30–40 (Puntos de Ace / Secretos)', obtainStage: 'Cap. 41',
        conditions: 'Conseguir estatus Ace en Judau Ashta y Maito Senpuuji + activar sus encuentros secretos en el arco medio.',
        reward: 'Full Armor ZZ Gundam y Black Might Gaine permanentes.',
        status: 'Verified', source: 'Akurasu SRW V Secrets',
        steps: [
          { cap: 30, capLabel: 'Caps. 30–40', routeId: 'common', kind: 'trigger', action: 'Subir a Judau y Maito a Ace y cumplir los diálogos de batalla.' },
          { cap: 41, capLabel: 'Cap. 41', routeId: 'common', kind: 'obtain', action: 'Se desbloquean Full Armor ZZ y Black Might Gaine.' }
        ]
      },
      {
        id: 'srwv-mazinger-zero', name: 'Mazinger ZERO Jugable Permanente', category: 'Unidad',
        routeId: 'common', route: 'Campaña Principal', chapterNum: 42, chapterLabel: 'Cap. 42 → 45',
        triggerStage: 'Cap. 42+', obtainStage: 'Cap. 45',
        conditions: 'Conseguir estatus Ace en Kouji y Tetsuya y cumplir el evento de despertar de Mazinger ZERO.',
        reward: 'Mazinger ZERO jugable de forma permanente (una de las unidades más poderosas de la trilogía VXT).',
        status: 'Verified', source: 'Akurasu SRW V Secrets',
        steps: [
          { cap: 42, capLabel: 'Cap. 42', routeId: 'common', kind: 'trigger', action: 'Kouji y Tetsuya con Ace activan el flag de Mazinger ZERO.' },
          { cap: 45, capLabel: 'Cap. 45', routeId: 'common', kind: 'obtain', action: 'Mazinger ZERO queda desbloqueado permanentemente.' }
        ]
      },
      {
        id: 'srwv-true-end', name: 'Final Verdadero (Puntos de Nine)', category: 'Escenario',
        routeId: 'true', route: 'Final Verdadero', chapterNum: 51, chapterLabel: 'Caps. 01–50 → 51–52',
        triggerStage: 'Toda la Campaña (Puntos de Nine ≥ 25)', obtainStage: 'Caps. 51–52',
        conditions: 'Acumular suficientes Puntos de Nine (Factory Scenarios, SR Points y Aces) antes de la decisión del Cap. 50.',
        reward: 'Accedes a los escenarios 51–52 del Final Verdadero (IF Route).',
        status: 'Verified', source: 'Akurasu SRW V Secrets',
        steps: [
          { cap: 50, capLabel: 'Caps. 01–50', routeId: 'true', kind: 'trigger', action: 'Acumular ≥ 25 Puntos de Nine y SR Points altos.' },
          { cap: 51, capLabel: 'Caps. 51–52', routeId: 'true', kind: 'obtain', action: 'Elegir la opción del Final Verdadero.' }
        ]
      }
    ],

    srwx: [
      {
        id: 'srwx-sirbine', name: 'Sirbine (Shou Zama)', category: 'Unidad',
        routeId: 'byston', route: 'Arco Byston Well', chapterNum: 30, chapterLabel: 'Cap. 30 → 36',
        triggerStage: 'Cap. 30+ (Shou Ace / Byston Well)', obtainStage: 'Cap. 36',
        conditions: 'Entrenar a Shou Zama hasta Ace y elegir las rutas de Byston Well enfrentando a Todd Guinness.',
        reward: 'Obtienes el legendario Aura Battler Sirbine.',
        status: 'Verified', source: 'Akurasu SRW X Secrets',
        steps: [
          { cap: 30, capLabel: 'Cap. 30 (Byston Well)', routeId: 'byston', kind: 'trigger', action: 'Shou Zama Ace + combates contra Todd Guinness.' },
          { cap: 36, capLabel: 'Cap. 36', routeId: 'byston', kind: 'obtain', action: 'Desbloqueas el Sirbine.' }
        ]
      },
      {
        id: 'srwx-hinu-nightingale', name: 'Hi-Nu Gundam + Nightingale', category: 'Unidad',
        routeId: 'uc', route: 'Arco Universal Century', chapterNum: 38, chapterLabel: 'Cap. 38 → 42',
        triggerStage: 'Cap. 38+', obtainStage: 'Cap. 42',
        conditions: 'Alcanzar estatus Ace con Amuro Ray y Char Aznable y completar los escenarios secretos de Universal Century.',
        reward: 'Obtienes tanto el Hi-Nu Gundam como el Nightingale.',
        status: 'Verified', source: 'Akurasu SRW X Secrets',
        steps: [
          { cap: 38, capLabel: 'Cap. 38 (UC)', routeId: 'uc', kind: 'trigger', action: 'Amuro y Char con estatus Ace antes del escenario secreto UC.' },
          { cap: 42, capLabel: 'Cap. 42', routeId: 'uc', kind: 'obtain', action: 'Recibes Hi-Nu Gundam y Nightingale.' }
        ]
      },
      {
        id: 'srwx-todd-master', name: 'Reclutamiento de Todd Guinness y Secretos de Al-Warth', category: 'Unidad',
        routeId: 'byston', route: 'Arco Al-Warth', chapterNum: 28, chapterLabel: 'Caps. 28–42 → 43',
        triggerStage: 'Caps. 28–42', obtainStage: 'Cap. 43',
        conditions: 'Completar los encuentros de Shou contra Todd y cumplir los puntos de secreto de Al-Warth.',
        reward: 'Todd Guinness (Bierres / Dunbine) se une como aliado.',
        status: 'Verified', source: 'Akurasu SRW X Secrets',
        steps: [
          { cap: 43, capLabel: 'Cap. 43', routeId: 'byston', kind: 'obtain', action: 'Todd Guinness se une a tu escuadrón.' }
        ]
      }
    ],

    srwt: [
      {
        id: 'srwt-gespenst', name: 'Gespenst (Invitado VTX / Gilliam)', category: 'Unidad',
        routeId: 'bonus', route: 'Escenario Extra Temprano', chapterNum: 2, chapterLabel: 'Cap. 02+',
        triggerStage: 'Inicio / Bonus Scenario', obtainStage: 'Cap. 02+',
        conditions: 'Completar el escenario especial de reserva/actualización en el inicio de campaña.',
        reward: 'Gespenst clásico disponible desde el comienzo del juego.',
        status: 'Verified', source: 'Akurasu SRW T Secrets',
        steps: [
          { cap: 2, capLabel: 'Cap. 02+', routeId: 'bonus', kind: 'obtain', action: 'Completar escenario bonus para añadir el Gespenst.' }
        ]
      },
      {
        id: 'srwt-master-asia', name: 'Master Asia (Master Gundam)', category: 'Unidad',
        routeId: 'ggundam', route: 'Arco G Gundam', chapterNum: 32, chapterLabel: 'Cap. 32 → 40',
        triggerStage: 'Cap. 32+ (Domon Ace + Puntos G Gundam)', obtainStage: 'Cap. 40',
        conditions: 'Subir a Domon a Ace, elegir las rutas de G Gundam y hacer que Domon derrote a Master Asia en todos sus duelos.',
        reward: 'Master Asia se une permanentemente con el Master Gundam.',
        status: 'Verified', source: 'Akurasu SRW T Secrets',
        steps: [
          { cap: 32, capLabel: 'Cap. 32 (G Gundam)', routeId: 'ggundam', kind: 'trigger', action: 'Domon Ace + derrotar a Master Asia siempre con Domon.' },
          { cap: 40, capLabel: 'Cap. 40', routeId: 'ggundam', kind: 'obtain', action: 'Master Asia y Master Gundam se unen al equipo.' }
        ]
      },
      {
        id: 'srwt-true-if', name: 'Final Secreto de la Tierra (Ruta IF)', category: 'Escenario',
        routeId: 'true', route: 'Ruta Secreta IF', chapterNum: 48, chapterLabel: 'Cap. 48 → 51–52',
        triggerStage: 'Cap. 48 (Decisión + Puntos IF)', obtainStage: 'Caps. 51–52',
        conditions: 'Acumular al menos 4 puntos IF (SR Points, Aces y decisiones de campaña) antes del Cap. 48 y elegir la opción secreta.',
        reward: 'Desbloquea la Ruta IF con escenarios 51–52 y jefe final extendido.',
        status: 'Verified', source: 'Akurasu SRW T Secrets',
        steps: [
          { cap: 48, capLabel: 'Cap. 48', routeId: 'true', kind: 'trigger', action: 'Tener ≥ 4 puntos IF y seleccionar la ruta secreta.' },
          { cap: 51, capLabel: 'Caps. 51–52', routeId: 'true', kind: 'obtain', action: 'Se desbloquean los capítulos finales de la Ruta IF.' }
        ]
      }
    ],

    srw30: [
      {
        id: 'srw30-mazinkaiser', name: 'Mazinkaiser (Infinitism)', category: 'Unidad',
        routeId: 'earth', route: 'Área Tierra / Fotónica', chapterNum: 20, chapterLabel: 'Misión Relic / Fotónica',
        triggerStage: 'Misión Secundaria de Mazinkaiser', obtainStage: 'Al completar la misión',
        conditions: 'Entrenar a Kouji Kabuto (≥ 30 kills / Ace) y despejar las misiones de Mazinger Z en el Área Tierra para desbloquear la misión de Mazinkaiser.',
        reward: 'Mazinkaiser (Infinitism) con Kaiser Nova y enorme poder de fuego.',
        status: 'Verified', source: 'Akurasu SRW 30 Secrets',
        steps: [
          { cap: 20, capLabel: 'Área Tierra', routeId: 'earth', kind: 'trigger', action: 'Completar la cadena de misiones del Laboratorio Fotónico con Kouji.' },
          { cap: 25, capLabel: 'Misión Mazinkaiser', routeId: 'earth', kind: 'obtain', action: 'Desbloquear y conservar a Mazinkaiser (Infinitism).' }
        ]
      },
      {
        id: 'srw30-v2ab', name: 'V2 Assault Buster Gundam', category: 'Unidad',
        routeId: 'space', route: 'Área Espacio / Victory', chapterNum: 30, chapterLabel: 'Misión Mejora V2',
        triggerStage: 'Arco Zanscare (Área Espacio)', obtainStage: 'Misión Mejora V2',
        conditions: 'Entrenar a Uso Ewin y completar las misiones secundarias de Victory Gundam en el Área Espacio.',
        reward: 'V2 Gundam recibe el paquete completo Assault Buster.',
        status: 'Verified', source: 'Akurasu SRW 30 Secrets',
        steps: [
          { cap: 30, capLabel: 'Área Espacio (Victory)', routeId: 'space', kind: 'obtain', action: 'Completar la misión de mejora V2 Assault Buster.' }
        ]
      },
      {
        id: 'srw30-phenex-fahsk', name: 'Unicorn Gundam 03 Phenex + Full Armor Hyaku Shiki Kai', category: 'Unidad',
        routeId: 'space', route: 'Área Espacio / UC', chapterNum: 35, chapterLabel: 'Misiones Secretas UC',
        triggerStage: 'Arco Gundam NT & Zeta', obtainStage: 'Misiones Secretas UC',
        conditions: 'Completar las misiones de Jona Basta (Narrative) y Quattro Bajeena con estatus Ace para desbloquear las misiones secretas UC.',
        reward: 'Phenex (Rita/Jona) y Full Armor Hyaku Shiki Kai permanentes.',
        status: 'Verified', source: 'Akurasu SRW 30 Secrets',
        steps: [
          { cap: 35, capLabel: 'Área Espacio (UC)', routeId: 'space', kind: 'obtain', action: 'Despejar las misiones secundarias de Gundam NT y Zeta.' }
        ]
      },
      {
        id: 'srw30-true-route', name: 'Ruta Verdadera (Final Completo Dreisstrager)', category: 'Escenario',
        routeId: 'true', route: 'Misiones Finales / True Route', chapterNum: 50, chapterLabel: 'Clímax Final',
        triggerStage: 'Decisión Final (Tras despejar áreas clave)', obtainStage: 'Escenarios Finales',
        conditions: 'Completar las misiones clave de todas las áreas y elegir la opción de confrontación total en el clímax de la Dreisstrager.',
        reward: 'Escenario final verdadero y cierre extendido del 30° aniversario.',
        status: 'Verified', source: 'Akurasu SRW 30 Secrets',
        steps: [
          { cap: 50, capLabel: 'Clímax Final', routeId: 'true', kind: 'obtain', action: 'Elegir la ruta de enfrentamiento verdadero en el mapa de campaña.' }
        ]
      }
    ],

    srwy: [
      {
        id: 'srwy-aerial-rebuild', name: 'Gundam Aerial Rebuild (Permet Score 8)', category: 'Unidad',
        routeId: 'wfm', route: 'Arco Witch from Mercury', chapterNum: 22, chapterLabel: 'Arco Medio (Plant Quetta)',
        triggerStage: 'Misiones Asticassia / Plant Quetta', obtainStage: 'Arco Medio',
        conditions: 'Completar los duelos de Suletta Mercury en Asticassia y Plant Quetta manteniendo alto su conteo de derribos.',
        reward: 'Gundam Aerial evoluciona a Aerial Rebuild con máxima potencia de GUND-BIT.',
        status: 'Secondary Source', source: 'Guía SRW Y (2025)',
        steps: [
          { cap: 22, capLabel: 'Misiones Plant Quetta', routeId: 'wfm', kind: 'obtain', action: 'Completar el arco de Asticassia/Plant Quetta con Suletta.' }
        ]
      },
      {
        id: 'srwy-kaiser-gridknight', name: 'Kaiser Gridknight (Combinación Dynazenon)', category: 'Unidad',
        routeId: 'gridman', route: 'Arco SSSS.DYNAZENON', chapterNum: 28, chapterLabel: 'Arco Medio-Final',
        triggerStage: 'Misiones Kaiju (Dynazenon)', obtainStage: 'Arco Medio-Final',
        conditions: 'Desplegar al equipo Dynazenon y a Knight en los combates contra los Kaiju Eugenicists.',
        reward: 'Habilita la combinación Kaiser Gridknight y Rex Gridfire.',
        status: 'Secondary Source', source: 'Guía SRW Y (2025)',
        steps: [
          { cap: 28, capLabel: 'Arco Dynazenon', routeId: 'gridman', kind: 'obtain', action: 'Completar los eventos de Knight y Dynazenon para activar Kaiser Gridknight.' }
        ]
      },
      {
        id: 'srwy-jet-jaguar-pp', name: 'Protocolo Ortogonal (Jet Jaguar PP)', category: 'Arma',
        routeId: 'godzilla', route: 'Arco Godzilla Singular Point', chapterNum: 36, chapterLabel: 'Clímax Godzilla',
        triggerStage: 'Misiones Red Dust / Kaiju', obtainStage: 'Clímax Godzilla',
        conditions: 'Cumplir los objetivos de investigación del Polvo Rojo y desplegar a Jet Jaguar frente a Godzilla Ultima.',
        reward: 'Desbloquea el ataque definitivo Diagonalizer / Protocolo Ortogonal.',
        status: 'Secondary Source', source: 'Guía SRW Y (2025)',
        steps: [
          { cap: 36, capLabel: 'Clímax Godzilla', routeId: 'godzilla', kind: 'obtain', action: 'Activar el Protocolo Ortogonal con Jet Jaguar PP frente a Godzilla Ultima.' }
        ]
      }
    ]
  };

  // Integrar todos los juegos adicionales en SECRETS_DB
  Object.keys(EXTRA_GAMES_SECRETS).forEach(function (gid) {
    NS.SECRETS_DB[gid] = EXTRA_GAMES_SECRETS[gid];
  });
})(window);
