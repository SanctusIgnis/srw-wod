/* =============================================================================
 * SRW WoD — BASE DE DATOS: MASOU KISHIN II: REVELATION OF EVIL GOD (PSP, 2012)
 * Enciclopedia Táctica de Grado GBA (Saga Masou Kishin · La Gias):
 * - 14 Unidades icónicas (Cybuster, Zelvoid, Gaddess, Granveil, Zamzeed,
 *   Valsione R, Jaohm, Diablo, Delgiran, Gadifall, Norls Rei, Zelvoid Vast,
 *   Nagzart, Avatar de Volkruss / Varkus).
 * - 17 Pilotos y personajes (Playable, Enemy y NPC) con stats, terreno,
 *   habilidades, 6 Spirit Commands, Ace Bonus y biografía completa.
 * - 3 Arcos de campaña (15 escenarios clave), Secretos por ruta (Akurasu-grade),
 *   Recomendaciones de mejora y pilotos, Lore, Guía Maestra GameFAQs-grade,
 *   Ataques Combinados, Historiales, NG+ y Logros.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_ROUTES = NS.SECRETS_ROUTES || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_RECOMMENDATIONS = NS.UNIT_RECOMMENDATIONS || {};
  NS.PILOT_RECOMMENDATIONS = NS.PILOT_RECOMMENDATIONS || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {} };
  NS.GUIDES_DB = NS.GUIDES_DB || {};
  NS.COMBAT_DB = NS.COMBAT_DB || { combinedAttacks: {} };
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.EXPECTED_COVERAGE = NS.EXPECTED_COVERAGE || {};

  // ---------------------------------------------------------------------------
  // 1. REGISTRO PRINCIPAL DE MASOU KISHIN II (PSP, 2012)
  // ---------------------------------------------------------------------------
  NS.GAMES_DB.mk2 = {
    id: 'mk2',
    shortCode: 'MK II',
    title: 'Masou Kishin II: Revelation of Evil God',
    jpTitle: 'スーパーロボット大戦OGサーガ 魔装機神II REVELATION OF EVIL GOD',
    platform: 'PlayStation Portable (PSP)',
    year: 2012,
    era: 'Saga Masou Kishin · La Gias',
    developer: 'Winkysoft / B.B. Studio',
    publisher: 'Bandai Namco Games',
    accent: 'amber',
    maxUpgradeBars: 10,
    hasSpecialMode: false,
    raGameId: 0,
    features: {
      wGauge: false,
      parts: true,
      pp: false,
      bm: false,
      combos: true,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: 'SAGA MASOU KISHIN · LA GIAS — ANTIRAS SQUAD, ZELVOID Y EL DESPERTAR DEL DIOS MALVADO (PSP, 2012)',
    heroDesc: 'Secuela directa de The Lord of Elemental ambientada en el mundo subterráneo de La Gias. Tras la fundación oficial del Antiras Squad por el Reino de Langran, Masaki Andoh y los pilotos de los Elemental Lords deben hacer frente a la irrupción del enigmático Eran Xenosakis y su Masouki prototipo Zelvoid, las tensiones geopolíticas entre Langran, Shutedonias y Bagunia, y el resurgimiento definitivo del Culto de Volkruss (Evil God). Incorpora el sistema de Prana, bonos direccionales de flanco y espalda, afinidades elementales y evolución de armas por Rank-Up.',
    featuredUnitIds: ['cybuster-mk2', 'zelvoid-mk2', 'gaddess-mk2', 'granveil-mk2'],
    featuredPilotIds: ['masaki-mk2', 'eran-mk2', 'tytti-mk2', 'yanglong-mk2'],

    // =========================================================================
    // UNIDADES / MASOUKISHIN Y MASOUKI DE LA GIAS (14)
    // =========================================================================
    units: [
      {
        id: 'cybuster-mk2', name: 'Cybuster', jp: 'サイバスター', romaji: 'Saibasutaa', code: 'MASOU-WIND',
        aliases: ['Elemental Lord of Wind', 'Cybuster (MK II)', 'Cybird'],
        type: 'Masou Kishin (Viento · Alto Rango)', faction: 'Antiras Squad / Reino de Langran', pilotId: 'masaki-mk2',
        height: '28.48m', weight: '38.4t', status: 'Verified',
        stats: { hp: 5200, en: 220, armor: 1320, mob: 158, move: 8, wSpace: 0, size: 'M', cost: 8500 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Espíritu Elemental: Cyfis (Viento)', 'Transformación Cybird', 'Prana Converter', 'Familiares (Kuro y Shiro)', 'Rank-Up: Cosmo Nova'],
        weapons: [
          { name: 'Discutter', tags: ['M', 'P'], atk: 2700, range: '1', hit: '+40', crit: '+30', cost: '0', will: '-' },
          { name: 'High Familiar', tags: ['R', 'P'], atk: 3200, range: '1-6', hit: '+45', crit: '+20', cost: '20 MG', will: '-' },
          { name: 'Cyflash', tags: ['R', 'MAP', 'P'], atk: 3400, range: '1-5', hit: '+35', crit: '+10', cost: '45 MG', will: '110' },
          { name: 'Akashic Buster', tags: ['M', 'P', 'B'], atk: 4900, range: '1-4', hit: '+30', crit: '+25', cost: '55 MG', will: '120' },
          { name: 'Ranbu no Tachi / Cosmo Nova', tags: ['M', 'P', 'B'], atk: 6400, range: '1-2', hit: '+35', crit: '+40', cost: '85 MG', will: '135' }
        ],
        lore: 'El Elemental Lord del Viento contratado con el gran espíritu Cyfis y buque insignia del recién formado Antiras Squad. En Masou Kishin II su dominio del Prana le permite desbloquear el Rank-Up definitivo de Cosmo Nova y técnicas de espada de alta velocidad para rivalizar directamente con el Zelvoid de Eran Xenosakis.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2', 'srw_wiki'],
        auditNote: 'Dimensiones oficiales de La Gias (28.48m / 38.4t). Cyflash mantiene fuego amigo nulo (IFF), siendo el mejor ataque MAP táctico del juego.'
      },
      {
        id: 'zelvoid-mk2', name: 'Zelvoid', jp: 'ゼルヴォイド', romaji: 'Zeruvoido', code: 'MASOU-VOID',
        aliases: ['Masouki del Vacío', 'Elemental Machine of Nothingness', 'Zelvoid (Eran)'],
        type: 'Masouki Prototipo (Vacío / Oscuro)', faction: 'Familia Xenosakis / Independiente', pilotId: 'eran-mk2',
        height: '29.2m', weight: '41.6t', status: 'Verified',
        stats: { hp: 5600, en: 240, armor: 1450, mob: 162, move: 8, wSpace: 0, size: 'M', cost: 9200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['Espíritu del Vacío (Sin Atributo Elemental)', 'Prana Amplifier', 'Resistencia Elemental Universal', 'Reclutable en Ruta Zelvoid / Secreta'],
        weapons: [
          { name: 'Void Saber', tags: ['M', 'P'], atk: 2950, range: '1', hit: '+45', crit: '+35', cost: '0', will: '-' },
          { name: 'Astral Bit', tags: ['R', 'P'], atk: 3450, range: '1-6', hit: '+40', crit: '+25', cost: '25 MG', will: '-' },
          { name: 'Void Slash', tags: ['M', 'P', 'B'], atk: 4600, range: '1-3', hit: '+35', crit: '+35', cost: '45 MG', will: '115' },
          { name: 'Hyper Nova', tags: ['R', 'P', 'B'], atk: 6200, range: '1-5', hit: '+30', crit: '+35', cost: '80 MG', will: '130' }
        ],
        lore: 'Masouki experimental construido en secreto a partir de planos prohibidos de alquimia para replicar y superar a los cuatro Masou Kishin sin depender de los cuatro elementos clásicos. Pilotado por Eran Xenosakis, actúa como némesis de Masaki durante la campaña y puede unirse al Antiras Squad al cumplir la ruta secreta de Zelvoid.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2', 'srw_wiki'],
        auditNote: 'Debut absoluto en Masou Kishin II (PSP, 2012). Su atributo neutro evita penalizaciones en la rueda elemental de La Gias.'
      },
      {
        id: 'gaddess-mk2', name: 'Gaddess', jp: 'ガッデス', romaji: 'Gaddesu', code: 'MASOU-WATER',
        aliases: ['Elemental Lord of Water', 'Gaddess (Tytti)'],
        type: 'Masou Kishin (Agua · Alto Rango)', faction: 'Antiras Squad / Reino de Langran', pilotId: 'tytti-mk2',
        height: '28.5m', weight: '39.8t', status: 'Verified',
        stats: { hp: 5000, en: 245, armor: 1300, mob: 142, move: 7, wSpace: 0, size: 'M', cost: 8200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'S', spc: 'A' },
        specials: ['Espíritu Elemental: Gad (Agua)', 'Prana Converter', 'Especialista Largo Alcance y Control', 'Rank-Up: Fenrir Crash'],
        weapons: [
          { name: 'Trident', tags: ['M', 'P'], atk: 2500, range: '1-2', hit: '+35', crit: '+20', cost: '0', will: '-' },
          { name: 'Hydro Pressure', tags: ['R', 'P'], atk: 3300, range: '1-6', hit: '+35', crit: '+15', cost: '25 MG', will: '-' },
          { name: 'Hail Calamity', tags: ['R', 'MAP'], atk: 3800, range: '2-6', hit: '+30', crit: '+15', cost: '50 MG', will: '115' },
          { name: 'Fenrir Crash', tags: ['R', 'P', 'B'], atk: 5900, range: '1-6', hit: '+35', crit: '+30', cost: '75 MG', will: '130' }
        ],
        lore: 'El Elemental Lord del Agua vinculado al gran espíritu Gad y pilotado por Tytti Noorbuck. Destaca por su precisión a distancia, su enorme reserva de MG/Prana y sus devastadores conjuros criogénicos como Hail Calamity y el ataque definitivo Fenrir Crash.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2', 'srw_wiki'],
        auditNote: 'Dominio absoluto en mapas acuáticos (S en Agua) y pieza clave para castigar unidades de elemento Fuego.'
      },
      {
        id: 'granveil-mk2', name: 'Granveil', jp: 'グランヴェール', romaji: 'Guranveeru', code: 'MASOU-FIRE',
        aliases: ['Elemental Lord of Fire', 'Granveil (Yang Long)'],
        type: 'Masou Kishin (Fuego · Alto Rango)', faction: 'Antiras Squad / Reino de Langran', pilotId: 'yanglong-mk2',
        height: '29.7m', weight: '44.5t', status: 'Verified',
        stats: { hp: 5500, en: 230, armor: 1480, mob: 138, move: 7, wSpace: 0, size: 'M', cost: 8400 },
        terrain: { air: 'A', gnd: 'S', wtr: 'C', spc: 'A' },
        specials: ['Espíritu Elemental: Granva (Fuego)', 'Prana Converter', 'Alta Potencia de Fuego', 'Rank-Up: Kalorific Smash'],
        weapons: [
          { name: 'Flame Sword', tags: ['M', 'P'], atk: 2850, range: '1', hit: '+35', crit: '+25', cost: '0', will: '-' },
          { name: 'Mega Smasher', tags: ['R'], atk: 3750, range: '2-7', hit: '+25', crit: '+20', cost: '30 MG', will: '105' },
          { name: 'Fire Tempest', tags: ['R', 'MAP'], atk: 4100, range: '1-5', hit: '+25', crit: '+20', cost: '55 MG', will: '115' },
          { name: 'Kalorific Smash', tags: ['M', 'P', 'B'], atk: 6350, range: '1-3', hit: '+30', crit: '+35', cost: '80 MG', will: '135' }
        ],
        lore: 'El Elemental Lord del Fuego contratado con el gran espíritu Granva y comandado por el maestro de artes marciales Yang Long Huang. Su potencia ofensiva bruta es la más elevada entre los cuatro Masou Kishin originales, ideal para derribar acorazados y avatares del Dios Malvado.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2', 'srw_wiki'],
        auditNote: 'Su debilidad natural en terreno Agua (C) exige equipar módulos o mantenerlo en vuelo sobre zonas costeras.'
      },
      {
        id: 'zamzeed-mk2', name: 'Zamzeed', jp: 'ザムジード', romaji: 'Zamujuudo', code: 'MASOU-EARTH',
        aliases: ['Elemental Lord of Earth', 'Zamzeed (Mio)'],
        type: 'Masou Kishin (Tierra · Alto Rango)', faction: 'Antiras Squad / Reino de Langran', pilotId: 'mio-mk2',
        height: '31.4m', weight: '61.2t', status: 'Verified',
        stats: { hp: 6600, en: 215, armor: 1850, mob: 112, move: 6, wSpace: 0, size: 'L', cost: 8100 },
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'B' },
        specials: ['Espíritu Elemental: Zamju (Tierra)', 'Autorreparación Telúrica (HP Regen)', 'Prana Converter', 'Rank-Up: Resonant Quake'],
        weapons: [
          { name: 'Super Vibration Fist', tags: ['M', 'P'], atk: 3200, range: '1', hit: '+35', crit: '+25', cost: '10 MG', will: '-' },
          { name: 'Cassini Crush', tags: ['M', 'P'], atk: 4200, range: '1-2', hit: '+30', crit: '+20', cost: '35 MG', will: '110' },
          { name: 'Resonant Quake', tags: ['R', 'MAP', 'B'], atk: 4500, range: '1-5', hit: '+30', crit: '+20', cost: '55 MG', will: '120' },
          { name: 'Gokakuryoku Chou Shindou Ken', tags: ['M', 'P', 'B'], atk: 6150, range: '1', hit: '+35', crit: '+35', cost: '75 MG', will: '130' }
        ],
        lore: 'El Elemental Lord de la Tierra vinculado al espíritu Zamju y pilotado por Mio Sasuga. Es el tanque defensivo supremo del Antiras Squad, capaz de absorber embestidas frontales, regenerar su estructura al tocar tierra firme y desatar terremotos sónicos con Resonant Quake.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2', 'srw_wiki'],
        auditNote: 'El daño de Resonant Quake escala extraordinariamente sobre enemigos en tierra firme.'
      },
      {
        id: 'valsione-r-mk2', name: 'Valsione R', jp: 'ヴァルシオーネR', romaji: 'Varushioone Aaru', code: 'DCX-002R',
        aliases: ['Valsione Remodeled', 'Valsione R (Lune)'],
        type: 'Mecha Humanoide Especial (Superficie)', faction: 'Antiras Squad / Invitada de la Superficie', pilotId: 'lune-mk2',
        height: '24.8m', weight: '42.4t', status: 'Verified',
        stats: { hp: 4900, en: 225, armor: 1300, mob: 156, move: 8, wSpace: 0, size: 'M', cost: 7900 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Origen Terrestre (Bian Zoldark)', 'Sinergia Psy-Blaster MAP', 'Alta Evasión', 'Rank-Up: Cross Masher'],
        weapons: [
          { name: 'Divine Arm', tags: ['M', 'P'], atk: 2750, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Hyper Beam Cannon', tags: ['R'], atk: 3300, range: '2-6', hit: '+30', crit: '+15', cost: '20 MG', will: '-' },
          { name: 'Psy Blaster', tags: ['R', 'MAP', 'P'], atk: 3500, range: '1-5', hit: '+35', crit: '+15', cost: '45 MG', will: '110' },
          { name: 'Cross Masher', tags: ['R', 'P', 'B'], atk: 5450, range: '1-5', hit: '+35', crit: '+30', cost: '65 MG', will: '125' },
          { name: 'Engetsu Sappou', tags: ['M', 'P', 'B'], atk: 5850, range: '1', hit: '+40', crit: '+35', cost: '70 MG', will: '130' }
        ],
        lore: 'Versión estilizada y reconstruida por la alquimia de Langran del Valsione creado por el Dr. Bian Zoldark. Pilotado por Lune Zoldark, conserva su legendario Psy Blaster (MAP sin fuego amigo) y el mortal Cross Masher para flanquear en pareja junto al Cybuster.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2', 'srw_wiki'],
        auditNote: 'Al no depender de un espíritu elemental de La Gias, no sufre desventajas elementales directas.'
      },
      {
        id: 'jaohm-mk2', name: 'Jaohm', jp: 'ジャオーム', romaji: 'Jaoomu', code: 'MK-JAOHM',
        aliases: ['Masouki Jaohm', 'Jaohm (Fang)'],
        type: 'Masouki de Combate (Fuego · Bajo Rango)', faction: 'Antiras Squad / Reino de Langran', pilotId: 'fang-mk2',
        height: '26.2m', weight: '37.9t', status: 'Verified',
        stats: { hp: 4700, en: 195, armor: 1360, mob: 136, move: 7, wSpace: 0, size: 'M', cost: 6800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'B' },
        specials: ['Espíritu Elemental: Fuego (Bajo Rango)', 'Alta Eficiencia en Combate Cercano', 'Rank-Up: Hien Reppuzan'],
        weapons: [
          { name: 'Laser Blade', tags: ['M', 'P'], atk: 2600, range: '1', hit: '+40', crit: '+25', cost: '0', will: '-' },
          { name: 'Hyper Railgun', tags: ['R', 'P'], atk: 3050, range: '1-5', hit: '+30', crit: '+15', cost: '15 MG', will: '-' },
          { name: 'Hien Reppuzan', tags: ['M', 'P', 'B'], atk: 4950, range: '1-2', hit: '+35', crit: '+30', cost: '50 MG', will: '120' }
        ],
        lore: 'Masouki de fuego de vanguardia asignado a Fang Zan Bisias tras la reestructuración del Antiras Squad. Combina movilidad equilibrada, costes económicos de MG y una letal técnica de espada ardiente ideal para flanqueos.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'],
        auditNote: 'Excelente unidad de apoyo ofensivo en rutas divididas cuando Granveil no está disponible.'
      },
      {
        id: 'diablo-mk2', name: 'Diablo', jp: 'ディアブロ', romaji: 'Diaburo', code: 'MK-DIABLO',
        aliases: ['Masouki Diablo', 'Diablo (Precia)'],
        type: 'Masouki de Espada (Viento · Bajo Rango)', faction: 'Antiras Squad / Casa Zenosakis', pilotId: 'precia-mk2',
        height: '25.8m', weight: '35.2t', status: 'Verified',
        stats: { hp: 4400, en: 200, armor: 1180, mob: 152, move: 8, wSpace: 0, size: 'M', cost: 6600 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'B' },
        specials: ['Espíritu Elemental: Viento (Bajo Rango)', 'Alta Evasión Aérea', 'Esgrima Zenosakis (Kurumiwari)'],
        weapons: [
          { name: 'Linear Railgun', tags: ['R', 'P'], atk: 2450, range: '1-5', hit: '+35', crit: '+15', cost: '10 MG', will: '-' },
          { name: 'Sonic Blade', tags: ['M', 'P'], atk: 2900, range: '1', hit: '+45', crit: '+30', cost: '10 MG', will: '-' },
          { name: 'Kurumiwari Ningyou (Nutcracker)', tags: ['M', 'P', 'B'], atk: 4850, range: '1-2', hit: '+40', crit: '+35', cost: '45 MG', will: '120' }
        ],
        lore: 'Masouki ágil de elemento Viento confiado a Precia Zenosakis, hija adoptiva del maestro Zeoroot. Su estilo de esgrima rápida y su movilidad 8 lo convierten en una flecha letal para atacar por la espalda y rematar unidades de soporte.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'],
        auditNote: 'Con mejoras de movilidad y el bono direccional trasero, Precia supera en críticos a varios Masou Kishin.'
      },
      {
        id: 'delgiran-mk2', name: 'Delgiran', jp: 'デルギラン', romaji: 'Derugiran', code: 'MK-DELGIRAN',
        aliases: ['Masouki Delgiran', 'Delgirahn (Gido)'],
        type: 'Masouki Pesado (Tierra · Asalto)', faction: 'Antiras Squad / Reino de Langran', pilotId: 'gido-mk2',
        height: '27.4m', weight: '51.8t', status: 'Verified',
        stats: { hp: 5400, en: 185, armor: 1620, mob: 118, move: 6, wSpace: 0, size: 'M', cost: 6900 },
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'B' },
        specials: ['Espíritu Elemental: Tierra (Bajo Rango)', 'Blindaje Alquímico Pesado', 'Soporte Defensivo de Línea'],
        weapons: [
          { name: 'Heavy Pile Bunker', tags: ['M', 'P'], atk: 2950, range: '1', hit: '+30', crit: '+25', cost: '0', will: '-' },
          { name: 'Earth Cannon', tags: ['R'], atk: 3400, range: '2-6', hit: '+25', crit: '+15', cost: '25 MG', will: '-' },
          { name: 'Giga Crush Impact', tags: ['M', 'P', 'B'], atk: 5100, range: '1-2', hit: '+30', crit: '+30', cost: '55 MG', will: '120' }
        ],
        lore: 'Masouki blindado de atributo Tierra operado por el veterano Gido Zehbah. Diseñado para sostener la primera línea del Antiras Squad, aguantar contraataques pesados y romper formaciones de Shutedonias.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'],
        auditNote: 'Excelente pareja de Zamzeed para bloquear pasillos y asegurar flancos.'
      },
      {
        id: 'gadifall-mk2', name: 'Gadifall', jp: 'ガディフォール', romaji: 'Gadifooru', code: 'MK-GADIFALL',
        aliases: ['Masouki Gadifall', 'Gadifall (Zash)'],
        type: 'Masouki de Reconocimiento (Viento · Bajo Rango)', faction: 'Antiras Squad / Casa Vasir', pilotId: 'zashford-mk2',
        height: '25.5m', weight: '34.8t', status: 'Verified',
        stats: { hp: 4550, en: 205, armor: 1220, mob: 154, move: 8, wSpace: 0, size: 'M', cost: 6700 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'B' },
        specials: ['Espíritu Elemental: Viento (Bajo Rango)', 'Alta Movilidad Táctica', 'Rank-Up: Spiral Tempest'],
        weapons: [
          { name: 'Linear Cannon', tags: ['R', 'P'], atk: 2550, range: '1-5', hit: '+35', crit: '+15', cost: '10 MG', will: '-' },
          { name: 'Gale Edge', tags: ['M', 'P'], atk: 3000, range: '1', hit: '+45', crit: '+25', cost: '15 MG', will: '-' },
          { name: 'Spiral Tempest', tags: ['M', 'P', 'B'], atk: 5050, range: '1-3', hit: '+35', crit: '+30', cost: '50 MG', will: '120' }
        ],
        lore: 'Masouki de atributo Viento pilotado por el joven prodigio Zashford Zan Vasir (Zash), hermano menor de Becky. Rápido, versátil y dotado de excelentes ángulos de contraataque.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'],
        auditNote: 'Heredero directo de la tradición táctica de Langran; su Rank-Up lo coloca a la altura de las unidades élite.'
      },
      {
        id: 'norls-rei-mk2', name: 'Norls Rei', jp: 'ノルス・レイ', romaji: 'Norusu Rei', code: 'MK-NORLS-R',
        aliases: ['Nols Rei', 'Masouki de Reparación (Senia)'],
        type: 'Masouki de Soporte y Reparación (Agua)', faction: 'Antiras Squad / Familia Real de Langran', pilotId: 'senia-mk2',
        height: '24.2m', weight: '33.5t', status: 'Verified',
        stats: { hp: 4300, en: 240, armor: 1180, mob: 138, move: 7, wSpace: 0, size: 'M', cost: 6400 },
        terrain: { air: 'A', gnd: 'A', wtr: 'S', spc: 'B' },
        specials: ['Repair Device (Curación HP)', 'Resupply Device (Recarga MG)', 'Prana Support', 'Diseño Alquímico de Senia'],
        weapons: [
          { name: 'Beam Needle', tags: ['R', 'P'], atk: 2250, range: '1-4', hit: '+40', crit: '+15', cost: '10 MG', will: '-' },
          { name: 'Ray Buster', tags: ['R'], atk: 3250, range: '2-6', hit: '+35', crit: '+15', cost: '25 MG', will: '-' },
          { name: 'Divine Ray', tags: ['R', 'B'], atk: 4350, range: '2-6', hit: '+35', crit: '+20', cost: '45 MG', will: '115' }
        ],
        lore: 'Masouki reconstruido personalmente por la princesa ingeniera Senia Gran Bilseia. Actúa como el corazón logístico del Antiras Squad, restaurando HP y MG en mitad de los combates más largos contra el Culto de Volkruss.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'],
        auditNote: 'Imprescindible en prácticamente todos los escenarios avanzados para sostener el gasto de MG de Cybuster y Granveil.'
      },
      {
        id: 'zervoid-vast-mk2', name: 'Zelvoid Vast', jp: 'ゼルヴォイド・ヴァスト', romaji: 'Zeruvoido Vasuto', code: 'MASOU-VOID-EX',
        aliases: ['Zervoid Vast', 'Zelvoid Overclocked', 'Forma Despertada del Vacío'],
        type: 'Masouki Oscuro Despertado (Jefe / Secreto)', faction: 'Eran Xenosakis / Oscuridad de La Gias', pilotId: 'eran-mk2',
        height: '30.5m', weight: '44.2t', status: 'Verified',
        stats: { hp: 38500, en: 360, armor: 2150, mob: 174, move: 9, wSpace: 0, size: 'M', cost: 16000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Sobrecarga de Prana del Vacío', 'Barrera Astral', 'Regeneración de MG', 'Doble Acción (Versión Jefe)'],
        weapons: [
          { name: 'Vast Void Saber', tags: ['M', 'P'], atk: 3900, range: '1', hit: '+50', crit: '+40', cost: '0', will: '-' },
          { name: 'Phantom Void Slash', tags: ['M', 'P', 'B'], atk: 5400, range: '1-4', hit: '+45', crit: '+40', cost: '45 MG', will: '120' },
          { name: 'Astral Burst (MAP)', tags: ['R', 'MAP', 'B'], atk: 4600, range: '1-5', hit: '+35', crit: '+25', cost: '60 MG', will: '125' },
          { name: 'Hyper Nova Vast', tags: ['R', 'P', 'B'], atk: 7200, range: '1-6', hit: '+40', crit: '+45', cost: '90 MG', will: '140' }
        ],
        lore: 'Estado liberado y sobrecargado del Zelvoid cuando Eran lleva al límite la resonancia de su circuito del Vacío. Como jefe supone uno de los duelos más exigentes de Masou Kishin II; en la ruta secreta su tecnología refuerza el arsenal definitivo de Eran.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2', 'srw_wiki'],
        auditNote: 'Stats reflejan su versión jefe en el clímax de la ruta Zelvoid; como unidad aliada secreta adopta valores balanceados de Masou Kishin.'
      },
      {
        id: 'nagzart-mk2', name: 'Nagzart', jp: 'ナグツァート', romaji: 'Nagutsaato', code: 'EVIL-NAGZART',
        aliases: ['Nagzart (Luozorl)', 'Mecha del Culto de Volkruss'],
        type: 'Máquina Demoníaca de Alquimia Negra', faction: 'Culto de Volkruss', pilotId: 'luozorl-mk2',
        height: '29.0m', weight: '46.0t', status: 'Verified',
        stats: { hp: 29000, en: 320, armor: 1920, mob: 146, move: 7, wSpace: 0, size: 'M', cost: 13500 },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Alquimia del Culto de Volkruss', 'Maldición de Prana', 'Teletransporte de Combate'],
        weapons: [
          { name: 'Dark Tendril', tags: ['M', 'P'], atk: 3400, range: '1-3', hit: '+35', crit: '+25', cost: '15 MG', will: '-' },
          { name: 'Cursed Flare', tags: ['R', 'B'], atk: 4700, range: '2-7', hit: '+30', crit: '+25', cost: '40 MG', will: '115' },
          { name: 'Abyssal Invocation', tags: ['R', 'MAP', 'B'], atk: 5400, range: '1-6', hit: '+30', crit: '+30', cost: '70 MG', will: '130' }
        ],
        lore: 'Unidad insignia del sumo sacerdote Luozorl Zoran Roier. Impulsada por energía negativa y rituales del Dios Malvado, manipula el campo de batalla invocando sombras y drenando el Prana de los Masou Kishin.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'],
        auditNote: 'Enemigo recurrente en las tres rutas principales de Masou Kishin II.'
      },
      {
        id: 'volkruss-mk2', name: 'Volkruss / Varkus (Evil God Avatar)', jp: 'ヴォルクルス (邪神分身)', romaji: 'Vorukurusu (Jashin Bunshin)', code: 'EVIL-GOD-00',
        aliases: ['Varkus', 'Volkruss', 'Dios Malvado de la Destrucción', 'Evil God Avatar'],
        type: 'Avatar del Dios Malvado (Jefe Final)', faction: 'Culto de Volkruss / Destrucción', pilotId: 'volkruss-mk2',
        height: '62.0m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 88000, en: 500, armor: 2750, mob: 132, move: 7, wSpace: 0, size: '2L', cost: 30000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        specials: ['Regeneración HP (10% por turno)', 'Regeneración MG Masiva', 'Barrera del Dios Malvado', 'Inmunidad a Estados', 'Doble Acción'],
        weapons: [
          { name: 'Evil Claw', tags: ['M', 'P'], atk: 4400, range: '1-3', hit: '+40', crit: '+30', cost: '0', will: '-' },
          { name: 'Chaos Bolt', tags: ['R', 'B'], atk: 5400, range: '2-8', hit: '+35', crit: '+30', cost: '40 MG', will: '115' },
          { name: 'Darkness Tempest', tags: ['R', 'MAP', 'B'], atk: 5200, range: '1-6', hit: '+35', crit: '+25', cost: '65 MG', will: '125' },
          { name: 'Astral Calamity', tags: ['R', 'P', 'B'], atk: 7800, range: '1-7', hit: '+40', crit: '+40', cost: '100 MG', will: '140' }
        ],
        lore: 'Manifestación suprema del Dios Malvado Volkruss (conocido también en registros occidentales como Varkus), deidad de la destrucción que amenaza con devorar toda La Gias. Su ataque definitivo Astral Calamity colapsa el plano astral y obliga al Antiras Squad a combinar Prana, ataques traseros y los cuatro Masou Kishin al unísono.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2', 'srw_wiki'],
        auditNote: 'Jefe final de la Ruta Verdadera. Su regeneración de HP exige un turno de daño concentrado con Valor/Soul y bonos por espalda.'
      }
    ],

    // =========================================================================
    // PILOTOS Y PERSONAJES (17: 11 Playable, 4 Enemy, 2 NPC)
    // =========================================================================
    pilots: [
      {
        id: 'masaki-mk2', name: 'Masaki Andoh', jp: 'マサキ・アンドー', age: 18,
        role: 'playable', rank: 'Capitán de Campo · Antiras Squad', faction: 'Antiras Squad / Reino de Langran', mainUnitId: 'cybuster-mk2', status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 188, rng: 168, hit: 204, evd: 218, def: 148, man: 176, sp: 146, refNote: 'Masou Kishin II (PSP, 2012)' },
        skills: ['Prana (プラーナ)', 'Potential / Prevail (底力)', 'Sword Cut (切り払い)', 'Counter (カウンター)', 'In-Fight'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Accel', sp: 10, lv: 4 }, { name: 'Alert', sp: 10, lv: 9 },
          { name: 'Luck', sp: 30, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 36 }
        ],
        aceBonus: 'Evasión +15% y daño de armas de elemento Viento +10% al tener Prana alto.',
        bio: 'Protagonista de la saga Masou Kishin y elegido del Cybuster. Tras asumir responsabilidades formales en el Antiras Squad, madura como líder pese a su legendaria falta de sentido de orientación, enfrentando tanto el desafío de Eran Xenosakis como el regreso de Volkruss.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'], auditNote: 'Su comando Luck + Cyflash sigue siendo el motor económico del juego.'
      },
      {
        id: 'tytti-mk2', name: 'Tytti Noorbuck', jp: 'テュッティ・ノールバック', age: 21,
        role: 'playable', rank: 'Piloto Elemental Lord (Agua)', faction: 'Antiras Squad / Reino de Langran', mainUnitId: 'gaddess-mk2', status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'S', spc: 'A' },
        stats: { mel: 154, rng: 188, hit: 212, evd: 198, def: 146, man: 182, sp: 154, refNote: 'Masou Kishin II (PSP, 2012)' },
        skills: ['Prana (プラーナ)', 'Support Attack (援護攻撃)', 'Hit & Away', 'SP Recovery'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Trust', sp: 20, lv: 6 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Bless', sp: 35, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Love', sp: 60, lv: 38 }
        ],
        aceBonus: 'Rango de armas de Agua +1 y coste de MG reducido en 15%.',
        bio: 'Elegida del Gaddess originaria de Finlandia. Amable, serena y figura materna del Antiras Squad (pese a su temida afición por conducir a toda velocidad y cocinar platos excéntricos). Es la mejor francotiradora mágica del equipo.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'], auditNote: 'Imprescindible por Bless, Trust y su precisión a largo alcance.'
      },
      {
        id: 'yanglong-mk2', name: 'Yang Long Huang', jp: 'ホワン・ヤンロン', age: 25,
        role: 'playable', rank: 'Piloto Elemental Lord (Fuego)', faction: 'Antiras Squad / Reino de Langran', mainUnitId: 'granveil-mk2', status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'C', spc: 'A' },
        stats: { mel: 194, rng: 176, hit: 206, evd: 194, def: 162, man: 188, sp: 148, refNote: 'Masou Kishin II (PSP, 2012)' },
        skills: ['Prana (プラーナ)', 'Potential / Prevail (底力)', 'Counter (カウンター)', 'Attacker'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 }, { name: 'Focus', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }
        ],
        aceBonus: 'Daño crítico +20% y daño de armas de Fuego +10% contra jefes.',
        bio: 'Ex-profesor de educación física de origen chino y maestro de artes marciales elegido por Granveil. Estricto, noble y brillante estratega de campo, actúa como la brújula moral y táctica del Antiras Squad.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'], auditNote: 'Mayor pico de daño individual entre los cuatro Elemental Lords.'
      },
      {
        id: 'mio-mk2', name: 'Mio Sasuga', jp: 'ミオ・サスガ', age: 15,
        role: 'playable', rank: 'Piloto Elemental Lord (Tierra)', faction: 'Antiras Squad / Reino de Langran', mainUnitId: 'zamzeed-mk2', status: 'Verified',
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'B' },
        stats: { mel: 182, rng: 146, hit: 190, evd: 174, def: 192, man: 168, sp: 150, refNote: 'Masou Kishin II (PSP, 2012)' },
        skills: ['Prana (プラーナ)', 'Support Defend (援護防御)', 'Guard', 'Potential / Prevail (底力)'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 }, { name: 'Guard', sp: 25, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Cheer', sp: 30, lv: 17 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Courage', sp: 55, lv: 36 }
        ],
        aceBonus: 'Defensa +15% en terreno Tierra y regeneración de HP de Zamzeed potenciada.',
        bio: 'Joven estudiante de secundaria invocada desde la superficie que heredó el Zamzeed tras la muerte de Ricardo Silveira. Su humor ingenioso aligera la tensión del escuadrón mientras resiste como una muralla en el frente.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'], auditNote: 'Aporta Cheer y tanquearía pura en primera línea.'
      },
      {
        id: 'lune-mk2', name: 'Lune Zoldark', jp: 'リューネ・ゾルダーク', age: 17,
        role: 'playable', rank: 'Piloto Valsione R · Antiras Squad', faction: 'Antiras Squad', mainUnitId: 'valsione-r-mk2', status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 184, rng: 178, hit: 206, evd: 214, def: 150, man: 174, sp: 142, refNote: 'Masou Kishin II (PSP, 2012)' },
        skills: ['Psychodriver (念動力)', 'Sword Cut (切り払い)', 'Support Attack (援護攻撃)', 'Counter (カウンター)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Accel', sp: 10, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 },
          { name: 'Strike', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }
        ],
        aceBonus: 'Evasión +15% y daño de Psy Blaster / Cross Masher +10%.',
        bio: 'Hija del Dr. Bian Zoldark, luchadora enérgica y pareja sentimental de Masaki Andoh. Su Valsione R aporta un segundo ataque MAP seguro (Psy Blaster) y enorme velocidad de flanqueo.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'], auditNote: 'Su habilidad Psychodriver escala su precisión y evasión sin depender de Prana.'
      },
      {
        id: 'fang-mk2', name: 'Fang Zan Bisias', jp: 'ファング・ザン・ビシアス', age: 20,
        role: 'playable', rank: 'Piloto Jaohm · Antiras Squad', faction: 'Antiras Squad / Reino de Langran', mainUnitId: 'jaohm-mk2', status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'B' },
        stats: { mel: 180, rng: 158, hit: 192, evd: 186, def: 162, man: 166, sp: 136, refNote: 'Masou Kishin II (PSP, 2012)' },
        skills: ['Potential / Prevail (底力)', 'In-Fight', 'Sword Cut (切り払い)', 'Counter (カウンター)'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 }, { name: 'Accel', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }
        ],
        aceBonus: 'Daño cuerpo a cuerpo +10% y contraataque prioritario con Jaohm.',
        bio: 'Caballero apasionado de Langran que supera sus conflictos pasados para convertirse en uno de los combatientes más fieles y fiables del Antiras Squad al mando del Jaohm.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'], auditNote: 'Sobresale en ataques por la espalda aprovechando Accel + Hien Reppuzan.'
      },
      {
        id: 'precia-mk2', name: 'Precia Zenosakis', jp: 'プレシア・ゼノサキス', age: 14,
        role: 'playable', rank: 'Espadachina Diablo · Antiras Squad', faction: 'Antiras Squad / Casa Zenosakis', mainUnitId: 'diablo-mk2', status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'B' },
        stats: { mel: 178, rng: 156, hit: 204, evd: 210, def: 138, man: 172, sp: 144, refNote: 'Masou Kishin II (PSP, 2012)' },
        skills: ['Sword Cut (切り払い)', 'Support Attack (援護攻撃)', 'Counter (カウンター)', 'Potential / Prevail'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Trust', sp: 20, lv: 10 },
          { name: 'Cheer', sp: 30, lv: 17 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Love', sp: 60, lv: 38 }
        ],
        aceBonus: 'Tasa de crítico +25% al atacar desde flanco o espalda.',
        bio: 'Hija adoptiva del fallecido maestro Zeoroot y hermana adoptiva de Masaki. Pese a su juventud, es una virtuosa de la esgrima con el Diablo y un soporte clave gracias a Trust y Cheer.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'], auditNote: 'Su relación con Eran (miembro de la casa Xenosakis) añade diálogos exclusivos en combate.'
      },
      {
        id: 'zashford-mk2', name: 'Zashford Zan Vasir', jp: 'ザッシュフォード・ザン・ヴァシール', age: 16,
        role: 'playable', rank: 'Piloto Gadifall · Antiras Squad', faction: 'Antiras Squad / Casa Vasir', mainUnitId: 'gadifall-mk2', status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'B' },
        stats: { mel: 176, rng: 166, hit: 200, evd: 206, def: 144, man: 170, sp: 138, refNote: 'Masou Kishin II (PSP, 2012)' },
        skills: ['Sword Cut (切り払い)', 'Hit & Away', 'Potential / Prevail (底力)', 'Support Attack'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Accel', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Alert', sp: 10, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 36 }
        ],
        aceBonus: 'Movilidad +10 y precisión +15% en combates aéreos.',
        bio: 'Joven noble conocido como Zash, hermano menor de Becky. Disciplinado, respetuoso y muy talentoso con el Gadifall, representa la nueva generación de pilotos de Masouki de Langran.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'], auditNote: 'Crece muy rápido en rutas divididas y es excelente evasor.'
      },
      {
        id: 'senia-mk2', name: 'Senia Gran Bilseia', jp: 'セニア・グラン・ビルセイア', age: 18,
        role: 'playable', rank: 'Princesa de Langran · Piloto Norls Rei', faction: 'Antiras Squad / Familia Real', mainUnitId: 'norls-rei-mk2', status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'S', spc: 'B' },
        skills: ['Repair Mastery', 'Resupply Mastery', 'SP Recovery', 'Support Defend (援護防御)'],
        stats: { mel: 138, rng: 168, hit: 194, evd: 186, def: 142, man: 184, sp: 162, refNote: 'Masou Kishin II (PSP, 2012)' },
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Cheer', sp: 30, lv: 12 },
          { name: 'Bless', sp: 35, lv: 18 }, { name: 'Faith', sp: 40, lv: 26 }, { name: 'Expect', sp: 50, lv: 35 }
        ],
        aceBonus: 'Alcance de Repair/Resupply +1 y +15 SP al iniciar cada mapa.',
        bio: 'Princesa de Langran y genio de la ingeniería alquímica, diseñadora de múltiples sistemas del Antiras Squad. Pilota el Norls Rei para curar, recargar MG y multiplicar recompensas con Bless y Cheer.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'], auditNote: 'El mejor piloto de soporte puro de todo Masou Kishin II.'
      },
      {
        id: 'gido-mk2', name: 'Gido Zehbah', jp: 'ギド・ゼーホーファー', age: 29,
        role: 'playable', rank: 'Veterano de Asalto · Antiras Squad', faction: 'Antiras Squad / Reino de Langran', mainUnitId: 'delgiran-mk2', status: 'Verified',
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'B' },
        stats: { mel: 178, rng: 164, hit: 192, evd: 168, def: 184, man: 170, sp: 138, refNote: 'Masou Kishin II (PSP, 2012)' },
        skills: ['Guard', 'Support Defend (援護防御)', 'Potential / Prevail (底力)', 'In-Fight'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 }, { name: 'Guard', sp: 25, lv: 6 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Focus', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Courage', sp: 55, lv: 37 }
        ],
        aceBonus: 'Daño recibido reducido en 15% al ejecutar Support Defend.',
        bio: 'Oficial curtido y pragmático que pilota el pesado Delgiran. Aporta veteranía, disciplina y cobertura defensiva a los pilotos más jóvenes del Antiras Squad.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'], auditNote: 'Ideal para proteger a Senia (Norls Rei) y Tytti en mapas de emboscada.'
      },
      {
        id: 'wendy-mk2', name: 'Wendy Rasm Iknart', jp: 'ウェンディ・ラスム・イクナート', age: 19,
        role: 'playable', rank: 'Alquimista Jefe y Soporte · Antiras Squad', faction: 'Antiras Squad / Reino de Langran', mainUnitId: 'norls-rei-mk2', status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'B' },
        stats: { mel: 132, rng: 162, hit: 190, evd: 182, def: 144, man: 192, sp: 164, refNote: 'Masou Kishin II (PSP, 2012)' },
        skills: ['Alchemy Genius (錬金学)', 'SP Recovery', 'Repair Mastery', 'Support Defend'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Bless', sp: 35, lv: 12 },
          { name: 'Cheer', sp: 30, lv: 18 }, { name: 'Faith', sp: 40, lv: 26 }, { name: 'Resupply', sp: 55, lv: 34 }
        ],
        aceBonus: 'Coste de Spirit Commands de apoyo reducido en 20%.',
        bio: 'Brillante alquimista creadora del Cybuster y responsable del mantenimiento del Antiras Squad. Su mente analítica es crucial para descifrar los secretos del Zelvoid y contrarrestar las anomalías de Prana del Culto de Volkruss.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'], auditNote: 'Clave en eventos narrativos de Rank-Up y soporte alquímico.'
      },
      {
        id: 'eran-mk2', name: 'Eran Xenosakis', jp: 'エラン・ゼノサキス', age: 21,
        role: 'enemy', rank: 'Rival / Piloto Secreto (Zelvoid)', faction: 'Casa Xenosakis / Independiente', mainUnitId: 'zelvoid-mk2', status: 'Verified',
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 196, rng: 188, hit: 218, evd: 222, def: 164, man: 196, sp: 154, refNote: 'Masou Kishin II (PSP, 2012)' },
        skills: ['Prana Mastery (プラーナ)', 'Genius (天才)', 'Sword Cut (切り払い)', 'Counter (カウンター)', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Accel', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Alert', sp: 10, lv: 17 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 37 }
        ],
        aceBonus: 'Daño +15% y evasión +15% contra unidades con afinidad elemental.',
        bio: 'Descendiente directo de la linajuda casa Xenosakis y piloto del Masouki oscuro Zelvoid. Orgulloso, brillante y obsesionado con demostrar que la voluntad humana puede superar a los espíritus elementales, ejerce como gran rival de Masaki y puede ser reclutado permanentemente siguiendo la ruta secreta.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2', 'srw_wiki'], auditNote: 'Comienza como antagonista/rival; al reclutarse en la ruta Zelvoid se convierte en el piloto de mayor techo estadístico del equipo.'
      },
      {
        id: 'amara-mk2', name: 'Amara Burton', jp: 'アマラ・バートン', age: 20,
        role: 'enemy', rank: 'As Enemigo · Vanguardia Oscura', faction: 'Fuerzas Hostiles de La Gias', mainUnitId: 'zervoid-vast-mk2', status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'A' },
        stats: { mel: 186, rng: 182, hit: 208, evd: 212, def: 156, man: 180, sp: 138, refNote: 'Masou Kishin II (PSP, 2012)' },
        skills: ['Potential / Prevail (底力)', 'Counter (カウンター)', 'Sword Cut (切り払い)', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 8 }, { name: 'Alert', sp: 10, lv: 14 },
          { name: 'Guard', sp: 25, lv: 20 }, { name: 'Valor', sp: 35, lv: 28 }, { name: 'Soul', sp: 55, lv: 38 }
        ],
        aceBonus: 'Incrementa su tasa de crítico y evasión cuando su HP cae por debajo del 50%.',
        bio: 'Combatiente fría y despiadada que intercepta repetidamente al Antiras Squad en las misiones de frontera. Su estilo agresivo castiga cualquier formación mal protegida por los flancos.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2'], auditNote: 'Enfrentarla exige neutralizar sus contraataques con Alert/Focus o ataques fuera de su rango óptimo.'
      },
      {
        id: 'luozorl-mk2', name: 'Luozorl Zoran Roier', jp: 'ルオゾール・ゾラン・ロイエル', age: 34,
        role: 'enemy', rank: 'Sumo Sacerdote del Culto de Volkruss', faction: 'Culto de Volkruss', mainUnitId: 'nagzart-mk2', status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 162, rng: 194, hit: 210, evd: 188, def: 176, man: 198, sp: 160, refNote: 'Masou Kishin II (PSP, 2012)' },
        skills: ['Dark Alchemy (黒魔術)', 'SP Recovery', 'Potential / Prevail (底力)', 'Commander'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 10 }, { name: 'Focus', sp: 15, lv: 16 },
          { name: 'Spirit', sp: 25, lv: 22 }, { name: 'Valor', sp: 35, lv: 30 }, { name: 'Soul', sp: 55, lv: 40 }
        ],
        aceBonus: 'Drena Prana enemigo al impactar y potencia a las unidades del Culto adyacentes.',
        bio: 'Cerebro tras la conspiración del Culto de Volkruss en Masou Kishin II. Manipula facciones rivales de La Gias, siembra el caos político y orquesta los rituales necesarios para manifestar al Avatar del Dios Malvado.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2', 'srw_wiki'], auditNote: 'Antagonista humano principal de la saga clásica de Masou Kishin.'
      },
      {
        id: 'volkruss-mk2', name: 'Volkruss / Varkus (Dios Malvado)', jp: 'ヴォルクルス', age: 0,
        role: 'enemy', rank: 'Deidad de la Destrucción · Jefe Final', faction: 'Culto de Volkruss', mainUnitId: 'volkruss-mk2', status: 'Verified',
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        skills: ['Evil God Aura (邪神の威光)', 'Double Action (2回行動)', 'Potential / Prevail Nv.9', 'Status Immunity'],
        spirits: [
          { name: 'Strike', sp: 0, lv: 1 }, { name: 'Guard', sp: 0, lv: 1 }, { name: 'Spirit', sp: 0, lv: 1 },
          { name: 'Guts', sp: 0, lv: 1 }, { name: 'Valor', sp: 0, lv: 1 }, { name: 'Soul', sp: 0, lv: 1 }
        ],
        aceBonus: 'Reduce el daño frontal en 25% y regenera HP/MG cada turno.',
        bio: 'Uno de los tres grandes dioses destructores de La Gias. Alimentado por la desesperación, la guerra y los sacrificios de Luozorl, desciende en el clímax de Masou Kishin II para borrar la civilización subterránea.',
        sources: ['mk2_perfect_bible', 'akurasu_mk2', 'srw_wiki'], auditNote: 'Para vencerlo sin pérdidas es vital rodearlo para aprovechar el multiplicador de ataque por espalda.'
      },
      {
        id: 'monica-mk2', name: 'Monica Gran Bilseia', jp: 'モニカ・グラン・ビルセイア', age: 16,
        role: 'npc', rank: 'Princesa de Langran · Enlace Diplomático', faction: 'Familia Real de Langran', mainUnitId: null, status: 'Verified',
        terrain: { air: 'C', gnd: 'A', wtr: 'C', spc: 'C' },
        stats: { mel: 95, rng: 110, hit: 140, evd: 145, def: 120, man: 165, sp: 130, refNote: 'NPC de Historia (MK II)' },
        skills: ['Royal Diplomacy', 'Moral Support'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 }, { name: 'Cheer', sp: 30, lv: 10 }, { name: 'Bless', sp: 35, lv: 15 },
          { name: 'Faith', sp: 40, lv: 22 }, { name: 'Alert', sp: 10, lv: 25 }, { name: 'Hope', sp: 50, lv: 32 }
        ],
        aceBonus: 'N/A (Personaje de apoyo narrativo y diplomático en Langran).',
        bio: 'Hermana gemela de Senia Gran Bilseia y figura clave en la estabilidad política de la Corte de Langran. Coordina el respaldo institucional del Antiras Squad frente a las intrigas de los nobles y el ejército de Shutedonias.',
        sources: ['mk2_perfect_bible', 'srw_wiki'], auditNote: 'No despliega mecha propio en MK II; interviene en escenas de la corte y misiones de escolta.'
      },
      {
        id: 'kuro-shiro-mk2', name: 'Kuro y Shiro', jp: 'クロ & シロ', age: 0,
        role: 'npc', rank: 'Familiares Felinos del Cybuster', faction: 'Antiras Squad', mainUnitId: 'cybuster-mk2', status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 120, rng: 155, hit: 195, evd: 215, def: 110, man: 175, sp: 120, refNote: 'Familiares de Cybuster (MK II)' },
        skills: ['Familiar Link', 'High Familiar Guidance', 'Navigation (Anti-Despiste)'],
        spirits: [
          { name: 'Alert', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Accel', sp: 10, lv: 10 },
          { name: 'Scan', sp: 5, lv: 14 }, { name: 'Luck', sp: 30, lv: 20 }, { name: 'Trust', sp: 20, lv: 26 }
        ],
        aceBonus: 'Asisten a Masaki guiando los High Familiar y evitando que se pierda fuera de combate.',
        bio: 'Los dos inseparables gatos familiares de Masaki Andoh (Kuro, serio y precavido; Shiro, enérgico y sarcástico). Hablan telepáticamente con Masaki, pilotan los módulos High Familiar del Cybuster y protagonizan los momentos más entrañables del Antiras Squad.',
        sources: ['mk2_perfect_bible', 'srw_wiki'], auditNote: 'NPC/Familiares integrados en los ataques y diálogos del Cybuster.'
      }
    ],

    // =========================================================================
    // ARCOS DE CAMPAÑA (3 ARCOS · 15 ESCENARIOS CLAVE)
    // =========================================================================
    arcs: [
      {
        id: 'mk2-arc1', label: 'Arco I: Formación del Antiras Squad (Caps. 01–12)',
        scenarios: [
          { id: 'mk2-s01', num: 'Cap. 01', name: 'El Nacimiento del Antiras Squad', boss: 'Fuerzas de Prueba de Langran', bm: 'Domina los bonos de flanco (+15%) y espalda (+30%) con Cybuster y Diablo.' },
          { id: 'mk2-s04', num: 'Cap. 04', name: 'Vientos de Frontera en Bagunia', boss: 'Escuadrón de Incursión Shutedonias', bm: 'Protege los transportes aliados y entrena el Prana de Fang y Zash.' },
          { id: 'mk2-s07', num: 'Cap. 07', name: 'El Masouki del Vacío: Zelvoid', boss: 'Eran Xenosakis (Zelvoid)', bm: 'Primer duelo contra Eran; reduce su HP por debajo del 40% para activar el diálogo clave de la ruta Zelvoid.' },
          { id: 'mk2-s10', num: 'Cap. 10', name: 'Reunión de los Cuatro Elemental Lords', boss: 'Amara Burton / Vanguardia Oscura', bm: 'Reúne a Cybuster, Gaddess, Granveil y Zamzeed; evita que los enemigos flanqueen a Norls Rei.' },
          { id: 'mk2-s12', num: 'Cap. 12', name: 'Encrucijada en la Capital Real', boss: 'Luozorl Zoran Roier (Nagzart)', bm: 'Resiste la emboscada del Culto de Volkruss y define la bifurcación de rutas de La Gias.' }
        ]
      },
      {
        id: 'mk2-arc2', label: 'Arco II: Rutas de La Gias — Norte / Sur / Zelvoid (Caps. 13–28)',
        scenarios: [
          { id: 'mk2-s15', num: 'Cap. 15', name: 'Ruta Norte: Bastión de Shutedonias', boss: 'División Acorazada de Shutedonias', bm: 'Aprovecha a Granveil y Delgiran para romper la línea defensiva y desbloquear Rank-Up de Fuego.' },
          { id: 'mk2-s18', num: 'Cap. 18', name: 'Ruta Sur: Aguas Profundas de Bagunia', boss: 'Flota Rebelde / Amara Burton', bm: 'Gaddess (S en Agua) domina el mapa; usa Hail Calamity para debilitar escuadrones antes de rematar.' },
          { id: 'mk2-s21', num: 'Cap. 21', name: 'Ruta Zelvoid: El Orgullo de los Xenosakis', boss: 'Eran Xenosakis (Zelvoid)', bm: 'Haz que Masaki y Precia dialoguen con Eran en combate para acumular puntos de reclutamiento secreto.' },
          { id: 'mk2-s24', num: 'Cap. 24', name: 'Despertar del Prana y Rank-Up Elemental', boss: 'Sacerdotes de Volkruss', bm: 'Completa las pruebas alquímicas de Wendy y Senia para evolucionar Cosmo Nova y Fenrir Crash.' },
          { id: 'mk2-s28', num: 'Cap. 28', name: 'Sombra de Zelvoid Vast', boss: 'Eran Xenosakis (Zelvoid Vast)', bm: 'Duelo decisivo contra la sobrecarga del Vacío; derribarlo con Masaki sella el destino de Eran.' }
        ]
      },
      {
        id: 'mk2-arc3', label: 'Arco III: Revelación del Dios Malvado (Caps. 29–42)',
        scenarios: [
          { id: 'mk2-s31', num: 'Cap. 31', name: 'Convergencia del Antiras Squad', boss: 'Luozorl y Guardia del Culto', bm: 'Las rutas convergen; si cumpliste los requisitos secretos, Eran se une definitivamente al escuadrón.' },
          { id: 'mk2-s34', num: 'Cap. 34', name: 'El Santuario Sellado de La Gias', boss: 'Amara Burton (Asalto Final)', bm: 'Asegura el flanco de Norls Rei y utiliza Psy Blaster + Cyflash para limpiar invocaciones.' },
          { id: 'mk2-s37', num: 'Cap. 37', name: 'Sacrificio del Sumo Sacerdote', boss: 'Luozorl Zoran Roier (Nagzart)', bm: 'Derrota a Luozorl con Valor + ataques traseros antes de que complete el drenaje masivo de Prana.' },
          { id: 'mk2-s40', num: 'Cap. 40', name: 'Juicio de los Elemental Lords', boss: 'Avatares Menores de Volkruss', bm: 'Conserva SP y MG recargando con Senia antes de cruzar la puerta del plano astral.' },
          { id: 'mk2-s42', num: 'Cap. Final', name: 'Revelación del Dios Malvado (True Ending)', boss: 'Volkruss / Varkus (Evil God Avatar)', bm: 'Rodea al Avatar de Volkruss para maximizar daño por espalda y remátalo en un turno explosivo con Cosmo Nova, Kalorific Smash y Hyper Nova.' }
        ]
      }
    ],

    ngPlus: {
      title: 'New Game+, Colección de Rutas de La Gias y Rank-Up Total',
      intro: 'Masou Kishin II premia las múltiples partidas para explorar todas las bifurcaciones geopolíticas de La Gias (Norte, Sur y Zelvoid), desbloquear cada arma Rank-Up y reclutar a Eran Xenosakis en la Ruta Verdadera.',
      carryOver: [
        'Conserva porcentaje de fondos acumulados (hasta 100% tras múltiples vueltas) y registro de escenarios/enciclopedia.',
        'Mantiene el progreso de galería de armas Rank-Up y desbloquea la vista de bifurcaciones para completar las tres rutas.'
      ],
      checklist: [
        { id: 'mk2-ng1', label: 'Completar la Ruta Verdadera (Antiras Squad) y derrotar al Avatar de Volkruss.' },
        { id: 'mk2-ng2', label: 'Reclutar permanentemente a Eran Xenosakis y su Zelvoid / Zelvoid Vast.' },
        { id: 'mk2-ng3', label: 'Desbloquear el Rank-Up definitivo de los cuatro Masou Kishin (Cosmo Nova, Fenrir Crash, Kalorific Smash y Resonant Quake).' },
        { id: 'mk2-ng4', label: 'Explorar las bifurcaciones Norte, Sur y Zelvoid para registrar todos los eventos de La Gias.' }
      ]
    },

    achievements: [
      { id: 'mk2-ach1', title: 'Capitán del Antiras Squad', desc: 'Forma oficialmente el Antiras Squad y reúne a los cuatro Elemental Lords.', pts: 20, tier: 'Bronce' },
      { id: 'mk2-ach2', title: 'Maestro del Flanco y la Espalda', desc: 'Ejecuta un remate por la espalda superando los 15.000 de daño con Cosmo Nova o Kalorific Smash.', pts: 25, tier: 'Plata' },
      { id: 'mk2-ach3', title: 'Alianza del Vacío', desc: 'Cumple todas las condiciones de la ruta Zelvoid y recluta a Eran Xenosakis.', pts: 35, tier: 'Oro' },
      { id: 'mk2-ach4', title: 'Ascensión Alquímica (Rank-Up)', desc: 'Desbloquea las armas Rank-Up definitivas de Cybuster, Gaddess, Granveil y Zamzeed.', pts: 30, tier: 'Plata' },
      { id: 'mk2-ach5', title: 'Fin de la Herejía', desc: 'Derrota a Luozorl Zoran Roier y al Nagzart en el Santuario Sellado.', pts: 30, tier: 'Oro' },
      { id: 'mk2-ach6', title: 'Revelación del Dios Malvado', desc: 'Completa la Ruta Verdadera derrotando al Avatar de Volkruss / Varkus.', pts: 50, tier: 'Platino' }
    ]
  };

  // ===========================================================================
  // 2. SECRETOS POR RUTA (AKURASU-GRADE) — SECRETS_ROUTES & SECRETS_DB
  // ===========================================================================
  NS.SECRETS_ROUTES.mk2 = [
    { id: 'all', label: 'Todas las Rutas' },
    { id: 'antiras', label: 'Ruta Antiras Squad (Norte / Sur)' },
    { id: 'zelvoid', label: 'Ruta Zelvoid (Eran)' },
    { id: 'true', label: 'Ruta Verdadera (Evil God)' }
  ];

  NS.SECRETS_DB.mk2 = [
    {
      id: 'mk2-sec-eran', name: 'Reclutar a Eran Xenosakis (Zelvoid / Zelvoid Vast)', category: 'Unidad / Piloto',
      routeId: 'zelvoid', route: 'Ruta Zelvoid (Secreta)', chapterNum: 31, chapterLabel: 'Cap. 31',
      triggerStage: 'Caps. 07, 21 y 28', obtainStage: 'Cap. 31 (Convergencia)',
      prereqs: 'Elegir la bifurcación de seguimiento de Zelvoid tras el Cap. 12 y desplegar siempre a Masaki y Precia en los mapas donde aparece Eran.',
      conditions: '1) En el Cap. 07 reducir el HP de Zelvoid por debajo del 40% con Masaki. 2) En el Cap. 21 activar las conversaciones en combate de Masaki y Precia con Eran antes de derribarlo. 3) En el Cap. 28 derrotar a Zelvoid Vast con Masaki sin perder a ningún Elemental Lord.',
      tacticalTips: 'Lleva a Precia con Alert/Focus para activar su diálogo sin arriesgar un contraataque letal de Void Slash. Usa ataques por la espalda para bajar el HP de Zelvoid Vast en un solo turno.',
      missConsequence: 'Eran desaparece tras el Cap. 28 como rival no jugable y pierdes al piloto con mayores stats base y acceso a Hyper Nova en el endgame.',
      unitId: 'zelvoid-mk2', status: 'Verified', source: 'Akurasu MK II / Perfect Bible',
      steps: [
        { cap: 7, capLabel: 'Cap. 07', routeId: 'zelvoid', kind: 'trigger', action: 'Combate con Masaki contra Zelvoid y baja su HP por debajo del 40% antes de su retirada.' },
        { cap: 12, capLabel: 'Fin Cap. 12', routeId: 'zelvoid', kind: 'trigger', action: 'Elige la bifurcación de investigación del Masouki Oscuro (Ruta Zelvoid).' },
        { cap: 21, capLabel: 'Cap. 21', routeId: 'zelvoid', kind: 'trigger', action: 'Activa los diálogos de combate de Masaki y Precia contra Eran.' },
        { cap: 28, capLabel: 'Cap. 28', routeId: 'zelvoid', kind: 'trigger', action: 'Derriba a Zelvoid Vast dando el golpe de gracia con Masaki.' },
        { cap: 31, capLabel: 'Cap. 31', routeId: 'zelvoid', kind: 'obtain', action: 'Eran Xenosakis se incorpora permanentemente al Antiras Squad con Zelvoid.' }
      ]
    },
    {
      id: 'mk2-sec-rankup-lords', name: 'Rank-Up de Armas Definitivas (Cosmo Nova / Fenrir Crash / Kalorific Smash / Resonant Quake)', category: 'Arma / Mejora',
      routeId: 'antiras', route: 'Ruta Antiras Squad (Todas las ramas)', chapterNum: 24, chapterLabel: 'Cap. 24',
      triggerStage: 'Caps. 14–24', obtainStage: 'Intermission Cap. 24+',
      prereqs: 'Subir al menos a 5 barras el arma base correspondiente (Akashic Buster, Hail Calamity, Fire Tempest o Cassini Crush) y mantener el Prana/Kill count de cada Elemental Lord activo.',
      conditions: 'Alcanzar Nivel 5+ en el arma requisito de cada Masou Kishin y completar el evento de entrenamiento alquímico de Wendy y Senia en el Arco II.',
      tacticalTips: 'En Masou Kishin II el sistema Rank-Up transforma un arma mejorada en una técnica superior conservando el rango de inversión. Prioriza Akashic Buster → Cosmo Nova y Fire Tempest → Kalorific Smash.',
      missConsequence: 'Llegas al tramo final contra Volkruss sin los rematadores de 6000+ ATK de los Elemental Lords, alargando peligrosamente el combate.',
      unitId: 'cybuster-mk2', status: 'Verified', source: 'Akurasu MK II / Perfect Bible',
      steps: [
        { cap: 15, capLabel: 'Caps. 14–23', routeId: 'antiras', kind: 'trigger', action: 'Invierte 5+ barras en las armas requisito de Cybuster, Gaddess, Granveil y Zamzeed.' },
        { cap: 24, capLabel: 'Cap. 24', routeId: 'antiras', kind: 'obtain', action: 'Activa el evento de Rank-Up alquímico de Wendy/Senia para desbloquear las técnicas definitivas.' }
      ]
    },
    {
      id: 'mk2-sec-true-route', name: 'Ruta Verdadera del Antiras Squad (Revelación de Volkruss)', category: 'Ruta Secreta',
      routeId: 'true', route: 'Ruta Verdadera (Evil God)', chapterNum: 37, chapterLabel: 'Cap. 37',
      triggerStage: 'Caps. 12, 28 y 37', obtainStage: 'Caps. 40–42 (True Ending)',
      prereqs: 'Mantener alta afinidad de equipo (sin retiradas forzadas de los 4 Masou Kishin), haber vencido a Luozorl en todos sus encuentros obligatorios y cumplir el duelo clave del Cap. 28.',
      conditions: '1) Derrotar a Luozorl en el Cap. 12 antes de que huya por límite de turnos. 2) Resolver el conflicto de Zelvoid en el Cap. 28. 3) En el Cap. 37 derribar al Nagzart en menos de 7 turnos.',
      tacticalTips: 'Equipa módulos de movilidad en Cybuster y Valsione R para rodear a Luozorl rápidamente y castigarlo por la espalda con Valor.',
      missConsequence: 'El juego cierra en una ruta normal reducida sin el clímax completo contra el Avatar definitivo del Dios Malvado.',
      unitId: 'volkruss-mk2', status: 'Verified', source: 'Akurasu MK II / GameFAQs',
      steps: [
        { cap: 12, capLabel: 'Cap. 12', routeId: 'true', kind: 'trigger', action: 'Derrota a Luozorl antes de su retirada automática.' },
        { cap: 28, capLabel: 'Cap. 28', routeId: 'true', kind: 'trigger', action: 'Completa el duelo contra Zelvoid Vast cumpliendo el objetivo principal.' },
        { cap: 37, capLabel: 'Cap. 37', routeId: 'true', kind: 'trigger', action: 'Derriba al Nagzart en ≤ 7 turnos.' },
        { cap: 42, capLabel: 'Cap. 42', routeId: 'true', kind: 'obtain', action: 'Se desbloquea el escenario final definitivo contra Volkruss / Varkus.' }
      ]
    },
    {
      id: 'mk2-sec-valsione-rankup', name: 'Rank-Up Secreto de Valsione R (Cross Masher / Engetsu Sappou)', category: 'Arma / Mejora',
      routeId: 'antiras', route: 'Ruta Antiras Squad', chapterNum: 22, chapterLabel: 'Cap. 22',
      triggerStage: 'Caps. 10–22', obtainStage: 'Intermission Cap. 22',
      prereqs: 'Lune Zoldark con 30+ derribos y Divine Arm / Hyper Beam Cannon mejorados a 5 barras.',
      conditions: 'Alcanzar los 30 derribos con Lune y desplegarla junto a Masaki en el mapa de entrenamiento conjunto del Arco II.',
      tacticalTips: 'Usa Psy Blaster (MAP) sobre enemigos debilitados para sumar los 30 derribos de Lune sin esfuerzo antes del Cap. 22.',
      missConsequence: 'Valsione R conserva un techo de daño menor contra jefes en el Arco III.',
      unitId: 'valsione-r-mk2', status: 'Verified', source: 'Akurasu MK II',
      steps: [
        { cap: 18, capLabel: 'Caps. 10–21', routeId: 'antiras', kind: 'trigger', action: 'Alcanza 30+ derribos con Lune y sube 5 barras sus armas base.' },
        { cap: 22, capLabel: 'Cap. 22', routeId: 'antiras', kind: 'obtain', action: 'Desbloquea el Rank-Up completo de Cross Masher y Engetsu Sappou.' }
      ]
    },
    {
      id: 'mk2-sec-masouki-rankup', name: 'Rank-Up de Masouki Secundarios (Hien Reppuzan / Spiral Tempest)', category: 'Arma / Mejora',
      routeId: 'antiras', route: 'Ruta Norte / Sur', chapterNum: 25, chapterLabel: 'Cap. 25',
      triggerStage: 'Caps. 15–25', obtainStage: 'Intermission Cap. 25',
      prereqs: 'Fang (Jaohm) y Zash (Gadifall) desplegados regularmente en las rutas Norte o Sur con sus armas de espada en nivel 5+.',
      conditions: 'Llevar Laser Blade (Jaohm) y Gale Edge (Gadifall) a nivel 5+ y derribar al menos a un jefe de división con Fang o Zash.',
      tacticalTips: 'Son unidades económicas de mejorar; sus Rank-Up las convierten en rematadores de flanco de primer nivel.',
      missConsequence: 'Jaohm y Gadifall quedan rezagados como unidades puramente de relleno en el tramo final.',
      unitId: 'jaohm-mk2', status: 'Verified', source: 'Akurasu MK II',
      steps: [
        { cap: 15, capLabel: 'Cap. 15', routeId: 'antiras', kind: 'trigger', action: 'Despliega a Fang y Zash en primera línea y mejora sus armas base a nivel 5.' },
        { cap: 25, capLabel: 'Cap. 25', routeId: 'antiras', kind: 'obtain', action: 'Se habilitan Hien Reppuzan y Spiral Tempest en el menú de mejoras.' }
      ]
    },
    {
      id: 'mk2-sec-alchemy-parts', name: 'Reliquias Alquímicas de Langran (Prana Core & Astral Wing)', category: 'Parte Oculta',
      routeId: 'true', route: 'Todas las Rutas', chapterNum: 34, chapterLabel: 'Cap. 34',
      triggerStage: 'Caps. 18 y 34', obtainStage: 'Fin Cap. 34',
      prereqs: 'Derribar a los comandantes que huyen en los Caps. 18 y 34 sin dejar escapar ningún transporte.',
      conditions: 'Rematar a Amara Burton en el Cap. 18 y asegurar todas las casillas del Santuario en el Cap. 34.',
      tacticalTips: 'Equipa Prana Core en Cybuster o Zelvoid y Astral Wing en Zamzeed para compensar su movilidad base de 6.',
      missConsequence: 'Pierdes dos de las partes equipables más potentes de toda La Gias para el combate contra Volkruss.',
      unitId: null, status: 'Verified', source: 'Akurasu MK II / Perfect Bible',
      steps: [
        { cap: 18, capLabel: 'Cap. 18', routeId: 'true', kind: 'trigger', action: 'Derriba a Amara Burton antes de su umbral de retirada.' },
        { cap: 34, capLabel: 'Cap. 34', routeId: 'true', kind: 'obtain', action: 'Asegura el Santuario Sellado para recibir Prana Core y Astral Wing.' }
      ]
    }
  ];

  // ===========================================================================
  // 3. RECOMENDACIONES DE UNIDADES Y PILOTOS (KEYED 'mk2:<id>')
  // ===========================================================================
  var unitRecs = {
    'mk2:cybuster-mk2': {
      priority: 'MÁXIMA — Movilidad + MG + Cyflash / Cosmo Nova',
      upgrades: [
        { stat: 'MG (6–8 barras)', why: 'Cyflash (45 MG), Akashic Buster (55 MG) y Cosmo Nova (85 MG) exigen una reserva holgada.' },
        { stat: 'Movilidad (6–8 barras)', why: 'Con Move 8 y S en Aire, esquiva prácticamente todo mientras rodea enemigos para atacar por la espalda.' },
        { stat: 'Armas (Akashic Buster → Cosmo Nova)', why: 'Al subir Akashic Buster a 5+ barras habilitas el Rank-Up de Cosmo Nova.' }
      ],
      parts: 'Prana Core + Booster / Módulo de Evasión.',
      verdict: 'La unidad más versátil del juego: limpia mapas con Cyflash + Luck y destroza jefes por la espalda.'
    },
    'mk2:zelvoid-mk2': {
      priority: 'MÁXIMA (SI SE RECLUTA) — Movilidad + MG + Hyper Nova',
      upgrades: [
        { stat: 'MG (6–8 barras)', why: 'Hyper Nova (80 MG) y Void Slash (45 MG) son su arsenal principal contra Volkruss.' },
        { stat: 'Movilidad (5–7 barras)', why: 'Su base de 162 junto al Genius de Eran lo vuelve intocable.' },
        { stat: 'Armas (Void Slash / Hyper Nova)', why: 'Al no tener debilidad elemental, su daño es constante contra cualquier enemigo de La Gias.' }
      ],
      parts: 'Prana Core + Generador de MG.',
      verdict: 'Premio supremo de la ruta secreta: supera incluso a los Elemental Lords en duelos uno contra uno.'
    },
    'mk2:gaddess-mk2': {
      priority: 'ALTA — MG + Fenrir Crash / Hail Calamity',
      upgrades: [
        { stat: 'MG (5–7 barras)', why: 'Gaddess depende de conjuros de rango largo de alto consumo.' },
        { stat: 'Armas (Hail Calamity → Fenrir Crash)', why: 'Desbloquea su Rank-Up para castigar jefes desde 6 casillas sin recibir contraataque.' },
        { stat: 'Movilidad (4–5 barras)', why: 'Le permite sobrevivir si queda expuesta en mapas abiertos.' }
      ],
      parts: 'Módulo de Rango + Generador de MG.',
      verdict: 'Mejor unidad de artillería mágica y control de mapa del Antiras Squad.'
    },
    'mk2:granveil-mk2': {
      priority: 'MÁXIMA — Armadura + MG + Kalorific Smash',
      upgrades: [
        { stat: 'Armas (Fire Tempest → Kalorific Smash)', why: 'Produce el mayor pico de daño individual entre los cuatro Masou Kishin.' },
        { stat: 'MG (6–7 barras)', why: 'Kalorific Smash consume 80 MG y querrás lanzarlo varias veces contra Volkruss.' },
        { stat: 'HP y Armadura (4–6 barras)', why: 'Aguanta contraataques de jefes en combate cercano.' }
      ],
      parts: 'Módulo de Terreno (compensa C en Agua) + Generador de MG.',
      verdict: 'Tu principal mata-jefes desde el Arco I hasta el combate final.'
    },
    'mk2:zamzeed-mk2': {
      priority: 'ALTA — HP + Armadura + Resonant Quake',
      upgrades: [
        { stat: 'HP y Armadura (6–8 barras)', why: 'Amplifica su rol de muralla y potencia el rendimiento de su regeneración telúrica.' },
        { stat: 'Armas (Cassini Crush → Resonant Quake)', why: 'Limpia enemigos terrestres y rompe jefes blindados.' }
      ],
      parts: 'Astral Wing / Booster (compensa Move 6) + Blindaje Pesado.',
      verdict: 'Tanque insustituible para absorber embestidas y proteger a Norls Rei.'
    },
    'mk2:valsione-r-mk2': {
      priority: 'ALTA — Movilidad + MG + Psy Blaster / Cross Masher',
      upgrades: [
        { stat: 'Movilidad (6–7 barras)', why: 'Sobrevive esquivando con Move 8 en flanqueos profundos.' },
        { stat: 'MG (5–6 barras)', why: 'Psy Blaster (45 MG) es el segundo mejor ataque MAP sin fuego amigo del juego.' },
        { stat: 'Armas (Cross Masher)', why: 'Imprescindible para activar su Rank-Up secreto en el Cap. 22.' }
      ],
      parts: 'Generador de MG + Sensor de Evasión.',
      verdict: 'Compañera táctica perfecta de Cybuster para despejar oleadas en pareja.'
    },
    'mk2:norls-rei-mk2': {
      priority: 'MEDIA-ALTA — Movilidad + MG (Soporte Puro)',
      upgrades: [
        { stat: 'Movilidad (4–5 barras)', why: 'Evita ser derribada por enemigos que busquen unidades de soporte.' },
        { stat: 'HP (3–4 barras)', why: 'Margen de seguridad ante ataques MAP enemigos.' }
      ],
      parts: 'Booster de Movimiento + Generador de SP/MG.',
      verdict: 'El corazón logístico del Antiras Squad; su Repair/Resupply ahorra millones en reparaciones.'
    }
  };

  var pilotRecs = {
    'mk2:masaki-mk2': {
      role: 'Limpiador MAP / Rey del Flanqueo',
      skills: [
        { skill: 'Prana (Innato)', why: 'Mantén su Prana alto rematando enemigos para multiplicar el daño de Cosmo Nova.' },
        { skill: 'Luck + Cyflash', why: 'Duplica los fondos obtenidos en grupos debilitados para financiar los Rank-Up del escuadrón.' }
      ],
      stats: 'En MK II no hay PP: prioriza darle remates en mapas tempranos para escalar nivel y Prana rápidamente.',
      secretTip: 'SECRETO CRÍTICO: Masaki debe combatir a Eran en el Cap. 07, dialogar en el Cap. 21 y darle el golpe final en el Cap. 28 para reclutar Zelvoid.'
    },
    'mk2:eran-mk2': {
      role: 'As Supremo / Duelista del Vacío',
      skills: [
        { skill: 'Genius + Prana Mastery', why: 'Convierte a Zelvoid en una pesadilla intocable con críticos constantes.' },
        { skill: 'Soul + Hyper Nova', why: 'Al posicionarse en la espalda de Volkruss logra el mayor daño limpio del endgame.' }
      ],
      stats: 'Llega con stats de élite; úsalo de inmediato como punta de lanza en el Arco III.',
      secretTip: 'Solo se une si eliges la Ruta Zelvoid tras el Cap. 12 y cumples los 3 encuentros con Masaki y Precia.'
    },
    'mk2:tytti-mk2': {
      role: 'Artillería Mágica / Soporte Económico (Bless)',
      skills: [
        { skill: 'Hit & Away + Fenrir Crash', why: 'Dispara a 6 casillas y retrocede fuera del rango enemigo.' },
        { skill: 'Bless (35 SP)', why: 'Aplícalo siempre antes de que Masaki o Yang Long rematen a un jefe.' }
      ],
      stats: 'Mantenla en terreno acuático siempre que el mapa lo permita para explotar su rango S.',
      secretTip: 'Sube Hail Calamity a 5+ barras antes del Cap. 24 para desbloquear Fenrir Crash sin retrasos.'
    },
    'mk2:yanglong-mk2': {
      role: 'Destructor de Jefes / Estratega de Frente',
      skills: [
        { skill: 'Attacker + Soul', why: 'Sumado al bono trasero (+30%) borra barras de HP de Luozorl y Volkruss.' },
        { skill: 'Guard', why: 'Permite absorber contraataques de jefes sin depender de evasión.' }
      ],
      stats: 'Evita dejarlo sumergido en agua (Terreno C); mantenlo volando o en tierra firme (S).',
      secretTip: 'Prioriza llevar Fire Tempest a 5+ barras para desbloquear Kalorific Smash.'
    },
    'mk2:mio-mk2': {
      role: 'Muralla Defensiva / Soporte Cheer',
      skills: [
        { skill: 'Support Defend + Guard', why: 'Protege a unidades frágiles como Norls Rei o Diablo.' },
        { skill: 'Cheer (30 SP)', why: 'Acelera el leveleo de unidades clave en rutas divididas.' }
      ],
      stats: 'Aprovecha la regeneración de Zamzeed manteniéndola siempre en contacto con el suelo (S).',
      secretTip: 'Mejora Cassini Crush a 5+ barras para desbloquear Resonant Quake.'
    },
    'mk2:lune-mk2': {
      role: 'Segundo Limpiador MAP / Flanqueadora Rápida',
      skills: [
        { skill: 'Psychodriver + Psy Blaster', why: 'Precisión y evasión altísimas sin depender de afinidad elemental.' },
        { skill: 'Accel + Valor', why: 'Rodea jefes en un turno para castigar por la espalda con Engetsu Sappou.' }
      ],
      stats: 'Excelente pareja de apoyo para Masaki en cualquier bifurcación.',
      secretTip: 'SECRETO: Lleva a Lune a 30+ derribos antes del Cap. 22 para asegurar el Rank-Up completo de Valsione R.'
    },
    'mk2:senia-mk2': {
      role: 'Soporte Logístico Definitivo (Repair / Resupply / Bless)',
      skills: [
        { skill: 'Repair + Resupply', why: 'Mantiene a los Elemental Lords disparando ataques definitivos cada turno.' },
        { skill: 'Bless + Cheer + Expect', why: 'El mejor set de comandos de soporte de todo el juego.' }
      ],
      stats: 'Nunca la dejes sin escolta defensiva (Gido o Mio adyacentes).',
      secretTip: 'Usa Resupply sobre Cybuster y Granveil antes de iniciar el turno de daño explosivo contra Volkruss.'
    }
  };

  var k;
  for (k in unitRecs) {
    if (Object.prototype.hasOwnProperty.call(unitRecs, k)) {
      NS.UNIT_RECOMMENDATIONS[k] = unitRecs[k];
    }
  }
  for (k in pilotRecs) {
    if (Object.prototype.hasOwnProperty.call(pilotRecs, k)) {
      NS.PILOT_RECOMMENDATIONS[k] = pilotRecs[k];
    }
  }

  // ===========================================================================
  // 4. LORE, ACTOS DE HISTORIA, PERSONAJES CLAVE, FACCIONES Y CRONOLOGÍA
  // ===========================================================================
  NS.LORE_DB.storyActs.mk2 = [
    {
      act: 'ACTO I — FORMACIÓN DEL ANTIRAS SQUAD',
      title: 'Un Nuevo Orden en La Gias',
      chapters: 'Caps. 01–12',
      summary: 'Tras los sucesos de The Lord of Elemental, el Reino de Langran constituye oficialmente el Antiras Squad bajo el liderazgo operativo de Masaki Andoh para responder con rapidez a las crisis del mundo subterráneo. Sin embargo, las tensiones con Shutedonias y Bagunia pronto se ven eclipsadas por la aparición del enigmático Eran Xenosakis y su Masouki prototipo Zelvoid.'
    },
    {
      act: 'ACTO II — RUTAS DE LA GIAS Y EL VACÍO',
      title: 'Frentes Divididos: Norte, Sur y Zelvoid',
      chapters: 'Caps. 13–28',
      summary: 'El Antiras Squad se divide para sofocar conflictos en las fronteras de Shutedonias y Bagunia mientras investiga el origen alquímico del Zelvoid. Entre duelos de orgullo contra Eran y su forma sobrecargada Zelvoid Vast, los Elemental Lords despiertan el verdadero potencial de su Prana mediante el Rank-Up alquímico.'
    },
    {
      act: 'ACTO III — REVELACIÓN DEL DIOS MALVADO',
      title: 'El Descenso de Volkruss',
      chapters: 'Caps. 29–42',
      summary: 'Las manipulaciones del sumo sacerdote Luozorl Zoran Roier culminan en el Santuario Sellado. Con el Culto de Volkruss desatando el caos sobre La Gias, Masaki, los cuatro Masou Kishin, Valsione R y —en la ruta secreta— el propio Eran Xenosakis unen sus fuerzas para enfrentar al Avatar del Dios Malvado Volkruss y salvar el mundo subterráneo.'
    }
  ];

  NS.LORE_DB.keyCharacters.mk2 = [
    { name: 'Masaki Andoh', role: 'Protagonista', faction: 'Antiras Squad', pilotId: 'masaki-mk2', importance: 'Elegido del Cybuster y pilar táctico del recién fundado Antiras Squad.' },
    { name: 'Eran Xenosakis', role: 'Rival / Jugable Secreto', faction: 'Casa Xenosakis', pilotId: 'eran-mk2', importance: 'Piloto del Masouki oscuro Zelvoid; su arco define la ruta secreta de MK II.' },
    { name: 'Tytti Noorbuck', role: 'Elemental Lord', faction: 'Antiras Squad', pilotId: 'tytti-mk2', importance: 'Piloto de Gaddess y pilar emocional/estratégico del equipo.' },
    { name: 'Yang Long Huang', role: 'Elemental Lord', faction: 'Antiras Squad', pilotId: 'yanglong-mk2', importance: 'Piloto de Granveil y principal potencia ofensiva contra el Culto de Volkruss.' },
    { name: 'Luozorl Zoran Roier', role: 'Antagonista', faction: 'Culto de Volkruss', pilotId: 'luozorl-mk2', importance: 'Sumo sacerdote que manipula la geopolítica de La Gias para invocar a Volkruss.' },
    { name: 'Volkruss / Varkus', role: 'Jefe Final', faction: 'Culto de Volkruss', pilotId: 'volkruss-mk2', importance: 'Avatar del Dios Malvado de la Destrucción que amenaza la existencia de La Gias.' }
  ];

  NS.LORE_DB.factions.mk2 = [
    { name: 'Antiras Squad (Reino de Langran)', type: 'Fuerza Protagonista', summary: 'Escuadrón independiente de élite formado por Langran que agrupa a los cuatro Elemental Lords, Valsione R y los mejores pilotos de Masouki.' },
    { name: 'Casa Xenosakis / Facción Zelvoid', type: 'Rival / Independiente', summary: 'Linaje de élite vinculado al desarrollo secreto del Masouki del Vacío (Zelvoid), que desafía la hegemonía espiritual de los Masou Kishin.' },
    { name: 'Culto de Volkruss', type: 'Antagonistas Principales', summary: 'Secta fanática encabezada por Luozorl que busca acelerar el colapso de La Gias para manifestar al Dios Malvado de la Destrucción.' },
    { name: 'Shutedonias y Unión de Bagunia', type: 'Potencias de La Gias', summary: 'Naciones rivales del mundo subterráneo cuyas disputas fronterizas sirven de tablero para las conspiraciones del Culto.' }
  ];

  NS.LORE_DB.chronology.mk2 = [
    { era: '12 Ene 2012', title: 'Estreno en PlayStation Portable (Japón)', desc: 'Lanzamiento oficial de Masou Kishin II: Revelation of Evil God junto a la edición limitada que incluía el remake PSP de Masou Kishin I.' },
    { era: 'Cronología OG', title: 'Puente hacia Masou Kishin III y Coffin of the End', desc: 'Establece oficialmente el Antiras Squad, introduce a Eran Xenosakis/Zelvoid y prepara el terreno para Pride of Justice (2013) y Coffin of the End (2014).' }
  ];

  // ===========================================================================
  // 5. GUÍA MAESTRA GAMEFAQS-GRADE — NS.GUIDES_DB.mk2
  // ===========================================================================
  NS.GUIDES_DB.mk2 = {
    meta: {
      difficulty: 'Media–Alta (Muy táctica por dirección y afinidad elemental)',
      playtime: '40–55 h (primera vuelta) · 90+ h (todas las rutas)',
      coreMechanic: 'Sistema de Prana + Bonos Direccionales (Flanco/Espalda) + Rueda Elemental + Rank-Up',
      overview: 'A diferencia de los SRW clásicos de GBA/PS2, Masou Kishin II conserva el ADN de Winkysoft: cada unidad mira hacia una dirección concreta del mapa, el Prana determina la potencia real de los Elemental Lords y las armas evolucionan mediante Rank-Up al subirlas de nivel. Dominar el posicionamiento por la espalda (+30% daño y precisión) y la economía de MG marca la diferencia entre sufrir o arrasar.',
      goldenRules: [
        'Nunca ataques de frente a un jefe si puedes rodearlo: el ataque por flanco (+15%) y por espalda (+30%) multiplica el daño final y reduce drásticamente la tasa de bloqueo/evasión enemiga.',
        'Respeta la rueda elemental de La Gias (Agua > Fuego > Viento > Tierra > Agua): un duelo en desventaja elemental penaliza severamente tanto el daño como la precisión.',
        'No desperdicies fondos repartiendo mejoras en 15 unidades: prioriza llevar a 5+ barras las armas requisito de Rank-Up en Cybuster, Granveil, Gaddess, Zamzeed y Valsione R.',
        'Mantén siempre a Norls Rei (Senia) a 2–3 casillas de la vanguardia para recargar MG y HP sin frenar el avance del Antiras Squad.'
      ]
    },
    routeGuide: [
      {
        phase: 'ARCO I · ANTIRAS SQUAD (CAPS. 01–12)',
        recommended: 'Meta: Preparar flags de Eran y subir armas base',
        title: 'Fundación del Escuadrón y Primer Contacto con Zelvoid',
        strategy: 'Usa los primeros mapas para familiarizarte con el giro direccional al terminar el turno (deja siempre el frente hacia el enemigo más peligroso). En el Cap. 07 asegúrate de dañar al Zelvoid de Eran con Masaki por debajo del 40% de HP.',
        warning: 'Si descuidas el Cap. 07 o dejas escapar a Luozorl en el Cap. 12 comprometes tanto el reclutamiento de Eran como el acceso a la Ruta Verdadera.'
      },
      {
        phase: 'ARCO II · RUTAS DE LA GIAS (CAPS. 13–28)',
        recommended: '1.ª Partida: Ruta Zelvoid (para reclutar a Eran)',
        title: 'Norte (Shutedonias), Sur (Bagunia) o Seguimiento de Zelvoid',
        strategy: 'La Ruta Zelvoid es la más rentable en primera partida porque desbloquea a Eran Xenosakis y ofrece los mejores duelos narrativos. Aprovecha los mapas intermedios para activar los Rank-Up de Cosmo Nova, Kalorific Smash, Fenrir Crash y Cross Masher.',
        warning: 'En el Cap. 21 debes activar las conversaciones de Masaki y Precia con Eran ANTES de derribarlo, y en el Cap. 28 Masaki debe dar el golpe final a Zelvoid Vast.'
      },
      {
        phase: 'ARCO III · REVELACIÓN DEL DIOS MALVADO (CAPS. 29–42)',
        recommended: 'Meta: Remate en 1 turno contra Volkruss',
        title: 'Santuario Sellado y Clímax contra Volkruss / Varkus',
        strategy: 'Rodea al Avatar de Volkruss con Cybuster, Granveil, Zamzeed y Zelvoid para anular su ventaja frontal y apilar ataques por la espalda con Valor/Soul. Usa a Senia (Norls Rei) para recargar MG y mantener el Prana estable.',
        warning: 'Volkruss regenera 10% de HP por turno y posee doble acción: si no concentras tu ofensiva en una sola ventana explosiva, agotará tus reservas de SP y MG.'
      }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Armas requisito de Rank-Up (+5 barras) en Cybuster (Akashic Buster → Cosmo Nova), Granveil (Fire Tempest → Kalorific Smash), Gaddess (Hail Calamity → Fenrir Crash) y Zamzeed (Cassini Crush → Resonant Quake).',
        '2.º MG (+6–8 barras) en Cybuster, Granveil, Gaddess, Valsione R y Zelvoid para sostener ataques MAP y definitivos.',
        '3.º Movilidad (+6–7 barras) en Cybuster, Valsione R, Zelvoid y Diablo; HP/Armadura (+6 barras) en Zamzeed y Delgiran.'
      ],
      pilotOrder: [
        'Al no existir sistema de PP en Masou Kishin II, la progresión del piloto depende de su Nivel, contador de derribos y nivel de Prana en combate.',
        'Asigna los remates de jefes a Masaki (con Luck), Lune (hasta llegar a 30 derribos antes del Cap. 22) y Yang Long.',
        'Usa Cheer de Mio/Senia y Bless de Tytti/Senia en todos los jefes para acelerar niveles y financiar el coste de los Rank-Up.'
      ],
      economyTip: 'La economía del Antiras Squad es más ajustada que en los SRW modernos: combina Bless (Senia/Tytti) + Luck (Masaki) + Cyflash sobre grupos debilitados para duplicar los fondos de cada mapa.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Limpieza MAP / Flanqueo / Economía', unit: 'Cybuster (Masaki Andoh)', unitId: 'cybuster-mk2', why: 'Cyflash sin fuego amigo + Luck + Cosmo Nova por la espalda lo consolidan como el MVP absoluto de la campaña.', build: 'Parts: Prana Core + Booster | Prioridad: MG, Movilidad y Rank-Up Cosmo Nova.' },
      { tier: 'TIER S+', role: 'Duelista Supremo / Sin Debilidad Elemental', unit: 'Zelvoid (Eran Xenosakis)', unitId: 'zelvoid-mk2', why: 'Stats base altísimos, Genius y atributo Vacío que ignora desventajas de la rueda elemental.', build: 'Parts: Prana Core + Generador MG | Prioridad: MG y Hyper Nova.' },
      { tier: 'TIER S', role: 'Destructor de Jefes (Fuego)', unit: 'Granveil (Yang Long Huang)', unitId: 'granveil-mk2', why: 'Kalorific Smash + Soul + bono trasero produce el mayor golpe individual contra Luozorl y Volkruss.', build: 'Parts: Módulo Terreno + Generador MG | Prioridad: Armas y MG.' },
      { tier: 'TIER S', role: 'Segundo MAP / Evasión', unit: 'Valsione R (Lune Zoldark)', unitId: 'valsione-r-mk2', why: 'Psy Blaster (MAP seguro) + Cross Masher + Psychodriver sin debilidad elemental.', build: 'Parts: Generador MG + Sensor Evasión | Prioridad: Movilidad y Cross Masher.' },
      { tier: 'TIER S', role: 'Soporte Vital (Repair/Resupply/Bless)', unit: 'Norls Rei (Senia Gran Bilseia)', unitId: 'norls-rei-mk2', why: 'Sostiene la economía de MG y SP de todo el Antiras Squad en los mapas del Arco III.', build: 'Parts: Booster + Generador SP | Prioridad: Movilidad y supervivencia.' }
    ],
    missables: [
      { title: 'Reclutamiento de Eran Xenosakis (Zelvoid)', when: 'Caps. 07, 12, 21 y 28', detail: 'Debes dañar a Eran en Cap. 07 con Masaki, tomar Ruta Zelvoid en Cap. 12, hablarle con Masaki y Precia en Cap. 21 y rematarlo con Masaki en Cap. 28.' },
      { title: 'Rank-Up Secreto de Valsione R', when: 'Antes del Cap. 22', detail: 'Lune debe superar los 30 derribos y tener sus armas base en 5+ barras para desbloquear la evolución completa.' },
      { title: 'Acceso a la Ruta Verdadera (Volkruss)', when: 'Caps. 12 y 37', detail: 'No dejes escapar a Luozorl en el Cap. 12 y derrótalo en ≤ 7 turnos en el Cap. 37.' }
    ],
    sources: ['Akurasu Wiki — Masou Kishin II (PSP)', 'Super Robot Wars OG Saga: Masou Kishin II Perfect Bible', 'GameFAQs Masou Kishin II Secrets & Route Guide']
  };

  // ===========================================================================
  // 6. ATAQUES COMBINADOS, HISTORIALES Y COBERTURA ESPERADA
  // ===========================================================================
  NS.COMBAT_DB.combinedAttacks.mk2 = [
    {
      name: 'Elemental Lord Resonance (Cuatro Masou Kishin)',
      participants: 'Cybuster + Gaddess + Granveil + Zamzeed',
      atk: 7100, range: '1-4', cost: '85 MG',
      req: 'Los cuatro Elemental Lords desplegados y adyacentes · Prana/Will 130+',
      effect: 'Asalto sincronizado de Viento, Agua, Fuego y Tierra que perfora barreras del Culto de Volkruss.',
      status: 'Verified'
    },
    {
      name: 'Twin Wind & Psyche Assault',
      participants: 'Cybuster (Masaki) + Valsione R (Lune)',
      atk: 6100, range: '1-3', cost: '65 MG',
      req: 'Masaki y Lune adyacentes · Will 120+',
      effect: 'Ataque coordinado de alta movilidad ideal para rematar jefes por la espalda.',
      status: 'Verified'
    },
    {
      name: 'Wind & Void Convergence',
      participants: 'Cybuster (Masaki) + Zelvoid (Eran)',
      atk: 6850, range: '1-4', cost: '75 MG',
      req: 'Solo disponible tras reclutar a Eran en la Ruta Zelvoid · Will 130+',
      effect: 'Fusión de Akashic Buster y Hyper Nova que anula resistencias elementales.',
      status: 'Verified'
    }
  ];

  NS.GAMES_DB.mk2.units.forEach(function (u) {
    NS.UNIT_HISTORY['mk2:' + u.id] = {
      debut: u.id === 'zelvoid-mk2' || u.id === 'zervoid-vast-mk2' ? 'Masou Kishin II: Revelation of Evil God (PSP, 2012)' : 'Masou Kishin: The Lord of Elemental / Saga La Gias',
      development: 'Diseñado bajo la alquimia de La Gias y reequilibrado en PSP con sistema de Prana, bonos direccionales y evolución de armas por Rank-Up.',
      campaignRole: u.lore,
      sagaLegacy: 'Pieza fundamental del arco del Antiras Squad que enlaza directamente con Masou Kishin III: Pride of Justice y Coffin of the End.'
    };
  });

  NS.GAMES_DB.mk2.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['mk2:' + p.id] = {
      debut: p.id === 'eran-mk2' || p.id === 'amara-mk2' ? 'Masou Kishin II: Revelation of Evil God (PSP, 2012)' : 'Masou Kishin: The Lord of Elemental (SNES, 1996)',
      background: 'Protagonista del conflicto de La Gias durante la formación oficial del Antiras Squad y la crisis del Culto de Volkruss.',
      campaignRole: p.bio,
      sagaLegacy: 'Personaje clave dentro de la sub-saga Original Generation dedicada al mundo subterráneo de La Gias.'
    };
  });

  NS.EXPECTED_COVERAGE.mk2 = {
    units: 14,
    pilots: 17,
    scenarios: 15,
    weapons: 52,
    parts: 18,
    secrets: 6,
    achievements: 6
  };
})(window);
