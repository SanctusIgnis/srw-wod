/* =============================================================================
 * SRW WoD — BASE DE DATOS: SUPER ROBOT WARS GAIDEN: MASOU KISHIN
 * THE LORD OF ELEMENTAL (SNES 1996 / NDS 2010 / PSP 2012)
 * Enciclopedia táctica completa en español: 14 Masouki/Unidades, 17 Pilotos y
 * Personajes, 3 Arcos (16 escenarios clave), 7 Secretos Akurasu por ruta,
 * Recomendaciones de mejora, Lore de La Gias, Guía Táctica (Flanqueo, Altura,
 * Prana y Rank-Up de Armas) e Historial de la Saga.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_ROUTES = NS.SECRETS_ROUTES || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_RECOMMENDATIONS = NS.UNIT_RECOMMENDATIONS || {};
  NS.PILOT_RECOMMENDATIONS = NS.PILOT_RECOMMENDATIONS || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || {};
  NS.LORE_DB.storyActs = NS.LORE_DB.storyActs || {};
  NS.LORE_DB.keyCharacters = NS.LORE_DB.keyCharacters || {};
  NS.LORE_DB.factions = NS.LORE_DB.factions || {};
  NS.LORE_DB.chronology = NS.LORE_DB.chronology || {};
  NS.GUIDES_DB = NS.GUIDES_DB || {};
  NS.COMBAT_DB = NS.COMBAT_DB || {};
  NS.COMBAT_DB.combinedAttacks = NS.COMBAT_DB.combinedAttacks || {};
  NS.EXPECTED_COVERAGE = NS.EXPECTED_COVERAGE || {};

  // ---------------------------------------------------------------------------
  // 1. REGISTRO PRINCIPAL DE MASOU KISHIN: THE LORD OF ELEMENTAL (MK I)
  // ---------------------------------------------------------------------------
  NS.GAMES_DB.mk1 = {
    id: 'mk1',
    shortCode: 'MK I',
    title: 'Masou Kishin: The Lord of Elemental',
    jpTitle: 'スーパーロボット大戦外伝 魔装機神 THE LORD OF ELEMENTAL',
    platform: 'SNES / NDS / PSP',
    year: 1996,
    era: 'Saga Masou Kishin · La Gias',
    developer: 'Winkysoft',
    publisher: 'Banpresto (SNES) / Bandai Namco Games (NDS / PSP)',
    accent: 'amber',
    maxUpgradeBars: 10,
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
    heroTagline: 'LOS CUATRO SEÑORES ELEMENTALES DE LA GIAS · CYBUSTER, PRANA, FLANQUEO Y ALTURA — 1996',
    heroDesc: 'El primer título 100% original de la historia de Super Robot Wars, ambientado en el mundo subterráneo de La Gias. Introduce mapas isométricos con ventaja de altura, ataques direccionales (flanco y espalda), el sistema de energía espiritual Prana, evolución de armas por Rank-Up y tres rutas divergentes en la Guerra Civil de Langran —incluyendo la legendaria Ruta Secreta de Shu Shirakawa.',
    featuredUnitIds: ['cybuster-mk1', 'gaddess-mk1', 'granveil-mk1', 'zamzeed-mk1'],
    featuredPilotIds: ['masaki-mk1', 'tytti-mk1', 'yanglong-mk1', 'mio-mk1'],

    // 14 Unidades Icónicas de Masou Kishin I
    units: [
      {
        id: 'cybuster-mk1',
        name: 'Cybuster',
        jp: 'サイバスター',
        romaji: 'Saibasutaa',
        aliases: ['Señor Elemental del Viento', 'Cybird'],
        code: 'MK-01 (Viento)',
        type: 'Masou Kishin (Espíritu del Viento · Cyfis)',
        faction: 'Reino Sagrado de Langran / Antiras',
        pilotId: 'masaki-mk1',
        height: '28.4m',
        weight: '38.4t',
        status: 'Verified',
        stats: { hp: 4600, en: 210, move: 8, mob: 135, armor: 1350, size: 'M', wSpace: 0 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transformación Cybird', 'Espíritu Superior Cyfis (Viento)', 'Motor Perpetuo Full-Block', 'Posesión Elemental (Evento)', 'Rank-Up: Akashic Buster -> Cosmo Nova'],
        weapons: [
          { name: 'Discutter', tags: ['M', 'P'], atk: 2450, range: '1', hit: '+35', crit: '+25', cost: '0', will: '-' },
          { name: 'Hi-Familiar', tags: ['R', 'P'], atk: 2900, range: '1-6', hit: '+40', crit: '+20', cost: '15 MG', will: '105' },
          { name: 'Cyflash', tags: ['R', 'P', 'MAP'], atk: 3200, range: '1-5', hit: '+30', crit: '+15', cost: '45 MG', will: '115' },
          { name: 'Akashic Buster', tags: ['M', 'P', 'B'], atk: 4300, range: '1-3', hit: '+30', crit: '+30', cost: '55 MG', will: '125' },
          { name: 'Ranbu no Tachi', tags: ['M', 'P', 'B'], atk: 4900, range: '1', hit: '+35', crit: '+40', cost: '70 MG', will: '130' },
          { name: 'Cosmo Nova', tags: ['R', 'B'], atk: 5800, range: '1-4', hit: '+30', crit: '+35', cost: '1 Bal', will: '140' }
        ],
        lore: 'El más ágil de los cuatro Masou Kishin, vinculado al espíritu superior del viento Cyfis y pilotado por el terrestre Masaki Andoh. Su transformación en Cybird domina el espacio aéreo de La Gias, mientras Cyflash y Cosmo Nova lo convierten en el eje ofensivo de toda la campaña.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'Altura (28.4m) y peso (38.4t) canónicos de Masou Kishin. Akashic Buster, Ranbu no Tachi y Cosmo Nova se desbloquean mediante eventos y Rank-Up de armas.'
      },
      {
        id: 'gaddess-mk1',
        name: 'Gaddess',
        jp: 'ガッデス',
        romaji: 'Gaddesu',
        aliases: ['Señor Elemental del Agua', 'Gaddess'],
        code: 'MK-02 (Agua)',
        type: 'Masou Kishin (Espíritu del Agua · Gat)',
        faction: 'Reino Sagrado de Langran / Antiras',
        pilotId: 'tytti-mk1',
        height: '29.2m',
        weight: '42.8t',
        status: 'Verified',
        stats: { hp: 4400, en: 225, move: 6, mob: 118, armor: 1320, size: 'M', wSpace: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'S', spc: 'B' },
        specials: ['Espíritu Superior Gat (Agua)', 'Regeneración de Prana', 'Dominio Acuático S', 'Rank-Up: Fenrir Crash / Hail Calamity'],
        weapons: [
          { name: 'Water Trident', tags: ['M', 'P'], atk: 2350, range: '1', hit: '+30', crit: '+20', cost: '0', will: '-' },
          { name: 'Hydro Pressure', tags: ['R'], atk: 3400, range: '2-7', hit: '+35', crit: '+15', cost: '30 MG', will: '110' },
          { name: 'Fenrir Crash', tags: ['R', 'P', 'B'], atk: 4400, range: '1-5', hit: '+35', crit: '+25', cost: '55 MG', will: '125' },
          { name: 'Hail Calamity', tags: ['R', 'MAP', 'B'], atk: 4850, range: '2-6', hit: '+25', crit: '+20', cost: '75 MG', will: '135' }
        ],
        lore: 'Masou Kishin del Agua consagrado al espíritu superior Gat y pilotado por la finlandesa Tytti Noorbuck. Especializado en ataques a larga distancia, congelación elemental y control de zonas mediante invocación de los familiares lobo Freki y Geri en Fenrir Crash.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'El único Masou Kishin con especialización francotiradora a distancia y rango S en agua.'
      },
      {
        id: 'granveil-mk1',
        name: 'Granveil',
        jp: 'グランヴェール',
        romaji: 'Guranveeru',
        aliases: ['Señor Elemental del Fuego', 'Granveil'],
        code: 'MK-03 (Fuego)',
        type: 'Masou Kishin (Espíritu del Fuego · Granba)',
        faction: 'Reino Sagrado de Langran / Antiras',
        pilotId: 'yanglong-mk1',
        height: '28.9m',
        weight: '43.2t',
        status: 'Verified',
        stats: { hp: 4750, en: 205, move: 6, mob: 112, armor: 1480, size: 'M', wSpace: 0 },
        terrain: { air: 'A', gnd: 'S', wtr: 'C', spc: 'B' },
        specials: ['Espíritu Superior Granba (Fuego)', 'Ataque Elemental Ígneo', 'Vulnerabilidad en Agua', 'Rank-Up: Kalorific Smash'],
        weapons: [
          { name: 'Flame Cutter', tags: ['M', 'P'], atk: 2700, range: '1', hit: '+30', crit: '+30', cost: '10 MG', will: '-' },
          { name: 'Fire Tempest', tags: ['R', 'P'], atk: 3650, range: '1-5', hit: '+25', crit: '+20', cost: '35 MG', will: '110' },
          { name: 'Megido Flame', tags: ['R', 'MAP'], atk: 3900, range: '1-4', hit: '+20', crit: '+15', cost: '60 MG', will: '120' },
          { name: 'Kalorific Smash', tags: ['M', 'P', 'B'], atk: 5450, range: '1-2', hit: '+25', crit: '+35', cost: '75 MG', will: '135' }
        ],
        lore: 'Masou Kishin del Fuego vinculado a Granba y pilotado por el maestro de artes marciales Yang Long Huang. Posee el mayor poder ofensivo bruto de los cuatro Señores Elementales, capaz de derretir blindajes pesados con Kalorific Smash, aunque sufre penalización en terreno acuático.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'El mayor pico de daño individual entre los cuatro Masou Kishin cuando ataca por el flanco o la espalda.'
      },
      {
        id: 'zamzeed-mk1',
        name: 'Zamzeed',
        jp: 'ザムジード',
        romaji: 'Zamujido',
        aliases: ['Señor Elemental de la Tierra', 'Zamzeed'],
        code: 'MK-04 (Tierra)',
        type: 'Masou Kishin (Espíritu de la Tierra · Zamju)',
        faction: 'Reino Sagrado de Langran / Antiras',
        pilotId: 'mio-mk1',
        height: '29.8m',
        weight: '54.6t',
        status: 'Verified',
        stats: { hp: 5600, en: 195, move: 5, mob: 92, armor: 1780, size: 'M', wSpace: 0 },
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'C' },
        specials: ['Espíritu Superior Zamju (Tierra)', 'Regeneración HP (Tierra)', 'Blindaje Sísmico Pesado', 'Rank-Up: Five Element Cannon'],
        weapons: [
          { name: 'Super Vibration Fist', tags: ['M', 'P'], atk: 2850, range: '1', hit: '+30', crit: '+25', cost: '10 MG', will: '-' },
          { name: 'Resonant Quake', tags: ['R', 'P'], atk: 3700, range: '1-4', hit: '+25', crit: '+20', cost: '35 MG', will: '110' },
          { name: 'Five Element Cannon', tags: ['R', 'B'], atk: 5150, range: '1-5', hit: '+25', crit: '+30', cost: '70 MG', will: '130' }
        ],
        lore: 'Masou Kishin de la Tierra bendecido por el espíritu Zamju. Originalmente pilotado por Ricardo Silveira, pasa a manos de la joven Mio Sasuga tras la tragedia de la Parte 1. Su blindaje masivo y su regeneración de HP en tierra firme lo convierten en el muro inamovible del grupo.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'Sustitución canónica de piloto: Ricardo Silveira (Parte 1) -> Mio Sasuga (Parte 2).'
      },
      {
        id: 'valsione-r-mk1',
        name: 'Valsione R',
        jp: 'ヴァルシオーネR',
        romaji: 'Varushioone Aaru',
        aliases: ['Valsione', 'Valsione Revised'],
        code: 'DCAM-002R',
        type: 'Armored Module / Masouki Honorario',
        faction: 'Independiente / Antiras',
        pilotId: 'lune-mk1',
        height: '20.5m',
        weight: '40.8t',
        status: 'Verified',
        stats: { hp: 4100, en: 200, move: 7, mob: 138, armor: 1220, size: 'M', wSpace: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Direct Motion Link', 'Psy Blaster (MAP Seguro)', 'Alta Evasión Natural', 'Rank-Up: Engetsu Sappou'],
        weapons: [
          { name: 'Divine Arm', tags: ['M', 'P'], atk: 2400, range: '1', hit: '+40', crit: '+30', cost: '0', will: '-' },
          { name: 'Cross Masher', tags: ['R', 'P'], atk: 3450, range: '1-5', hit: '+35', crit: '+20', cost: '30 MG', will: '110' },
          { name: 'Psy Blaster', tags: ['R', 'P', 'MAP'], atk: 3350, range: '1-5', hit: '+30', crit: '+15', cost: '50 MG', will: '120' },
          { name: 'Engetsu Sappou', tags: ['M', 'P', 'B'], atk: 4950, range: '1', hit: '+35', crit: '+40', cost: '65 MG', will: '130' }
        ],
        lore: 'Versión refinada en La Gias del Valsione creado por el Dr. Bian Zoldark para su hija Lune. Aunque no está impulsado por un espíritu elemental, su sistema Direct Motion Link replica los reflejos sobrehumanos de Lune y su Psy Blaster limpia oleadas sin dañar aliados.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'Debut de la versión "R" en Masou Kishin I; pieza clave junto a Cybuster para limpiar mapas con doble MAP.'
      },
      {
        id: 'diablo-mk1',
        name: 'Diablo',
        jp: 'ディアブロ',
        romaji: 'Diaburo',
        aliases: ['Masouki del Viento Inferior'],
        code: 'MK-W02',
        type: 'Masouki Clase A (Espíritu del Viento)',
        faction: 'Reino Sagrado de Langran / Antiras',
        pilotId: 'precia-mk1',
        height: '22.4m',
        weight: '31.5t',
        status: 'Verified',
        stats: { hp: 3650, en: 185, move: 7, mob: 128, armor: 1080, size: 'M', wSpace: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'C' },
        specials: ['Espíritu Inferior del Viento', 'Alta Movilidad', 'Rank-Up: Kurumiwari Ningyou (Espada)'],
        weapons: [
          { name: 'Sword of Light', tags: ['M', 'P'], atk: 2450, range: '1', hit: '+35', crit: '+25', cost: '10 MG', will: '-' },
          { name: 'Prana Discharge', tags: ['R', 'P'], atk: 3250, range: '1-5', hit: '+30', crit: '+20', cost: '30 MG', will: '110' },
          { name: 'Kurumiwari Ningyou', tags: ['M', 'P', 'B'], atk: 4350, range: '1', hit: '+35', crit: '+35', cost: '55 MG', will: '125' }
        ],
        lore: 'Masouki de clase A afinado al viento pilotado por la joven Precia Zenosakis. Rápido y elegante, destaca en escaramuzas aéreas y desbloquea la letal técnica de espada Kurumiwari Ningyou mediante entrenamiento y Rank-Up.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'Su arma secreta por Rank-Up convierte a Precia en una duelista sorprendentemente letal.'
      },
      {
        id: 'jaohm-mk1',
        name: 'Jaohm',
        jp: 'ジャオーム',
        romaji: 'Jaoomu',
        aliases: ['Masouki de Tierra'],
        code: 'MK-E03',
        type: 'Masouki Clase A (Espíritu de la Tierra)',
        faction: 'Reino Sagrado de Langran / Antiras',
        pilotId: 'fang-mk1',
        height: '24.6m',
        weight: '44.0t',
        status: 'Verified',
        stats: { hp: 4650, en: 175, move: 6, mob: 102, armor: 1520, size: 'M', wSpace: 0 },
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'C' },
        specials: ['Espíritu de Tierra', 'Alta Resistencia Física', 'Rank-Up: Genbu Kongoudan'],
        weapons: [
          { name: 'High-Frequency Sword', tags: ['M', 'P'], atk: 2400, range: '1', hit: '+30', crit: '+25', cost: '0', will: '-' },
          { name: 'Hyper Railgun', tags: ['R'], atk: 3300, range: '2-7', hit: '+25', crit: '+15', cost: '8 Bal', will: '105' },
          { name: 'Genbu Kongoudan', tags: ['M', 'P', 'B'], atk: 4500, range: '1-2', hit: '+25', crit: '+30', cost: '55 MG', will: '125' }
        ],
        lore: 'Robusto Masouki de clase A alineado con el elemento Tierra y pilotado por el honorable caballero Fang Zan Bisias. Combina artillería balística de largo alcance con el devastador golpe marcial Genbu Kongoudan.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'Equilibrio sólido entre resistencia frontal y fuego de apoyo con Hyper Railgun.'
      },
      {
        id: 'nols-mk1',
        name: 'Nols / Nols Rei',
        jp: 'ノルス / ノルス・レイ',
        romaji: 'Norusu / Norusu Rei',
        aliases: ['Norls', 'Nols Rei'],
        code: 'MK-S01',
        type: 'Masouki de Soporte y Reparación',
        faction: 'Casa Real de Langran',
        pilotId: 'monica-mk1',
        height: '19.8m',
        weight: '28.2t',
        status: 'Verified',
        stats: { hp: 3400, en: 200, move: 6, mob: 115, armor: 1020, size: 'M', wSpace: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'C' },
        specials: ['Repair Device (Curación HP)', 'Resupply (Nols Rei)', 'Soporte de Prana', 'Evolución a Nols Rei'],
        weapons: [
          { name: 'Magic Shot', tags: ['R', 'P'], atk: 2150, range: '1-5', hit: '+35', crit: '+10', cost: '10 MG', will: '-' },
          { name: 'Prana Cannon', tags: ['R'], atk: 3050, range: '2-6', hit: '+30', crit: '+15', cost: '30 MG', will: '110' },
          { name: 'Ray Buster (Nols Rei)', tags: ['R', 'B'], atk: 3750, range: '2-7', hit: '+30', crit: '+20', cost: '45 MG', will: '120' }
        ],
        lore: 'Masouki de apoyo médico y logístico de la familia real de Langran, pilotado por la Princesa Monica Granbil. Sus módulos de reparación son indispensables en las batallas prolongadas de la Parte 2.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'En la Parte 2 evoluciona a Nols Rei con mayor capacidad de soporte y supervivencia.'
      },
      {
        id: 'duraxyll-mk1',
        name: 'Duraxyll',
        jp: 'デュラクシール',
        romaji: 'Dyurakushiiru',
        aliases: ['Acorazado Real Duraxyll'],
        code: 'ROYAL-01',
        type: 'Masouki Experimental Pesado (Jefe)',
        faction: 'Reino Sagrado de Langran (Facción Feil)',
        pilotId: 'feil-mk1',
        height: '44.5m',
        weight: '125.0t',
        status: 'Verified',
        stats: { hp: 28500, en: 320, move: 6, mob: 98, armor: 2250, size: 'L', wSpace: 0 },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'B' },
        specials: ['Orichalcon Shield (Barrera)', 'Regeneración HP/MG', 'Tamaño L (Jefe de Ruta)'],
        weapons: [
          { name: 'Beam Sword', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+30', crit: '+20', cost: '10 MG', will: '-' },
          { name: 'Full-Power Beam', tags: ['R'], atk: 4450, range: '2-7', hit: '+25', crit: '+20', cost: '40 MG', will: '115' },
          { name: 'Hyper Mega Beam Cannon', tags: ['R', 'MAP', 'B'], atk: 5600, range: '2-9', hit: '+25', crit: '+25', cost: '85 MG', will: '130' }
        ],
        lore: 'Colosal máquina de mando construida para el Príncipe Heredero Feil-Lord Gran Bilseia. Aunque carece de espíritu elemental propio, compensa con un reactor de potencia brutal, el escudo Orichalcon Shield y el cañón de haz más temido de Langran.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'Jefe climático en la Guerra Civil de Langran; su Orichalcon Shield exige ataques de alto daño o perforación de barrera.'
      },
      {
        id: 'volkruss-mk1',
        name: 'Volkruss (Avatar)',
        jp: 'ヴォルクルス',
        romaji: 'Vorukurusu',
        aliases: ['Dios de la Destrucción', 'Avatar de Volkruss'],
        code: 'EVIL-GOD',
        type: 'Avatar Divino de la Destrucción (Jefe Final)',
        faction: 'Culto de Volkruss',
        pilotId: 'luozorl-mk1',
        height: '58.0m',
        weight: 'Desconocido',
        status: 'Verified',
        stats: { hp: 42000, en: 400, move: 6, mob: 105, armor: 2450, size: 'LL', wSpace: 0 },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        specials: ['Barrera Astral', 'Regeneración Masiva de HP/MG', 'Multiplicación de Avatares (3 Cuerpos)'],
        weapons: [
          { name: 'Graviton Wave', tags: ['R', 'P'], atk: 4200, range: '1-6', hit: '+30', crit: '+20', cost: '30 MG', will: '-' },
          { name: 'Megido Flare', tags: ['R', 'MAP'], atk: 4950, range: '1-5', hit: '+25', crit: '+25', cost: '65 MG', will: '120' },
          { name: 'Astral Buster', tags: ['R', 'B'], atk: 6100, range: '1-8', hit: '+30', crit: '+30', cost: '95 MG', will: '135' }
        ],
        lore: 'Encarnación física del Dios Maligno Volkruss, invocado mediante el sacrificio y los rituales prohibidos de Luozorl y el Culto de Volkruss. Su sola presencia distorsiona el Prana de todo La Gias.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'El jefe final verdadero de la campaña; en los clímax de ruta suele manifestarse acompañado de clones o sacerdotes.'
      },
      {
        id: 'granzon-mk1',
        name: 'Granzon / Neo Granzon',
        jp: 'グランゾン / ネオ・グランゾン',
        romaji: 'Guranzon / Neo Guranzon',
        aliases: ['Neo Granzon', 'Señor de la Gravedad'],
        code: 'GRZ-01 / NEO',
        type: 'Singularidad Gravitatoria (Jefe / Aliado Ruta Shu)',
        faction: 'Independiente / Ruta Secreta de Shu',
        pilotId: 'shu-mk1',
        height: '32.0m',
        weight: '96.5t',
        status: 'Verified',
        stats: { hp: 32000, en: 380, move: 6, mob: 122, armor: 2400, size: 'L', wSpace: 0 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Distortion Field (Reduce daño a la mitad)', 'Reactor de Antimateria', 'Transformación Neo Granzon', 'Shukutaihou (Degeneracy Cannon)'],
        weapons: [
          { name: 'Granworm Sword', tags: ['M', 'P'], atk: 3500, range: '1', hit: '+35', crit: '+30', cost: '10 MG', will: '-' },
          { name: 'Worm Smasher', tags: ['R', 'P'], atk: 4300, range: '1-6', hit: '+35', crit: '+25', cost: '35 MG', will: '110' },
          { name: 'Graviton Cannon', tags: ['R', 'MAP'], atk: 4600, range: '1-5', hit: '+30', crit: '+20', cost: '65 MG', will: '120' },
          { name: 'Black Hole Cluster', tags: ['R', 'B'], atk: 5900, range: '2-8', hit: '+35', crit: '+35', cost: '85 MG', will: '130' },
          { name: 'Shukutaihou (Neo Granzon)', tags: ['R', 'MAP', 'B'], atk: 7200, range: '2-10', hit: '+40', crit: '+40', cost: '120 MG', will: '145' }
        ],
        lore: 'Obra maestra de la física gravitatoria diseñada por Shu Shirakawa usando tecnología de antimateria y bendición oscura de Volkruss. Al liberar su forma Neo Granzon, su cañón de degeneración Shukutaihou es el ataque más temido de toda la franquicia SRW.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'Jugable en la Ruta Secreta de Shu (donde Shu resucita para romper su pacto con Volkruss) y jefe supremo en otras rutas.'
      },
      {
        id: 'ismail-mk1',
        name: 'Ismail',
        jp: 'イスマイル',
        romaji: 'Isumairu',
        aliases: ['Masouki de Soporte Prana'],
        code: 'MK-S02',
        type: 'Masouki de Apoyo Espiritual',
        faction: 'Reino Sagrado de Langran',
        pilotId: 'wendy-mk1',
        height: '20.2m',
        weight: '29.4t',
        status: 'Verified',
        stats: { hp: 3300, en: 220, move: 6, mob: 112, armor: 980, size: 'M', wSpace: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'C' },
        specials: ['Prana Converter (Soporte)', 'Repair / Resupply', 'Mantenimiento de Masou Kishin'],
        weapons: [
          { name: 'Sonic Wave', tags: ['R', 'P'], atk: 2050, range: '1-4', hit: '+35', crit: '+10', cost: '10 MG', will: '-' },
          { name: 'Prana Shot', tags: ['R'], atk: 2800, range: '2-6', hit: '+30', crit: '+15', cost: '25 MG', will: '105' },
          { name: 'Astral Pulse', tags: ['R', 'B'], atk: 3450, range: '2-6', hit: '+30', crit: '+15', cost: '40 MG', will: '115' }
        ],
        lore: 'Masouki especializado en análisis de circuitos de Prana y soporte técnico desarrollado por la ingeniera jefe Wendy Rasm Iknart para asistir a los cuatro Señores Elementales en combate.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'Representa el soporte técnico de Wendy en La Gias; sus funciones de reparación y resupply son vitales en misiones largas.'
      },
      {
        id: 'wizol-mk1',
        name: 'Wizol / Wizol Kai',
        jp: 'ウィーゾル / ウィーゾル改',
        romaji: 'Wiizoru / Wiizoru Kai',
        aliases: ['Wiesel', 'Wizol Kai'],
        code: 'SHU-02',
        type: 'Masouki Oscuro (Rival / Aliado Ruta Shu)',
        faction: 'Facción Shu Shirakawa',
        pilotId: 'saphine-mk1',
        height: '23.8m',
        weight: '36.4t',
        status: 'Verified',
        stats: { hp: 4850, en: 220, move: 7, mob: 132, armor: 1340, size: 'M', wSpace: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Tecnología Gravitatoria de Shu', 'Evolución a Wizol Kai', 'Regeneración MG'],
        weapons: [
          { name: 'Killer Bite', tags: ['M', 'P'], atk: 2750, range: '1', hit: '+35', crit: '+30', cost: '10 MG', will: '-' },
          { name: 'Gravity Wave', tags: ['R', 'P'], atk: 3550, range: '1-6', hit: '+30', crit: '+20', cost: '35 MG', will: '110' },
          { name: 'Astral Blade', tags: ['M', 'P', 'B'], atk: 4650, range: '1-2', hit: '+35', crit: '+35', cost: '60 MG', will: '125' }
        ],
        lore: 'Masouki personalizado construido por Shu Shirakawa para su devota lugarteniente Saphine Grace. Su versión mejorada Wizol Kai rivaliza en agilidad y pegada con los propios Masou Kishin.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'Rival recurrente en las rutas estándar y unidad aliada imprescindible si desbloqueas la Ruta de Shu.'
      },
      {
        id: 'nagzatt-mk1',
        name: 'Nagzatt / Golem',
        jp: 'ナグツァート / ゴーレム',
        romaji: 'Nagutsaato / Gooremu',
        aliases: ['Nagzatt', 'Golem de Shutedonias'],
        code: 'SHT-BOSS',
        type: 'Unidad Pesada de Asalto Shutedonias (Jefe)',
        faction: 'Alianza Unida de Shutedonias',
        pilotId: 'rodney-mk1',
        height: '34.2m',
        weight: '89.5t',
        status: 'Verified',
        stats: { hp: 16800, en: 250, move: 5, mob: 88, armor: 1980, size: 'L', wSpace: 0 },
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'C' },
        specials: ['Blindaje Reactivo Shutedonias', 'Artillería Pesada Terrestre', 'Unidad de Mando de Campo'],
        weapons: [
          { name: 'Heavy Beam Cannon', tags: ['R'], atk: 3250, range: '2-6', hit: '+20', crit: '+15', cost: '25 MG', will: '-' },
          { name: 'Linear Cannon', tags: ['R', 'P'], atk: 3750, range: '1-5', hit: '+25', crit: '+20', cost: '35 MG', will: '110' },
          { name: 'Mega Buster', tags: ['R', 'B'], atk: 4700, range: '2-8', hit: '+20', crit: '+25', cost: '65 MG', will: '125' }
        ],
        lore: 'Máquina de guerra pesada insignia de la Alianza Unida de Shutedonias, desplegada por comandantes como Rodney Jesha y Mefil durante la invasión a Langran. Sacrifica velocidad por un blindaje grueso y potencia de fuego abrumadora.',
        sources: ['mk1_perfect_file', 'akurasu_mk1'],
        auditNote: 'Vulnerable a ataques por la espalda (+30% daño) y flanqueos con Cybuster o Granveil.'
      }
    ],

    // 17 Pilotos y Personajes Clave (10 Jugables, 5 Enemigos, 2 NPC)
    pilots: [
      {
        id: 'masaki-mk1', name: 'Masaki Andoh', jp: 'マサキ・アンドー', romaji: 'Masaki Andoo',
        role: 'playable', roleType: 'playable',
        age: 17, rank: 'Piloto del Señor Elemental del Viento', faction: 'Reino Sagrado de Langran / Antiras', mainUnitId: 'cybuster-mk1',
        aceBonus: 'Prana máximo +20% y bonificación de daño aéreo con Cybuster.',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 184, rng: 168, hit: 198, evd: 214, def: 148, man: 176, sp: 138, refNote: 'Masou Kishin I (SNES / NDS / PSP)' },
        skills: ['Prana Alto (プラーナ)', 'Sword Cut (切り払い)', 'Counter (カウンター)', 'Prevail (底力)'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 4 }, { name: 'Strike', sp: 15, lv: 9 },
          { name: 'Luck', sp: 30, lv: 15 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Spirit', sp: 25, lv: 28 }
        ],
        bio: 'Joven terrestre de sangre caliente invocado a La Gias y elegido por Cyfis para pilotar el Cybuster. Impulsivo, leal y con un sentido de la orientación catastrófico, persigue incansablemente a Shu Shirakawa para vengar la muerte de su padre adoptivo Zeoroot.'
      },
      {
        id: 'tytti-mk1', name: 'Tytti Noorbuck', jp: 'テュッティ・ノールバック', romaji: 'Tyutti Noorubakku',
        role: 'playable', roleType: 'playable',
        age: 20, rank: 'Piloto del Señor Elemental del Agua', faction: 'Reino Sagrado de Langran / Antiras', mainUnitId: 'gaddess-mk1',
        aceBonus: 'Precisión +15% a larga distancia y regeneración acelerada de Prana.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'S', spc: 'B' },
        stats: { mel: 156, rng: 186, hit: 206, evd: 192, def: 146, man: 184, sp: 146, refNote: 'Masou Kishin I (SNES / NDS / PSP)' },
        skills: ['Prana Alto (プラーナ)', 'Support Attack (援護攻撃)', 'Hit & Away', 'Prevail (底力)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Trust', sp: 20, lv: 5 }, { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Bless', sp: 35, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Faith', sp: 40, lv: 31 }
        ],
        bio: 'Joven finlandesa serena y compasiva que actúa como hermana mayor del grupo de los Masou Kishin. Pilotando el Gaddess equilibra precisión a distancia con valiosos comandos Spirit curativos y de soporte.'
      },
      {
        id: 'yanglong-mk1', name: 'Yang Long Huang', jp: 'ホワン・ヤンロン', romaji: 'Howan Yanron',
        role: 'playable', roleType: 'playable',
        age: 24, rank: 'Piloto del Señor Elemental del Fuego', faction: 'Reino Sagrado de Langran / Antiras', mainUnitId: 'granveil-mk1',
        aceBonus: 'Crítico +20% y daño aumentado al atacar por el flanco o espalda.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'C', spc: 'B' },
        stats: { mel: 192, rng: 174, hit: 196, evd: 184, def: 168, man: 188, sp: 136, refNote: 'Masou Kishin I (SNES / NDS / PSP)' },
        skills: ['Prana Alto (プラーナ)', 'Counter (カウンター)', 'Prevail (底力)', 'In-Fight (インファイト)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 35 }
        ],
        bio: 'Antiguo profesor de educación física chino y maestro de artes marciales de férrea disciplina moral. Al mando del Granveil aporta la mayor capacidad de demolición individual del equipo.'
      },
      {
        id: 'mio-mk1', name: 'Mio Sasuga', jp: 'ミオ・サスガ', romaji: 'Mio Sasuga',
        role: 'playable', roleType: 'playable',
        age: 14, rank: 'Piloto del Señor Elemental de la Tierra', faction: 'Reino Sagrado de Langran / Antiras', mainUnitId: 'zamzeed-mk1',
        aceBonus: 'Defensa +15% en tierra firme y coste reducido en comandos defensivos.',
        status: 'Verified',
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'C' },
        skills: ['Prana Prodigio (プラーナ)', 'Prevail (底力)', 'Support Defend (援護防御)', 'Guard'],
        stats: { mel: 178, rng: 154, hit: 186, evd: 176, def: 186, man: 168, sp: 142, refNote: 'Masou Kishin I (SNES / NDS / PSP)' },
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 }, { name: 'Guard', sp: 25, lv: 5 }, { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Luck', sp: 30, lv: 16 }, { name: 'Valor', sp: 35, lv: 23 }, { name: 'Vigor', sp: 30, lv: 30 }
        ],
        bio: 'Estudiante japonesa de 14 años y experta en aikido que hereda el Zamzeed tras la caída de Ricardo Silveira. Su humor desenfadado esconde un enorme potencial de Prana y una resistencia inquebrantable.'
      },
      {
        id: 'lune-mk1', name: 'Lune Zoldark', jp: 'リューネ・ゾルダーク', romaji: 'Ryuune Zorudaaku',
        role: 'playable', roleType: 'playable',
        age: 16, rank: 'Piloto del Valsione R', faction: 'Independiente / Antiras', mainUnitId: 'valsione-r-mk1',
        aceBonus: 'Evasión +15% y daño aumentado con ataques MAP (Psy Blaster).',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 182, rng: 176, hit: 202, evd: 212, def: 144, man: 178, sp: 138, refNote: 'Masou Kishin I (SNES / NDS / PSP)' },
        skills: ['Sword Cut (切り払い)', 'Counter (カウンター)', 'Prevail (底力)', 'Support Attack (援護攻撃)'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Alert', sp: 10, lv: 15 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Love', sp: 60, lv: 34 }
        ],
        bio: 'Hija del Dr. Bian Zoldark que viaja a La Gias junto a Masaki tras los conflictos de la superficie. Su carácter audaz y su dominio del Valsione R la convierten en la compañera más explosiva de Cybuster.'
      },
      {
        id: 'precia-mk1', name: 'Precia Zenosakis', jp: 'プレシア・ゼノサキス', romaji: 'Pureshia Zenosakisu',
        role: 'playable', roleType: 'playable',
        age: 12, rank: 'Piloto del Diablo', faction: 'Reino Sagrado de Langran / Antiras', mainUnitId: 'diablo-mk1',
        aceBonus: 'Evasión +10% y daño +15% con técnicas de espada del Diablo.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'C' },
        stats: { mel: 176, rng: 158, hit: 194, evd: 204, def: 136, man: 164, sp: 140, refNote: 'Masou Kishin I (SNES / NDS / PSP)' },
        skills: ['Prana (プラーナ)', 'Sword Cut (切り払い)', 'Prevail (底力)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Trust', sp: 20, lv: 5 }, { name: 'Cheer', sp: 25, lv: 11 },
          { name: 'Strike', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Bless', sp: 35, lv: 30 }
        ],
        bio: 'Hija menor del maestro espadachín Zeoroot Zenosakis y hermana adoptiva de Masaki. Pese a su corta edad, hereda el talento de su padre con la espada y aporta valiosos Spirit Commands de apoyo.'
      },
      {
        id: 'fang-mk1', name: 'Fang Zan Bisias', jp: 'ファング・ザン・ビシアス', romaji: 'Fangu Zan Bishiasu',
        role: 'playable', roleType: 'playable',
        age: 22, rank: 'Caballero de Langran (Jaohm)', faction: 'Reino Sagrado de Langran', mainUnitId: 'jaohm-mk1',
        aceBonus: 'Defensa +10% y bonificación de daño cuerpo a cuerpo.',
        status: 'Verified',
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'C' },
        stats: { mel: 178, rng: 166, hit: 188, evd: 172, def: 176, man: 172, sp: 128, refNote: 'Masou Kishin I (SNES / NDS / PSP)' },
        skills: ['Prana (プラーナ)', 'Prevail (底力)', 'Support Defend (援護防御)'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Mercy', sp: 10, lv: 30 }
        ],
        bio: 'Caballero orgulloso y honorable de Langran que inicialmente desconfía de los terrestres como Masaki, pero acaba forjando una lealtad férrea en la lucha contra la corrupción y el Culto de Volkruss.'
      },
      {
        id: 'monica-mk1', name: 'Monica Granbil', jp: 'モニカ・グラニア・ビルセイア', romaji: 'Monika Gurania Biruseia',
        role: 'playable', roleType: 'playable',
        age: 16, rank: 'Princesa de Langran (Nols)', faction: 'Casa Real de Langran', mainUnitId: 'nols-mk1',
        aceBonus: 'Alcance de reparación +1 y recuperación extra de SP al inicio del turno.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'C' },
        stats: { mel: 132, rng: 156, hit: 182, evd: 180, def: 138, man: 176, sp: 158, refNote: 'Masou Kishin I (SNES / NDS / PSP)' },
        skills: ['Prana (プラーナ)', 'SP Regenerate', 'Support Defend (援護防御)'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 }, { name: 'Cheer', sp: 25, lv: 6 }, { name: 'Bless', sp: 35, lv: 12 },
          { name: 'Focus', sp: 15, lv: 18 }, { name: 'Faith', sp: 40, lv: 24 }, { name: 'Resupply', sp: 55, lv: 32 }
        ],
        bio: 'Princesa del Reino Sagrado de Langran y hermana menor de Feil-Lord. Aunque de naturaleza pacífica, toma los mandos del Nols para curar a sus aliados y detener el derramamiento de sangre.'
      },
      {
        id: 'becky-mk1', name: 'Rebecca "Becky" Turner', jp: 'レベッカ・ターナー (ベッキー)', romaji: 'Rebekka Taanaa',
        role: 'playable', roleType: 'playable',
        age: 21, rank: 'Piloto Mercenaria / Aliada', faction: 'Alianza Independiente', mainUnitId: 'jaohm-mk1',
        aceBonus: 'Crítico +15% en ataques a distancia y bonificación de fondos.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'C' },
        skills: ['Hit & Away', 'Prevail (底力)', 'Support Attack (援護攻撃)'],
        stats: { mel: 152, rng: 178, hit: 196, evd: 188, def: 146, man: 170, sp: 134, refNote: 'Masou Kishin I (SNES / NDS / PSP)' },
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Luck', sp: 30, lv: 17 }, { name: 'Snipe', sp: 20, lv: 22 }, { name: 'Valor', sp: 35, lv: 28 }
        ],
        bio: 'Piloto estadounidense pragmática y decidida atrapada en La Gias. Su experiencia táctica y acceso a Luck y Snipe la convierten en una unidad de refuerzo muy fiable en la Parte 2.'
      },
      {
        id: 'ricardo-mk1', name: 'Ricardo Silveira', jp: 'リカルド・シルベイラ', romaji: 'Rikarudo Shirubeira',
        role: 'playable', roleType: 'playable',
        age: 25, rank: 'Primer Piloto del Zamzeed', faction: 'Reino Sagrado de Langran', mainUnitId: 'zamzeed-mk1',
        aceBonus: 'Defensa +15% y apoyo moral a los Masou Kishin en la Parte 1.',
        status: 'Verified',
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'C' },
        stats: { mel: 182, rng: 156, hit: 184, evd: 168, def: 188, man: 176, sp: 130, refNote: 'Masou Kishin I — Parte 1' },
        skills: ['Prana Alto (プラーナ)', 'Prevail (底力)', 'Guard'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 }, { name: 'Guard', sp: 25, lv: 5 }, { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Spirit', sp: 25, lv: 16 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Vigor', sp: 30, lv: 28 }
        ],
        bio: 'Alegre y valiente piloto brasileño elegido originalmente por Zamju para gobernar el Zamzeed. Su sacrificio heroico en la Parte 1 marca el punto de inflexión emocional que prepara el relevo de Mio Sasuga.'
      },
      {
        id: 'shu-mk1', name: 'Shu Shirakawa', jp: 'シュウ・シラカワ', romaji: 'Shuu Shirakawa',
        role: 'enemy', roleType: 'enemy',
        age: 24, rank: 'Creador del Granzon (Rival / Protagonista Secreto)', faction: 'Independiente / Ruta Shu', mainUnitId: 'granzon-mk1',
        aceBonus: 'Genio absoluto: Precisión/Evasión +20% y dominio total de armas gravitatorias.',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        stats: { mel: 188, rng: 204, hit: 224, evd: 218, def: 186, man: 208, sp: 160, refNote: 'Perfil de Jefe / Aliado Ruta Secreta de Shu' },
        skills: ['Genius (天才)', 'Prana Extremo (プラーナ)', 'Prevail (底力)', 'SP Regenerate'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 36 }
        ],
        bio: 'Verdadero nombre: Christoph Gran Bilseia. Genio enigmático de la casa real de Langran y constructor del Granzon. Manipula los hilos de La Gias y la superficie bajo un pacto faustiano con Volkruss que solo rompe en su propia ruta secreta.'
      },
      {
        id: 'saphine-mk1', name: 'Saphine Grace', jp: 'サフィーネ・グレイス', romaji: 'Safiine Gureisu',
        role: 'enemy', roleType: 'enemy',
        age: 20, rank: 'Lugarteniente de Shu (Wizol)', faction: 'Facción Shu Shirakawa', mainUnitId: 'wizol-mk1',
        aceBonus: 'Evasión +15% y daño aumentado junto a Shu Shirakawa.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 178, rng: 184, hit: 204, evd: 206, def: 154, man: 186, sp: 146, refNote: 'Jefa Rival / Jugable en Ruta Secreta de Shu' },
        skills: ['Prana Alto (プラーナ)', 'Counter (カウンター)', 'Prevail (底力)'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Love', sp: 60, lv: 34 }
        ],
        bio: 'Fiel e incondicional devota de Shu Shirakawa y piloto del Wizol. Bajo su apariencia seductora y bromista esconde una lealtad absoluta que la lleva incluso a enfrentarse al Culto de Volkruss para resucitar a su señor.'
      },
      {
        id: 'feil-mk1', name: 'Feil-Lord Gran Bilseia', jp: 'フェイルロード・グラン・ビルセイア', romaji: 'Feiruroodo Guran Biruseia',
        role: 'enemy', roleType: 'enemy',
        age: 23, rank: 'Príncipe Heredero de Langran', faction: 'Reino Sagrado de Langran', mainUnitId: 'duraxyll-mk1',
        aceBonus: 'Liderazgo Real: Defensa y precisión aumentadas para tropas de Langran cercanas.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'B' },
        stats: { mel: 182, rng: 188, hit: 202, evd: 182, def: 192, man: 204, sp: 148, refNote: 'Perfil de Jefe / Aliado según Ruta de Parte 2' },
        skills: ['Commander (指揮官)', 'Prevail (底力)', 'Guard'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 7 }, { name: 'Spirit', sp: 25, lv: 14 },
          { name: 'Valor', sp: 35, lv: 22 }, { name: 'Guts', sp: 20, lv: 28 }, { name: 'Soul', sp: 55, lv: 36 }
        ],
        bio: 'Noble príncipe heredero de Langran y comandante del colosal Duraxyll. Desgarrado por la guerra civil, la traición del Senado y la amenaza de Volkruss, su destino cambia drásticamente según la ruta elegida en la Parte 2.'
      },
      {
        id: 'rodney-mk1', name: 'Rodney Jesha', jp: 'ロドニー・ジェスハ', romaji: 'Rodonii Jesuhha',
        role: 'enemy', roleType: 'enemy',
        age: 27, rank: 'Comandante de Shutedonias', faction: 'Alianza Unida de Shutedonias', mainUnitId: 'nagzatt-mk1',
        aceBonus: 'Daño +15% en combates terrestres con unidades pesadas de Shutedonias.',
        status: 'Verified',
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'C' },
        stats: { mel: 174, rng: 172, hit: 186, evd: 164, def: 184, man: 180, sp: 130, refNote: 'Comandante Rival / Reclutable en Ruta Shutedonias' },
        skills: ['Commander (指揮官)', 'Prevail (底力)', 'In-Fight (インファイト)'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 13 },
          { name: 'Spirit', sp: 25, lv: 19 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Vigor', sp: 30, lv: 32 }
        ],
        bio: 'Oficial caballeroso de la Alianza Unida de Shutedonias que se opone a los métodos despiadados de su propia cúpula militar. En la ruta de Shutedonias se convierte en un aliado inesperado.'
      },
      {
        id: 'luozorl-mk1', name: 'Luozorl Zoran Royel', jp: 'ルオゾール・ゾラン・ロイエル', romaji: 'Ruozooru Zoran Roieru',
        role: 'enemy', roleType: 'enemy',
        age: 42, rank: 'Sumo Sacerdote del Culto de Volkruss', faction: 'Culto de Volkruss', mainUnitId: 'volkruss-mk1',
        aceBonus: 'Manipulación Astral: Regeneración de MG y poder mágico masivo.',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        stats: { mel: 160, rng: 198, hit: 210, evd: 190, def: 182, man: 200, sp: 156, refNote: 'Jefe Antagonista Principal (Culto de Volkruss)' },
        skills: ['Prana Oscuro (プラーナ)', 'Prevail (底力)', 'SP Regenerate'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 8 }, { name: 'Guard', sp: 25, lv: 15 },
          { name: 'Spirit', sp: 25, lv: 22 }, { name: 'Valor', sp: 35, lv: 29 }, { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'Siniestro sumo sacerdote dedicado en cuerpo y alma a la resurrección total del Dios de la Destrucción Volkruss. Es el arquitecto oculto detrás de la inestabilidad política de La Gias y del regreso de Shu.'
      },
      {
        id: 'wendy-mk1', name: 'Wendy Rasm Iknart', jp: 'ウェンディ・ラスム・イクナート', romaji: 'Wendi Rasumu Ikunaato',
        role: 'npc', roleType: 'npc',
        age: 19, rank: 'Ingeniera Jefe de los Masou Kishin', faction: 'Reino Sagrado de Langran', mainUnitId: 'ismail-mk1',
        aceBonus: 'Mantenimiento Maestro: Restaura Prana y optimiza las mejoras de Cybuster.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'C' },
        stats: { mel: 118, rng: 146, hit: 174, evd: 168, def: 132, man: 184, sp: 152, refNote: 'Personaje Clave de Historia / Soporte Técnico' },
        skills: ['Prana Sensible (プラーナ)', 'Ingeniería Alquímica', 'Soporte de Hangar'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 }, { name: 'Cheer', sp: 25, lv: 6 }, { name: 'Focus', sp: 15, lv: 12 },
          { name: 'Bless', sp: 35, lv: 18 }, { name: 'Faith', sp: 40, lv: 25 }, { name: 'Resupply', sp: 55, lv: 32 }
        ],
        bio: 'Brillante alquimista e ingeniera principal responsable del diseño de los Masou Kishin y del Cybuster. Su vínculo emocional con Masaki y su tragedia familiar con su hermana gemela Tutty/Ahm vertebran gran parte del drama de La Gias.'
      },
      {
        id: 'kuro-shiro-mk1', name: 'Kuro & Shiro', jp: 'クロ & シロ', romaji: 'Kuro & Shiro',
        role: 'npc', roleType: 'npc',
        age: 3, rank: 'Familiares Felinos de Masaki (Hi-Familiar)', faction: 'Reino Sagrado de Langran / Antiras', mainUnitId: 'cybuster-mk1',
        aceBonus: 'Asisten a Masaki guiando los Hi-Familiar y ampliando su pool de soporte espiritual.',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Control de Hi-Familiar', 'Sentido de Orientación (compensa a Masaki)', 'Vínculo con Cyfis'],
        stats: { mel: 110, rng: 164, hit: 192, evd: 202, def: 118, man: 162, sp: 112, refNote: 'Sub-pilotos / Familiares Mágicos de Cybuster' },
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Scan', sp: 5, lv: 4 }, { name: 'Alert', sp: 10, lv: 9 },
          { name: 'Cheer', sp: 25, lv: 15 }, { name: 'Trust', sp: 20, lv: 22 }, { name: 'Luck', sp: 30, lv: 29 }
        ],
        bio: 'Los dos gatos familiares creados mediante alquimia por Wendy para acompañar a Masaki en la cabina del Cybuster. Kuro (negro, serio y sensato) y Shiro (blanco, travieso y entusiasta) controlan los drones Hi-Familiar y evitan que Masaki se pierda en cada pasillo.'
      }
    ],

    // 3 Arcos Completos (16 Escenarios Clave)
    arcs: [
      {
        id: 'mk1-part1',
        label: 'Parte 1: El Origen en La Gias (El Despertar de los Señores Elementales)',
        scenarios: [
          { id: 'mk1-p1-01', num: 'Cap. 01', name: 'Invocación a La Gias y la Espada de Zeoroot', boss: 'Tropas de Prueba / Asaltantes', bm: 'Aprende el combate isométrico: ataca siempre por el flanco (+15%) o la espalda (+30%).' },
          { id: 'mk1-p1-02', num: 'Cap. 04', name: 'El Pacto con Cyfis: Nacimiento del Cybuster', boss: 'Escuadrón Rebelde de Langran', bm: 'Masaki supera la prueba del viento y despierta el Cybuster junto a Wendy, Kuro y Shiro.' },
          { id: 'mk1-p1-03', num: 'Cap. 08', name: 'Reunión de los Cuatro Masou Kishin', boss: 'Vanguardia de Shutedonias', bm: 'Cybuster, Gaddess, Granveil y Zamzeed (Ricardo) combaten juntos por primera vez.' },
          { id: 'mk1-p1-04', num: 'Cap. 12', name: 'La Traición de Shu y la Caída de Zeoroot', boss: 'Shu Shirakawa (Granzon)', bm: 'Evento dramático clave: Shu elimina a Zeoroot y sella el odio jurado de Masaki.' },
          { id: 'mk1-p1-05', num: 'Cap. 16', name: 'El Sacrificio de Ricardo Silveira', boss: 'Comandantes de Shutedonias / Culto', bm: 'Ricardo cae defendiendo a sus compañeros; Zamzeed queda a la espera de una nueva elegida.' },
          { id: 'mk1-p1-06', num: 'Cap. 20', name: 'Partida hacia la Superficie (Enlace con SRW 2 / EX)', boss: 'Granzon / Fuerzas de Persecución', bm: 'Fin de la Parte 1: Masaki persigue a Shu al mundo exterior antes del salto temporal de la Parte 2.' }
        ]
      },
      {
        id: 'mk1-part2',
        label: 'Parte 2: Guerra Civil de Langran — Rutas Feil / Shutedonias / Shu',
        scenarios: [
          { id: 'mk1-p2-01', num: 'Cap. 21', name: 'Regreso a La Gias y el Valsione R', boss: 'Patrulla de Shutedonias', bm: 'Masaki y Lune regresan a un La Gias devastado por la guerra civil; Mio toma los mandos del Zamzeed.' },
          { id: 'mk1-p2-02', num: 'Cap. 26', name: 'Encrucijada de Langran (División de Rutas)', boss: 'Rodney Jesha (Nagzatt)', bm: 'Tus decisiones políticas y combates aquí definen si entras en Ruta Feil, Ruta Shutedonias o Ruta Shu.' },
          { id: 'mk1-p2-03', num: 'Ruta Feil', name: 'El Trono de Sangre y el Duraxyll', boss: 'Feil-Lord (Duraxyll)', bm: 'Enfrentamiento contra el Senado corrupto y la tragedia del Príncipe Feil-Lord.' },
          { id: 'mk1-p2-04', num: 'Ruta Sht.', name: 'Honor entre Enemigos: Alianza con Rodney', boss: 'Generales de Shutedonias (Mefil)', bm: 'Alianza táctica con Rodney Jesha para frenar la invasión radical de Shutedonias.' },
          { id: 'mk1-p2-05', num: 'Ruta Shu', name: 'La Resurrección del Señor de la Gravedad', boss: 'Luozorl / Culto de Volkruss', bm: 'Ruta secreta: Shu Shirakawa y Saphine (Wizol Kai) se unen para destruir el pacto con Volkruss.' },
          { id: 'mk1-p2-06', num: 'Clímax', name: 'Despertar de Cosmo Nova y el Santuario Oscuro', boss: 'Luozorl & Clones de Volkruss', bm: 'Asegura el Rank-Up máximo de Akashic Buster y los ataques finales de los 4 Masou Kishin.' },
          { id: 'mk1-p2-07', num: 'Final', name: 'Juicio del Dios de la Destrucción (Volkruss)', boss: 'Volkruss (Avatar Completo)', bm: 'Batalla final en el núcleo astral contra Volkruss (y Neo Granzon en los cierres alternativos).' }
        ]
      },
      {
        id: 'mk1-remakes',
        label: 'Epílogo & Ediciones Remasterizadas (NDS 2010 / PSP 2012)',
        scenarios: [
          { id: 'mk1-rm-01', num: 'NDS 2010', name: 'Remake Nintendo DS: Gráficos Renovados y Voz', boss: 'Escenarios Rebalanceados', bm: 'Rediseño completo de sprites, animaciones de batalla dinámicas y conservación íntegra de las 3 rutas.' },
          { id: 'mk1-rm-02', num: 'PSP 2012', name: 'Edición PSP (Pack Masou Kishin I & II)', boss: 'Sistema de Trofeos / Voces Completas', bm: 'Incluye actuación de voz completa en eventos clave, interfaz panorámica 16:9 y puente directo a Masou Kishin II.' },
          { id: 'mk1-rm-03', num: 'Epílogo', name: 'El Futuro de Antiras y la Continuidad OG', boss: 'Cierre de La Gias', bm: 'Conecta el canon de La Gias con SRW OG Gaiden, 2nd SRW OG y Masou Kishin II: Revelation of Evil God.' }
        ]
      }
    ],

    // New Game+ en Masou Kishin I
    ngPlus: {
      title: 'Sistema de Rutas Múltiples y New Game+ (SNES / NDS / PSP)',
      intro: 'Masou Kishin I está diseñado para rejugarse: la Parte 2 se divide en tres grandes arcos (Feil, Shutedonias y la Ruta Secreta de Shu) con finales, secretos y conversaciones exclusivas.',
      carryOver: [
        'En las ediciones NDS (2010) y PSP (2012), el Clear Data transfiere un porcentaje de fondos acumulados y desbloquea la galería completa de ataques y música.',
        'Permite conservar el conocimiento de los árboles de Rank-Up de armas para acelerar la obtención de Cosmo Nova, Kalorific Smash y Five Element Cannon.',
        'Rejugar es obligatorio para experimentar tanto el duelo final contra Neo Granzon como jugar con Shu Shirakawa y Saphine en la Ruta de Shu.'
      ],
      checklist: [
        { id: 'mk1-ng1', label: 'Completar la Parte 1 y desbloquear la bifurcación de la Parte 2.' },
        { id: 'mk1-ng2', label: 'Desbloquear y completar la Ruta Secreta de Shu Shirakawa (Granzon / Wizol Kai).' },
        { id: 'mk1-ng3', label: 'Ejecutar el Rank-Up completo de armas de los 4 Masou Kishin (Cosmo Nova, Hail Calamity, Kalorific Smash, Five Element Cannon).' },
        { id: 'mk1-ng4', label: 'Conseguir el reclutamiento completo de Monica (Nols Rei), Precia (Kurumiwari Ningyou) y los eventos de Wendy.' }
      ]
    },

    // 6 Logros SRW WoD (MK I)
    achievements: [
      { id: 'mk1-a1', title: 'Elegido por Cyfis', desc: 'Supera la prueba del viento en la Parte 1 y toma el mando del Cybuster.', pts: 15, tier: 'Bronce' },
      { id: 'mk1-a2', title: 'Maestro del Flanqueo Isométrico', desc: 'Derrota a un jefe aprovechando bonificación de espalda (+30%) y ventaja de altura.', pts: 20, tier: 'Plata' },
      { id: 'mk1-a3', title: 'Fulgor de Cosmo Nova', desc: 'Completa la cadena de Rank-Up del Cybuster hasta desbloquear Cosmo Nova.', pts: 30, tier: 'Oro' },
      { id: 'mk1-a4', title: 'Relevo de la Tierra', desc: 'Guía a Mio Sasuga en el Zamzeed y desbloquea el Five Element Cannon.', pts: 25, tier: 'Plata' },
      { id: 'mk1-a5', title: 'El Pacto Roto (Ruta Shu)', desc: 'Cumple todas las banderas secretas de la Parte 2 para acceder a la Ruta de Shu Shirakawa.', pts: 40, tier: 'Oro' },
      { id: 'mk1-a6', title: 'Señor de los Elementos', desc: 'Derrota al Avatar completo de Volkruss y salva el mundo subterráneo de La Gias.', pts: 50, tier: 'Platino' }
    ]
  };

  // ---------------------------------------------------------------------------
  // 2. RUTAS DE SECRETOS Y 7 SECRETOS VERIFICADOS (ESTILO AKURASU)
  // ---------------------------------------------------------------------------
  NS.SECRETS_ROUTES.mk1 = [
    { id: 'all', label: 'Todas las Rutas' },
    { id: 'part1', label: 'Parte 1 · El Origen' },
    { id: 'feil', label: 'Parte 2 · Ruta Feil' },
    { id: 'shutedonias', label: 'Parte 2 · Ruta Shutedonias' },
    { id: 'shu', label: 'Parte 2 · Ruta Secreta de Shu' }
  ];

  NS.SECRETS_DB.mk1 = [
    {
      id: 'mk1-sec-shu-route',
      name: 'Ruta Secreta de Shu Shirakawa (Granzon / Neo Granzon)',
      category: 'Escenario',
      routeId: 'shu',
      route: 'Parte 2 · Ruta Secreta de Shu',
      chapterNum: 26,
      chapterLabel: 'Caps. 21–26',
      triggerStage: 'Parte 2 (Decisiones tempranas y combates contra el Culto)',
      obtainStage: 'Bifurcación central de la Parte 2',
      prereqs: 'Seguir las pistas sobre la resurrección de Shu y rechazar las rutas lineales de Feil/Shutedonias en las elecciones clave.',
      conditions: 'Elegir investigar las anomalías del Culto de Volkruss, conservar un alto conteo de turnos eficientes y responder favorablemente en los diálogos con Saphine y Monica para activar el capítulo de resurrección de Shu.',
      tacticalTips: 'Guarda un archivo separado antes de la bifurcación del Cap. 26. En esta ruta podrás controlar directamente al Granzon de Shu y al Wizol Kai de Saphine.',
      missConsequence: 'Quedas bloqueado en la Ruta Feil o Shutedonias, enfrentándote a Shu como enemigo en lugar de jugarlo.',
      unitId: 'granzon-mk1',
      status: 'Verified',
      source: 'Akurasu — Masou Kishin: The Lord of Elemental Secrets',
      steps: [
        { cap: 22, capLabel: 'Cap. 22', routeId: 'shu', kind: 'trigger', action: 'Seleccionar las opciones de diálogo orientadas a investigar el ritual de Volkruss.' },
        { cap: 25, capLabel: 'Cap. 25', routeId: 'shu', kind: 'trigger', action: 'Mantener el contacto con Saphine sin destruir sus objetivos secundarios de retirada.' },
        { cap: 26, capLabel: 'Cap. 26', routeId: 'shu', kind: 'obtain', action: 'Se desbloquea la Ruta de Shu con Granzon y Saphine jugables contra Volkruss.' }
      ]
    },
    {
      id: 'mk1-sec-cosmo-nova',
      name: 'Rank-Up Secreto: Akashic Buster -> Ranbu no Tachi & Cosmo Nova',
      category: 'Arma',
      routeId: 'part1',
      route: 'Todas las Rutas (Desde Parte 1 / Parte 2)',
      chapterNum: 15,
      chapterLabel: 'Rank-Up Cybuster',
      triggerStage: 'Mejora de armas en Intermission',
      obtainStage: 'Al llevar Discutter / Akashic Buster al tope de Rank-Up',
      prereqs: 'Invertir fondos en las armas base del Cybuster (Discutter y Hi-Familiar / Akashic Buster) hasta activar el salto de rango.',
      conditions: 'Maximizar las barras de mejora de Discutter para desbloquear Ranbu no Tachi, y completar la mejora de Akashic Buster (junto al evento de afinidad con Cyfis en Parte 2) para liberar Cosmo Nova.',
      tacticalTips: 'En Masou Kishin las armas evolucionan al subirlas de nivel: no repartas dinero en todas las armas débiles; concéntrate en Discutter y Akashic Buster primero.',
      missConsequence: 'Cybuster carece de su remate más poderoso de 1 bala (Cosmo Nova) contra Duraxyll y Volkruss.',
      unitId: 'cybuster-mk1',
      status: 'Verified',
      source: 'Akurasu — Masou Kishin Weapon Rank-Up Chart',
      steps: [
        { cap: 10, capLabel: 'Parte 1', routeId: 'part1', kind: 'trigger', action: 'Subir Discutter al máximo para desbloquear el Rank-Up Ranbu no Tachi.' },
        { cap: 24, capLabel: 'Parte 2', routeId: 'part1', kind: 'trigger', action: 'Subir Akashic Buster al máximo y completar el evento de sincronización con Cyfis.' },
        { cap: 28, capLabel: 'Parte 2', routeId: 'part1', kind: 'obtain', action: 'Cosmo Nova queda disponible en el arsenal definitivo del Cybuster.' }
      ]
    },
    {
      id: 'mk1-sec-saphine-monica',
      name: 'Reclutamiento de Saphine (Wizol Kai) y Evolución de Monica (Nols Rei)',
      category: 'Piloto',
      routeId: 'shu',
      route: 'Ruta Shu / Ruta Feil',
      chapterNum: 29,
      chapterLabel: 'Caps. 27–30',
      triggerStage: 'Capítulos intermedios de Parte 2',
      obtainStage: 'Cap. 30 (Intermission)',
      prereqs: 'Mantener viva a Monica en los mapas de defensa de Langran; para Saphine, acceder a la rama de Shu.',
      conditions: 'Proteger el Nols de Monica durante el asalto a la capital para actualizarlo a Nols Rei; en Ruta Shu, derrotar a los sacerdotes de Volkruss antes del límite de turnos para asegurar el Wizol Kai de Saphine.',
      tacticalTips: 'Usa Accelerate en Cybuster y Valsione R para escoltar a Monica en el turno 1 y evitar que los enemigos la rodeen por la espalda.',
      missConsequence: 'Pierdes el módulo Resupply del Nols Rei o la versión mejorada Wizol Kai de Saphine.',
      unitId: 'wizol-mk1',
      status: 'Verified',
      source: 'Akurasu — Masou Kishin Route Secrets',
      steps: [
        { cap: 27, capLabel: 'Cap. 27', routeId: 'feil', kind: 'trigger', action: 'Mantener el Nols de Monica intacto durante el asedio de Langran.' },
        { cap: 29, capLabel: 'Cap. 29', routeId: 'shu', kind: 'trigger', action: 'Apoyar a Saphine contra la emboscada del Culto de Volkruss.' },
        { cap: 30, capLabel: 'Cap. 30', routeId: 'shu', kind: 'obtain', action: 'Se incorporan definitivamente Nols Rei (Monica) y Wizol Kai (Saphine).' }
      ]
    },
    {
      id: 'mk1-sec-precia-sword',
      name: 'Evento de Precia: Kurumiwari Ningyou (Espada Secreta del Diablo)',
      category: 'Arma',
      routeId: 'part1',
      route: 'Todas las Rutas',
      chapterNum: 23,
      chapterLabel: 'Caps. 14 & 23',
      triggerStage: 'Parte 1 (Entrenamiento) y Parte 2 (Intermission)',
      obtainStage: 'Al maximizar Sword of Light del Diablo',
      prereqs: 'Desplegar a Precia regularmente y no dejarla rezagada en nivel.',
      conditions: 'Completar el evento opcional de entrenamiento de esgrima de Precia recordando a Zeoroot y subir al máximo el arma Sword of Light del Diablo para activar el Rank-Up a Kurumiwari Ningyou.',
      tacticalTips: 'Dale a Precia remates con Cheer/Luck para mantener su nivel parejo al de Masaki y activar sus diálogos especiales.',
      missConsequence: 'El Diablo queda relegado a unidad secundaria de bajo daño en el tramo final.',
      unitId: 'diablo-mk1',
      status: 'Verified',
      source: 'Akurasu — Masou Kishin Secrets',
      steps: [
        { cap: 14, capLabel: 'Parte 1', routeId: 'part1', kind: 'trigger', action: 'Ver la escena de entrenamiento de Precia tras la caída de Zeoroot.' },
        { cap: 23, capLabel: 'Parte 2', routeId: 'part1', kind: 'obtain', action: 'Maximizar Sword of Light en el taller para desbloquear Kurumiwari Ningyou.' }
      ]
    },
    {
      id: 'mk1-sec-wendy-events',
      name: 'Cadena de Eventos de Wendy Rasm Iknart (Ahm / Afinidad Masaki)',
      category: 'Escenario',
      routeId: 'feil',
      route: 'Ruta Feil / Todas las Rutas',
      chapterNum: 28,
      chapterLabel: 'Caps. 10–32',
      triggerStage: 'Diálogos de Intermission con Wendy',
      obtainStage: 'Tramo final de Parte 2',
      prereqs: 'Elegir siempre las respuestas protectoras y de confianza hacia Wendy en la Parte 1 y Parte 2.',
      conditions: 'Acumular puntos de afinidad con Wendy (evitando perder sus escenas opcionales frente a Lune) para desbloquear la resolución emocional de su hermana gemela y mejoras de rendimiento de Prana en el Cybuster.',
      tacticalTips: 'En los diálogos donde debes elegir entre acompañar a Wendy o a Lune, prioriza a Wendy si buscas su epílogo canónico.',
      missConsequence: 'Se omite la escena extendida de Wendy y su bonificación de soporte en el cierre.',
      unitId: 'ismail-mk1',
      status: 'Verified',
      source: 'Akurasu / SRW Wiki — Masou Kishin',
      steps: [
        { cap: 10, capLabel: 'Parte 1', routeId: 'part1', kind: 'trigger', action: 'Elegir apoyar a Wendy en las pruebas del circuito de Prana del Cybuster.' },
        { cap: 28, capLabel: 'Parte 2', routeId: 'feil', kind: 'trigger', action: 'Activar la conversación sobre el incidente de su hermana en el laboratorio.' },
        { cap: 32, capLabel: 'Tramo Final', routeId: 'feil', kind: 'obtain', action: 'Desbloqueas el epílogo completo de Wendy y el soporte optimizado de Ismail.' }
      ]
    },
    {
      id: 'mk1-sec-rodney-join',
      name: 'Reclutamiento de Rodney Jesha y Ellis (Alianza Shutedonias)',
      category: 'Piloto',
      routeId: 'shutedonias',
      route: 'Exclusivo Ruta Shutedonias',
      chapterNum: 27,
      chapterLabel: 'Caps. 26–29',
      triggerStage: 'Bifurcación Ruta Shutedonias',
      obtainStage: 'Cap. 29',
      prereqs: 'Entrar en la Ruta de Shutedonias durante la Guerra Civil de Langran.',
      conditions: 'Conversar con Rodney usando a Masaki o Yang Long en el campo de batalla y evitar destruir a su escuadrón antes de activar la tregua contra los extremistas de Shutedonias.',
      tacticalTips: 'Coloca a Cybuster cerca de Rodney sin contraatacar letalmente hasta que aparezca la opción de diálogo.',
      missConsequence: 'Rodney permanece como enemigo y pierdes un tanque pesado con comando de liderazgo en el endgame.',
      unitId: 'nagzatt-mk1',
      status: 'Verified',
      source: 'Akurasu — Masou Kishin Route Guide',
      steps: [
        { cap: 26, capLabel: 'Cap. 26', routeId: 'shutedonias', kind: 'trigger', action: 'Elegir la ruta diplomática/táctica hacia el frente de Shutedonias.' },
        { cap: 28, capLabel: 'Cap. 28', routeId: 'shutedonias', kind: 'trigger', action: 'Acercar a Masaki a Rodney Jesha para activar la conversación de tregua.' },
        { cap: 29, capLabel: 'Cap. 29', routeId: 'shutedonias', kind: 'obtain', action: 'Rodney se une permanentemente al ejército de Antiras.' }
      ]
    },
    {
      id: 'mk1-sec-elemental-rankup',
      name: 'Rank-Up Definitivos de los Otros 3 Señores Elementales',
      category: 'Arma',
      routeId: 'feil',
      route: 'Todas las Rutas (Parte 2)',
      chapterNum: 30,
      chapterLabel: 'Caps. 25–33',
      triggerStage: 'Taller de Mejoras en Parte 2',
      obtainStage: 'Al maximizar las armas base de Gaddess, Granveil y Zamzeed',
      prereqs: 'Ahorrar fondos suficientes usando Luck (Masaki/Mio) y Bless (Tytti/Monica) en jefes.',
      conditions: 'Maximizar Hydro Pressure (Gaddess -> Hail Calamity / Fenrir Crash), Fire Tempest (Granveil -> Kalorific Smash) y Resonant Quake (Zamzeed -> Five Element Cannon).',
      tacticalTips: 'En Masou Kishin el Rank-Up de armas ofrece un salto de daño muy superior al de mejorar estadísticas defensivas.',
      missConsequence: 'Llegarás al combate final contra Volkruss sin el daño necesario para superar su regeneración de HP.',
      unitId: 'granveil-mk1',
      status: 'Verified',
      source: 'Akurasu — Masou Kishin Weapon Rank-Up Chart',
      steps: [
        { cap: 25, capLabel: 'Cap. 25+', routeId: 'feil', kind: 'trigger', action: 'Subir al máximo las armas intermedias de Granveil, Gaddess y Zamzeed.' },
        { cap: 30, capLabel: 'Cap. 30+', routeId: 'feil', kind: 'obtain', action: 'Se desbloquean Kalorific Smash, Hail Calamity y Five Element Cannon.' }
      ]
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. RECOMENDACIONES TÁCTICAS DE MEJORA (UNIDADES Y PILOTOS)
  // ---------------------------------------------------------------------------
  NS.UNIT_RECOMMENDATIONS['mk1:cybuster-mk1'] = {
    priority: 'MÁXIMA — Movilidad + MG (EN) + Rank-Up de Armas',
    upgrades: [
      { stat: 'Armas (Discutter -> Akashic Buster -> Cosmo Nova)', why: 'Los saltos de Rank-Up multiplican el daño y desbloquean tus remates contra jefes.' },
      { stat: 'MG / EN (6–8 barras)', why: 'Cyflash, Akashic Buster y Ranbu no Tachi consumen mucha energía mágica.' },
      { stat: 'Movilidad (6–8 barras)', why: 'Aprovecha su rango S en Aire y la evasión de Masaki para flanquear por la espalda sin recibir golpes.' }
    ],
    parts: 'Aumentadores de MG/Prana y movilidad. Usa Cybird para tomar la ventaja de altura (+15% Hit/Evd) en el turno 1.',
    verdict: 'La unidad más importante y versátil de todo Masou Kishin I. Inversión obligatoria desde el Cap. 1.'
  };
  NS.UNIT_RECOMMENDATIONS['mk1:gaddess-mk1'] = {
    priority: 'ALTA — MG + Hydro Pressure / Fenrir Crash',
    upgrades: [
      { stat: 'MG / EN (5–7 barras)', why: 'Hydro Pressure, Fenrir Crash y Hail Calamity exigen una reserva profunda de energía.' },
      { stat: 'Armas (Rank-Up a Fenrir Crash / Hail Calamity)', why: 'Convierte a Gaddess en el mejor francotirador elemental del ejército.' },
      { stat: 'Movilidad (4–5 barras)', why: 'Le permite reposicionarse en terreno elevado o agua (rango S).' }
    ],
    parts: 'Mejoras de alcance y regeneración de MG para sostener ataques a distancia.',
    verdict: 'Indispensable para debilitar jefes con barreras y controlar mapas con agua o elevaciones.'
  };
  NS.UNIT_RECOMMENDATIONS['mk1:granveil-mk1'] = {
    priority: 'MÁXIMA — Armas (Kalorific Smash) + MG + Armadura',
    upgrades: [
      { stat: 'Armas (Fire Tempest -> Kalorific Smash)', why: 'Kalorific Smash por la espalda con Valor de Yang Long es uno de los mayores golpes del juego.' },
      { stat: 'MG / EN (5–7 barras)', why: 'Sostiene Fire Tempest y Kalorific Smash en batallas de varios jefes.' },
      { stat: 'HP y Armadura (4–5 barras)', why: 'Su movilidad es inferior a la de Cybuster; necesita aguantar contraataques.' }
    ],
    parts: 'Módulos de armadura o adaptadores de terreno si el mapa tiene ríos o lagos (evita meterlo en agua).',
    verdict: 'Tu principal demoledor de jefes junto a Cybuster. Colócalo siempre en tierra firme.'
  };
  NS.UNIT_RECOMMENDATIONS['mk1:zamzeed-mk1'] = {
    priority: 'ALTA — HP + Armadura + Five Element Cannon',
    upgrades: [
      { stat: 'HP y Armadura (6–8 barras)', why: 'Junto a su regeneración en tierra firme, se vuelve un muro prácticamente indestructible.' },
      { stat: 'Armas (Resonant Quake -> Five Element Cannon)', why: 'Compensa su corto movimiento con un cañón devastador de rango 1-5.' },
      { stat: 'MG / EN (4–5 barras)', why: 'Necesario para encadenar Resonant Quake y Five Element Cannon.' }
    ],
    parts: 'Propulsores de movimiento (+1/+2 Move) para compensar su Move 5 base.',
    verdict: 'El tanque definitivo de La Gias. No gastes fondos en su Movilidad.'
  };
  NS.UNIT_RECOMMENDATIONS['mk1:valsione-r-mk1'] = {
    priority: 'ALTA — Movilidad + MG + Psy Blaster / Engetsu Sappou',
    upgrades: [
      { stat: 'Movilidad (6–8 barras)', why: 'Tiene la mayor agilidad base (138); sobrevive al 100% esquivando.' },
      { stat: 'MG / EN (5–6 barras)', why: 'Psy Blaster (MAP) y Engetsu Sappou drenan energía rápidamente.' },
      { stat: 'Armas (Psy Blaster / Engetsu Sappou)', why: 'Segundo limpiador MAP seguro junto a Cybuster.' }
    ],
    parts: 'Impulsores de evasión y regeneración de MG.',
    verdict: 'Compañera perfecta de Cybuster en la Parte 2 para limpiar mapas enteros en pocos turnos.'
  };
  NS.UNIT_RECOMMENDATIONS['mk1:diablo-mk1'] = {
    priority: 'MEDIA — Movilidad + Sword of Light (Rank-Up)',
    upgrades: [
      { stat: 'Armas (Sword of Light -> Kurumiwari Ningyou)', why: 'Su arma secreta por Rank-Up dispara su utilidad ofensiva.' },
      { stat: 'Movilidad (5–6 barras)', why: 'Su blindaje es ligero; depende de esquivar.' }
    ],
    parts: 'Aumentadores de evasión y Prana.',
    verdict: 'Gran unidad ligera de flanqueo una vez desbloquea su espada secreta.'
  };
  NS.UNIT_RECOMMENDATIONS['mk1:nols-mk1'] = {
    priority: 'MEDIA — Movilidad + HP (Supervivencia de Soporte)',
    upgrades: [
      { stat: 'Movilidad y HP (4–5 barras)', why: 'Debe sobrevivir cerca del frente para reparar y reabastecer sin caer en 1 golpe.' },
      { stat: 'MG (3–4 barras)', why: 'Permite apoyar con disparos seguros cuando no esté reparando.' }
    ],
    parts: 'Módulos de movimiento para seguir el ritmo de Cybuster y Valsione R.',
    verdict: 'No inviertas en sus armas; su valor reside en Repair/Resupply y los Spirits de Monica.'
  };
  NS.UNIT_RECOMMENDATIONS['mk1:granzon-mk1'] = {
    priority: 'MÁXIMA (RUTA SHU) — MG + Black Hole Cluster',
    upgrades: [
      { stat: 'MG / EN (6–8 barras)', why: 'Worm Smasher, Graviton Cannon y Black Hole Cluster consumen bastante energía.' },
      { stat: 'Armas (Black Hole Cluster)', why: 'Con Distortion Field ya es casi invencible; potenciar sus armas borra jefes al instante.' }
    ],
    parts: 'Generadores de MG y movimiento.',
    verdict: 'La máquina más dominante de todo el juego cuando se desbloquea en la Ruta Secreta de Shu.'
  };

  NS.PILOT_RECOMMENDATIONS['mk1:masaki-mk1'] = {
    role: 'As de Vanguardia / Limpiador MAP y Flanqueador',
    skills: [
      { skill: 'Gestión de Prana', why: 'Mantén su Moral/Prana por encima de 120 para disparar el daño de Akashic Buster y Cosmo Nova.' },
      { skill: 'Luck + Cyflash', why: 'Usa Luck sobre grupos debilitados con Cyflash para financiar los Rank-Up de todo el escuadrón.' }
    ],
    stats: 'Aprovecha su altísima Evasión (214) y vuelo en Cybird para atacar siempre por la espalda (+30% daño).',
    secretTip: 'Maximiza Discutter y Akashic Buster cuanto antes para desbloquear Ranbu no Tachi y Cosmo Nova.'
  };
  NS.PILOT_RECOMMENDATIONS['mk1:tytti-mk1'] = {
    role: 'Francotiradora Elemental y Soporte Curativo',
    skills: [
      { skill: 'Bless & Trust / Faith', why: 'Su reserva de SP (146) sostiene la economía con Bless y la supervivencia con Faith.' },
      { skill: 'Posicionamiento en Altura / Agua', why: 'En terreno acuático (S) o colinas su precisión roza el 100%.' }
    ],
    stats: 'Enfócate en aprovechar su altísimo RNG (186) y Hit (206) con Fenrir Crash.',
    secretTip: 'Usa Bless sobre Masaki o Yang Long antes de rematar jefes como Duraxyll o Nagzatt.'
  };
  NS.PILOT_RECOMMENDATIONS['mk1:yanglong-mk1'] = {
    role: 'Mata-Jefes de Daño Explosivo',
    skills: [
      { skill: 'Valor / Soul + Flanqueo', why: 'Combina Soul con un ataque por la espalda usando Kalorific Smash para cifras récord.' },
      { skill: 'Guard', why: 'Úsalo al terminar el turno frente a jefes para aguantar contraataques.' }
    ],
    stats: 'Su MEL (192) y MAN (188) lo convierten en el duelista más duro del grupo.',
    secretTip: 'Evita siempre terminar su turno sobre casillas de agua: Granveil pierde eficacia drásticamente allí.'
  };
  NS.PILOT_RECOMMENDATIONS['mk1:mio-mk1'] = {
    role: 'Tanque Frontal / Control de Choque',
    skills: [
      { skill: 'Guard + Vigor', why: 'Colócala en primera línea mirando hacia el enemigo (frente) para absorber ataques.' },
      { skill: 'Luck', why: 'Excelente segunda fuente de fondos al rematar enemigos pesados.' }
    ],
    stats: 'Gran DEF (186) y Prana prodigioso que potencia al Zamzeed en tierra firme.',
    secretTip: 'Sube Resonant Quake al máximo para desbloquear Five Element Cannon.'
  };
  NS.PILOT_RECOMMENDATIONS['mk1:lune-mk1'] = {
    role: 'Limpiadora MAP Secundaria / Escaramuzadora',
    skills: [
      { skill: 'Focus + Alert', why: 'Baratos y letales para infiltrarse en líneas enemigas y lanzar Psy Blaster.' },
      { skill: 'Love (Nv. 34)', why: 'Uno de los mejores Spirits finales para rematar a Volkruss.' }
    ],
    stats: 'Altísima EVD (212) y MEL (182) ideales para Engetsu Sappou.',
    secretTip: 'Coordina Psy Blaster con Cyflash de Masaki para despejar refuerzos en un solo turno.'
  };
  NS.PILOT_RECOMMENDATIONS['mk1:precia-mk1'] = {
    role: 'Duelista Ligera / Soporte Cheer & Bless',
    skills: [
      { skill: 'Cheer / Bless', why: 'Ideal para acelerar el nivel de Mio o Fang en la Parte 2.' },
      { skill: 'Focus + Sword Cut', why: 'La mantiene a salvo cuando ataca a rango 1.' }
    ],
    stats: 'Buena EVD (204); no la expongas a disparos múltiples sin Focus.',
    secretTip: 'No olvides activar su evento de esgrima y subir Sword of Light para obtener Kurumiwari Ningyou.'
  };
  NS.PILOT_RECOMMENDATIONS['mk1:monica-mk1'] = {
    role: 'Médica de Campo y Batería de Spirit Commands',
    skills: [
      { skill: 'SP Regenerate + Faith / Resupply', why: 'Mantiene al equipo con HP y MG al 100% en las batallas largas.' }
    ],
    stats: 'Mayor SP del equipo aliado (158); protégela siempre detrás de Zamzeed o Jaohm.',
    secretTip: 'Protege su Nols en el asedio de Langran para desbloquear la evolución Nols Rei.'
  };
  NS.PILOT_RECOMMENDATIONS['mk1:shu-mk1'] = {
    role: 'Comodín Supremo (Ruta Secreta de Shu)',
    skills: [
      { skill: 'Genius + Distortion Field', why: 'Prácticamente intocable frente a enemigos genéricos y jefes por igual.' },
      { skill: 'Soul + Black Hole Cluster', why: 'Destruye barreras astrales de Volkruss sin esfuerzo.' }
    ],
    stats: 'Estadísticas superiores a 200 en RNG, HIT, EVD y MAN.',
    secretTip: 'Desbloquea la Ruta de Shu en el Cap. 26 para disfrutar del Granzon como unidad aliada.'
  };

  // ---------------------------------------------------------------------------
  // 4. LORE DE LA GIAS: 4 ACTOS, PERSONAJES CLAVE, FACCIONES Y CRONOLOGÍA
  // ---------------------------------------------------------------------------
  NS.LORE_DB.storyActs.mk1 = [
    {
      act: 'ACTO I — EL MUNDO SUBTERRÁNEO DE LA GIAS',
      title: 'Invocación de los Elegidos y los Cuatro Masou Kishin',
      chapters: 'Parte 1 · Caps. 01–11',
      summary: 'En el interior hueco de la Tierra existe La Gias, un reino donde la alquimia y los espíritus elementales reemplazan a la tecnología convencional. Ante presagios de catástrofe, el Reino Sagrado de Langran invoca jóvenes de la superficie con alto Prana: Masaki Andoh (Cybuster), Tytti Noorbuck (Gaddess), Yang Long Huang (Granveil) y Ricardo Silveira (Zamzeed) forjan sus pactos con los cuatro espíritus superiores.'
    },
    {
      act: 'ACTO II — TRAICIÓN Y VENGANZA',
      title: 'La Caída de Zeoroot y el Ascenso de Shu Shirakawa',
      chapters: 'Parte 1 · Caps. 12–20',
      summary: 'El genio Shu Shirakawa, creador del Granzon, traiciona a Langran y asesina al mentor y padre adoptivo de Masaki, Zeoroot Zenosakis. Tras el sacrificio heroico de Ricardo Silveira, Masaki persigue a Shu hacia la superficie terrestre, enlazando directamente con los eventos clásicos de SRW 2, SRW 3 y SRW EX.'
    },
    {
      act: 'ACTO III — GUERRA CIVIL DE LANGRAN',
      title: 'Tres Destinos: Feil, Shutedonias y la Sombra de Shu',
      chapters: 'Parte 2 · Caps. 21–31',
      summary: 'De regreso en La Gias junto a Lune Zoldark (Valsione R), Masaki encuentra a Langran sumido en una guerra civil entre el Príncipe Feil-Lord, un Senado corrupto y la invasión de la Alianza Unida de Shutedonias. Mio Sasuga hereda el Zamzeed y las decisiones del jugador dividen la historia en tres rutas divergentes, incluida la resurrección secreta de Shu Shirakawa.'
    },
    {
      act: 'ACTO IV — EL DIOS DE LA DESTRUCCIÓN',
      title: 'El Culto de Volkruss y el Destino de La Gias',
      chapters: 'Parte 2 · Clímax y Epílogo',
      summary: 'Detrás de toda la guerra se revela la mano del Sumo Sacerdote Luozorl y el Culto de Volkruss, que aprovechan el caos y el derramamiento de sangre para manifestar al Avatar del Dios de la Destrucción. Solo reuniendo el máximo Prana de los cuatro Señores Elementales (y el poder gravitatorio de Shu en su ruta) logran sellar a Volkruss y restaurar la paz.'
    }
  ];

  NS.LORE_DB.keyCharacters.mk1 = [
    { name: 'Masaki Andoh', role: 'Protagonista', faction: 'Reino Sagrado de Langran', pilotId: 'masaki-mk1', importance: 'Elegido por Cyfis para pilotar el Cybuster y primer héroe original de toda la saga SRW.' },
    { name: 'Shu Shirakawa', role: 'Antagonista / Rival', faction: 'Independiente / Ruta Shu', pilotId: 'shu-mk1', importance: 'Creador del Granzon y figura central cuya agenda oculta gira en torno a romper su pacto con Volkruss.' },
    { name: 'Tytti Noorbuck', role: 'Protagonista', faction: 'Reino Sagrado de Langran', pilotId: 'tytti-mk1', importance: 'Piloto del Gaddess (Agua) y pilar emocional y estratégico del equipo.' },
    { name: 'Yang Long Huang', role: 'Protagonista', faction: 'Reino Sagrado de Langran', pilotId: 'yanglong-mk1', importance: 'Piloto del Granveil (Fuego) y conciencia moral de los Masou Kishin.' },
    { name: 'Mio Sasuga', role: 'Protagonista', faction: 'Reino Sagrado de Langran', pilotId: 'mio-mk1', importance: 'Sucesora de Ricardo Silveira en el Zamzeed (Tierra) durante la Parte 2.' },
    { name: 'Lune Zoldark', role: 'Aliado Clave', faction: 'Independiente', pilotId: 'lune-mk1', importance: 'Hija de Bian Zoldark y piloto del Valsione R; compañera inseparable de Masaki en La Gias.' },
    { name: 'Wendy Rasm Iknart', role: 'Aliado Clave', faction: 'Reino Sagrado de Langran', pilotId: 'wendy-mk1', importance: 'Alquimista jefe diseñadora de los Masou Kishin y creadora de Kuro y Shiro.' },
    { name: 'Feil-Lord Gran Bilseia', role: 'Antagonista / Rival', faction: 'Reino Sagrado de Langran', pilotId: 'feil-mk1', importance: 'Príncipe heredero de Langran y piloto del Duraxyll, figura trágica de la Guerra Civil.' }
  ];

  NS.LORE_DB.factions.mk1 = [
    { name: 'Reino Sagrado de Langran', type: 'Nación Aliada / Dividida', summary: 'La nación más antigua y mágicamente avanzada de La Gias, creadora de los cuatro Masou Kishin. Durante la Parte 2 se fractura entre los leales al Príncipe Feil-Lord, la facción del Senado y los defensores independientes de Antiras.' },
    { name: 'Alianza Unida de Shutedonias', type: 'Potencia Militar Rival', summary: 'Superpotencia militarista y tecnológica de La Gias que busca conquistar Langran aprovechando su guerra civil. Despliega unidades pesadas como Nagzatt y Golem, aunque cuenta con oficiales honorables como Rodney Jesha.' },
    { name: 'Unión de Bagunia', type: 'Nación Mercantil / Diplomática', summary: 'Tercera gran potencia de La Gias, enfocada en el comercio, la diplomacia y la neutralidad pragmática; alberga mercenarios, alquimistas independientes y sirve de refugio estratégico en la Parte 2.' },
    { name: 'Culto de Volkruss', type: 'Antagonistas Principales', summary: 'Secta apocalíptica liderada por el Sumo Sacerdote Luozorl. Manipula en las sombras a Langran y Shutedonias para derramar sangre y resucitar por completo al Dios de la Destrucción Volkruss.' }
  ];

  NS.LORE_DB.chronology.mk1 = [
    { era: '22 Mar 1996', title: 'Estreno en Super Famicom (SNES)', desc: 'Winkysoft y Banpresto lanzan el primer SRW 100% original con vista isométrica, altura y ataques direccionales.' },
    { era: 'Parte 1 (Canon)', title: 'El Origen en La Gias', desc: 'Cronológicamente transcurre antes de SRW 2 / OG1, narrando cómo Masaki obtuvo el Cybuster y su rivalidad con Shu.' },
    { era: 'Parte 2 (Canon)', title: 'Guerra Civil de Langran y Volkruss', desc: 'Tiene lugar después de SRW EX (o tras OG2 en la línea OG), consolidando a los cuatro Señores Elementales.' },
    { era: '27 May 2010', title: 'Remake para Nintendo DS', desc: 'Bandai Namco relanza el juego totalmente rehecho en NDS con sprites modernos y animaciones dinámicas.' },
    { era: '12 Ene 2012', title: 'Edición PSP (Junto a Masou Kishin II)', desc: 'Versión definitiva en 16:9 con actuaciones de voz completas que sirve de puente directo a la tetralogía Masou Kishin.' }
  ];

  // ---------------------------------------------------------------------------
  // 5. GUÍA MAESTRA GAMEFAQS-GRADE (DIRECCIÓN, ALTURA, PRANA Y RANK-UP)
  // ---------------------------------------------------------------------------
  NS.GUIDES_DB.mk1 = {
    meta: {
      difficulty: 'Media–Alta (Táctica Isométrica Única en SRW)',
      playtime: '35–50 h (50–70 h completando las 3 rutas)',
      coreMechanic: 'Ataques Direccionales (Flanco/Espalda) + Altura + Prana + Weapon Rank-Up',
      overview: 'Masou Kishin I utiliza un motor táctico único desarrollado por Winkysoft radicalmente distinto a los SRW tradicionales. Aquí el posicionamiento físico en el mapa isométrico importa tanto como las estadísticas: golpear por la espalda otorga +30% de daño y precisión, combatir desde terreno elevado mejora tu evasión/puntería, el Prana escala el poder de los Masou Kishin y las armas evolucionan a nuevas técnicas definitivas mediante el sistema de Rank-Up.',
      goldenRules: [
        'DOMINA LOS ATAQUES DIRECCIONALES: Frente = daño normal; Flanco (lateral) = +15% daño y precisión; Espalda = +30% daño y precisión. Al terminar tu turno, orienta SIEMPRE el frente de tu mecha hacia los enemigos más peligrosos.',
        'APROVECHA LA VENTAJA DE ALTURA: Atacar desde casillas más altas otorga bonificación directa de precisión, alcance efectivo y defensa; usa Cybird (Cybuster) y Valsione R para capturar colinas en el Turno 1.',
        'GESTIONA EL SISTEMA DE PRANA: Los Masou Kishin no dependen solo de MG/EN, sino del Prana del piloto (afinidad espiritual/moral). A mayor Prana, mayor daño elemental y resistencia de barreras.',
        'PRIORIZA EL RANK-UP DE ARMAS: En lugar de repartir fondos por igual, lleva un arma específica al máximo de barras para desbloquear su versión evolucionada (ej. Discutter -> Ranbu no Tachi, Akashic Buster -> Cosmo Nova, Fire Tempest -> Kalorific Smash).'
      ]
    },
    routeGuide: [
      {
        phase: 'PARTE 1 · EL ORIGEN (CAPS. 01–20)',
        recommended: 'Prioridad: Entrenar Cybuster, Gaddess y Granveil',
        title: 'Dominio del Mapa Isométrico y Ahorro de Fondos',
        strategy: 'Usa la Parte 1 para interiorizar la orientación al final de cada turno y el bono de espalda (+30%). No gastes demasiado dinero en unidades temporales; concentra tus fondos en Discutter y Akashic Buster de Cybuster y en las armas de Granveil y Gaddess.',
        warning: 'Ricardo Silveira abandona el equipo por historia en la Parte 1, pero las mejoras del chasis Zamzeed las hereda Mio Sasuga en la Parte 2.'
      },
      {
        phase: 'PARTE 2 · BIFURCACIÓN DE RUTAS (CAPS. 21–26)',
        recommended: 'Guarda un Save Maestro en el Cap. 25',
        title: 'Ruta Feil vs Ruta Shutedonias vs Ruta Secreta de Shu',
        strategy: 'Al regresar a La Gias con Lune (Valsione R), tus elecciones determinan el destino político de Langran. Ruta Feil es la más equilibrada para una primera vuelta; Ruta Shutedonias permite reclutar a Rodney Jesha; Ruta Shu es el desafío estrella donde manejas al Granzon y a Saphine.',
        warning: 'Mantén un archivo guardado antes del Cap. 26 para poder jugar las tres rutas sin repetir toda la Parte 1.'
      },
      {
        phase: 'ENDGAME · VOLKRUSS Y JEFES FINALES',
        recommended: 'Meta: 4 Masou Kishin con Rank-Up al Máximo',
        title: 'Asalto al Santuario del Dios de la Destrucción',
        strategy: 'Volkruss y Duraxyll poseen barreras y regeneración masiva. Rodéalos por los 4 puntos cardinales para forzar ataques por la espalda (+30%), aplica Valor/Soul con Cybuster (Cosmo Nova) y Granveil (Kalorific Smash), y mantén a Monica (Nols Rei) curando y reabasteciendo MG cada turno.',
        warning: 'Nunca dejes a un Masou Kishin de espaldas al rango de Astral Buster o Hyper Mega Beam Cannon: el +30% enemigo puede ser letal.'
      }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Armas con Rank-Up: Cybuster (Discutter / Akashic Buster), Granveil (Fire Tempest -> Kalorific Smash), Gaddess (Hydro Pressure -> Fenrir Crash / Hail Calamity) y Zamzeed (Resonant Quake -> Five Element Cannon).',
        '2.º MG (EN) en los 4 Masou Kishin y Valsione R para sostener ataques MAP y definitivos sin depender solo de Resupply.',
        '3.º Movilidad en Cybuster, Valsione R y Diablo; HP y Armadura en Zamzeed y Granveil.'
      ],
      pilotOrder: [
        'No existe compra de PP en MK I: el crecimiento depende de nivel, Prana y selección de objetivos con Cheer/Luck/Bless.',
        'Usa Cheer (Precia/Monica) en Mio Sasuga nada más recibir el Zamzeed para igualar su nivel al de Masaki.',
        'Reserva siempre SP para Focus/Alert en fase enemiga y Valor/Soul en los turnos de ruptura contra jefes.'
      ],
      economyTip: 'Combina Cyflash (Cybuster) o Psy Blaster (Valsione R) con Luck/Bless sobre grupos debilitados de Shutedonias para financiar todos los Rank-Up antes del clímax.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Flanqueador / MAP / Líder', unit: 'Cybuster (Masaki Andoh)', unitId: 'cybuster-mk1', why: 'Vuelo en Cybird, movilidad 8, Cyflash seguro y el salto brutal de Rank-Up hacia Ranbu no Tachi y Cosmo Nova.', build: 'Prioridad: Rank-Up Discutter/Akashic Buster + MG + Movilidad.' },
      { tier: 'TIER S+', role: 'Singularidad (Ruta Shu)', unit: 'Granzon / Neo Granzon (Shu)', unitId: 'granzon-mk1', why: 'Distortion Field, estadísticas de jefe y Black Hole Cluster dominan cualquier mapa de la Ruta Shu.', build: 'Prioridad: MG al máximo + Black Hole Cluster.' },
      { tier: 'TIER S', role: 'Demoledor de Jefes', unit: 'Granveil (Yang Long Huang)', unitId: 'granveil-mk1', why: 'Kalorific Smash por la espalda con Soul/Valor es el mayor pico de daño individual de los Masou Kishin.', build: 'Prioridad: Rank-Up Kalorific Smash + MG + Armadura (evitar agua).' },
      { tier: 'TIER S', role: 'Limpiadora MAP / Evasión', unit: 'Valsione R (Lune Zoldark)', unitId: 'valsione-r-mk1', why: 'Evasión suprema (138 base) y Psy Blaster seguro para limpiar mapas junto a Masaki.', build: 'Prioridad: Movilidad + MG + Engetsu Sappou.' },
      { tier: 'TIER S', role: 'Francotiradora / Soporte', unit: 'Gaddess (Tytti Noorbuck)', unitId: 'gaddess-mk1', why: 'Fenrir Crash y Hail Calamity controlan largas distancias mientras Tytti aporta Bless y Faith.', build: 'Prioridad: Rank-Up Fenrir Crash/Hail Calamity + MG.' }
    ],
    missables: [
      { title: 'Acceso a la Ruta Secreta de Shu Shirakawa', when: 'Parte 2 (Caps. 21–26)', detail: 'Si respondes de forma convencional en las elecciones de Langran quedarás fijado en Ruta Feil o Shutedonias y perderás el Granzon jugable.' },
      { title: 'Rank-Up de Armas Definitivas (Cosmo Nova / Kalorific Smash)', when: 'Antes del Clímax de Parte 2', detail: 'Si repartes mal los fondos y no llevas las armas base al límite, no se desbloquean los ataques finales de los Masou Kishin.' },
      { title: 'Evolución de Monica a Nols Rei y Espada Secreta de Precia', when: 'Caps. 23–30', detail: 'Protege el Nols en Langran y maximiza Sword of Light del Diablo tras el evento de esgrima de Precia.' }
    ],
    sources: ['Akurasu Wiki — Masou Kishin: The Lord of Elemental', 'GameFAQs Masou Kishin SNES/NDS Walkthrough & Rank-Up FAQ', 'Enterbrain — Masou Kishin Official Perfect Guide']
  };

  // ---------------------------------------------------------------------------
  // 6. ATAQUES COMBINADOS, HISTORIAL Y COBERTURA ESPERADA
  // ---------------------------------------------------------------------------
  NS.COMBAT_DB.combinedAttacks.mk1 = [
    {
      name: 'Elemental Resonance (Asalto de los 4 Señores Elementales)',
      participants: 'Cybuster + Gaddess + Granveil + Zamzeed',
      atk: 6400,
      range: '1-4',
      cost: '80 MG',
      req: 'Los 4 Masou Kishin adyacentes · Prana/Moral 130+',
      effect: 'Convergencia sincronizada de Viento, Agua, Fuego y Tierra capaz de quebrar barreras astrales de Volkruss.',
      status: 'Verified'
    },
    {
      name: 'Twin Wind & Blade (Cybuster + Valsione R)',
      participants: 'Cybuster (Masaki) + Valsione R (Lune)',
      atk: 5500,
      range: '1-3',
      cost: '60 MG',
      req: 'Masaki y Lune adyacentes · Moral 125+',
      effect: 'Flanqueo combinado a máxima velocidad que encadena Akashic Buster con Engetsu Sappou.',
      status: 'Verified'
    },
    {
      name: 'Gravity & Astral Eclipse (Ruta Shu)',
      participants: 'Granzon (Shu) + Wizol Kai (Saphine)',
      atk: 6200,
      range: '2-7',
      cost: '75 MG',
      req: 'Shu y Saphine adyacentes (Ruta Shu) · Moral 130+',
      effect: 'Compresión gravitatoria sincronizada que atraviesa escudos Orichalcon y barreras de Volkruss.',
      status: 'Verified'
    }
  ];

  // Poblar UNIT_HISTORY y PILOT_HISTORY en formato ES5 compatible
  var mk1Units = NS.GAMES_DB.mk1.units;
  var ui;
  for (ui = 0; ui < mk1Units.length; ui++) {
    var u = mk1Units[ui];
    NS.UNIT_HISTORY['mk1:' + u.id] = {
      debut: 'Super Robot Wars Gaiden: Masou Kishin (SNES, 1996)',
      development: 'Diseñado dentro de la mitología del mundo subterráneo de La Gias por Winkysoft y Banpresto, combinando alquimia elemental, energía Prana y combate isométrico.',
      campaignRole: u.lore,
      sagaLegacy: 'Pilar fundacional del universo Original Generation y la tetralogía Masou Kishin (LoE, Revelation of Evil God, Pride of Justice y Coffin of the End).'
    };
  }

  var mk1Pilots = NS.GAMES_DB.mk1.pilots;
  var pi;
  for (pi = 0; pi < mk1Pilots.length; pi++) {
    var p = mk1Pilots[pi];
    NS.PILOT_HISTORY['mk1:' + p.id] = {
      debut: 'Masou Kishin: The Lord of Elemental (1996)',
      background: 'Figura clave del conflicto en La Gias perteneciente a ' + p.faction + '.',
      campaignRole: p.bio,
      sagaLegacy: 'Personaje icónico del canon original de Banpresto que trasciende desde la era SNES hasta los remakes NDS/PSP y la saga SRW OG.'
    };
  }

  NS.EXPECTED_COVERAGE.mk1 = {
    units: 14,
    pilots: 17,
    scenarios: 16,
    weapons: 52,
    parts: 18,
    secrets: 7,
    achievements: 6
  };
})(window);
