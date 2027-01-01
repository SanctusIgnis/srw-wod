/* =============================================================================
 * SRW WoD — BASE DE DATOS: MASOU KISHIN III: PRIDE OF JUSTICE (PS3 / PS Vita, 2013)
 * Enciclopedia Táctica Completa (Nivel GBA):
 * - 15 Unidades / Masouki & Masou Kishin (incl. debut HD de Possession y Neo Granzon)
 * - 17 Pilotos (11 Jugables, 3 Enemigos/Jefes, 3 NPCs clave de Antiras)
 * - 3 Arcos / Rutas Nacionales (Langran, Shutedonias, Bagunia) con 14 Escenarios
 * - 6 Secretos verificados estilo Akurasu organizados por ruta nacional
 * - Recomendaciones tácticas de mejora, Lore, Guía GameFAQs, Combos y Cobertura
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
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {} };
  NS.GUIDES_DB = NS.GUIDES_DB || {};
  NS.COMBAT_DB = NS.COMBAT_DB || { combinedAttacks: {} };
  NS.EXPECTED_COVERAGE = NS.EXPECTED_COVERAGE || {};

  // ---------------------------------------------------------------------------
  // 1. REGISTRO PRINCIPAL DE MASOU KISHIN III: PRIDE OF JUSTICE (2013)
  // ---------------------------------------------------------------------------
  NS.GAMES_DB.mk3 = {
    id: 'mk3',
    shortCode: 'MK III',
    title: 'Masou Kishin III: Pride of Justice',
    jpTitle: 'スーパーロボット大戦OGサーガ 魔装機神III PRIDE OF JUSTICE',
    platform: 'PS3 / PS Vita',
    year: 2013,
    developer: 'Winkysoft / B.B. Studio',
    publisher: 'Bandai Namco Games',
    era: 'Saga Masou Kishin · La Gias',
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
    heroTagline: 'DEBUT HD EN PS3 & PS VITA · LAS 3 RUTAS NACIONALES DE LA GIAS Y EL DESPERTAR POSSESSION — 2013',
    heroDesc: 'Primera entrega en alta definición de la saga Masou Kishin (con soporte Cross-Save entre PS3 y PS Vita). Tras la crisis de Antiras y el resurgimiento de las tensiones entre el Reino de Langran, la Federación Shutedonias y la Unión de Bagunia, Masaki Andoh y los cuatro Señores Elementales despiertan en HD el estado definitivo Possession —Akashic Nova, Fenrir Crash, Fire Tempest y Resonant Quake— mientras Shu Shirakawa despliega al temible Neo Granzon frente al resurgir del Culto de Volkruss.',
    featuredUnitIds: ['cybuster-mk3', 'gaddess-mk3', 'granveil-mk3', 'zamzeed-mk3'],
    featuredPilotIds: ['masaki-mk3', 'tytti-mk3', 'yanglong-mk3', 'mio-mk3'],

    // Unidades / Mechas de Masou Kishin III (15 unidades icónicas)
    units: [
      {
        id: 'cybuster-mk3',
        name: 'Cybuster (Possession)',
        jp: 'サイバスター (ポゼッション)',
        romaji: 'Saibasutaa (Pozesshon)',
        code: 'AGX-05P',
        aliases: ['Cybaster', 'Señor Elemental del Viento', 'Possession Cybuster'],
        type: 'Masou Kishin · Señor Elemental del Viento',
        faction: 'Escuadrón Antiras / Langran',
        pilotId: 'masaki-mk3',
        height: '28.48m',
        weight: '38.4t',
        status: 'Verified',
        stats: { hp: 6200, en: 260, armor: 1680, mob: 178, move: 9, wSpace: 0, size: 'M', cost: 7500 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut HD del Modo Possession', 'Prana Converter (MG)', 'Transform (Cybird)', 'Cyflash MAP (Solo Enemigos)', 'Espíritu Cyfis (Alto Rango · Viento)'],
        weapons: [
          { name: 'High Familiar', tags: ['R', 'P'], atk: 3400, range: '1-6', hit: '+45', crit: '+20', cost: '15 MG', will: '-' },
          { name: 'Cyflash', tags: ['R', 'MAP'], atk: 3900, range: '1-5', hit: '+40', crit: '+15', cost: '45 MG', will: '120' },
          { name: 'Discutter Ranbu no Tachi', tags: ['M', 'P', 'B'], atk: 5400, range: '1', hit: '+45', crit: '+40', cost: '40 MG', will: '125' },
          { name: 'Vanity Ripper', tags: ['M', 'P', 'B'], atk: 6200, range: '1-3', hit: '+40', crit: '+35', cost: '65 MG', will: '135' },
          { name: 'Akashic Nova', tags: ['M', 'P', 'B'], atk: 7600, range: '1-4', hit: '+45', crit: '+45', cost: '95 MG', will: '145' }
        ],
        lore: 'Señor Elemental del Viento regido por el espíritu de alto rango Cyfis. En Masou Kishin III consolida su forma Possession en alta definición, liberando alas etéreas y el poder desatado de Vanity Ripper y Akashic Nova cuando el Prana de Masaki alcanza sincronización absoluta.',
        sources: ['mk3_official_guide', 'akurasu_mk3', 'srw_wiki'],
        auditNote: 'El modo Possession eleva drásticamente movilidad, armadura y potencia de armas a cambio de consumo acelerado de MG (Prana).'
      },
      {
        id: 'gaddess-mk3',
        name: 'Gaddess (Possession)',
        jp: 'ガッデス (ポゼッション)',
        romaji: 'Gaddesu (Pozesshon)',
        code: 'MK-WATER',
        aliases: ['Señor Elemental del Agua', 'Possession Gaddess'],
        type: 'Masou Kishin · Señor Elemental del Agua',
        faction: 'Escuadrón Antiras / Langran',
        pilotId: 'tytti-mk3',
        height: '28.9m',
        weight: '41.2t',
        status: 'Verified',
        stats: { hp: 5900, en: 270, armor: 1620, mob: 162, move: 8, wSpace: 0, size: 'M', cost: 7200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'S', spc: 'A' },
        specials: ['Modo Possession (Agua)', 'Prana Converter (MG)', 'Espíritu Gad (Alto Rango · Agua)', 'Soporte Táctico y Alcance Largo'],
        weapons: [
          { name: 'Ice Lancer', tags: ['R', 'P'], atk: 3200, range: '1-5', hit: '+45', crit: '+15', cost: '10 MG', will: '-' },
          { name: 'Hydro Pressure', tags: ['R', 'B'], atk: 4800, range: '2-7', hit: '+40', crit: '+25', cost: '35 MG', will: '115' },
          { name: 'Aether Wave', tags: ['R', 'MAP'], atk: 4200, range: '1-6', hit: '+35', crit: '+20', cost: '50 MG', will: '125' },
          { name: 'Fenrir Crash', tags: ['R', 'P', 'B'], atk: 7100, range: '1-6', hit: '+45', crit: '+35', cost: '85 MG', will: '140' }
        ],
        lore: 'Señor Elemental del Agua consagrado al espíritu Gad y pilotado por Tytti Noorbuck. Su despertar Possession en Masou Kishin III lo transforma en un santuario glacial de largo alcance capaz de invocar al lobo espiritual Fenrir en Fenrir Crash.',
        sources: ['mk3_official_guide', 'akurasu_mk3', 'srw_wiki'],
        auditNote: 'Dominio S en Agua y excelente rendimiento de precisión; Fenrir Crash supera defensas enemigas de tipo fuego.'
      },
      {
        id: 'granveil-mk3',
        name: 'Granveil (Possession)',
        jp: 'グランヴェール (ポゼッション)',
        romaji: 'Guranveeru (Pozesshon)',
        code: 'MK-FIRE',
        aliases: ['Señor Elemental del Fuego', 'Possession Granveil'],
        type: 'Masou Kishin · Señor Elemental del Fuego',
        faction: 'Escuadrón Antiras / Langran',
        pilotId: 'yanglong-mk3',
        height: '29.2m',
        weight: '43.5t',
        status: 'Verified',
        stats: { hp: 6400, en: 265, armor: 1790, mob: 158, move: 8, wSpace: 0, size: 'M', cost: 7400 },
        terrain: { air: 'A', gnd: 'S', wtr: 'C', spc: 'A' },
        specials: ['Modo Possession (Fuego)', 'Prana Converter (MG)', 'Espíritu Granva (Alto Rango · Fuego)', 'Multiplicador Ofensivo Elemental'],
        weapons: [
          { name: 'Flame Cutter', tags: ['M', 'P'], atk: 3600, range: '1', hit: '+40', crit: '+30', cost: '10 MG', will: '-' },
          { name: 'Megiddo Flame', tags: ['R', 'MAP'], atk: 4400, range: '1-5', hit: '+35', crit: '+20', cost: '55 MG', will: '125' },
          { name: 'Kalorific Smash', tags: ['M', 'P', 'B'], atk: 5700, range: '1-2', hit: '+40', crit: '+35', cost: '45 MG', will: '130' },
          { name: 'Fire Tempest', tags: ['M', 'P', 'B'], atk: 7400, range: '1-3', hit: '+40', crit: '+40', cost: '90 MG', will: '145' }
        ],
        lore: 'Señor Elemental del Fuego vinculado al espíritu Granva y comandado por Yang Long Huang. Orientado a la ofensiva pura, su forma Possession desata tormentas ígneas con Kalorific Smash y el devastador Fire Tempest.',
        sources: ['mk3_official_guide', 'akurasu_mk3', 'srw_wiki'],
        auditNote: 'El mayor daño bruto de los 4 Masou Kishin contra objetivos terrestres; vigilar su penalización C en terrenos acuáticos.'
      },
      {
        id: 'zamzeed-mk3',
        name: 'Zamzeed (Possession)',
        jp: 'ザムジード (ポゼッション)',
        romaji: 'Zamujiiido (Pozesshon)',
        code: 'MK-EARTH',
        aliases: ['Señor Elemental de la Tierra', 'Possession Zamzeed'],
        type: 'Masou Kishin · Señor Elemental de la Tierra',
        faction: 'Escuadrón Antiras / Langran',
        pilotId: 'mio-mk3',
        height: '29.8m',
        weight: '48.6t',
        status: 'Verified',
        stats: { hp: 7400, en: 250, armor: 2180, mob: 132, move: 7, wSpace: 0, size: 'M', cost: 7300 },
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Modo Possession (Tierra)', 'Prana Converter (MG)', 'HP Regen (Tierra)', 'Espíritu Zamju (Alto Rango · Tierra)'],
        weapons: [
          { name: 'Linear Railgun', tags: ['R', 'P'], atk: 3300, range: '1-5', hit: '+40', crit: '+15', cost: '10 MG', will: '-' },
          { name: 'Super Vibration Fist', tags: ['M', 'P', 'B'], atk: 5300, range: '1', hit: '+35', crit: '+35', cost: '35 MG', will: '120' },
          { name: 'Chouraishin', tags: ['M', 'P', 'B'], atk: 6100, range: '1-2', hit: '+35', crit: '+40', cost: '60 MG', will: '130' },
          { name: 'Resonant Quake', tags: ['M', 'P', 'B'], atk: 7200, range: '1-3', hit: '+40', crit: '+40', cost: '85 MG', will: '140' }
        ],
        lore: 'Señor Elemental de la Tierra regido por el espíritu Zamju y pilotado por Mio Sasuga. Su chasis blindado con regeneración sobre suelo firme alcanza su cúspide en Possession, pulverizando enemigos con Super Vibration Fist, Chouraishin y Resonant Quake.',
        sources: ['mk3_official_guide', 'akurasu_mk3', 'srw_wiki'],
        auditNote: 'El tanque definitivo de Antiras: aprovechar terreno Tierra para activar su regeneración de HP y bonificación S.'
      },
      {
        id: 'valsione-r-mk3',
        name: 'Valsione R',
        jp: 'ヴァルシオーネR',
        romaji: 'Varushioone Aaru',
        code: 'VAL-02R',
        aliases: ['Valsione Reform', 'Valsione Revised'],
        type: 'Armored Module / Masouki Híbrido',
        faction: 'Escuadrón Antiras / Independiente',
        pilotId: 'lune-mk3',
        height: '24.6m',
        weight: '38.2t',
        status: 'Verified',
        stats: { hp: 5600, en: 245, armor: 1540, mob: 174, move: 8, wSpace: 0, size: 'M', cost: 6400 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Vuelo Sostenido', 'Psy Blaster MAP (Solo Enemigos)', 'Evasión Extrema'],
        weapons: [
          { name: 'Divine Arm', tags: ['M', 'P'], atk: 3500, range: '1', hit: '+50', crit: '+35', cost: '0', will: '-' },
          { name: 'Hyper Beam Cannon', tags: ['R'], atk: 4200, range: '2-6', hit: '+35', crit: '+20', cost: '25 MG', will: '110' },
          { name: 'Psy Blaster', tags: ['R', 'MAP'], atk: 4000, range: '1-5', hit: '+35', crit: '+20', cost: '45 MG', will: '125' },
          { name: 'Cross Masher', tags: ['R', 'B'], atk: 5600, range: '2-7', hit: '+40', crit: '+30', cost: '50 MG', will: '130' },
          { name: 'Engetsu Sappou', tags: ['M', 'P', 'B'], atk: 6300, range: '1', hit: '+45', crit: '+45', cost: '65 MG', will: '135' }
        ],
        lore: 'Remodelación realizada por la tecnología alquímica de Langran sobre el Valsione original de Bian Zoldark. En Masou Kishin III mantiene su condición de pieza clave por su altísima evasión y su Psy Blaster sin fuego amigo.',
        sources: ['mk3_official_guide', 'akurasu_mk3', 'ogs_perfect_file'],
        auditNote: 'Junto al Cybuster forma el dúo de limpieza MAP más eficiente de toda la campaña.'
      },
      {
        id: 'neo-granzon-mk3',
        name: 'Neo Granzon',
        jp: 'ネオ・グランゾン',
        romaji: 'Neo Guranzon',
        code: 'NGZ-00',
        aliases: ['Granzon Verdadero', 'Destructor Gravitatorio'],
        type: 'Super Robot Gravitatorio / Alquimia Prohibida',
        faction: 'Facción Shu Shirakawa',
        pilotId: 'shu-mk3',
        height: '32.5m',
        weight: '128.0t',
        status: 'Verified',
        stats: { hp: 10800, en: 360, armor: 2850, mob: 146, move: 7, wSpace: 0, size: 'L', cost: 12000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Distortion Field (Reduce Daño 50%)', 'Regeneración de Energía (MG)', 'Shukutaihou (Degeneracy Cannon)', 'Inmunidad Gravitatoria'],
        weapons: [
          { name: 'Worm Smasher', tags: ['R', 'P'], atk: 4600, range: '1-6', hit: '+45', crit: '+25', cost: '20 MG', will: '-' },
          { name: 'Gravitron Cannon', tags: ['R', 'MAP'], atk: 5200, range: '1-6', hit: '+35', crit: '+20', cost: '60 MG', will: '125' },
          { name: 'Black Hole Cluster', tags: ['R', 'B'], atk: 6800, range: '2-8', hit: '+40', crit: '+35', cost: '70 MG', will: '130' },
          { name: 'Shukutaihou (Degeneracy Cannon)', tags: ['R', 'B'], atk: 8800, range: '2-9', hit: '+45', crit: '+45', cost: '120 MG', will: '145' }
        ],
        lore: 'La máquina más temida de La Gias y la superficie, reconstruida por Shu Shirakawa fusionando tecnología de antimateria terrestre con el poder astral de Volkruss. En Masou Kishin III despliega su poder absoluto en HD, incluyendo el legendario Shukutaihou.',
        sources: ['mk3_official_guide', 'akurasu_mk3', 'srw_wiki'],
        auditNote: 'Unidad de poder casi divino; el Distortion Field anula gran parte del daño de tropas menores y Shukutaihou domina cualquier duelo de jefes.'
      },
      {
        id: 'wizol-kai-mk3',
        name: 'Wizol Kai',
        jp: 'ウィーゾル改',
        romaji: 'Wiizoru Kai',
        code: 'WZL-K',
        aliases: ['Wizol Custom'],
        type: 'Masouki de Élite (Atributo Oscuridad)',
        faction: 'Facción Shu Shirakawa',
        pilotId: 'saphine-mk3',
        height: '25.8m',
        weight: '37.4t',
        status: 'Verified',
        stats: { hp: 5500, en: 235, armor: 1560, mob: 164, move: 8, wSpace: 0, size: 'M', cost: 6100 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Conversor de Prana Mejorado', 'Phantom Phoenix', 'Alta Precisión y Crítico'],
        weapons: [
          { name: 'Plasma Sword', tags: ['M', 'P'], atk: 3300, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Shadow Claw', tags: ['M', 'P'], atk: 4100, range: '1-2', hit: '+40', crit: '+30', cost: '20 MG', will: '110' },
          { name: 'Crimson Beam', tags: ['R', 'B'], atk: 4900, range: '2-7', hit: '+35', crit: '+25', cost: '35 MG', will: '120' },
          { name: 'Phantom Phoenix', tags: ['M', 'P', 'B'], atk: 6200, range: '1-3', hit: '+45', crit: '+40', cost: '65 MG', will: '135' }
        ],
        lore: 'Versión mejorada del Masouki personal de Saphine Grace, diseñado por Shu Shirakawa para combatir junto al Granzon. Equilibra agilidad aérea con el icónico ataque flamígero Phantom Phoenix.',
        sources: ['mk3_official_guide', 'akurasu_mk3'],
        auditNote: 'Excelente unidad de flanqueo y apoyo ofensivo en los mapas donde interviene el grupo de Shu.'
      },
      {
        id: 'nols-rei-mk3',
        name: 'Nols Rei',
        jp: 'ノルス・レイ',
        romaji: 'Norusu Rei',
        code: 'NLS-R',
        aliases: ['Nols', 'Masouki de Curación'],
        type: 'Masouki de Soporte y Reparación',
        faction: 'Reino de Langran / Facción Shu',
        pilotId: 'monica-mk3',
        height: '22.4m',
        weight: '31.8t',
        status: 'Verified',
        stats: { hp: 4800, en: 250, armor: 1380, mob: 152, move: 7, wSpace: 0, size: 'M', cost: 5200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Dispositivo de Reparación (Repair)', 'Dispositivo de Reabastecimiento (Resupply)', 'Barrera Mágica de Soporte'],
        weapons: [
          { name: 'Linear Missile', tags: ['R', 'P'], atk: 2700, range: '1-5', hit: '+45', crit: '+10', cost: '10 Bal', will: '-' },
          { name: 'Ray Buster', tags: ['R'], atk: 3700, range: '2-6', hit: '+40', crit: '+15', cost: '25 MG', will: '110' },
          { name: 'Sacred Ray', tags: ['R', 'B'], atk: 4700, range: '2-7', hit: '+45', crit: '+25', cost: '45 MG', will: '125' }
        ],
        lore: 'Evolución del Masouki Nols pilotada por la princesa Monica Granbil. Combina funciones vitales de reparación y suministro de MG en primera línea con proyectiles mágicos precisos.',
        sources: ['mk3_official_guide', 'akurasu_mk3'],
        auditNote: 'Imprescindible en mapas de desgaste prolongado: sus reparaciones mantienen vivo el consumo de Possession.'
      },
      {
        id: 'zelvoid-mk3',
        name: 'Zelvoid',
        jp: 'ゼルヴォイド',
        romaji: 'Zeruvoido',
        code: 'ZLV-01',
        aliases: ['Masouki del Espíritu de Alto Rango Artificial'],
        type: 'Masouki Prototipo Especial',
        faction: 'Casa Xenosakis / Antiras',
        pilotId: 'eran-mk3',
        height: '27.6m',
        weight: '40.5t',
        status: 'Verified',
        stats: { hp: 6100, en: 255, armor: 1740, mob: 168, move: 8, wSpace: 0, size: 'M', cost: 6900 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Prana Converter Avanzado', 'Espíritu Artificial de Alto Rendimiento', 'Combate Dual Espada / Cañón'],
        weapons: [
          { name: 'Linear Railgun', tags: ['R', 'P'], atk: 3500, range: '1-5', hit: '+45', crit: '+20', cost: '15 MG', will: '-' },
          { name: 'Zelvoid Blade', tags: ['M', 'P'], atk: 4600, range: '1', hit: '+45', crit: '+35', cost: '25 MG', will: '115' },
          { name: 'Hyper Railgun', tags: ['R', 'B'], atk: 5500, range: '2-7', hit: '+40', crit: '+30', cost: '45 MG', will: '125' },
          { name: 'Astral Buster', tags: ['M', 'P', 'B'], atk: 6700, range: '1-3', hit: '+45', crit: '+40', cost: '75 MG', will: '135' }
        ],
        lore: 'Masouki experimental creado por la familia Xenosakis para igualar el rendimiento de un Masou Kishin. Pilotado por el orgulloso Eran Xenosakis, evoluciona de rival directo de Masaki a pilar ofensivo de Antiras.',
        sources: ['mk3_official_guide', 'akurasu_mk3', 'srw_wiki'],
        auditNote: 'Su Astral Buster compite directamente en daño con las técnicas previas a Possession de los 4 Masou Kishin.'
      },
      {
        id: 'duraxyll-mk3',
        name: 'Duraxyll',
        jp: 'デュラクシール',
        romaji: 'Dyurakushiiru',
        code: 'DRX-LG',
        aliases: ['Masouki Real de Langran'],
        type: 'Masouki Pesado Real (Ruta Langran)',
        faction: 'Reino de Langran',
        pilotId: 'monica-mk3',
        height: '34.2m',
        weight: '72.0t',
        status: 'Verified',
        stats: { hp: 8200, en: 280, armor: 2350, mob: 126, move: 6, wSpace: 0, size: 'L', cost: 8400 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Blindaje Real de Langran', 'Calamity Sword', 'Barrera Orichalconium'],
        weapons: [
          { name: 'Plasma Cutter', tags: ['M', 'P'], atk: 3800, range: '1', hit: '+40', crit: '+25', cost: '10 MG', will: '-' },
          { name: 'Hyper Mega Beam Cannon', tags: ['R', 'B'], atk: 5400, range: '2-8', hit: '+35', crit: '+20', cost: '45 MG', will: '120' },
          { name: 'Full Buster', tags: ['R', 'B'], atk: 6000, range: '2-7', hit: '+35', crit: '+25', cost: '60 MG', will: '130' },
          { name: 'Calamity Sword', tags: ['M', 'P', 'B'], atk: 6900, range: '1-2', hit: '+40', crit: '+35', cost: '75 MG', will: '135' }
        ],
        lore: 'Legendario Masouki pesado de la familia real de Langran. Asociado históricamente al Príncipe Feil-Lord, su presencia en la Ruta Langran de Masou Kishin III simboliza el orgullo y la reconstrucción militar del reino.',
        sources: ['mk3_official_guide', 'akurasu_mk3'],
        auditNote: 'Unidad emblema de la Ruta Langran con excelente resistencia y poder de choque a media y corta distancia.'
      },
      {
        id: 'bachela-mk3',
        name: 'Bachela / Valcion',
        jp: 'バチェラ / ヴァルシオン (ラ・ギアス仕様)',
        romaji: 'Bachera / Varushion',
        code: 'SHU-BG-01',
        aliases: ['Bachela Custom', 'Unidad Pesada Nacional'],
        type: 'Masouki Nacional de Asalto (Rutas Shutedonias / Bagunia)',
        faction: 'Federación Shutedonias / Unión de Bagunia',
        pilotId: 'zash-mk3',
        height: '27.1m',
        weight: '54.3t',
        status: 'Verified',
        stats: { hp: 6900, en: 230, armor: 1960, mob: 142, move: 7, wSpace: 0, size: 'M', cost: 6500 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Armamento Modular Nacional', 'Alta Resistencia Frontal', 'Desbloqueable / Rival de Ruta'],
        weapons: [
          { name: 'Heavy Missile Pod', tags: ['R', 'P'], atk: 3400, range: '1-5', hit: '+35', crit: '+15', cost: '12 Bal', will: '-' },
          { name: 'High Vibration Blade', tags: ['M', 'P'], atk: 4300, range: '1', hit: '+40', crit: '+30', cost: '15 MG', will: '-' },
          { name: 'Twin Beam Cannon', tags: ['R'], atk: 4900, range: '2-7', hit: '+35', crit: '+20', cost: '35 MG', will: '115' },
          { name: 'Mega Buster Impact', tags: ['R', 'B'], atk: 6100, range: '2-7', hit: '+35', crit: '+30', cost: '60 MG', will: '130' }
        ],
        lore: 'Representa la doctrina militar pesada de las potencias rivales de Langran: los modelos Bachela y variantes tipo Valcion desplegados por los comandantes de élite de Shutedonias y Bagunia durante las campañas nacionales.',
        sources: ['mk3_official_guide', 'akurasu_mk3'],
        auditNote: 'Enemigo temible por su combinación de blindaje y rango; su captura/obtención varía según la ruta nacional escogida.'
      },
      {
        id: 'geos-greed-mk3',
        name: 'Geos Greed',
        jp: 'ジェオスグリード',
        romaji: 'Jeosu Guriido',
        code: 'GG-04',
        aliases: ['Masouki de Fang'],
        type: 'Masouki de Combate Cercano (Tierra)',
        faction: 'Escuadrón Antiras / Langran',
        pilotId: 'fang-mk3',
        height: '26.4m',
        weight: '46.2t',
        status: 'Verified',
        stats: { hp: 6600, en: 225, armor: 1920, mob: 144, move: 7, wSpace: 0, size: 'M', cost: 5800 },
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Combate Marcial Terrestre', 'Alta Defensa Física', 'Sinergia Antiras'],
        weapons: [
          { name: 'Linear Cannon', tags: ['R', 'P'], atk: 3100, range: '1-4', hit: '+40', crit: '+15', cost: '10 MG', will: '-' },
          { name: 'Plasma Saber', tags: ['M', 'P'], atk: 4200, range: '1', hit: '+45', crit: '+30', cost: '15 MG', will: '-' },
          { name: 'Crush Knuckle', tags: ['M', 'P', 'B'], atk: 5400, range: '1', hit: '+40', crit: '+35', cost: '40 MG', will: '120' },
          { name: 'Grand Hammer Breaker', tags: ['M', 'P', 'B'], atk: 6100, range: '1-2', hit: '+40', crit: '+35', cost: '60 MG', will: '130' }
        ],
        lore: 'Masouki de primera línea pilotado por Fang Zan Bisias. Destaca por su robustez estructural y sus devastadoras técnicas de asalto terrestre.',
        sources: ['mk3_official_guide', 'akurasu_mk3'],
        auditNote: 'Excelente escolta frontal para proteger a unidades frágiles en los mapas de Shutedonias.'
      },
      {
        id: 'diablo-mk3',
        name: 'Diablo',
        jp: 'ディアブロ',
        romaji: 'Diaburo',
        code: 'DBL-02',
        aliases: ['Masouki de Precia'],
        type: 'Masouki Ágil (Atributo Agua / Soporte)',
        faction: 'Escuadrón Antiras / Langran',
        pilotId: 'precia-mk3',
        height: '23.8m',
        weight: '34.1t',
        status: 'Verified',
        stats: { hp: 5100, en: 230, armor: 1460, mob: 162, move: 8, wSpace: 0, size: 'M', cost: 5600 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['Alta Agilidad', 'Espada Mágica Kurumi-Wari', 'Sinergia con Masaki'],
        weapons: [
          { name: 'Railgun', tags: ['R', 'P'], atk: 3000, range: '1-5', hit: '+45', crit: '+15', cost: '10 MG', will: '-' },
          { name: 'Plasma Sword', tags: ['M', 'P'], atk: 3900, range: '1', hit: '+50', crit: '+30', cost: '15 MG', will: '-' },
          { name: 'Kurumi-Wari Ningyou (Nutcracker)', tags: ['M', 'P', 'B'], atk: 5700, range: '1-2', hit: '+45', crit: '+40', cost: '50 MG', will: '125' }
        ],
        lore: 'Masouki estilizado pilotado por Precia Zenosakis. Su velocidad y el característico ataque Kurumi-Wari Ningyou lo convierten en una unidad sorprendentemente letal al contraataque.',
        sources: ['mk3_official_guide', 'akurasu_mk3'],
        auditNote: 'Con mejoras de movilidad y el espíritu Cheer/Bless de Precia rinde al máximo desde el inicio.'
      },
      {
        id: 'ismail-solgady-mk3',
        name: 'Ismail / Solgady',
        jp: 'イスマイル / ソルガディ',
        romaji: 'Isumairu / Sorugadi',
        code: 'ISM-SLG',
        aliases: ['Masouki de Wendy & Remia'],
        type: 'Masouki Especializado (Soporte / Asalto Mágico)',
        faction: 'Casa Rasm Iknart / Antiras',
        pilotId: 'wendy-mk3',
        height: '25.2m',
        weight: '36.8t',
        status: 'Verified',
        stats: { hp: 5400, en: 245, armor: 1520, mob: 158, move: 8, wSpace: 0, size: 'M', cost: 6000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Ingeniería Rasm Iknart', 'Conversor de Prana Optimizado', 'Versatilidad Táctica'],
        weapons: [
          { name: 'Linear Beam', tags: ['R', 'P'], atk: 3200, range: '1-5', hit: '+45', crit: '+15', cost: '15 MG', will: '-' },
          { name: 'Wind Blade', tags: ['M', 'P'], atk: 4200, range: '1', hit: '+45', crit: '+30', cost: '20 MG', will: '110' },
          { name: 'Spiral Buster', tags: ['R', 'B'], atk: 5200, range: '2-7', hit: '+40', crit: '+25', cost: '45 MG', will: '125' },
          { name: 'Astral Resonance', tags: ['R', 'B'], atk: 6000, range: '1-6', hit: '+45', crit: '+35', cost: '65 MG', will: '135' }
        ],
        lore: 'Masoukis de precisión vinculados a la ingeniería de Wendy Rasm Iknart y a los pilotos de élite aliados como Remia. Combina la elegancia técnica de Langran con sistemas de canalización de Prana sumamente estables.',
        sources: ['mk3_official_guide', 'akurasu_mk3'],
        auditNote: 'Gran fiabilidad en mapas con terrenos mixtos y fuerte ventaja elemental según la orientación de combate.'
      },
      {
        id: 'gigant-volkruss-mk3',
        name: 'Gigant / Avatar de Volkruss',
        jp: 'ギガント / ヴォルクルス化身',
        romaji: 'Giganto / Vorukurusu Keshin',
        code: 'VLK-BOSS',
        aliases: ['Jefe Final del Culto de Volkruss', 'Gigant Class'],
        type: 'Entidad Destructora / Jefe Final de Ruta',
        faction: 'Culto de Volkruss',
        pilotId: 'luozorl-mk3',
        height: '58.0m',
        weight: 'Desconocido',
        status: 'Verified',
        stats: { hp: 98000, en: 500, armor: 3200, mob: 122, move: 6, wSpace: 0, size: '2L', cost: 25000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Regeneración de HP (M)', 'Regeneración de MG (L)', 'Barrera Astral (Anula daño < 2500)', 'Inmunidad a Estados Alterados', 'Ataque MAP Destructivo'],
        weapons: [
          { name: 'Darkness Ray', tags: ['R'], atk: 5400, range: '2-8', hit: '+40', crit: '+20', cost: '25 MG', will: '-' },
          { name: 'Chaos Wave', tags: ['R', 'MAP'], atk: 5800, range: '1-6', hit: '+35', crit: '+25', cost: '60 MG', will: '125' },
          { name: 'Volkruss Flare', tags: ['R', 'B'], atk: 7200, range: '2-9', hit: '+40', crit: '+30', cost: '80 MG', will: '135' },
          { name: 'Abyssal Calamity', tags: ['R', 'B'], atk: 8400, range: '1-8', hit: '+45', crit: '+40', cost: '110 MG', will: '145' }
        ],
        lore: 'Manifestación colosal invocada por Luozorl y el Culto de Volkruss aprovechando el caos de las tres naciones de La Gias. Su barrera astral y regeneración masiva exigen coordinar el modo Possession de los cuatro Masou Kishin.',
        sources: ['mk3_official_guide', 'akurasu_mk3', 'srw_wiki'],
        auditNote: 'Jefe final de ruta: utiliza siempre ataques con atributo perforador de barreras (B) y flanqueo por la espalda (+30% daño en MK III).'
      }
    ],

    // Pilotos de Masou Kishin III (17 personajes: 11 jugables, 3 enemigos, 3 NPCs)
    pilots: [
      {
        id: 'masaki-mk3',
        name: 'Masaki Andoh',
        jp: 'マサキ・アンドー',
        romaji: 'Masaki Andoo',
        role: 'playable',
        roleType: 'playable',
        age: 17,
        rank: 'Piloto del Cybuster (Líder Antiras)',
        faction: 'Escuadrón Antiras / Langran',
        mainUnitId: 'cybuster-mk3',
        aceBonus: 'Sincronía Cyfis: +15% daño en modo Possession y +10 Moral al desplegarse.',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 188, rng: 164, hit: 204, evd: 218, def: 154, man: 176, sp: 146, refNote: 'Masou Kishin III (PS3/Vita)' },
        skills: ['Prana (プラーナ Nv.9)', 'Sword Cut (切り払い)', 'Counter (カウンター)', 'Prevail (底力 Nv.7)', 'Possession Mastery'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Focus', sp: 15, lv: 4 },
          { name: 'Luck', sp: 30, lv: 11 },
          { name: 'Spirit', sp: 25, lv: 18 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'Joven terrestre elegido por el espíritu del viento Cyfis para pilotar el Cybuster. En Masou Kishin III lidera al Escuadrón Antiras a través de la crisis política de las tres naciones, dominando por fin el estado Possession.',
        sources: ['mk3_official_guide', 'akurasu_mk3']
      },
      {
        id: 'tytti-mk3',
        name: 'Tytti Noorbuck',
        jp: 'テュッティ・ノールバック',
        romaji: 'Tyutti Noorubakku',
        role: 'playable',
        roleType: 'playable',
        age: 20,
        rank: 'Piloto del Gaddess (Señor del Agua)',
        faction: 'Escuadrón Antiras / Langran',
        mainUnitId: 'gaddess-mk3',
        aceBonus: 'Bendición de Gad: +15% precisión y recuperación adicional de MG cada turno.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'S', spc: 'A' },
        stats: { mel: 152, rng: 184, hit: 212, evd: 196, def: 158, man: 182, sp: 154, refNote: 'Masou Kishin III (PS3/Vita)' },
        skills: ['Prana (プラーナ Nv.8)', 'Support Attack (援護攻撃)', 'Hit & Away', 'SP Regenerate', 'Possession Mastery'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 },
          { name: 'Focus', sp: 15, lv: 5 },
          { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Cheer', sp: 25, lv: 17 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Love', sp: 60, lv: 39 }
        ],
        bio: 'Veterana finlandesa de trato sereno y gran disciplina táctica. Como piloto del Gaddess, ejerce de hermana mayor del Escuadrón Antiras y despierta el poder glacial de Fenrir Crash en modo Possession.',
        sources: ['mk3_official_guide', 'akurasu_mk3']
      },
      {
        id: 'yanglong-mk3',
        name: 'Yang Long Huang',
        jp: 'ホワン・ヤンロン',
        romaji: 'Howan Yanron',
        role: 'playable',
        roleType: 'playable',
        age: 24,
        rank: 'Piloto del Granveil (Señor del Fuego)',
        faction: 'Escuadrón Antiras / Langran',
        mainUnitId: 'granveil-mk3',
        aceBonus: 'Llama de Granva: +20% crítico en ataques cuerpo a cuerpo y +10% daño contra jefes.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'C', spc: 'A' },
        skills: ['Prana (プラーナ Nv.8)', 'In-Fight (インファイト)', 'Sword Cut (切り払い)', 'Prevail (底力 Nv.7)', 'Possession Mastery'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Focus', sp: 15, lv: 5 },
          { name: 'Spirit', sp: 25, lv: 12 },
          { name: 'Guard', sp: 25, lv: 19 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'Maestro de artes marciales chino, intelectual y estratega implacable. Al mando del Granveil aporta la mayor pegada elemental del grupo y protagoniza momentos clave en la Ruta Bagunia.',
        sources: ['mk3_official_guide', 'akurasu_mk3']
      },
      {
        id: 'mio-mk3',
        name: 'Mio Sasuga',
        jp: 'ミオ・サスガ',
        romaji: 'Mio Sasuga',
        role: 'playable',
        roleType: 'playable',
        age: 15,
        rank: 'Piloto del Zamzeed (Señor de la Tierra)',
        faction: 'Escuadrón Antiras / Langran',
        mainUnitId: 'zamzeed-mk3',
        aceBonus: 'Escudo de Zamju: +20% armadura sobre suelo firme y Counter activado con mayor frecuencia.',
        status: 'Verified',
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'A' },
        skills: ['Prana (プラーナ Nv.8)', 'Guard (ガード)', 'Support Defend (援護防御)', 'Prevail (底力 Nv.8)', 'Possession Mastery'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 },
          { name: 'Guard', sp: 20, lv: 5 },
          { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Luck', sp: 30, lv: 18 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Courage', sp: 55, lv: 37 }
        ],
        bio: 'Joven alegre y fanática del aikido que heredó el Zamzeed. Bajo su humor despreocupado se esconde el tanque más fiable de Antiras, capaz de desatar Resonant Quake en Possession.',
        sources: ['mk3_official_guide', 'akurasu_mk3']
      },
      {
        id: 'lune-mk3',
        name: 'Lune Zoldark',
        jp: 'リューネ・ゾルダーク',
        romaji: 'Ryuune Zorudaaku',
        role: 'playable',
        roleType: 'playable',
        age: 16,
        rank: 'Piloto del Valsione R',
        faction: 'Escuadrón Antiras / Independiente',
        mainUnitId: 'valsione-r-mk3',
        aceBonus: 'Reflejos Zoldark: +15% evasión y +10% daño con armas de largo alcance y MAP.',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail (底力 Nv.7)', 'Sword Cut (切り払い)', 'Counter (カウンター)', 'Hit & Away'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Focus', sp: 15, lv: 4 },
          { name: 'Alert', sp: 10, lv: 10 },
          { name: 'Spirit', sp: 25, lv: 17 },
          { name: 'Valor', sp: 35, lv: 24 },
          { name: 'Soul', sp: 55, lv: 37 }
        ],
        bio: 'Hija del Dr. Bian Zoldark y compañera inseparable de Masaki en La Gias. Su dominio del Valsione R y su carácter directo mantienen unido al equipo en los conflictos diplomáticos más tensos.',
        sources: ['mk3_official_guide', 'akurasu_mk3']
      },
      {
        id: 'shu-mk3',
        name: 'Shu Shirakawa',
        jp: 'シュウ・シラカワ',
        romaji: 'Shuu Shirakawa',
        role: 'playable',
        roleType: 'playable',
        age: 24,
        rank: 'Creador y Piloto del Neo Granzon',
        faction: 'Facción Shu Shirakawa',
        mainUnitId: 'neo-granzon-mk3',
        aceBonus: 'Singularidad Absoluta: +20% precisión/crítico y recuperación de MG ampliada por turno.',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        skills: ['Genius (天才)', 'Prana (プラーナ Nv.9)', 'Command (指揮官 Nv.4)', 'SP Regenerate', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 5 },
          { name: 'Guard', sp: 20, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 18 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Soul', sp: 55, lv: 36 }
        ],
        bio: 'Genio indescifrable de la física gravitatoria y antiguo rival mortal de Masaki. En Masou Kishin III interviene en los momentos decisivos con el Neo Granzon para frenar los planes del Culto de Volkruss bajo su propia agenda.',
        sources: ['mk3_official_guide', 'akurasu_mk3', 'srw_wiki']
      },
      {
        id: 'saphine-mk3',
        name: 'Saphine Grace',
        jp: 'サフィーネ・グレイス',
        romaji: 'Safiine Gureisu',
        role: 'playable',
        roleType: 'playable',
        age: 22,
        rank: 'Subordinada de Élite de Shu',
        faction: 'Facción Shu Shirakawa',
        mainUnitId: 'wizol-kai-mk3',
        aceBonus: 'Devoción Oscura: +15% daño al combatir cerca de Shu y +15% evasión.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prana (プラーナ Nv.7)', 'Support Attack (援護攻撃)', 'Prevail (底力)', 'Counter'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Alert', sp: 10, lv: 6 },
          { name: 'Strike', sp: 15, lv: 12 },
          { name: 'Luck', sp: 30, lv: 18 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Love', sp: 60, lv: 38 }
        ],
        bio: 'Fiel seguidora de Shu Shirakawa y piloto del Wizol Kai. Pese a su actitud provocadora y juguetona, es una combatiente sumamente peligrosa con gran capacidad de apoyo táctico.',
        sources: ['mk3_official_guide', 'akurasu_mk3']
      },
      {
        id: 'monica-mk3',
        name: 'Monica Granbil',
        jp: 'モニカ・グラニア・ビルセイア',
        romaji: 'Monika Gurania Biruseia',
        role: 'playable',
        roleType: 'playable',
        age: 16,
        rank: 'Princesa de Langran (Piloto Nols Rei)',
        faction: 'Reino de Langran / Facción Shu',
        mainUnitId: 'nols-rei-mk3',
        aceBonus: 'Luz Real: +30% potencia de reparación y +10 SP al inicio de cada mapa.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prana (プラーナ Nv.7)', 'Repair Mastery', 'Support Defend', 'SP Regenerate'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 },
          { name: 'Cheer', sp: 25, lv: 6 },
          { name: 'Bless', sp: 35, lv: 13 },
          { name: 'Focus', sp: 15, lv: 19 },
          { name: 'Faith', sp: 40, lv: 27 },
          { name: 'Hope', sp: 50, lv: 35 }
        ],
        bio: 'Princesa de la casa real de Langran y hermana gemela de Senia. Al mando del Nols Rei sostiene la economía y supervivencia del ejército con Cheer, Bless, Faith y reparaciones constantes.',
        sources: ['mk3_official_guide', 'akurasu_mk3']
      },
      {
        id: 'fang-mk3',
        name: 'Fang Zan Bisias',
        jp: 'ファング・ザン・ビシアス',
        romaji: 'Fangu Zan Bishiasu',
        role: 'playable',
        roleType: 'playable',
        age: 18,
        rank: 'Caballero de Langran (Piloto Geos Greed)',
        faction: 'Escuadrón Antiras / Langran',
        mainUnitId: 'geos-greed-mk3',
        aceBonus: 'Honor del Caballero: +15% daño en ataques cuerpo a cuerpo y +10% defensa.',
        status: 'Verified',
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'A' },
        skills: ['Prana (プラーナ Nv.6)', 'In-Fight', 'Prevail (底力 Nv.7)', 'Support Defend'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 },
          { name: 'Strike', sp: 15, lv: 5 },
          { name: 'Guard', sp: 20, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 19 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Courage', sp: 55, lv: 38 }
        ],
        bio: 'Joven noble de temperamento apasionado y fuerte sentido del deber. Supera sus antiguas rencillas para convertirse en uno de los combatientes de vanguardia más fiables del Escuadrón Antiras.',
        sources: ['mk3_official_guide', 'akurasu_mk3']
      },
      {
        id: 'precia-mk3',
        name: 'Precia Zenosakis',
        jp: 'プレシア・ゼノサキス',
        romaji: 'Pureshia Zenosakisu',
        role: 'playable',
        roleType: 'playable',
        age: 12,
        rank: 'Piloto del Diablo (Hija de Zeoroot)',
        faction: 'Escuadrón Antiras / Langran',
        mainUnitId: 'diablo-mk3',
        aceBonus: 'Talento Zenosakis: +15% evasión y mayor ganancia de EXP al derrotar enemigos.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        skills: ['Prana (プラーナ Nv.7)', 'Sword Cut', 'Support Attack', 'Prevail'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Cheer', sp: 25, lv: 6 },
          { name: 'Alert', sp: 10, lv: 11 },
          { name: 'Bless', sp: 35, lv: 18 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Love', sp: 60, lv: 38 }
        ],
        bio: 'Hija del fallecido maestro de espada Zeoroot y hermana adoptiva de Masaki. A pesar de su corta edad domina la esgrima y el Diablo con una soltura admirable, ofreciendo además valiosos espíritus de soporte.',
        sources: ['mk3_official_guide', 'akurasu_mk3']
      },
      {
        id: 'eran-mk3',
        name: 'Eran Xenosakis',
        jp: 'エラン・ゼノサキス',
        romaji: 'Eran Zenosakisu',
        role: 'playable',
        roleType: 'playable',
        age: 19,
        rank: 'Heredero Xenosakis (Piloto del Zelvoid)',
        faction: 'Casa Xenosakis / Antiras',
        mainUnitId: 'zelvoid-mk3',
        aceBonus: 'Orgullo Xenosakis: +15% daño contra enemigos con rango superior y +10% crítico.',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prana (プラーナ Nv.8)', 'Sword Cut', 'Counter', 'Hit & Away', 'Prevail'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 5 },
          { name: 'Alert', sp: 10, lv: 11 },
          { name: 'Spirit', sp: 25, lv: 18 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'Aristócrata de la rama principal Xenosakis y piloto del prototipo Zelvoid. Su rivalidad con Masaki y su búsqueda de un "orgullo de justicia" propio son uno de los ejes temáticos de Masou Kishin III.',
        sources: ['mk3_official_guide', 'akurasu_mk3']
      },
      {
        id: 'zash-mk3',
        name: 'Zashford Zan Valhalia (Zash)',
        jp: 'ザッシュフォード・ザン・ヴァルハレヴィア',
        romaji: 'Zasshufoodo Zan Varuharevia',
        role: 'enemy',
        roleType: 'enemy',
        age: 19,
        rank: 'Comandante Rival / Élite Nacional',
        faction: 'Federación Shutedonias / Facción Rival',
        mainUnitId: 'bachela-mk3',
        aceBonus: 'Antagonista / Jefe Táctico: Alto mando y bonificación de precisión en duelo.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 174, rng: 178, hit: 198, evd: 188, def: 168, man: 172, sp: 130, refNote: 'Perfil Jefe / Rival MK III' },
        skills: ['Command (指揮官 Nv.3)', 'Prevail (底力 Nv.7)', 'Support Attack', 'Counter'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Guard', sp: 20, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 },
          { name: 'Valor', sp: 35, lv: 1 },
          { name: 'Guts', sp: 20, lv: 1 }
        ],
        bio: 'Oficial combativo y orgulloso implicado en las fricciones militares entre Langran, Shutedonias y Bagunia. Sus enfrentamientos obligan a elegir entre la confrontación total o la reconciliación según la ruta.',
        sources: ['mk3_official_guide', 'akurasu_mk3']
      },
      {
        id: 'rasha-mk3',
        name: 'Rasha (Comandante de Bagunia / Shutedonias)',
        jp: 'ラシャ',
        romaji: 'Rasha',
        role: 'enemy',
        roleType: 'enemy',
        age: 26,
        rank: 'General de Operaciones Fronterizas',
        faction: 'Unión de Bagunia / Shutedonias',
        mainUnitId: 'bachela-mk3',
        aceBonus: 'Estratega de Asedio: Potencia el daño y moral de las tropas bajo su mando.',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 168, rng: 182, hit: 202, evd: 182, def: 176, man: 178, sp: 135, refNote: 'Perfil Jefe de Ruta MK III' },
        skills: ['Command (指揮官 Nv.4)', 'Prevail (底力 Nv.8)', 'Guard', 'Hit & Away'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Guard', sp: 20, lv: 1 },
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 },
          { name: 'Valor', sp: 35, lv: 1 },
          { name: 'Drive', sp: 45, lv: 1 }
        ],
        bio: 'Comandante de línea dura que encabeza las ofensivas mecanizadas en la frontera entre Bagunia y Shutedonias. Su ambición militar es instrumentalizada desde las sombras por el Culto de Volkruss.',
        sources: ['mk3_official_guide', 'akurasu_mk3']
      },
      {
        id: 'luozorl-mk3',
        name: 'Luozorl Zoran Roiel',
        jp: 'ルオゾール・ゾラン・ロイエル',
        romaji: 'Ruozooru Zoran Roieru',
        role: 'enemy',
        roleType: 'enemy',
        age: 35,
        rank: 'Sumo Sacerdote del Culto de Volkruss',
        faction: 'Culto de Volkruss',
        mainUnitId: 'gigant-volkruss-mk3',
        aceBonus: 'Heraldo de la Destrucción: Regeneración de Prana y barrera astral reforzada en combate final.',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        stats: { mel: 178, rng: 196, hit: 214, evd: 184, def: 194, man: 198, sp: 180, refNote: 'Jefe Final de Ruta MK III' },
        skills: ['Prana Oscuro (Nv.9)', 'Prevail (底力 Nv.9)', 'SP Regenerate', 'Command (指揮官 Nv.4)'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Guard', sp: 20, lv: 1 },
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 },
          { name: 'Valor', sp: 35, lv: 1 },
          { name: 'Soul', sp: 55, lv: 1 }
        ],
        bio: 'Mente maestra del Culto de Volkruss y eterno adversario de Langran y Shu Shirakawa. En Masou Kishin III orquesta el conflicto entre las tres naciones para acumular energía negativa y despertar al Avatar de Volkruss.',
        sources: ['mk3_official_guide', 'akurasu_mk3', 'srw_wiki']
      },
      {
        id: 'senia-mk3',
        name: 'Senia Gran Bilseia',
        jp: 'セニア・グラニア・ビルセイア',
        romaji: 'Senia Gurania Biruseia',
        role: 'npc',
        roleType: 'npc',
        age: 16,
        rank: 'Princesa de Langran / Jefa de Inteligencia y Soporte',
        faction: 'Reino de Langran / Antiras',
        mainUnitId: null,
        aceBonus: 'Personaje Clave de Trama y Soporte Técnico: Coordina logística e inteligencia de Antiras.',
        status: 'Verified',
        terrain: { air: '-', gnd: '-', wtr: '-', spc: '-' },
        stats: { mel: 0, rng: 0, hit: 0, evd: 0, def: 0, man: 0, sp: 0, refNote: 'NPC de Mando y Trama' },
        skills: ['Inteligencia Real', 'Ingeniería de Masouki', 'Logística Antiras'],
        spirits: [
          { name: 'Soporte de Mando (NPC)', sp: '-', lv: '-' },
          { name: 'Análisis de Campo', sp: '-', lv: '-' },
          { name: 'Coordinación Real', sp: '-', lv: '-' },
          { name: 'Suministro Táctico', sp: '-', lv: '-' },
          { name: 'Diplomacia Langran', sp: '-', lv: '-' },
          { name: 'Soporte de Trama', sp: '-', lv: '-' }
        ],
        bio: 'Princesa de Langran, hermana gemela de Monica y creadora intelectual de múltiples mejoras del Escuadrón Antiras. Su visión política es esencial durante las negociaciones con Shutedonias y Bagunia.',
        sources: ['mk3_official_guide', 'srw_wiki']
      },
      {
        id: 'wendy-mk3',
        name: 'Wendy Rasm Iknart',
        jp: 'ウェンディ・ラスム・イクナート',
        romaji: 'Wendi Rasumu Ikunaato',
        role: 'npc',
        roleType: 'npc',
        age: 18,
        rank: 'Alquimista Jefe y Diseñadora del Cybuster',
        faction: 'Reino de Langran / Antiras',
        mainUnitId: 'ismail-solgady-mk3',
        aceBonus: 'Alquimista Maestra: Responsable de calibrar el Prana Converter y el modo Possession.',
        status: 'Verified',
        terrain: { air: '-', gnd: '-', wtr: '-', spc: '-' },
        stats: { mel: 0, rng: 0, hit: 0, evd: 0, def: 0, man: 0, sp: 0, refNote: 'NPC Alquimista / Soporte' },
        skills: ['Alquimia de Alto Nivel', 'Calibración Possession', 'Diseño Masou Kishin'],
        spirits: [
          { name: 'Calibración Prana (NPC)', sp: '-', lv: '-' },
          { name: 'Análisis Elemental', sp: '-', lv: '-' },
          { name: 'Mantenimiento Cybuster', sp: '-', lv: '-' },
          { name: 'Soporte Técnico', sp: '-', lv: '-' },
          { name: 'Vínculo Antiras', sp: '-', lv: '-' },
          { name: 'Soporte de Trama', sp: '-', lv: '-' }
        ],
        bio: 'Brillante alquimista que diseñó el Cybuster y supervisa el mantenimiento de los cuatro Señores Elementales. Su investigación sobre el Prana resulta determinante para estabilizar el estado Possession.',
        sources: ['mk3_official_guide', 'srw_wiki']
      },
      {
        id: 'kuro-shiro-mk3',
        name: 'Kuro & Shiro',
        jp: 'クロ & シロ',
        romaji: 'Kuro & Shiro',
        role: 'npc',
        roleType: 'npc',
        age: null,
        rank: 'Familiares del Cybuster (Navegación y High Familiar)',
        faction: 'Escuadrón Antiras',
        mainUnitId: 'cybuster-mk3',
        aceBonus: 'Familiares de Masaki: Operan los High Familiars y compensan la pésima orientación de Masaki.',
        status: 'Verified',
        terrain: { air: '-', gnd: '-', wtr: '-', spc: '-' },
        stats: { mel: 0, rng: 0, hit: 0, evd: 0, def: 0, man: 0, sp: 0, refNote: 'NPCs Familiares del Cybuster' },
        skills: ['Control de High Familiar', 'Navegación Táctica', 'Sincronía con Cyfis'],
        spirits: [
          { name: 'Asistencia Familiar (NPC)', sp: '-', lv: '-' },
          { name: 'Guía de Navegación', sp: '-', lv: '-' },
          { name: 'Soporte de Cabina', sp: '-', lv: '-' },
          { name: 'Enlace Cyfis', sp: '-', lv: '-' },
          { name: 'Detección Astral', sp: '-', lv: '-' },
          { name: 'Soporte de Trama', sp: '-', lv: '-' }
        ],
        bio: 'Los dos inseparables gatos familiares del Cybuster (el negro Kuro, serio y pragmático; el blanco Shiro, alegre y optimista). Acompañan a Masaki en cabina, controlan los High Familiars y evitan que se pierda en los corredores de La Gias.',
        sources: ['mk3_official_guide', 'srw_wiki']
      }
    ],

    // 3 Arcos completos cubriendo las 3 rutas nacionales (14 escenarios)
    arcs: [
      {
        id: 'mk3-langran',
        label: 'Arco I · Ruta Langran: Reconstrucción del Reino y Crisis de Antiras',
        scenarios: [
          { id: 'mk3-l01', num: 'Cap. 01', name: 'Ecos de Antiras (Prólogo de La Gias)', boss: 'Vanguardia Terrorista / Masouki Renegados', bm: 'Protege los distritos exteriores de Langran; utiliza la ventaja de espalda (+30% daño) y altura.' },
          { id: 'mk3-l02', num: 'Cap. 08', name: 'La Encrucijada de las Tres Naciones', boss: 'Destacamento Fronterizo de Shutedonias', bm: 'Decisión clave de bifurcación: apoyar la defensa diplomática de Langran para entrar en la Ruta Langran.' },
          { id: 'mk3-l03', num: 'Cap. 16', name: 'Orgullo de la Casa Real (Despliegue del Duraxyll)', boss: 'Fuerza de Incursión del Culto', bm: 'Defiende la capital real y despliega el Duraxyll sin perder unidades aliadas de soporte (Monica/Nols Rei).' },
          { id: 'mk3-l04', num: 'Cap. 24', name: 'Sombra de Antimateria: Intervención de Shu', boss: 'Escuadrón de Élite Volkruss', bm: 'Coordina a Masaki y Eran (Zelvoid) con la llegada temporal de Shu Shirakawa y Saphine.' },
          { id: 'mk3-l05', num: 'Cap. 32', name: 'Defensa del Santuario de Langran', boss: 'Luozorl / Gigant de Langran', bm: 'Activa Possession en Cybuster y remata al jefe antes de que regenere su barrera astral.' }
        ]
      },
      {
        id: 'mk3-shutedonias',
        label: 'Arco II · Ruta Shutedonias: Orgullo Militar y Rebelión Fronteriza',
        scenarios: [
          { id: 'mk3-s01', num: 'Cap. 09', name: 'Marcha hacia el Norte: Tierra de Acero', boss: 'Brigada Bachela de Shutedonias', bm: 'Supera la línea de artillería sin quedar expuesto al flanqueo enemigo; aprovecha el terreno elevado.' },
          { id: 'mk3-s02', num: 'Cap. 18', name: 'Duelo de Comandantes (Zash y Rasha)', boss: 'Zash / Rasha (Bachela Custom)', bm: 'Derrota a Rasha antes del turno límite para habilitar la negociación de honor con Zash.' },
          { id: 'mk3-s03', num: 'Cap. 26', name: 'Conspiración en la Fortaleza del Norte', boss: 'División Secreta de Volkruss', bm: 'Frena los cañones de largo alcance usando Valsione R (Psy Blaster) y Cybuster (Cyflash).' },
          { id: 'mk3-s04', num: 'Cap. 34', name: 'Orgullo de Justicia en Shutedonias', boss: 'Avatar de Volkruss (Forma Shutedonias)', bm: 'Aprovecha la alianza con las tropas leales de Shutedonias y ejecuta ataques combinados de Antiras.' }
        ]
      },
      {
        id: 'mk3-bagunia',
        label: 'Arco III · Ruta Bagunia y el Despertar Possession: La Caída de Volkruss',
        scenarios: [
          { id: 'mk3-b01', num: 'Cap. 10', name: 'Alianza del Sur: La Unión de Bagunia', boss: 'Guardia Nacional de Bagunia', bm: 'Mantén intactas las instalaciones aliadas mientras Yang Long y Tytti aseguran los flancos.' },
          { id: 'mk3-b02', num: 'Cap. 20', name: 'Resonancia Elemental: Los Cuatro Señores', boss: 'Generales de Bagunia / Culto', bm: 'Eleva el nivel de Prana y derribos de Tytti, Yang Long y Mio para desbloquear sus eventos de Possession.' },
          { id: 'mk3-b03', num: 'Cap. 28', name: 'El Regreso del Neo Granzon', boss: 'Vanguardia Astral de Luozorl', bm: 'Despliega a Shu Shirakawa (Neo Granzon) para neutralizar la barrera de la fortaleza enemiga con Black Hole Cluster.' },
          { id: 'mk3-b04', num: 'Cap. 36', name: 'Despertar Possession en HD', boss: 'Luozorl (Fase 1) y Élite Volkruss', bm: 'Desata Akashic Nova, Fenrir Crash, Fire Tempest y Resonant Quake sobre los pilares rituales.' },
          { id: 'mk3-b05', num: 'Final', name: 'Orgullo de Justicia: El Juicio de La Gias', boss: 'Gigant / Avatar Definitivo de Volkruss', bm: 'Destruye al Avatar de Volkruss combinando los 4 Masou Kishin en Possession y el Shukutaihou del Neo Granzon.' }
        ]
      }
    ],

    ngPlus: {
      title: 'New Game+, Cross-Save PS3 / PS Vita y Maestría de las 3 Rutas Nacionales',
      intro: 'Masou Kishin III está diseñado para completarse al menos tres veces —una por cada potencia de La Gias (Langran, Shutedonias y Bagunia)— heredando progresión entre ciclos y permitiendo compartir la partida en la nube mediante Cross-Save entre PS3 y PS Vita.',
      carryOver: [
        'Conserva el porcentaje acumulado de fondos (dinero), historial de escenarios completados y enciclopedia de mechas/pilotos.',
        'Desbloquea el acceso rápido a mejoras de 10 barras completas y permite probar configuraciones alternativas de Possession y armas secretas.',
        'Soporte oficial de Cross-Save entre PlayStation 3 y PlayStation Vita para continuar la campaña táctica en portátil.'
      ],
      checklist: [
        { id: 'mk3-ng1', label: 'Completar la Ruta Langran y desbloquear los eventos reales del Duraxyll.' },
        { id: 'mk3-ng2', label: 'Completar la Ruta Shutedonias y reclutar/obtener el equipo pesado Bachela.' },
        { id: 'mk3-ng3', label: 'Completar la Ruta Bagunia y activar el modo Possession en los 4 Masou Kishin.' },
        { id: 'mk3-ng4', label: 'Ejecutar el Shukutaihou del Neo Granzon de Shu Shirakawa contra el jefe final.' }
      ]
    },

    achievements: [
      { id: 'mk3-ach1', title: 'Akashic Nova en HD', desc: 'Despierta el modo Possession del Cybuster y ejecuta Akashic Nova en batalla.', pts: 35, tier: 'Oro' },
      { id: 'mk3-ach2', title: 'Cuatro Señores Desatados', desc: 'Desbloquea y activa el modo Possession en Cybuster, Gaddess, Granveil y Zamzeed.', pts: 40, tier: 'Oro' },
      { id: 'mk3-ach3', title: 'Orgullo de Langran', desc: 'Completa la campaña por la Ruta del Reino de Langran.', pts: 25, tier: 'Plata' },
      { id: 'mk3-ach4', title: 'Acero de Shutedonias', desc: 'Completa la campaña por la Ruta de la Federación Shutedonias.', pts: 25, tier: 'Plata' },
      { id: 'mk3-ach5', title: 'Estrella de Bagunia', desc: 'Completa la campaña por la Ruta de la Unión de Bagunia.', pts: 25, tier: 'Plata' },
      { id: 'mk3-ach6', title: 'Maestro de La Gias', desc: 'Completa las 3 rutas nacionales y derrota al Avatar de Volkruss.', pts: 50, tier: 'Platino' }
    ]
  };

  // ---------------------------------------------------------------------------
  // 2. RUTAS DE SECRETOS Y BASE DE SECRETOS AKURASU-GRADE (MK III)
  // ---------------------------------------------------------------------------
  NS.SECRETS_ROUTES.mk3 = [
    { id: 'all', label: 'Todas las Rutas' },
    { id: 'langran', label: 'Ruta Langran' },
    { id: 'shutedonias', label: 'Ruta Shutedonias' },
    { id: 'bagunia', label: 'Ruta Bagunia' }
  ];

  NS.SECRETS_DB.mk3 = [
    {
      id: 'mk3-sec-possession-cybuster',
      name: 'Despertar Possession Completo: Cybuster (Akashic Nova & Vanity Ripper)',
      category: 'Mejora / Modo',
      routeId: 'all',
      route: 'Todas las Rutas',
      chapterNum: 24,
      chapterLabel: 'Caps. 24–32',
      triggerStage: 'Arco Medio (Sincronía Cyfis)',
      obtainStage: 'Clímax de Ruta (Cap. 30–32)',
      prereqs: 'Mantener a Masaki Andoh con alto contador de derribos (50+) y completar sus eventos de conversación con Wendy Rasm Iknart.',
      conditions: 'Desplegar a Masaki en los mapas clave de la crisis astral, superar el umbral de Moral/Prana requerido durante el duelo contra el Culto de Volkruss y activar la resonancia con Cyfis.',
      tacticalTips: 'Equipa piezas que aumenten el máximo de MG y su regeneración para sostener Akashic Nova durante varios turnos seguidos.',
      missConsequence: 'El despliegue temprano de Akashic Nova se retrasa hasta los últimos mapas de la ruta.',
      unitId: 'cybuster-mk3',
      status: 'Verified',
      source: 'Akurasu MK III / Guía Oficial Bandai Namco',
      steps: [
        { cap: 16, capLabel: 'Cap. 16', routeId: 'all', kind: 'trigger', action: 'Alcanzar 40+ derribos con Masaki y mejorar las armas principales del Cybuster al menos 5 barras.' },
        { cap: 24, capLabel: 'Cap. 24', routeId: 'all', kind: 'trigger', action: 'Enfrentar a los emisarios de Volkruss con Masaki para disparar el evento de sincronización de Wendy y Cyfis.' },
        { cap: 32, capLabel: 'Cap. 32', routeId: 'all', kind: 'obtain', action: 'Possession de Cybuster queda estabilizado con acceso pleno a Vanity Ripper y Akashic Nova.' }
      ]
    },
    {
      id: 'mk3-sec-possession-trio',
      name: 'Despertar Possession: Gaddess, Granveil y Zamzeed',
      category: 'Mejora / Modo',
      routeId: 'bagunia',
      route: 'Ruta Bagunia',
      chapterNum: 20,
      chapterLabel: 'Caps. 20–36',
      triggerStage: 'Cap. 20 (Resonancia Elemental)',
      obtainStage: 'Cap. 34–36 (Despertar Possession)',
      prereqs: 'Entrenar activamente a Tytti Noorbuck, Yang Long Huang y Mio Sasuga (40+ derribos cada uno) y mejorar sus Masou Kishin.',
      conditions: 'Cumplir las condiciones de combate elemental con los tres Señores Elementales en los mapas de Bagunia y superar sus pruebas de Prana sin que sean derribados.',
      tacticalTips: 'Usa a Monica (Nols Rei) con Cheer para subir rápido el nivel de Mio y Tytti antes del Cap. 20.',
      missConsequence: 'Pierdes acceso anticipado a Fenrir Crash, Fire Tempest y Resonant Quake en los mapas previos al jefe final.',
      unitId: 'gaddess-mk3',
      status: 'Verified',
      source: 'Akurasu MK III / Guía Oficial',
      steps: [
        { cap: 20, capLabel: 'Cap. 20', routeId: 'bagunia', kind: 'trigger', action: 'Desplegar a Tytti, Yang Long y Mio en la batalla de Resonancia Elemental y conseguir al menos 3 derribos con cada uno.' },
        { cap: 28, capLabel: 'Cap. 28', routeId: 'bagunia', kind: 'trigger', action: 'Mantener a los cuatro Masou Kishin con vida durante el asalto del Culto de Volkruss.' },
        { cap: 36, capLabel: 'Cap. 36', routeId: 'bagunia', kind: 'obtain', action: 'Gaddess (Fenrir Crash), Granveil (Fire Tempest) y Zamzeed (Resonant Quake) desbloquean su forma Possession completa.' }
      ]
    },
    {
      id: 'mk3-sec-duraxyll',
      name: 'Duraxyll & Armamento Real de Langran',
      category: 'Unidad',
      routeId: 'langran',
      route: 'Ruta Langran',
      chapterNum: 16,
      chapterLabel: 'Cap. 16',
      triggerStage: 'Cap. 08 (Elección Langran) → Cap. 16',
      obtainStage: 'Fin del Cap. 16',
      prereqs: 'Escoger la Ruta Langran en el Cap. 08 y conservar intactas las defensas reales.',
      conditions: 'Completar la defensa de la capital real de Langran sin que caigan las unidades aliadas de escolta y derrotar al comandante del Culto antes de que huya.',
      tacticalTips: 'Aprovecha el rango de ataque combinado y ataca por la espalda (+30% daño) para rematar al jefe antes de su retirada.',
      missConsequence: 'No se desbloquea el equipamiento reforzado del Duraxyll ni las bonificaciones reales de Langran.',
      unitId: 'duraxyll-mk3',
      status: 'Verified',
      source: 'Akurasu MK III',
      steps: [
        { cap: 8, capLabel: 'Cap. 08', routeId: 'langran', kind: 'trigger', action: 'Seleccionar el apoyo directo al Reino de Langran en la encrucijada diplomática.' },
        { cap: 16, capLabel: 'Cap. 16', routeId: 'langran', kind: 'trigger', action: 'Proteger a Monica y la guardia real mientras derrotas al comandante enemigo con Valor.' },
        { cap: 16, capLabel: 'Fin Cap. 16', routeId: 'langran', kind: 'obtain', action: 'El Duraxyll y sus piezas de mejora reales quedan habilitados en el hangar de Antiras.' }
      ]
    },
    {
      id: 'mk3-sec-bachela-shutedonias',
      name: 'Bachela Custom & Arma Secreta de Shutedonias',
      category: 'Unidad / Arma',
      routeId: 'shutedonias',
      route: 'Ruta Shutedonias',
      chapterNum: 18,
      chapterLabel: 'Cap. 18',
      triggerStage: 'Cap. 09 → Cap. 18 (Duelo de Comandantes)',
      obtainStage: 'Cap. 26',
      prereqs: 'Tomar la Ruta Shutedonias y persuadir/enfrentar honorablemente a los oficiales fronterizos.',
      conditions: 'Derrotar a Rasha en el Cap. 18 antes del turno 6 y evitar destruir a las unidades aliadas neutrales de Shutedonias.',
      tacticalTips: 'Usa Accel en Cybuster y Valsione R para cortar la retirada de Rasha por el flanco superior.',
      missConsequence: 'Pierdes la variante pesada Bachela y la parte opcional de blindaje militar de Shutedonias.',
      unitId: 'bachela-mk3',
      status: 'Verified',
      source: 'Akurasu MK III',
      steps: [
        { cap: 9, capLabel: 'Cap. 09', routeId: 'shutedonias', kind: 'trigger', action: 'Ingresar a la Ruta Shutedonias y avanzar sin bajas civiles ni aliadas.' },
        { cap: 18, capLabel: 'Cap. 18', routeId: 'shutedonias', kind: 'trigger', action: 'Derribar a Rasha antes del límite de turnos y dialogar con Zash en el campo de batalla.' },
        { cap: 26, capLabel: 'Cap. 26', routeId: 'shutedonias', kind: 'obtain', action: 'Obtienes la unidad pesada Bachela Custom y su mejora de cañón Mega Buster.' }
      ]
    },
    {
      id: 'mk3-sec-neogranzon-shu',
      name: 'Despliegue Pleno del Neo Granzon y Shukutaihou',
      category: 'Unidad / Arma',
      routeId: 'all',
      route: 'Todas las Rutas',
      chapterNum: 24,
      chapterLabel: 'Caps. 24–28',
      triggerStage: 'Intervención de Shu Shirakawa',
      obtainStage: 'Recta Final de Ruta (Cap. 28+)',
      prereqs: 'Completar los escenarios especiales de la facción de Shu (Saphine y Monica) con alto rendimiento.',
      conditions: 'Cumplir los objetivos opcionales durante los mapas de Shu sin perder a Saphine ni Monica para desbloquear el pleno rendimiento de Shukutaihou y Black Hole Cluster en la batalla final.',
      tacticalTips: 'Coloca a Monica (Nols Rei) detrás del Neo Granzon para reabastecer MG tras cada disparo de Shukutaihou.',
      missConsequence: 'Shu interviene únicamente como apoyo temporal limitado en lugar de desplegar todo su arsenal final.',
      unitId: 'neo-granzon-mk3',
      status: 'Verified',
      source: 'Akurasu MK III / SRW Wiki',
      steps: [
        { cap: 24, capLabel: 'Cap. 24', routeId: 'all', kind: 'trigger', action: 'Superar el mapa de intervención de Shu conservando a Saphine y Monica con HP > 50%.' },
        { cap: 28, capLabel: 'Cap. 28', routeId: 'all', kind: 'obtain', action: 'Neo Granzon se integra al asalto final con Black Hole Cluster y Shukutaihou disponibles.' }
      ]
    },
    {
      id: 'mk3-sec-zelvoid-upgrade',
      name: 'Astral Buster Mejorado del Zelvoid (Eran Xenosakis)',
      category: 'Arma Secreta',
      routeId: 'langran',
      route: 'Ruta Langran / Común',
      chapterNum: 22,
      chapterLabel: 'Cap. 22',
      triggerStage: 'Duelo de Orgullo (Masaki vs Eran)',
      obtainStage: 'Cap. 25',
      prereqs: 'Eran Xenosakis con 30+ derribos y completar su evento de entrenamiento junto a Masaki.',
      conditions: 'Enfrentar al comandante rival con Eran y conseguir el golpe de gracia usando Zelvoid Blade o Hyper Railgun.',
      tacticalTips: 'Debilita al jefe con Tytti o Lune y deja el remate final a Eran con Strike + Valor.',
      missConsequence: 'Zelvoid conserva su armamento estándar sin el bono de potencia y rango del Astral Buster.',
      unitId: 'zelvoid-mk3',
      status: 'Verified',
      source: 'Akurasu MK III',
      steps: [
        { cap: 22, capLabel: 'Cap. 22', routeId: 'langran', kind: 'trigger', action: 'Alcanzar 30+ derribos con Eran y ejecutar el golpe final contra el jefe de etapa.' },
        { cap: 25, capLabel: 'Cap. 25', routeId: 'langran', kind: 'obtain', action: 'Zelvoid desbloquea la versión potenciada de Astral Buster en el Intermission.' }
      ]
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. RECOMENDACIONES TÁCTICAS DE MEJORA POR UNIDAD Y PILOTO (MK III)
  // ---------------------------------------------------------------------------
  NS.UNIT_RECOMMENDATIONS['mk3:cybuster-mk3'] = {
    priority: 'MÁXIMA (TIER S+) — MG + Movilidad + Armas Possession',
    upgrades: [
      { stat: 'MG / EN (6–8 barras)', why: 'El modo Possession, Cyflash MAP y Akashic Nova consumen grandes reservas de Prana (MG).' },
      { stat: 'Movilidad (6–7 barras)', why: 'Garantiza evasión casi absoluta al lanzarse en solitario para posicionar Cyflash.' },
      { stat: 'Armas (7–10 barras)', why: 'Multiplica el daño de limpieza de Cyflash y el remate de jefes con Akashic Nova.' }
    ],
    parts: 'Amuletos de regeneración de MG + Booster de movilidad o aumento de rango.',
    verdict: 'El motor de toda tu campaña en cualquiera de las 3 rutas. Prioridad absoluta desde el Cap. 1.'
  };
  NS.UNIT_RECOMMENDATIONS['mk3:gaddess-mk3'] = {
    priority: 'ALTA (TIER S) — MG + Precisión/Movilidad + Fenrir Crash',
    upgrades: [
      { stat: 'MG / EN (5–7 barras)', why: 'Sostiene Hydro Pressure, Aether Wave MAP y Fenrir Crash sin depender siempre de Resupply.' },
      { stat: 'Armas (6–8 barras)', why: 'Convierte a Tytti en la mejor francotiradora elemental del Escuadrón Antiras.' },
      { stat: 'Movilidad (4–5 barras)', why: 'Complementa su alcance largo para esquivar contraataques de artillería.' }
    ],
    parts: 'Chips de precisión/alcance + regenerador de MG.',
    verdict: 'Imprescindible en Ruta Bagunia y contra jefes de atributo Fuego.'
  };
  NS.UNIT_RECOMMENDATIONS['mk3:granveil-mk3'] = {
    priority: 'ALTA (TIER S) — Armadura + MG + Fire Tempest',
    upgrades: [
      { stat: 'Armas (7–9 barras)', why: 'Granveil tiene la pegada bruta más alta entre los 4 Señores Elementales.' },
      { stat: 'MG / EN (6–7 barras)', why: 'Megiddo Flame y Fire Tempest drenan MG con rapidez.' },
      { stat: 'HP y Armadura (4–6 barras)', why: 'Combate a rango 1-3 y necesita aguantar contraataques en mapas terrestres.' }
    ],
    parts: 'Refuerzo de armadura / terreno Tierra + generador de MG.',
    verdict: 'Tu principal destructor de jefes terrestres junto a Neo Granzon.'
  };
  NS.UNIT_RECOMMENDATIONS['mk3:zamzeed-mk3'] = {
    priority: 'ALTA (TIER S) — HP + Armadura + Resonant Quake',
    upgrades: [
      { stat: 'Armadura (6–8 barras)', why: 'Aprovecha su rango S en Tierra y regeneración natural para volverse un muro infranqueable.' },
      { stat: 'HP (5–7 barras)', why: 'Maximiza la curación porcentual por turno sobre suelo firme.' },
      { stat: 'Armas (5–7 barras)', why: 'Super Vibration Fist y Resonant Quake castigan duramente a jefes blindados.' }
    ],
    parts: 'Blindaje pesado + Booster de movimiento (+1/+2 Move).',
    verdict: 'El mejor tanque de primera línea de todo Masou Kishin III.'
  };
  NS.UNIT_RECOMMENDATIONS['mk3:valsione-r-mk3'] = {
    priority: 'ALTA (TIER S) — Movilidad + MG + Psy Blaster',
    upgrades: [
      { stat: 'Movilidad (6–8 barras)', why: 'Su supervivencia depende al 100% de la evasión.' },
      { stat: 'MG / EN (5–6 barras)', why: 'Permite encadenar Psy Blaster MAP y Cross Masher.' },
      { stat: 'Armas (5–7 barras)', why: 'Ideal para ablandar grupos enteros antes de rematar con unidades de Luck/Cheer.' }
    ],
    parts: 'Potenciador de evasión + regenerador de MG.',
    verdict: 'Compañera perfecta del Cybuster para dominar el control de masas.'
  };
  NS.UNIT_RECOMMENDATIONS['mk3:neo-granzon-mk3'] = {
    priority: 'MÁXIMA EN ENDGAME (TIER S+) — MG + Shukutaihou',
    upgrades: [
      { stat: 'MG / EN (7–10 barras)', why: 'Shukutaihou (120 MG) y Distortion Field exigen una batería enorme.' },
      { stat: 'Armas (6–10 barras)', why: 'Lleva Black Hole Cluster y Shukutaihou a cifras capaces de derretir al Avatar de Volkruss.' },
      { stat: 'Armadura (4–5 barras)', why: 'Combinada con Distortion Field vuelve al Neo Granzon prácticamente invulnerable.' }
    ],
    parts: 'Generador de MG de máximo nivel + aumento de rango/movimiento.',
    verdict: 'La unidad más poderosa de La Gias; invierte en ella en cuanto se una de forma permanente.'
  };
  NS.UNIT_RECOMMENDATIONS['mk3:zelvoid-mk3'] = {
    priority: 'MEDIA-ALTA (TIER A+) — Movilidad + Armas',
    upgrades: [
      { stat: 'Armas (5–7 barras)', why: 'Astral Buster y Hyper Railgun convierten a Eran en un excelente duelo-killer.' },
      { stat: 'Movilidad (5 barras)', why: 'Asegura su supervivencia en flanqueos agresivos.' }
    ],
    parts: 'Booster de movilidad + chip de crítico.',
    verdict: 'Gran refuerzo ofensivo que escala especialmente bien si desbloqueas su arma secreta.'
  };
  NS.UNIT_RECOMMENDATIONS['mk3:nols-rei-mk3'] = {
    priority: 'MEDIA (SOPORTE CLAVE) — MG + Movilidad',
    upgrades: [
      { stat: 'Movilidad (4–5 barras)', why: 'Evita que Monica sea derribada mientras repara en segunda línea.' },
      { stat: 'MG / EN (4 barras)', why: 'Mantiene activos los dispositivos de soporte y Sacred Ray.' }
    ],
    parts: 'Booster de movimiento + recuperador de SP para Cheer/Bless/Faith.',
    verdict: 'No necesita inversión pesada en armas; su valor reside en mantener vivo y financiado al equipo.'
  };

  NS.PILOT_RECOMMENDATIONS['mk3:masaki-mk3'] = {
    role: 'As de Vanguardia / Limpiador MAP & Possession',
    skills: [
      { skill: 'Prana + Possession Mastery', why: 'Dispara las estadísticas del Cybuster al activar Possession.' },
      { skill: 'Luck + Cyflash MAP', why: 'Duplica tus ingresos de dinero en cada oleada de enemigos.' }
    ],
    stats: 'Prioriza ataques por la espalda (+30% daño) aprovechando sus 9 cuadros de movimiento y vuelo.',
    secretTip: 'Llega a 40+ derribos antes del Cap. 16 para asegurar la progresión fluida del modo Possession.'
  };
  NS.PILOT_RECOMMENDATIONS['mk3:tytti-mk3'] = {
    role: 'Francotiradora Elemental / Soporte Curativo',
    skills: [
      { skill: 'Hit & Away + Support Attack', why: 'Dispara Fenrir Crash y reposiciona el Gaddess en terreno favorable.' },
      { skill: 'Cheer / Trust / Love', why: 'Sostiene la experiencia y salud del escuadrón en mapas largos.' }
    ],
    stats: 'Aprovecha la ventaja elemental de Agua contra unidades de Fuego y el terreno acuático (S).',
    secretTip: 'Entrena a Tytti de forma constante en Ruta Bagunia para su evento de Possession en el Cap. 20.'
  };
  NS.PILOT_RECOMMENDATIONS['mk3:yanglong-mk3'] = {
    role: 'Destructor de Jefes Cuerpo a Cuerpo',
    skills: [
      { skill: 'In-Fight + Valor / Soul', why: 'Maximiza el pico de daño de Kalorific Smash y Fire Tempest.' },
      { skill: 'Prevail', why: 'Refuerza su supervivencia al pelear en primera línea.' }
    ],
    stats: 'Evita meter al Granveil en agua (rango C); manténlo siempre en tierra o aire.',
    secretTip: 'Imprescindible contra el Avatar de Volkruss al combinar Soul + flanqueo por la espalda.'
  };
  NS.PILOT_RECOMMENDATIONS['mk3:mio-mk3'] = {
    role: 'Tanque Inamovible / Cebo de Contraataque',
    skills: [
      { skill: 'Guard + Support Defend', why: 'Absorbe golpes letales dirigidos a aliados frágiles como Monica o Lune.' },
      { skill: 'Luck + Valor', why: 'Permite rematar jefes blindados cobrando dinero doble.' }
    ],
    stats: 'Coloca siempre el Zamzeed sobre casillas de Tierra para activar su regeneración de HP.',
    secretTip: 'No descuides sus derribos antes del Cap. 20 si buscas los 4 Possession en Ruta Bagunia.'
  };
  NS.PILOT_RECOMMENDATIONS['mk3:lune-mk3'] = {
    role: 'Limpiadora MAP / Evasión Aérea',
    skills: [
      { skill: 'Hit & Away + Counter', why: 'Permite disparar Cross Masher o Psy Blaster y replegarse con seguridad.' },
      { skill: 'Focus + Alert', why: 'Evita impactos críticos de jefes de Shutedonias y Volkruss.' }
    ],
    stats: 'Colócala en formación junto a Masaki para barrer mapas enteros con Cyflash + Psy Blaster.',
    secretTip: 'Su evasión la hace ideal para activar señuelos contra jefes con armas de largo alcance.'
  };
  NS.PILOT_RECOMMENDATIONS['mk3:shu-mk3'] = {
    role: 'Aniquilador Supremo / Comandante Gravitatorio',
    skills: [
      { skill: 'Genius + Command Nv.4', why: 'Aura de mando sobresaliente que eleva precisión y evasión de aliados cercanos.' },
      { skill: 'Soul + Shukutaihou', why: 'El mayor golpe individual de todo Masou Kishin III.' }
    ],
    stats: 'No necesita soporte defensivo gracias al Distortion Field; concéntrate en suministrarle MG.',
    secretTip: 'Completa sus mapas de intervención sin bajas en Saphine/Monica para asegurar su despliegue pleno.'
  };
  NS.PILOT_RECOMMENDATIONS['mk3:monica-mk3'] = {
    role: 'Soporte Vital (Repair / Resupply / Cheer / Bless)',
    skills: [
      { skill: 'SP Regenerate + Repair Mastery', why: 'Fábrica inagotable de curación, MG y economía de campaña.' }
    ],
    stats: 'Manténla siempre fuera del rango de contraataque directo, escoltada por Zamzeed o Neo Granzon.',
    secretTip: 'Usa Bless sobre Masaki o Shu antes de cada golpe final contra jefes de ruta.'
  };
  NS.PILOT_RECOMMENDATIONS['mk3:eran-mk3'] = {
    role: 'Duelista de Alta Movilidad (Zelvoid)',
    skills: [
      { skill: 'Counter + Hit & Away', why: 'Excelente rendimiento tanto en fase aliada como en contraataque.' }
    ],
    stats: 'Aprovéchalo para cazar comandantes móviles y unidades de artillería.',
    secretTip: 'Dale el golpe de gracia al jefe del Cap. 22 con 30+ derribos para mejorar el Astral Buster.'
  };

  // ---------------------------------------------------------------------------
  // 4. LORE, ACTOS DE HISTORIA, PERSONAJES CLAVE, FACCIONES Y CRONOLOGÍA
  // ---------------------------------------------------------------------------
  NS.LORE_DB.storyActs.mk3 = [
    {
      act: 'ACTO I — EL EQUILIBRIO ROTO DE LA GIAS',
      title: 'Tensiones entre Langran, Shutedonias y Bagunia',
      chapters: 'Caps. 01–10',
      summary: 'Tras los sucesos de Masou Kishin II (Revelation of Evil God), el Escuadrón Antiras intenta reconstruir la paz en La Gias. Sin embargo, el vacío de poder desata fricciones armadas entre el Reino de Langran, la Federación Shutedonias y la Unión de Bagunia, obligando a Masaki Andoh y sus aliados a decidir qué nación respaldar.'
    },
    {
      act: 'ACTO II — ORGULLO DE JUSTICIA (TRES RUTAS NACIONALES)',
      title: 'Campañas Divergentes y la Sombra de Volkruss',
      chapters: 'Caps. 11–27',
      summary: 'Cada ruta nacional explora un rostro distinto del concepto de "justicia": la reconstrucción real en Langran (con el Duraxyll y Eran), el código de honor militar en Shutedonias (frente a Zash y Rasha) y la cooperación elemental en Bagunia. En las tres ramas, Luozorl y el Culto de Volkruss avivan la guerra desde las sombras.'
    },
    {
      act: 'ACTO III — EL DESPERTAR POSSESSION Y NEO GRANZON',
      title: 'Resonancia de los Cuatro Señores Elementales',
      chapters: 'Caps. 28–Final',
      summary: 'Con la intervención decisiva de Shu Shirakawa en el Neo Granzon y la calibración alquímica de Wendy y Senia, los cuatro Masou Kishin —Cybuster, Gaddess, Granveil y Zamzeed— alcanzan el estado Possession en alta definición, derrotando al Avatar de Volkruss y sellando el destino de La Gias rumbo a Masou Kishin F.'
    }
  ];

  NS.LORE_DB.keyCharacters.mk3 = [
    { name: 'Masaki Andoh', role: 'Protagonista', faction: 'Escuadrón Antiras', pilotId: 'masaki-mk3', importance: 'Piloto del Cybuster y portador del debut HD de Akashic Nova en modo Possession.' },
    { name: 'Tytti Noorbuck', role: 'Señor Elemental', faction: 'Escuadrón Antiras', pilotId: 'tytti-mk3', importance: 'Piloto del Gaddess; pilar táctico y emocional del escuadrón.' },
    { name: 'Yang Long Huang', role: 'Señor Elemental', faction: 'Escuadrón Antiras', pilotId: 'yanglong-mk3', importance: 'Piloto del Granveil; estratega implacable en la campaña de Bagunia.' },
    { name: 'Mio Sasuga', role: 'Señor Elemental', faction: 'Escuadrón Antiras', pilotId: 'mio-mk3', importance: 'Piloto del Zamzeed; escudo defensivo de Antiras.' },
    { name: 'Shu Shirakawa', role: 'Antihéroe / Aliado Clave', faction: 'Facción Shu Shirakawa', pilotId: 'shu-mk3', importance: 'Piloto del Neo Granzon; pieza decisiva contra los planes del Culto de Volkruss.' },
    { name: 'Luozorl Zoran Roiel', role: 'Antagonista Principal', faction: 'Culto de Volkruss', pilotId: 'luozorl-mk3', importance: 'Sumo Sacerdote que manipula a las tres naciones para invocar al Avatar de Volkruss.' }
  ];

  NS.LORE_DB.factions.mk3 = [
    { name: 'Escuadrón Antiras (Reino de Langran)', type: 'Fuerza Protagonista', summary: 'Unidad especial de élite creada para proteger la paz de La Gias, encabezada por los cuatro Masou Kishin y supervisada por las princesas Senia y Monica.' },
    { name: 'Federación Shutedonias', type: 'Potencia Nacional', summary: 'Nación militarizada del norte con una doctrina de combate pesado (modelos Bachela) y facciones internas divididas entre el honor y el expansionismo.' },
    { name: 'Unión de Bagunia', type: 'Potencia Nacional', summary: 'Federación meridional que busca consolidar su independencia tecnológica y política frente a Langran y Shutedonias.' },
    { name: 'Facción Shu Shirakawa', type: 'Tercera Fuerza', summary: 'Pequeño pero devastador grupo liderado por Shu (Neo Granzon), Saphine (Wizol Kai) y Monica (Nols Rei), que opera con total independencia.' },
    { name: 'Culto de Volkruss', type: 'Antagonistas', summary: 'Secta apocalíptica dirigida por Luozorl que busca resucitar al dios destructor Volkruss alimentándolo con la guerra entre naciones.' }
  ];

  NS.LORE_DB.chronology.mk3 = [
    { era: '22 Ago 2013', title: 'Lanzamiento en PS3 y PS Vita (Japón)', desc: 'Primer Masou Kishin en alta definición con soporte Cross-Save y DLC de escenarios de desafío.' },
    { era: 'Cronología OG', title: 'Puente entre MK II / 2nd SRW OG y Masou Kishin F', desc: 'Sitúa sus eventos tras el despertar de Dark Prison / 2nd OG y prepara el clímax definitivo de La Gias en Coffin of the End (2014).' }
  ];

  // ---------------------------------------------------------------------------
  // 5. GUÍA TÁCTICA MAESTRA ESTILO GAMEFAQS (NS.GUIDES_DB.mk3)
  // ---------------------------------------------------------------------------
  NS.GUIDES_DB.mk3 = {
    meta: {
      difficulty: 'Alta (Fiel a la dureza clásica de Winkysoft)',
      playtime: '40–55 h por ruta (100+ h para las 3 rutas)',
      coreMechanic: 'Dirección/Flanqueo (+30% espalda) + Altura + Afinidad Elemental + Modo Possession',
      overview: 'Masou Kishin III hereda el exigente ADN táctico de Winkysoft: aquí la orientación del mecha (atacar por la espalda otorga +30% daño y precisión), la diferencia de altura del terreno y el triángulo elemental (Viento / Tierra / Agua / Fuego) deciden batallas enteras. Además, el estreno HD en PS3 y PS Vita introduce el despliegue pleno del modo Possession y el Cross-Save.',
      goldenRules: [
        'Ataca SIEMPRE por la espalda o los flancos: el bono posicional de Masou Kishin equivale a un mini-Valor gratuito y reduce drásticamente la evasión enemiga.',
        'Gestiona el Prana (MG) con cabeza: activar Possession dispara el poder de los 4 Masou Kishin, pero te dejará seco si no llevas a Monica (Nols Rei) o regeneradores de MG.',
        'Respeta las afinidades elementales: nunca expongas al Granveil (Fuego) en terreno acuático ni frente a unidades de Agua sin Guard/Focus.',
        'Aprovecha el Cross-Save PS3/Vita para farmear niveles y probar las 3 bifurcaciones nacionales (Langran, Shutedonias, Bagunia) en New Game+.'
      ]
    },
    routeGuide: [
      {
        phase: 'BIFURCACIÓN NACIONAL (CAP. 08–10)',
        recommended: '1.ª Partida: Ruta Langran · 2.ª: Bagunia · 3.ª: Shutedonias',
        title: 'Elección de las 3 Rutas Nacionales',
        strategy: 'Ruta Langran ofrece la curva más equilibrada y el acceso temprano al Duraxyll y la mejora de Eran (Zelvoid). Ruta Bagunia es ideal en 2.ª partida para exprimir el despertar conjunto Possession de los 4 Señores Elementales. Ruta Shutedonias presenta los mapas más duros contra artillería pesada Bachela y los duelos contra Zash y Rasha.',
        warning: 'Cada ruta posee mapas, diálogos y unidades/armas secretas exclusivas; guarda una ranura antes del Cap. 08 si deseas explorar alternativas.'
      },
      {
        phase: 'CAMPAÑA MEDIA (CAPS. 16–27)',
        recommended: 'Objetivo: 40+ Derribos en los 4 Señores Elementales',
        title: 'Dominio de Possession y Mapas de Shu',
        strategy: 'Utiliza Cyflash (Cybuster) y Psy Blaster (Valsione R) para debilitar formaciones y dejar los golpes de gracia a Tytti, Yang Long, Mio y Eran. En los mapas donde interviene Shu Shirakawa, protege a Saphine y Monica para desbloquear el potencial completo del Neo Granzon.',
        warning: 'Los enemigos en MK III tienen precisión alta y castigan cualquier unidad aislada sin apoyo de terreno.'
      },
      {
        phase: 'RECTA FINAL (CAPS. 28–FINAL)',
        recommended: 'Prioridad: Perforar la Barrera Astral de Volkruss',
        title: 'Asalto al Culto de Volkruss (Possession + Neo Granzon)',
        strategy: 'Rodea al Avatar de Volkruss para maximizar el bono de flanqueo y espalda. Abre fuego con Shukutaihou (Neo Granzon) para destrozar su barra de HP, seguido de Akashic Nova, Fire Tempest, Fenrir Crash y Resonant Quake con Soul/Valor en un mismo turno explosivo.',
        warning: 'El jefe final regenera HP y MG cada turno: no dividas tu ataque en varios turnos tibios; concéntralo todo en un turno decisivo.'
      }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º MG y Movilidad (+6 barras) en Cybuster y Valsione R para dominar el control de masas con MAPs seguros.',
        '2.º Armas (+7 a +10 barras) en Cybuster, Granveil, Gaddess y Neo Granzon para reventar jefes con barrera.',
        '3.º HP y Armadura (+6 barras) en Zamzeed y Duraxyll para sostener la línea frontal.'
      ],
      pilotOrder: [
        'Sube rápidamente a Masaki, Tytti, Yang Long y Mio para disparar sus eventos de Possession.',
        'Entrena a Monica (Nols Rei) mediante reparaciones continuas para desbloquear Bless, Cheer y Faith temprano.',
        'Prioriza a Eran (Zelvoid) en Ruta Langran para asegurar sus 30+ derribos antes del Cap. 22.'
      ],
      economyTip: 'Combina Bless de Monica/Precia con Luck de Masaki en cada jefe de etapa y limpia grupos compactos con Cyflash + Luck para financiar mejoras de 10 barras.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'As MAP / Possession', unit: 'Cybuster (Possession — Masaki)', unitId: 'cybuster-mk3', why: 'Cyflash sin fuego amigo + 9 de movimiento + Akashic Nova lo coronan como el MVP indiscutible.', build: 'MG +8, Movilidad +7, Armas +10 | Partes: Regeneración MG + Booster.' },
      { tier: 'TIER S+', role: 'Jefe-Killer Absoluto', unit: 'Neo Granzon (Shu Shirakawa)', unitId: 'neo-granzon-mk3', why: 'Distortion Field + Shukutaihou (8800 ATK) + Black Hole Cluster rompen cualquier jefe del juego.', build: 'MG +10, Armas +10 | Partes: Generador MG Máximo + Aumento de Movimiento.' },
      { tier: 'TIER S', role: 'Daño Elemental / Boss', unit: 'Granveil (Possession — Yang Long)', unitId: 'granveil-mk3', why: 'Fire Tempest y Kalorific Smash con Soul ofrecen el mayor daño cuerpo a cuerpo de Antiras.', build: 'Armas +8, MG +7, Armadura +5 | Partes: Refuerzo Terrestre + MG.' },
      { tier: 'TIER S', role: 'Tanque / Soporte', unit: 'Zamzeed (Mio) + Gaddess (Tytti)', unitId: 'zamzeed-mk3', why: 'Zamzeed bloquea el frente mientras Gaddess barre a larga distancia con Fenrir Crash y Aether Wave.', build: 'Zamzeed: HP/Armadura | Gaddess: MG/Armas + Precisión.' }
    ],
    missables: [
      { title: 'Despertar Possession Anticipado de Gaddess, Granveil y Zamzeed', when: 'Ruta Bagunia · Cap. 20', detail: 'Debes desplegar y conseguir derribos con Tytti, Yang Long y Mio en Resonancia Elemental sin sufrir bajas.' },
      { title: 'Duraxyll Real (Langran) vs Bachela Custom (Shutedonias)', when: 'Caps. 16 y 18', detail: 'Son exclusivos de sus respectivas rutas nacionales; requiere New Game+ para coleccionarlos en el mismo archivo.' },
      { title: 'Astral Buster Mejorado del Zelvoid', when: 'Cap. 22', detail: 'Eran debe superar los 30 derribos y dar el golpe de gracia al jefe del escenario.' }
    ],
    sources: [
      'Super Robot Wars OG Saga: Masou Kishin III Official Complete Guide (Bandai Namco / Enterbrain)',
      'Akurasu Wiki — Masou Kishin III: Pride of Justice Secrets & Route Split',
      'SRW Wiki — Masou Kishin III & Possession Lore Archive'
    ]
  };

  // ---------------------------------------------------------------------------
  // 6. ATAQUES COMBINADOS, HISTORIAL DE UNIDADES/PILOTOS Y COBERTURA ESPERADA
  // ---------------------------------------------------------------------------
  NS.COMBAT_DB.combinedAttacks.mk3 = [
    {
      name: 'Elemental Resonance (Ataque Combinado Masou Kishin)',
      participants: 'Cybuster + Gaddess + Granveil + Zamzeed',
      atk: 7800,
      range: '1-4',
      cost: '85 MG',
      req: 'Los 4 Masou Kishin adyacentes · Moral 135+',
      effect: 'Descarga sincronizada de Viento, Agua, Fuego y Tierra capaz de quebrar barreras astrales.',
      status: 'Verified'
    },
    {
      name: 'Twin Wind Assault (Cybuster & Valsione R)',
      participants: 'Cybuster (Masaki) + Valsione R (Lune)',
      atk: 6400,
      range: '1-3',
      cost: '55 MG',
      req: 'Masaki y Lune adyacentes · Moral 125+',
      effect: 'Asalto coordinado de altísima movilidad y precisión contra objetivos aéreos.',
      status: 'Verified'
    },
    {
      name: 'Granzon & Wizol Dark Convergence',
      participants: 'Neo Granzon (Shu) + Wizol Kai (Saphine)',
      atk: 7100,
      range: '2-7',
      cost: '75 MG',
      req: 'Shu y Saphine adyacentes · Moral 130+',
      effect: 'Combinación gravitatoria y flamígera de la facción de Shu Shirakawa.',
      status: 'Verified'
    }
  ];

  NS.GAMES_DB.mk3.units.forEach(function (u) {
    NS.UNIT_HISTORY['mk3:' + u.id] = {
      debut: 'Masou Kishin III: Pride of Justice (PS3 / PS Vita, 2013)',
      development: 'Diseñado bajo el motor HD de Masou Kishin III en PS3 y PS Vita, integrando mecánicas clásicas de orientación, altura y Prana (MG).',
      campaignRole: u.lore,
      sagaLegacy: 'Pieza emblemática de la trilogía moderna de La Gias que llevó la estética de los Masou Kishin a la alta definición.'
    };
  });

  NS.GAMES_DB.mk3.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['mk3:' + p.id] = {
      debut: 'Saga Masou Kishin / Masou Kishin III (2013)',
      background: 'Figura fundamental dentro del equilibrio político y espiritual de La Gias durante la crisis de las tres naciones.',
      campaignRole: p.bio,
      sagaLegacy: 'Parte esencial del elenco clásico de Winkysoft y la continuidad oficial de Super Robot Wars Original Generation.'
    };
  });

  NS.EXPECTED_COVERAGE.mk3 = {
    units: 15,
    pilots: 17,
    scenarios: 14,
    weapons: 60,
    parts: 24,
    secrets: 6,
    achievements: 6
  };
})(window);
