/* =============================================================================
 * SRW WoD — BASE DE DATOS MAESTRA: 2nd SUPER ROBOT WARS OG (PS3, 2012)
 * Game ID: '2og' · Saga OG · Era HD (第2次スーパーロボット大戦OG)
 * Incluye: 18 Unidades icónicas, 18 Pilotos (Playable / Enemy / NPC),
 * 4 Arcos narrativos (18 Escenarios + SR Points), 7 Secretos Akurasu-grade
 * por ruta, Recomendaciones tácticas de Unidades y Pilotos, Lore completo,
 * Guía Maestra GameFAQs-grade (Maximum Break HD, Twin Ability, Ability Slots),
 * Ataques Combinados, Historial de Unidades/Pilotos y Cobertura esperada.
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
  // 1. REGISTRO PRINCIPAL: 2nd SUPER ROBOT WARS OG (PS3, 2012)
  // ---------------------------------------------------------------------------
  NS.GAMES_DB['2og'] = {
    id: '2og',
    shortCode: '2nd OG',
    title: '2nd Super Robot Wars OG',
    jpTitle: '第2次スーパーロボット大戦OG',
    platform: 'PlayStation 3 (PS3)',
    year: 2012,
    developer: 'B.B. Studio',
    publisher: 'Namco Bandai Games',
    era: 'Saga OG · Era HD',
    accent: 'sky',
    maxUpgradeBars: 10,
    hasSpecialMode: true,
    raGameId: 0,
    features: {
      wGauge: true,
      parts: true,
      pp: true,
      bm: true,
      combos: true,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: 'GUERRA DEL SELLO EN ALTA DEFINICIÓN · LA GIAS, RUINA, GUEST, BARAL Y EL RENACER DEL EXEXBEIN — PS3 (2012)',
    heroDesc: 'El salto monumental de la saga Original Generation a PlayStation 3 y gráficos HD en 2D/3D combinados. Integra los arcos canónicos de Masou Kishin (La Gias), Super Robot Wars D (Joshua, Rim y Ruina), Super Robot Wars MX (Hugo, Aqua y AI1), 3rd SRW Alpha (Touma y DaiRaiOh) y Real Robot Regiment, introduciendo el sistema Ability Slot de 3 ranuras, Twin Battle System refinado y Maximum Break en HD.',
    featuredUnitIds: ['exexbein-2og', 'fortegigas-2og', 'cerberus-2og', 'cybuster-2og'],
    featuredPilotIds: ['ing-2og', 'joshua-2og', 'hugo-2og', 'masaki-2og'],

    // =========================================================================
    // UNIDADES / MECHAS (18 UNIDADES ICÓNICAS CON STATS, TERRENO Y ARMAMENTO)
    // =========================================================================
    units: [
      {
        id: 'exexbein-2og',
        name: 'ExExbein',
        code: 'PTX-EXH',
        jp: 'エグゼクスバイン',
        romaji: 'Eguzekusubain',
        aliases: ['Ashe', 'Exbein', 'EXH-01', 'Black Hole Trooper'],
        type: 'Personal Trooper Especial (T-Link / Tronium)',
        faction: 'Federación Terrestre / Hagane',
        pilotId: 'ing-2og',
        height: '20.8m',
        weight: '61.5t',
        stats: { hp: 5600, en: 220, move: 8, mob: 145, armor: 1550, size: 'M', wSpace: 100, cost: 6800 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['T-Link Field (Barrera 1500)', 'T-Link Ripper / Slider', 'Evolución directa del Ashe y Exbein', 'Black Hole Buster Cannon'],
        weapons: [
          { name: 'Beam Saber', tags: ['M', 'P'], atk: 3300, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'T-Link Slider', tags: ['R', 'P'], atk: 4100, range: '1-5', hit: '+40', crit: '+25', cost: '20 EN', will: '105' },
          { name: 'Strike Shield', tags: ['R', 'P', 'B'], atk: 4600, range: '1-6', hit: '+35', crit: '+25', cost: '30 EN', will: '115' },
          { name: 'Graviton Rifle', tags: ['R', 'B'], atk: 5100, range: '2-7', hit: '+30', crit: '+20', cost: '40 EN', will: '120' },
          { name: 'Black Hole Buster Cannon', tags: ['R', 'B'], atk: 6400, range: '2-8', hit: '+30', crit: '+30', cost: '75 EN', will: '130' }
        ],
        lore: 'Evolución definitiva del misterioso Ashe (un Huckebein Mk-III reconstruido tras el ataque de los Gaia Sabers) fusionado con la tecnología del Exbein y el reactor de agujero negro estabilizado. En manos de Ing Egret desata el T-Link Slider y el colosal Black Hole Buster Cannon.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible', 'srw_wiki'],
        auditNote: 'Hereda automáticamente todas las mejoras invertidas en el Ashe desde el inicio de la campaña.'
      },
      {
        id: 'fortegigas-2og',
        name: 'Forte Gigas (Aile Chevalier)',
        code: 'FG-01 / AC-01',
        jp: 'フォルテギガス (エール・シュヴァリアー)',
        romaji: 'Forute Gigasu',
        aliases: ['Aile Chevalier', 'Blanche Neige', 'Geant Chevalier', 'SRW D Original'],
        type: 'Super Real Robot Combinado (2 Pilotos)',
        faction: 'Federación Terrestre / Proyecto Geant',
        pilotId: 'joshua-2og',
        height: '25.8m',
        weight: '89.4t',
        stats: { hp: 7200, en: 240, move: 7, mob: 132, armor: 1850, size: 'L', wSpace: 0, cost: 8200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Resonancia Sympatia (2 Pilotos: Joshua + Rim)', 'Barrier Field (1500)', 'Separación Aile Chevalier / Blanche Neige', 'Procedente de SRW D (GBA, 2003)'],
        weapons: [
          { name: 'Geant Plasma Sword', tags: ['M', 'P'], atk: 3800, range: '1', hit: '+40', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Burst Railgun / Geant Launcher', tags: ['R', 'P'], atk: 4400, range: '1-6', hit: '+35', crit: '+20', cost: '25 EN', will: '110' },
          { name: 'Riot Buster', tags: ['R', 'B'], atk: 5400, range: '2-7', hit: '+30', crit: '+25', cost: '45 EN', will: '120' },
          { name: 'Final Break', tags: ['M', 'P', 'B'], atk: 6500, range: '1-3', hit: '+35', crit: '+35', cost: '75 EN', will: '130' }
        ],
        lore: 'Forma combinada definitiva del Aile Chevalier de Joshua Radcliff y el módulo Blanche Neige/Geant de Rimiana Radcliff. Creado por el Dr. Clifford Radcliff para enfrentar a los Ruina, une doble reserva de Spirit Commands, barrera defensiva y los devastadores Riot Buster y Final Break.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible', 'srw_wiki'],
        auditNote: 'Joshua inicia en el ágil Aile Chevalier; tras rescatar a Rim y completar el arco de Ruina se desbloquea el Forte Gigas.'
      },
      {
        id: 'cerberus-2og',
        name: 'Cerberus Ignite / Garmraid Blaze',
        code: 'TE-01 / TE-02',
        jp: 'サーベラス・イグナイト / ガルムレイド・ブレイズ',
        romaji: 'Saaberasu Igunaito / Garumureido Bureizu',
        aliases: ['Cerberus', 'Garmraid', 'Terminus Energy Unit', 'SRW MX Original'],
        type: 'Máquina Terminus Energy (2 Pilotos)',
        faction: 'Cry Wolves / Tsentr Project',
        pilotId: 'hugo-2og',
        height: '21.6m',
        weight: '68.2t',
        stats: { hp: 6400, en: 230, move: 8, mob: 138, armor: 1680, size: 'M', wSpace: 0, cost: 7400 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['TE Absorber (Barrera 1500 + Absorbe EN)', 'Doble Piloto (Hugo + Aqua)', 'Cambio de Modo S/G (Ignite / Blaze)', 'Procedente de SRW MX (PS2, 2004)'],
        weapons: [
          { name: 'Ignite Pike / Fang Knuckle', tags: ['M', 'P'], atk: 3700, range: '1', hit: '+40', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Radiant Ripper / Machine Cannon', tags: ['R', 'P'], atk: 4300, range: '1-5', hit: '+35', crit: '+20', cost: '20 EN', will: '105' },
          { name: 'Cerberus Raid / Bloody Ray', tags: ['R', 'P', 'B'], atk: 5300, range: '1-6', hit: '+30', crit: '+25', cost: '45 EN', will: '120' },
          { name: 'Terminus Cannon (Ignite) / Burning Breaker (Blaze)', tags: ['R', 'B'], atk: 6400, range: '2-7', hit: '+30', crit: '+30', cost: '70 EN', will: '130' }
        ],
        lore: 'Culminación del Proyecto Tsentr equipada con el TE Engine y pilotada por el dúo Hugo Medio y Aqua Centrum. El jugador elige la rama Real Robot de largo alcance (Cerberus Ignite con Terminus Cannon) o la rama Super Robot cuerpo a cuerpo (Garmraid Blaze con Burning Breaker).',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible', 'srw_wiki'],
        auditNote: 'Ambas ramas conservan el TE Absorber, vital para resistir jefes con ataques de energía y sostener Maximum Break.'
      },
      {
        id: 'galilnagant-2og',
        name: 'Galilnagant',
        code: 'AGX-15',
        jp: 'ガリナガント',
        romaji: 'Garinaganto',
        aliases: ['Rival de Ing', 'Axion Unit', 'Amara Custom'],
        type: 'Personal Trooper Especial (Balmar / Gaia Sabers)',
        faction: 'Gaia Sabers / Imperio Balmar (Facción Amara)',
        pilotId: 'amara-2og',
        height: '21.4m',
        weight: '64.8t',
        stats: { hp: 38500, en: 320, move: 8, mob: 152, armor: 2150, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['EN Regen (M)', 'Distortion Field / Barrier', 'Gun Slave Drones', 'Unidad Rival de Jefe (No jugable)'],
        weapons: [
          { name: 'Buster Blade', tags: ['M', 'P'], atk: 4300, range: '1', hit: '+45', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Gun Slave', tags: ['R', 'P'], atk: 4900, range: '1-6', hit: '+40', crit: '+25', cost: '25 EN', will: '110' },
          { name: 'Axion Buster', tags: ['R', 'B'], atk: 5800, range: '2-7', hit: '+35', crit: '+25', cost: '45 EN', will: '120' },
          { name: 'Buster Axion', tags: ['R', 'B'], atk: 6800, range: '2-8', hit: '+30', crit: '+35', cost: '75 EN', will: '130' }
        ],
        lore: 'Máquina de élite negra y carmesí pilotada por Amara, heredera directa del linaje tecnológico del R-GUN Rivale y los sistemas Gun Slave. Su rivalidad con Ing Egret y el Ashe/ExExbein protagoniza varios de los duelos más tensos de la Guerra del Sello.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible'],
        auditNote: 'Sus stats reflejan su rol como jefe recurrente de alto rango; exige Strike/Focus para superarle la evasión.'
      },
      {
        id: 'dairaioh-2og',
        name: 'DaiRaiOh (Jinrai)',
        code: 'DGG-XAM3C',
        jp: '大雷鳳 (雷鳳)',
        romaji: 'DaiRaiOu',
        aliases: ['RaiOh', 'Jinrai', 'Dynamic General Guardian Unit 3', '3rd Alpha Original'],
        type: 'Dynamic General Guardian (Super Robot)',
        faction: 'Federación Terrestre / Proyecto DGG',
        pilotId: 'touma-2og',
        height: '52.4m',
        weight: '245.0t',
        stats: { hp: 8200, en: 240, move: 7, mob: 112, armor: 2200, size: 'LL', wSpace: 0, cost: 8500 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['LIOH System (Potenciación Marcial)', 'EN Regen (S)', 'Evolución del RaiOh / Rival del Jinrai', 'Procedente de 3rd SRW Alpha (PS2, 2005)'],
        weapons: [
          { name: 'Plasma Converter Kick', tags: ['M', 'P'], atk: 3900, range: '1', hit: '+35', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Lightning Knuckle / Counter', tags: ['M', 'P'], atk: 4600, range: '1-3', hit: '+35', crit: '+25', cost: '25 EN', will: '110' },
          { name: 'Raijin-Sen', tags: ['M', 'P', 'B'], atk: 5600, range: '1-2', hit: '+30', crit: '+35', cost: '45 EN', will: '125' },
          { name: 'Jinrai Raijin-Ken (Shinrai)', tags: ['M', 'P', 'B'], atk: 6800, range: '1', hit: '+30', crit: '+40', cost: '80 EN', will: '135' }
        ],
        lore: 'Tercera unidad de la serie Dynamic General Guardian (hermano de Dygenguar y Aussenseiter), diseñada por la Dra. Minaki Toumine con el sistema de aprendizaje LIOH. Tras superar al prototipo autónomo Jinrai, Touma Kanou despierta al DaiRaiOh y ejecuta la técnica definitiva Jinrai Raijin-Ken.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible', 'srw_wiki'],
        auditNote: 'Uno de los mayores daños melee individuales del juego; escala de forma absurda con In-Fight y Valor.'
      },
      {
        id: 'cybuster-2og',
        name: 'Cybuster',
        code: 'AGX-05',
        jp: 'サイバスター',
        romaji: 'Saibasutaa',
        aliases: ['Cybaster', 'Señor Elemental del Viento', 'Cybird'],
        type: 'Masou Kishin (Señor Elemental)',
        faction: 'Reino de Langran / La Gias',
        pilotId: 'masaki-2og',
        height: '28.48m',
        weight: '38.4t',
        stats: { hp: 5500, en: 220, move: 9, mob: 148, armor: 1500, size: 'M', wSpace: 0, cost: 6400 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (Cybird)', 'Prana Converter (EN Regen)', 'Cyflash MAP (No daña aliados)', 'Arco Completo de La Gias en HD'],
        weapons: [
          { name: 'Caloric Missile', tags: ['R', 'P'], atk: 3100, range: '1-4', hit: '+45', crit: '+15', cost: '12 Bal', will: '-' },
          { name: 'Discutter (Ranbu no Tachi)', tags: ['M', 'P'], atk: 4200, range: '1', hit: '+45', crit: '+35', cost: '15 EN', will: '105' },
          { name: 'High Familiar', tags: ['R'], atk: 4500, range: '2-6', hit: '+40', crit: '+25', cost: '25 EN', will: '110' },
          { name: 'Cyflash', tags: ['R', 'MAP'], atk: 4100, range: '1-5', hit: '+35', crit: '+15', cost: '50 EN', will: '120' },
          { name: 'Akashic Buster / Cosmo Nova', tags: ['M', 'P', 'B'], atk: 6300, range: '1-3', hit: '+35', crit: '+35', cost: '75 EN', will: '130' }
        ],
        lore: 'Señor Elemental del Viento forjado en La Gias. En 2nd OG protagoniza el prólogo subterráneo completo en HD junto al resto de los Masou Kishin antes de ascender a la superficie para la Guerra del Sello. Cyflash sigue siendo el rey indiscutible del farmeo seguro.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible', 'ogs_perfect_file'],
        auditNote: 'En 2nd OG desbloquea animaciones HD renovadas de Discutter Ranbu no Tachi y Cosmo Nova.'
      },
      {
        id: 'granveil-2og',
        name: 'Granveil',
        code: 'MK-FIRE',
        jp: 'グランヴェール',
        romaji: 'Guranveeru',
        aliases: ['Señor Elemental del Fuego', 'Masou Kishin de Fuego'],
        type: 'Masou Kishin (Señor Elemental)',
        faction: 'Reino de Langran / La Gias',
        pilotId: 'masaki-2og',
        height: '26.7m',
        weight: '42.1t',
        stats: { hp: 5700, en: 215, move: 7, mob: 130, armor: 1620, size: 'M', wSpace: 0, cost: 5800 },
        terrain: { air: 'A', gnd: 'S', wtr: 'C', spc: 'A' },
        specials: ['Prana Converter', 'Calor Elemental (Fuego)', 'Espíritu Granva (Yang Long)'],
        weapons: [
          { name: 'Flame Sword', tags: ['M', 'P'], atk: 3700, range: '1', hit: '+40', crit: '+30', cost: '0', will: '-' },
          { name: 'Mega Flare', tags: ['R', 'P'], atk: 4400, range: '1-5', hit: '+35', crit: '+20', cost: '25 EN', will: '110' },
          { name: 'Kalori Smash', tags: ['M', 'P', 'B'], atk: 5400, range: '1-2', hit: '+30', crit: '+30', cost: '45 EN', will: '120' },
          { name: 'Hi-Familiar (Fuego) / Final Nova', tags: ['R', 'B'], atk: 5900, range: '2-6', hit: '+30', crit: '+25', cost: '65 EN', will: '130' }
        ],
        lore: 'Señor Elemental del Fuego pilotado por Huang Yang Long en La Gias. Especializado en ofensiva ardiente a corta y media distancia, acompaña a Masaki junto a Gaddess y Zamzeed durante la crisis de La Gias y el ascenso a la superficie.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible'],
        auditNote: 'Debut HD completo de los cuatro Señores Elementales en un título numerado de la rama OG.'
      },
      {
        id: 'gaddess-2og',
        name: 'Gaddess & Zamzeed',
        code: 'MK-WTR/GND',
        jp: 'ガッデス & ザムジード',
        romaji: 'Gaddesu & Zamujiido',
        aliases: ['Señores Elementales de Agua y Tierra', 'Tytti & Mio'],
        type: 'Masou Kishin (Señores Elementales)',
        faction: 'Reino de Langran / La Gias',
        pilotId: 'masaki-2og',
        height: '29.2m',
        weight: '45.8t',
        stats: { hp: 6200, en: 225, move: 7, mob: 126, armor: 1780, size: 'M', wSpace: 0, cost: 5800 },
        terrain: { air: 'A', gnd: 'S', wtr: 'S', spc: 'A' },
        specials: ['Prana Converter', 'Gaddess: Fenrir Crash (Agua / Tytti)', 'Zamzeed: Chou Shindou Ken (Tierra / Mio)'],
        weapons: [
          { name: 'Trident / Hyper Vibration Fist', tags: ['M', 'P'], atk: 3600, range: '1', hit: '+40', crit: '+25', cost: '0', will: '-' },
          { name: 'Hydro Pressure / Resonance Quake', tags: ['R', 'P'], atk: 4300, range: '1-6', hit: '+35', crit: '+20', cost: '25 EN', will: '110' },
          { name: 'Fenrir Crash (Gaddess)', tags: ['R', 'B'], atk: 5700, range: '2-7', hit: '+35', crit: '+25', cost: '55 EN', will: '125' },
          { name: 'Chou Shindou Ken (Zamzeed)', tags: ['M', 'P', 'B'], atk: 5900, range: '1', hit: '+30', crit: '+35', cost: '60 EN', will: '125' }
        ],
        lore: 'Gaddess (Señor Elemental del Agua de Tytti Noorbuck) y Zamzeed (Señor Elemental de la Tierra de Mio Sasuga) completan el cuarteto sagrado de La Gias junto a Cybuster y Granveil, ofreciendo alcance glacial y resistencia sísmica.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible'],
        auditNote: 'En la ruta de La Gias son vitales para sostener los mapas tempranos antes de reunirse con el Hagane y el Hiryu Custom.'
      },
      {
        id: 'alteisen-riese-2og',
        name: 'Alteisen Riese',
        code: 'PTX-003C-SP1',
        jp: 'アルトアイゼン・リーゼ',
        romaji: 'Arutoaizen Riize',
        aliases: ['Old Iron Giant', 'Riese'],
        type: 'Personal Trooper de Asalto Pesado',
        faction: 'ATX Team / Federación Terrestre',
        pilotId: 'kyosuke-2og',
        height: '24.6m',
        weight: '115.2t',
        stats: { hp: 6600, en: 170, move: 7, mob: 108, armor: 2050, size: 'M', wSpace: 100, cost: 6400 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Heavy Armor Frame', 'Revolving Bunker Crítico', 'Rampage Ghost Partner', 'Twin Frontline Bruiser'],
        weapons: [
          { name: '5-Barrel Machine Cannon', tags: ['R', 'P'], atk: 3000, range: '1-4', hit: '+40', crit: '+15', cost: '12 Bal', will: '-' },
          { name: 'Plasma Horn', tags: ['M', 'P'], atk: 3800, range: '1', hit: '+35', crit: '+30', cost: '15 EN', will: '-' },
          { name: 'Avalanche Claymore', tags: ['M', 'P'], atk: 4700, range: '1-3', hit: '+35', crit: '+25', cost: '4 Bal', will: '110' },
          { name: 'Revolving Bunker', tags: ['M', 'P', 'B'], atk: 5500, range: '1', hit: '+30', crit: '+45', cost: '6 Bal', will: '115' },
          { name: 'Rampage Ghost', tags: ['M', 'P', 'COMB', 'B'], atk: 6800, range: '1-2', hit: '+30', crit: '+40', cost: '60 EN', will: '130' }
        ],
        lore: 'Versión reconstruida y sobredimensionada del Alteisen por Marion Radom. En 2nd OG lidera al ATX Team en primera línea, brillando en el sistema Twin y como punta de lanza del Maximum Break junto al Rein Weissritter.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible', 'ogs_perfect_file'],
        auditNote: 'El Revolving Bunker + Counter de Kyosuke sigue siendo una de las combinaciones más rentables del juego.'
      },
      {
        id: 'rein-weissritter-2og',
        name: 'Rein Weissritter',
        code: 'PTX-007-03UN',
        jp: 'ライン・ヴァイスリッター',
        romaji: 'Rain Vaisurittaa',
        aliases: ['Pure White Knight', 'Rein Weiss'],
        type: 'Personal Trooper Especial (Einst Fusion)',
        faction: 'ATX Team / Federación Terrestre',
        pilotId: 'excellen-2og',
        height: '22.4m',
        weight: '66.1t',
        stats: { hp: 5200, en: 200, move: 8, mob: 146, armor: 1400, size: 'M', wSpace: 100, cost: 6200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['HP Regen (S)', 'Flight (Alas Einst)', 'Rampage Ghost Partner', 'Twin Long-Range Support'],
        weapons: [
          { name: '3-Barrel Beam Cannon', tags: ['R', 'P'], atk: 3200, range: '1-4', hit: '+40', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Howling Launcher B', tags: ['R', 'P'], atk: 4200, range: '1-6', hit: '+35', crit: '+20', cost: '8 Bal', will: '105' },
          { name: 'Howling Launcher E', tags: ['R', 'B'], atk: 4900, range: '2-8', hit: '+30', crit: '+25', cost: '30 EN', will: '115' },
          { name: 'Howling Launcher X', tags: ['R', 'B'], atk: 5400, range: '2-8', hit: '+30', crit: '+30', cost: '45 EN', will: '125' },
          { name: 'Rampage Ghost', tags: ['M', 'P', 'COMB', 'B'], atk: 6800, range: '1-2', hit: '+30', crit: '+40', cost: '60 EN', will: '130' }
        ],
        lore: 'Contraparte inseparable del Alteisen Riese, dotada de regeneración de casco y el versátil Howling Launcher de tres modos. Ideal como compañera de Twin para Kyosuke o francotiradora evasiva de apoyo.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible', 'ogs_perfect_file'],
        auditNote: 'Su HP Regen (S) y alcance 2-8 la hacen excelente para activar Support Attack en cadena.'
      },
      {
        id: 'srx-2og',
        name: 'SRX',
        code: 'SRX-00',
        jp: 'SRX (スーパーロボットXタイプ)',
        romaji: 'Super Robot X-Type',
        aliases: ['Variable Formation', 'Super Robot X'],
        type: 'Super Robot Combinado (3 Pilotos)',
        faction: 'SRX Team / Federación Terrestre',
        pilotId: 'ryusei-2og',
        height: '51.2m',
        weight: '388.8t',
        stats: { hp: 8600, en: 280, move: 7, mob: 102, armor: 2250, size: 'LL', wSpace: 0, cost: 12000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Telekinesis Field (Barrera 1500)', 'Tronium Engine', '3 Reservas de SP (Ryusei / Rai / Aya)', 'HTB Cannon con R-GUN Powered'],
        weapons: [
          { name: 'Z.O. Sword', tags: ['M', 'P', 'B'], atk: 4700, range: '1', hit: '+35', crit: '+30', cost: '20 EN', will: '110' },
          { name: 'Hi-Finger Launcher', tags: ['R', 'P'], atk: 4300, range: '1-5', hit: '+30', crit: '+15', cost: '25 EN', will: '105' },
          { name: 'Dominion Ball', tags: ['R', 'B'], atk: 5300, range: '2-6', hit: '+25', crit: '+20', cost: '45 EN', will: '120' },
          { name: 'Tenjou Tenge Nendou Hasaiken', tags: ['M', 'P', 'B'], atk: 6300, range: '1', hit: '+30', crit: '+35', cost: '65 EN', will: '130' },
          { name: 'Hyper Tronium Buster Cannon', tags: ['R', 'COMB', 'B'], atk: 7600, range: '2-8', hit: '+25', crit: '+25', cost: '100 EN', will: '140' }
        ],
        lore: 'El arma estratégica definitiva del Proyecto SRX, combinada a partir de R-1, R-2 Powered y R-3 Powered. En 2nd OG mantiene sus tres reservas de Spirit Commands y brilla con el HTB Cannon en alta definición.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible', 'ogs_perfect_file'],
        auditNote: 'El daño de HTB Cannon escala en Maximum Break al combinarse con R-GUN Powered en pareja adyacente.'
      },
      {
        id: 'r-gun-powered-2og',
        name: 'R-GUN Powered',
        code: 'RW-1P',
        jp: 'R-GUNパワード',
        romaji: 'R-GUN Pawaado',
        aliases: ['ARGAN', 'Metal Genocider'],
        type: 'Personal Trooper Especial (Soporte SRX)',
        faction: 'SRX Team / Federación Terrestre',
        pilotId: 'ryusei-2og',
        height: '19.5m',
        weight: '62.3t',
        stats: { hp: 5000, en: 220, move: 7, mob: 136, armor: 1450, size: 'M', wSpace: 100, cost: 5800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Metal Genocider Mode', 'HTB Cannon Partner (con SRX)', 'Alta Precisión Espacial'],
        weapons: [
          { name: 'Beam Katarsword', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+45', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Twin Magna Rifle', tags: ['R', 'P'], atk: 3900, range: '1-5', hit: '+35', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'Hi-Twin Launcher', tags: ['R', 'B'], atk: 5100, range: '2-7', hit: '+30', crit: '+20', cost: '40 EN', will: '115' },
          { name: 'HTB Cannon (Partner)', tags: ['R', 'COMB', 'B'], atk: 7600, range: '2-8', hit: '+25', crit: '+25', cost: '80 EN', will: '140' }
        ],
        lore: 'Cuarta máquina del Proyecto SRX, operada habitualmente por Mai Kobayashi o Viletta Vadim para acompañar al SRX y transformarse en el cañón Hyper Tronium Buster en los momentos decisivos.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible'],
        auditNote: 'Imprescindible desplegarla junto al SRX para desbloquear el HTB Cannon contra Perfectio y Baral.'
      },
      {
        id: 'dygenguar-2og',
        name: 'Dygenguar',
        code: 'DGG-XAM1',
        jp: 'ダイゼンガー',
        romaji: 'Daizengaa',
        aliases: ['Dynamic General Guardian Unit 1', 'Dygenguard'],
        type: 'Dynamic General Guardian (Super Robot)',
        faction: 'Federación Terrestre / Hagane',
        pilotId: 'sanger-2og',
        height: '55.4m',
        weight: '148.6t',
        stats: { hp: 8400, en: 230, move: 7, mob: 108, armor: 2200, size: 'LL', wSpace: 0, cost: 8600 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Sanshiki Zankantou', 'Tatsumaki Zankantou (con Aussenseiter)', 'Espada Corta-Mal (Jigen-ryu)'],
        weapons: [
          { name: 'Dynamic Knuckle', tags: ['M', 'P'], atk: 4100, range: '1-3', hit: '+35', crit: '+25', cost: '15 EN', will: '-' },
          { name: 'General Blaster', tags: ['R'], atk: 4600, range: '2-6', hit: '+30', crit: '+15', cost: '30 EN', will: '110' },
          { name: 'Sanshiki Zankantou (Unryu / Daisharin)', tags: ['M', 'P', 'B'], atk: 6000, range: '1', hit: '+30', crit: '+40', cost: '55 EN', will: '125' },
          { name: 'Tatsumaki Zankantou', tags: ['M', 'P', 'COMB', 'B'], atk: 7400, range: '1-2', hit: '+30', crit: '+40', cost: '80 EN', will: '135' }
        ],
        lore: 'Primera unidad de la serie DGG empuñada por Sanger Zonvolt. En 2nd OG despliega todo su esplendor en 1080p, siendo la pieza angular del ataque combinado Tatsumaki Zankantou y de las cadenas Maximum Break cuerpo a cuerpo.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible', 'ogs_perfect_file'],
        auditNote: 'Con Valor + In-Fight + Ability Slots de Melee, es uno de los mejores rematadores de jefes del juego.'
      },
      {
        id: 'aussenseiter-2og',
        name: 'Aussenseiter',
        code: 'DGG-XAM2',
        jp: 'アウセンザイター',
        romaji: 'Ausenzaitaa',
        aliases: ['Dynamic General Guardian Unit 2', 'Pferd Mode', 'Trombe'],
        type: 'Dynamic General Guardian (Alta Movilidad)',
        faction: 'Federación Terrestre / Hagane',
        pilotId: 'sanger-2og',
        height: '53.8m',
        weight: '136.4t',
        stats: { hp: 7200, en: 230, move: 8, mob: 136, armor: 1850, size: 'LL', wSpace: 0, cost: 8000 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Transform (Pferd Mode)', 'Tatsumaki Zankantou Partner', 'Tema Trombe! Override'],
        weapons: [
          { name: 'Lanze Kanone (W)', tags: ['R', 'P'], atk: 4000, range: '1-6', hit: '+40', crit: '+25', cost: '15 EN', will: '-' },
          { name: 'Schulter Platte', tags: ['R', 'P'], atk: 4500, range: '1-5', hit: '+35', crit: '+20', cost: '25 EN', will: '105' },
          { name: 'Sturm Angriff', tags: ['R', 'B'], atk: 5700, range: '2-8', hit: '+35', crit: '+30', cost: '50 EN', will: '125' },
          { name: 'Tatsumaki Zankantou', tags: ['M', 'P', 'COMB', 'B'], atk: 7400, range: '1-2', hit: '+30', crit: '+40', cost: '75 EN', will: '135' }
        ],
        lore: 'Segunda unidad DGG pilotada por Rätsel Feinschmecker (Elzam V. Branstein). Puede transformarse en corcel mecánico (Pferd Mode) para cargar a Dygenguar en el legendario Tatsumaki Zankantou.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible'],
        auditNote: 'El emparejamiento Twin de Dygenguar + Aussenseiter otorga un rendimiento táctico supremo.'
      },
      {
        id: 'ryukooh-2og',
        name: 'Ryukooh / Shin Ryukooh',
        code: 'CHOKIJIN-01',
        jp: '龍虎王 / 真・龍虎王',
        romaji: 'Ryuukoou / Shin Ryuukoou',
        aliases: ['Koryuoh', 'Super Machine Beast', 'Chokijin'],
        type: 'Chokijin (Super Robot Místico · 2 Pilotos)',
        faction: 'Federación Terrestre / Baral Legacy',
        pilotId: 'ryusei-2og',
        height: '46.5m',
        weight: 'Desconocido',
        stats: { hp: 8500, en: 270, move: 7, mob: 118, armor: 2250, size: 'LL', wSpace: 0, cost: 9000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['HP Regen (S) + EN Regen (S)', 'Cambio Ryukooh / Koryuoh', 'Despertar Shin Ryukooh (Arco Baral)', '2 Pilotos (Kusuha + Bullet)'],
        weapons: [
          { name: 'Dragon Fang / Magma Burst', tags: ['R', 'P'], atk: 4300, range: '1-5', hit: '+35', crit: '+20', cost: '20 EN', will: '-' },
          { name: 'Mountain Pressure', tags: ['R', 'B'], atk: 5100, range: '2-6', hit: '+30', crit: '+25', cost: '35 EN', will: '115' },
          { name: 'Ryuo Hazan Ken', tags: ['M', 'P', 'B'], atk: 6000, range: '1', hit: '+35', crit: '+35', cost: '55 EN', will: '125' },
          { name: 'Shin Ryuo Hazan Ken (Ryu-O Ranbu)', tags: ['M', 'P', 'B'], atk: 7200, range: '1-2', hit: '+35', crit: '+40', cost: '85 EN', will: '135' }
        ],
        lore: 'Chokijin ancestral pilotado por Kusuha Mizuha y Brooklyn Luckfield. Durante el arco de la Guerra del Sello contra Baral y Gan Eden, su vínculo se rompe temporalmente antes de renacer en su forma verdadera: Shin Ryukooh.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible'],
        auditNote: 'Shin Ryukooh debuta en HD como uno de los clímax narrativos y jugables de la recta final de 2nd OG.'
      },
      {
        id: 'g-compatible-kaiser-2og',
        name: 'G Compatible Kaiser',
        code: 'G-CK',
        jp: 'Gコンパチブルカイザー',
        romaji: 'G Konpachiburu Kaizaa',
        aliases: ['Compatible Kaiser', 'G Thunder Gate', 'Fighter Roar'],
        type: 'Super Robot Combinado (2 Pilotos)',
        faction: 'Federación Terrestre / Kota & Shouko',
        pilotId: 'touma-2og',
        height: '45.0m',
        weight: 'Desconocido',
        stats: { hp: 8200, en: 250, move: 7, mob: 112, armor: 2150, size: 'LL', wSpace: 0, cost: 8200 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['EN Regen (S)', '2 Pilotos (Kota Azuma + Shouko Azuma)', 'Over Kaiser Sword'],
        weapons: [
          { name: 'Spiral Knuckle', tags: ['M', 'P'], atk: 4000, range: '1-4', hit: '+35', crit: '+25', cost: '15 EN', will: '-' },
          { name: 'Kaiser Boomerang', tags: ['R', 'P'], atk: 4500, range: '1-6', hit: '+35', crit: '+20', cost: '25 EN', will: '110' },
          { name: 'Shoulder Cannon', tags: ['R', 'B'], atk: 5400, range: '2-7', hit: '+30', crit: '+25', cost: '45 EN', will: '120' },
          { name: 'Over Kaiser Sword', tags: ['M', 'P', 'B'], atk: 6700, range: '1', hit: '+35', crit: '+35', cost: '75 EN', will: '130' }
        ],
        lore: 'Fusión de Compatible Kaiser (Kota Azuma / Fighter Roar) con la nave G Thunder Gate (Shouko Azuma). Su doble reserva de SP, regeneración de energía y la colosal Over Kaiser Sword lo convierten en un Super Robot de élite.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible'],
        auditNote: 'Excelente sinergia con Touma (DaiRaiOh) y Sanger (Dygenguar) en formaciones Super Robot.'
      },
      {
        id: 'hyperion-2og',
        name: 'Hyperion',
        code: 'TD-H01',
        jp: 'ハイペリオン',
        romaji: 'Haiperion',
        aliases: ['Project TD', 'Altairion + Vegalion'],
        type: 'Armored Module Combinado (3 Pilotos)',
        faction: 'Project TD / Federación Terrestre',
        pilotId: 'ibis-2og',
        height: '28.5m',
        weight: '79.0t',
        stats: { hp: 6200, en: 245, move: 9, mob: 152, armor: 1620, size: 'M', wSpace: 0, cost: 7600 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['3 Pilotos (Ibis / Tsugumi / Sleigh)', 'Aceleración Supersónica (Move 9)', 'Maneuver GRaMXs'],
        weapons: [
          { name: 'Photon Cannon', tags: ['R', 'P'], atk: 3800, range: '1-6', hit: '+40', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'Sonic Driver', tags: ['M', 'P'], atk: 4600, range: '1-3', hit: '+40', crit: '+30', cost: '30 EN', will: '110' },
          { name: 'Asteroid Cracker', tags: ['R', 'B'], atk: 5400, range: '2-7', hit: '+35', crit: '+25', cost: '45 EN', will: '120' },
          { name: 'Maneuver GRaMXs', tags: ['M', 'P', 'B'], atk: 6700, range: '1-4', hit: '+35', crit: '+35', cost: '75 EN', will: '130' }
        ],
        lore: 'Cúspide del Proyecto TD diseñado por el Dr. Filio Presty: la combinación del Altairion de Ibis Douglas y el Vegalion de Sleigh Presty. Posee tres reservas de Spirit Commands y una velocidad casi intocable en el espacio.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible'],
        auditNote: 'Con 3 pilotos (incluyendo Spirits de soporte y daño), Hyperion es una de las unidades más versátiles de 2nd OG.'
      },
      {
        id: 'perfectio-2og',
        name: 'Fabularis / Perfectio',
        code: 'RUINA-00',
        jp: 'ファービュラリス / ペルフェクティオ',
        romaji: 'Faabyurarisu / Perufekutio',
        aliases: ['Emperador de Ruina', 'Melior Esse Master', 'Jefe Final SRW D'],
        type: 'Entidad Dimensional Ruina (Jefe Final)',
        faction: 'Ruina (Fábula de la Desesperación)',
        pilotId: 'perfectio-pilot-2og',
        height: '120.0m',
        weight: 'Desconocido',
        stats: { hp: 280000, en: 999, move: 6, mob: 135, armor: 3200, size: '2L', wSpace: 0, cost: 0 },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        specials: ['HP Regen (M) + EN Regen (L)', 'Barrera Despair Field (2500)', '2 Acciones por Turno', 'Jefe de Ruina (SRW D)'],
        weapons: [
          { name: 'Nihilistic Ray', tags: ['R', 'P'], atk: 5400, range: '1-7', hit: '+40', crit: '+25', cost: '20 EN', will: '-' },
          { name: 'Despair Wave (MAP)', tags: ['R', 'MAP'], atk: 5600, range: '1-6', hit: '+35', crit: '+20', cost: '50 EN', will: '115' },
          { name: 'Melior Esse Execution', tags: ['M', 'P', 'B'], atk: 6800, range: '1-5', hit: '+35', crit: '+30', cost: '60 EN', will: '125' },
          { name: 'Perfectio Ruin (Fábula Final)', tags: ['R', 'B'], atk: 7900, range: '1-9', hit: '+40', crit: '+35', cost: '90 EN', will: '135' }
        ],
        lore: 'Encarnación absoluta de la desesperación que gobierna la dimensión Fabularis y a los generales Melior Esse (Contagio, Ventus, Umbra, Ignis y Glacies). Su aparición desde la Antártida amenaza con borrar toda esperanza del universo OG.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible', 'srw_wiki'],
        auditNote: 'Exige romper su barrera de 2500 con Maximum Break, Armor Breaker y ataques con etiqueta Barrier Piercing.'
      },
      {
        id: 'ai1-gaioh-2og',
        name: 'AI1 & Adamatron (Jefes Guerra del Sello)',
        code: 'AI1 / BARAL-00',
        jp: 'AI1 / アダマトロン (ガイオウ・バラルの園)',
        romaji: 'AI1 / Adamatoron',
        aliases: ['AI1 (SRW MX)', 'Adamatron', 'Baral Core', 'Gan Eden / Gaioh'],
        type: 'Jefes Supremos (Tsentr / Baral)',
        faction: 'Proyecto AI1 (Eldy Mitte) / Baral',
        pilotId: 'gaioh-pilot-2og',
        height: '88.0m',
        weight: 'Desconocido',
        stats: { hp: 240000, en: 999, move: 7, mob: 140, armor: 3000, size: '2L', wSpace: 0, cost: 0 },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        specials: ['AI1: TE Absorber Supremo (SRW MX)', 'Adamatron: Barrera Absoluta Baral', 'Regeneración masiva HP/EN', 'Clímax de la Guerra del Sello'],
        weapons: [
          { name: 'AI1 Terminus Buster', tags: ['R', 'P'], atk: 5500, range: '1-7', hit: '+40', crit: '+25', cost: '25 EN', will: '-' },
          { name: 'Baral Judgment (MAP)', tags: ['R', 'MAP'], atk: 5800, range: '1-6', hit: '+35', crit: '+20', cost: '55 EN', will: '120' },
          { name: 'Seal War Overdrive', tags: ['M', 'P', 'B'], atk: 6900, range: '1-4', hit: '+35', crit: '+30', cost: '65 EN', will: '125' },
          { name: 'Genesis Collapse / Final Seal', tags: ['R', 'B'], atk: 7800, range: '1-8', hit: '+40', crit: '+35', cost: '95 EN', will: '135' }
        ],
        lore: 'Cúspide de las dos grandes amenazas tecnológicas y ancestrales de la Guerra del Sello: la unidad autónoma AI1 perfeccionada por Eldy Mitte (clímax del arco MX) y el coloso Adamatron de Baral / Gan Eden, núcleo del sello terrestre que desafía a toda la flota Hagane y Hiryu Custom.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible', 'srw_wiki'],
        auditNote: 'En el cierre del juego conviene reservar Soul/Valor y ataques combinados para liquidarlos en un solo turno.'
      }
    ],

    // =========================================================================
    // PILOTOS (18 PERSONAJES: 12 PLAYABLE · 4 ENEMY · 2 NPC)
    // =========================================================================
    pilots: [
      {
        id: 'ing-2og',
        role: 'playable',
        name: 'Ing Egret',
        jp: 'イング (エグレット)',
        romaji: 'Ingu Eguretto',
        age: 16,
        rank: 'Piloto Experimental (Ashe / ExExbein)',
        faction: 'Federación Terrestre / Hagane',
        mainUnitId: 'exexbein-2og',
        aceBonus: 'Al alcanzar 50 derribos: Precisión y Evasión +15% cuando Moral ≥ 130; +10% daño con armas T-Link.',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 168, rng: 184, hit: 204, evd: 212, def: 145, man: 176, sp: 140, refNote: 'Referencia Media 2nd OG (PS3)' },
        skills: ['Telekinesis (念動力 Nv.9)', 'Continuous Action (連続行動)', 'Prevail (底力)', 'Support Attack (援護攻撃)', 'Focus Mastery'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Alert', sp: 10, lv: 4 },
          { name: 'Accel', sp: 10, lv: 9 },
          { name: 'Strike', sp: 15, lv: 15 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'Protagonista central de 2nd OG. Misterioso joven sobreviviente de la serie de clones Egret con un potencial telequinético extraordinario. Escapa de los Gaia Sabers pilotando el dañado Ashe y forja su propia identidad hasta despertar al legendario ExExbein.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'joshua-2og',
        role: 'playable',
        name: 'Joshua Radcliff',
        jp: 'ジョシュア・ラドクリフ',
        romaji: 'Joshua Radokurifu',
        age: 19,
        rank: 'Piloto Independiente (Aile Chevalier / Forte Gigas)',
        faction: 'Federación Terrestre / Proyecto Geant',
        mainUnitId: 'fortegigas-2og',
        aceBonus: 'Al alcanzar 50 derribos: Daño +15% y Crítico +20% en contraataques y ataques combinados con Rim.',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 174, rng: 186, hit: 202, evd: 206, def: 152, man: 174, sp: 138, refNote: 'Referencia Media 2nd OG (PS3)' },
        skills: ['Prevail (底力 Nv.7)', 'Support Attack (援護攻撃)', 'Counter (カウンター)', 'Hit & Away', 'Attacker'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Focus', sp: 15, lv: 5 },
          { name: 'Strike', sp: 15, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 20 },
          { name: 'Valor', sp: 35, lv: 27 },
          { name: 'Soul', sp: 55, lv: 39 }
        ],
        bio: 'Protagonista original de Super Robot Wars D (GBA, 2003) integrado oficialmente al canon OG. Joven serio, caballeroso y directo que persigue a los Ruina para salvar a su hermana Rimiana y vengar la caída del laboratorio de su padre en la Antártida.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'rim-2og',
        role: 'playable',
        name: 'Rimiana "Rim" Radcliff',
        jp: 'クリアーナ・リムスカヤ (リム)',
        romaji: 'Kuriaana Rimusukaya (Rimu)',
        age: 18,
        rank: 'Co-Piloto Forte Gigas / Blanche Neige',
        faction: 'Federación Terrestre / Proyecto Geant',
        mainUnitId: 'fortegigas-2og',
        aceBonus: 'Al alcanzar 50 derribos: SP inicial +15 y coste de Spirits de apoyo (Trust/Bless/Attune) reducido.',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 150, rng: 178, hit: 198, evd: 204, def: 142, man: 170, sp: 148, refNote: 'Referencia Media 2nd OG (PS3)' },
        skills: ['Support Defend (援護防御)', 'SP Up', 'Prevail (底力)', 'Concentration (集中力)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Trust', sp: 20, lv: 6 },
          { name: 'Attune', sp: 20, lv: 13 },
          { name: 'Bless', sp: 35, lv: 22 },
          { name: 'Alert', sp: 10, lv: 28 },
          { name: 'Love', sp: 60, lv: 40 }
        ],
        bio: 'Hermana adoptiva de Joshua (también conocida como Cliana Rimskaya / Liana) procedente de SRW D. Su doble personalidad y su conexión con el sistema Sympatia son el eje emocional del arco de Ruina y el alma del Forte Gigas.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'hugo-2og',
        role: 'playable',
        name: 'Hugo Medio',
        jp: 'ヒューゴ・メディオ',
        romaji: 'Hyuugo Medio',
        age: 23,
        rank: 'Ex-Cry Wolves / Piloto Tsentr Project',
        faction: 'Tsentr Project / Federación Terrestre',
        mainUnitId: 'cerberus-2og',
        aceBonus: 'Al alcanzar 50 derribos: Daño +10% y Precisión +15% al luchar junto a Aqua en Cerberus Ignite o Garmraid Blaze.',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 180, rng: 182, hit: 200, evd: 198, def: 162, man: 172, sp: 136, refNote: 'Referencia Media 2nd OG (PS3)' },
        skills: ['Prevail (底力 Nv.7)', 'Support Attack (援護攻撃)', 'Counter (カウンター)', 'In-Fight / Gunfight'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Accel', sp: 10, lv: 6 },
          { name: 'Strike', sp: 15, lv: 12 },
          { name: 'Guard', sp: 25, lv: 19 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'Protagonista de Super Robot Wars MX (PS2, 2004). Antiguo miembro de la unidad Cry Wolves cuyo cuerpo cibernético fue reconstruido por el Proyecto Tsentr. Profesional, frío y leal, forma junto a Aqua Centrum un dúo letal contra Eldy Mitte y AI1.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'aqua-2og',
        role: 'playable',
        name: 'Aqua Centrum',
        jp: 'アクア・ケントルム',
        romaji: 'Akua Kentorumu',
        age: 21,
        rank: 'Oficial Tsentr Project / Co-Piloto',
        faction: 'Tsentr Project / Federación Terrestre',
        mainUnitId: 'cerberus-2og',
        aceBonus: 'Al alcanzar 50 derribos: SP inicial +15 y Cheer/Bless otorgan +5 de Moral adicional al objetivo.',
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 154, rng: 174, hit: 194, evd: 196, def: 146, man: 166, sp: 146, refNote: 'Referencia Media 2nd OG (PS3)' },
        skills: ['SP Up', 'Support Attack (援護攻撃)', 'Prevail (底力)', 'Concentration (集中力)'],
        spirits: [
          { name: 'Alert', sp: 10, lv: 1 },
          { name: 'Cheer', sp: 25, lv: 7 },
          { name: 'Strike', sp: 15, lv: 14 },
          { name: 'Bless', sp: 35, lv: 22 },
          { name: 'Hope', sp: 45, lv: 31 },
          { name: 'Love', sp: 60, lv: 41 }
        ],
        bio: 'Compañera de Hugo Medio y operadora del TE Engine en SRW MX. Aporta la energía optimista del equipo y una excelente reserva secundaria de Spirit Commands (Cheer, Bless, Hope y Love) dentro del Cerberus Ignite / Garmraid Blaze.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'touma-2og',
        role: 'playable',
        name: 'Touma Kanou',
        jp: 'トウマ・カノウ',
        romaji: 'Touma Kanou',
        age: 19,
        rank: 'Piloto DGG-XAM3 (RaiOh / DaiRaiOh)',
        faction: 'Federación Terrestre / Proyecto DGG',
        mainUnitId: 'dairaioh-2og',
        aceBonus: 'Al alcanzar 50 derribos: Daño Melee +15% y Moral +5 adicional al derrotar enemigos.',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 194, rng: 142, hit: 190, evd: 178, def: 178, man: 168, sp: 138, refNote: 'Referencia Media 2nd OG (PS3)' },
        skills: ['Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Counter (カウンター)', 'Attacker'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 },
          { name: 'Accel', sp: 10, lv: 5 },
          { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Spirit', sp: 25, lv: 19 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Courage', sp: 55, lv: 37 }
        ],
        bio: 'Protagonista Super Robot de 3rd SRW Alpha. Joven repartidor de sangre caliente entrenado en artes marciales por la Dra. Minaki y el Maestro Sanger. Su espíritu indomable despierta el verdadero poder del sistema LIOH en el DaiRaiOh.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'masaki-2og',
        role: 'playable',
        name: 'Masaki Andoh',
        jp: 'マサキ・アンドー (安藤正樹)',
        romaji: 'Masaki Andou',
        age: 18,
        rank: 'Señor Elemental del Viento',
        faction: 'Reino de Langran / La Gias',
        mainUnitId: 'cybuster-2og',
        aceBonus: 'Al alcanzar 50 derribos: Movimiento +1 y Daño +10% con ataques del Cybuster (incluyendo Cyflash).',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 182, rng: 168, hit: 200, evd: 214, def: 150, man: 174, sp: 142, refNote: 'Referencia Media 2nd OG (PS3)' },
        skills: ['Prana (プラーナ)', 'Prevail (底力)', 'Counter (カウンター)', 'In-Fight (インファイト)', 'Sword Cut (切り払い)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Alert', sp: 10, lv: 5 },
          { name: 'Luck', sp: 30, lv: 13 },
          { name: 'Valor', sp: 35, lv: 24 },
          { name: 'Zeal', sp: 55, lv: 34 },
          { name: 'Soul', sp: 55, lv: 41 }
        ],
        bio: 'Elegido por el espíritu del viento Cyfis en La Gias. Abre la campaña de 2nd OG en el mundo subterráneo junto a Yang Long, Tytti y Mio antes de liderar el refuerzo elemental hacia la superficie.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'kyosuke-2og',
        role: 'playable',
        name: 'Kyosuke Nanbu',
        jp: 'キョウスケ・ナンブ (南部響介)',
        romaji: 'Kyousuke Nanbu',
        age: 23,
        rank: 'Comandante ATX Team',
        faction: 'ATX Team / Federación Terrestre',
        mainUnitId: 'alteisen-riese-2og',
        aceBonus: 'Al alcanzar 50 derribos: Tasa de activación de Counter +20% y Daño en contraataque +15%.',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 192, rng: 158, hit: 198, evd: 184, def: 174, man: 172, sp: 138, refNote: 'Referencia Media 2nd OG (PS3)' },
        skills: ['Counter (カウンター Nv.9)', 'In-Fight (インファイト)', 'Commander (指揮官)', 'Prevail (底力)', 'Revenge'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Focus', sp: 15, lv: 5 },
          { name: 'Assail', sp: 25, lv: 14 },
          { name: 'Sense', sp: 25, lv: 20 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Fury', sp: 30, lv: 34 }
        ],
        bio: 'Líder táctico del ATX Team y maestro absoluto del asalto a quemarropa con el Alteisen Riese. En 2nd OG aporta liderazgo veterano en las rutas de Tierra y Espacio y forma un Twin devastador con Excellen.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'excellen-2og',
        role: 'playable',
        name: 'Excellen Browning',
        jp: 'エクセレン・ブロウニング',
        romaji: 'Ekuseren Burouningu',
        age: 24,
        rank: 'Subcomandante ATX Team',
        faction: 'ATX Team / Federación Terrestre',
        mainUnitId: 'rein-weissritter-2og',
        aceBonus: 'Al alcanzar 50 derribos: Evasión +15% y Daño de Support Attack +15%.',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 148, rng: 188, hit: 206, evd: 214, def: 144, man: 176, sp: 142, refNote: 'Referencia Media 2nd OG (PS3)' },
        skills: ['Support Attack (援護攻撃 Nv.4)', 'Gunfight (ガンファイト)', 'Prevail (底力)', 'Hit & Away'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Snipe', sp: 20, lv: 8 },
          { name: 'Daunt', sp: 30, lv: 16 },
          { name: 'Assail', sp: 25, lv: 22 },
          { name: 'Valor', sp: 40, lv: 28 },
          { name: 'Soul', sp: 55, lv: 39 }
        ],
        bio: 'Francotiradora estrella del ATX Team en el Rein Weissritter. Su Daunt es oro puro para desactivar barreras enemigas y su química con Kyosuke garantiza Rampage Ghost de primer nivel.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'ryusei-2og',
        role: 'playable',
        name: 'Ryusei Date',
        jp: 'リュウセイ・ダテ (伊達隆聖)',
        romaji: 'Ryuusei Date',
        age: 19,
        rank: 'Piloto Principal SRX Team',
        faction: 'SRX Team / Federación Terrestre',
        mainUnitId: 'srx-2og',
        aceBonus: 'Al alcanzar 50 derribos: Daño +15% con armas telequinéticas y HTB Cannon.',
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 186, rng: 174, hit: 198, evd: 194, def: 164, man: 172, sp: 140, refNote: 'Referencia Media 2nd OG (PS3)' },
        skills: ['Telekinesis (念動力 Nv.9)', 'In-Fight (インファイト)', 'Prevail (底力)', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 6 },
          { name: 'Spirit', sp: 25, lv: 14 },
          { name: 'Valor', sp: 35, lv: 24 },
          { name: 'Awaken', sp: 55, lv: 34 },
          { name: 'Soul', sp: 55, lv: 40 }
        ],
        bio: 'Veterano del Proyecto SRX y mentor entusiasta de Ing Egret durante su adaptación al Exbein y al ExExbein. Pilota el R-1 y forma la cabeza del SRX junto a Rai y Aya.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'sanger-2og',
        role: 'playable',
        name: 'Sanger Zonvolt',
        jp: 'ゼンガー・ゾンボルト',
        romaji: 'Zengaa Zonboruto',
        age: 30,
        rank: 'Mayor / La Espada que Corta el Mal',
        faction: 'Federación Terrestre / Hagane',
        mainUnitId: 'dygenguar-2og',
        aceBonus: 'Al alcanzar 50 derribos: Daño Melee +15% y Crítico +20% con la Sanshiki Zankantou.',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 204, rng: 148, hit: 196, evd: 176, def: 188, man: 180, sp: 140, refNote: 'Referencia Media 2nd OG (PS3)' },
        skills: ['Sword Cut (切り払い Nv.9)', 'In-Fight (インファイト)', 'Prevail (底力 Nv.9)', 'Attacker', 'Guard'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 },
          { name: 'Strike', sp: 15, lv: 6 },
          { name: 'Guard', sp: 25, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 18 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Soul', sp: 55, lv: 39 }
        ],
        bio: 'Maestro de Jigen-ryu y piloto del Dygenguar. En 2nd OG guía espiritualmente a Touma Kanou (DaiRaiOh) y vuelve a compartir escenario con Rätsel Feinschmecker en el Tatsumaki Zankantou en HD.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'ibis-2og',
        role: 'playable',
        name: 'Ibis Douglas',
        jp: 'アイビス・ダグラス',
        romaji: 'Aibisu Dagurasu',
        age: 20,
        rank: 'Piloto de Pruebas Project TD',
        faction: 'Project TD / Federación Terrestre',
        mainUnitId: 'hyperion-2og',
        aceBonus: 'Al alcanzar 50 derribos: Movimiento +1 y Evasión +15% al pilotar Altairion o Hyperion.',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 176, rng: 182, hit: 206, evd: 218, def: 146, man: 176, sp: 138, refNote: 'Referencia Media 2nd OG (PS3)' },
        skills: ['Prevail (底力)', 'Hit & Away', 'Support Attack (援護攻撃)', 'Continuous Action (連続行動)'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Focus', sp: 15, lv: 5 },
          { name: 'Alert', sp: 10, lv: 10 },
          { name: 'Strike', sp: 15, lv: 16 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Zeal', sp: 55, lv: 36 }
        ],
        bio: 'Piloto estelar del Proyecto TD que honra el sueño de Filio Presty de alcanzar las estrellas. Tras reconciliarse definitivamente con Sleigh Presty, comanda el veloz Hyperion.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'amara-2og',
        role: 'enemy',
        name: 'Amara',
        jp: 'アマラ',
        romaji: 'Amara',
        age: 18,
        rank: 'Asesina de Élite / Piloto Galilnagant',
        faction: 'Gaia Sabers / Facción Balmar',
        mainUnitId: 'galilnagant-2og',
        aceBonus: 'Jefe Rival: Evasión extrema + precisión letal y contraataque prioritario contra unidades de vanguardia.',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 186, rng: 196, hit: 218, evd: 222, def: 168, man: 190, sp: 160, refNote: 'Perfil Jefe 2nd OG (PS3)' },
        skills: ['Telekinesis (念動力 Nv.9)', 'Prevail (底力 Nv.8)', 'Counter (カウンター)', '2-Action Boss (en mapas finales)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Alert', sp: 10, lv: 1 },
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 },
          { name: 'Valor', sp: 35, lv: 1 },
          { name: 'Fury', sp: 30, lv: 1 }
        ],
        bio: 'Rival directa de Ing Egret y piloto del Galilnagant. Fría, despiadada y criada como instrumento de guerra vinculado al legado Balmar, pone a prueba la determinación de Ing en cada encuentro.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'perfectio-pilot-2og',
        role: 'enemy',
        name: 'Perfectio',
        jp: 'ペルフェクティオ',
        romaji: 'Perufekutio',
        age: 0,
        rank: 'Soberano de Fabularis (Ruina)',
        faction: 'Ruina',
        mainUnitId: 'perfectio-2og',
        aceBonus: 'Jefe Supremo Ruina: Reduce daño recibido de ataques no Barrier-Piercing y drena Moral en el campo.',
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        stats: { mel: 210, rng: 218, hit: 228, evd: 195, def: 225, man: 210, sp: 200, refNote: 'Perfil Jefe Final Ruina (PS3)' },
        skills: ['Prevail (底力 Nv.9)', '2-Action Boss', 'Commander (指揮官 Nv.4)', 'Status Immunity', 'Despair Aura'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Guard', sp: 25, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 },
          { name: 'Fury', sp: 30, lv: 1 },
          { name: 'Valor', sp: 35, lv: 1 },
          { name: 'Guts', sp: 20, lv: 1 }
        ],
        bio: 'Entidad ancestral que gobierna a los Ruina desde la dimensión Fabularis. Se alimenta de la desesperación humana y representa el clímax absoluto del arco de SRW D dentro de 2nd OG.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'eldy-2og',
        role: 'enemy',
        name: 'Eldy Mitte',
        jp: 'エルデ・ミッテ',
        romaji: 'Erude Mitte',
        age: 29,
        rank: 'Directora Proyecto Tsentr / Piloto AI1',
        faction: 'Proyecto AI1 (Antagonista MX)',
        mainUnitId: 'ai1-gaioh-2og',
        aceBonus: 'Jefe MX: Absorbe energía de ataques beam/EN mediante el TE Absorber supremo de AI1.',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 184, rng: 202, hit: 216, evd: 200, def: 192, man: 198, sp: 180, refNote: 'Perfil Jefe MX en 2nd OG' },
        skills: ['Prevail (底力 Nv.8)', '2-Action Boss', 'Status Immunity', 'Support Nullify'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Guard', sp: 25, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 },
          { name: 'Valor', sp: 35, lv: 1 },
          { name: 'Fury', sp: 30, lv: 1 }
        ],
        bio: 'Brillante pero despiadada científica detrás del Proyecto Tsentr y la inteligencia artificial AI1 (antagonista original de SRW MX). Traiciona a Hugo y Aqua para alcanzar la fusión perfecta con su máquina autónoma.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'gaioh-pilot-2og',
        role: 'enemy',
        name: 'Gan Eden / Baral (Son Ganlong & Gaioh)',
        jp: 'ガンエデン / バラル (ソン・ガンロン / ユーゼス系譜)',
        romaji: 'Gan Eden / Bararu',
        age: 0,
        rank: 'Guardianes del Sello Terrestre (Baral)',
        faction: 'Baral / Guerra del Sello',
        mainUnitId: 'ai1-gaioh-2og',
        aceBonus: 'Jefe Final Guerra del Sello: Doble acción por turno, regeneración de HP/EN y barrera ancestral Baral.',
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        stats: { mel: 212, rng: 214, hit: 226, evd: 198, def: 228, man: 212, sp: 200, refNote: 'Perfil Jefe Final Baral (PS3)' },
        skills: ['Prevail (底力 Nv.9)', '2-Action Boss', 'Status Immunity', 'Seal Authority'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Guard', sp: 25, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 },
          { name: 'Fury', sp: 30, lv: 1 },
          { name: 'Valor', sp: 35, lv: 1 },
          { name: 'Soul', sp: 55, lv: 1 }
        ],
        bio: 'Fuerza ancestral detrás de la Guerra del Sello (Seal War). A través de Son Ganlong, los Chokijin corrompidos y el núcleo Adamatron / Gan Eden, pretenden sellar la Tierra para siempre frente al cosmos.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'filio-2og',
        role: 'npc',
        name: 'Filio Presty',
        jp: 'フィリオ・プレスティ',
        romaji: 'Firio Puresuti',
        age: 28,
        rank: 'Director Científico Project TD (NPC)',
        faction: 'Project TD / Federación Terrestre',
        mainUnitId: 'hyperion-2og',
        aceBonus: 'Personaje NPC clave: su legado tecnológico impulsa el nacimiento del Hyperion y la reconciliación de Ibis y Sleigh.',
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 95, rng: 110, hit: 145, evd: 130, def: 110, man: 185, sp: 120, refNote: 'Perfil NPC / Legado Project TD' },
        skills: ['Commander (指揮官)', 'Genius Engineer', 'Project TD Architect'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 },
          { name: 'Cheer', sp: 25, lv: 1 },
          { name: 'Bless', sp: 35, lv: 1 },
          { name: 'Attune', sp: 20, lv: 1 },
          { name: 'Hope', sp: 45, lv: 1 },
          { name: 'Faith', sp: 50, lv: 1 }
        ],
        bio: 'Genial diseñador de la serie Lion/Altairion y hermano mayor de Sleigh Presty. Aunque su salud quebrantada y sacrificio marcan a Project TD, su sueño de volar hacia las estrellas vive en Ibis, Tsugumi y el Hyperion.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      },
      {
        id: 'lefina-2og',
        role: 'npc',
        name: 'Lefina Enfield',
        jp: 'レフィーナ・エンフィールド',
        romaji: 'Refiina Enfiirudo',
        age: 24,
        rank: 'Capitana del Hiryu Custom (Puente / NPC)',
        faction: 'Federación Terrestre / Flota Hiryu',
        mainUnitId: 'exexbein-2og',
        aceBonus: 'Comandante de Nave Nodriza: Aura de mando Nv.4 y acceso económico a Cheer, Bless y Hope.',
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        stats: { mel: 120, rng: 168, hit: 196, evd: 150, def: 175, man: 198, sp: 165, refNote: 'Capitana Hiryu Custom (2nd OG)' },
        skills: ['Commander (指揮官 Nv.4)', 'Hit & Away', 'SP Regenerate', 'Support Defend (援護防御)'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Cheer', sp: 25, lv: 8 },
          { name: 'Bless', sp: 35, lv: 15 },
          { name: 'Guard', sp: 25, lv: 22 },
          { name: 'Hope', sp: 45, lv: 30 },
          { name: 'Love', sp: 60, lv: 40 }
        ],
        bio: 'Capitana del crucero espacial Hiryu Custom y pilar estratégico de la flota aliada junto a Tetsuya Onodera (Hagane). Dirige las operaciones logísticas en Tierra, Espacio y el frente antártico.',
        status: 'Verified',
        sources: ['akurasu_2og', '2og_perfect_bible']
      }
    ],

    // =========================================================================
    // 4 ARCOS NARRATIVOS (18 ESCENARIOS + SR POINTS / BATTLE MASTERIES)
    // =========================================================================
    arcs: [
      {
        id: '2og-arc-1',
        label: 'Arco I: Prólogo de La Gias y la Caída del Cielo',
        scenarios: [
          { id: '2og-ep01', num: 'Ep. 01', name: 'El Mundo Subterráneo de La Gias', boss: 'Vanguardia Shutedonias', bm: 'SR Point: Destruye a todos los enemigos en 4 turnos usando Cybuster y los Masou Kishin.' },
          { id: '2og-ep04', num: 'Ep. 04', name: 'Espada de Fuego y Viento (Langran)', boss: 'Fuerzas Rebeldes de La Gias', bm: 'SR Point: Derrota al comandante enemigo antes de que huya sin perder aliados.' },
          { id: '2og-ep07', num: 'Ep. 07', name: 'Fuga del Laboratorio: El Joven del Ashe', boss: 'Patrulla Gaia Sabers', bm: 'SR Point: Ing Egret destruye 4 o más enemigos antes del turno 4.' },
          { id: '2og-ep10', num: 'Ep. 10', name: 'La Caída del Cielo y el Regreso a la Superficie', boss: 'Amara (Galilnagant)', bm: 'SR Point: Reduce el HP del Galilnagant por debajo del 50% en 5 turnos.' }
        ]
      },
      {
        id: '2og-arc-2',
        label: 'Arco II: Guerra del Sello (Seal War) — Ruina, Guest y Baral',
        scenarios: [
          { id: '2og-ep14', num: 'Ep. 14', name: 'Escarcha en la Antártida (Despertar de Ruina)', boss: 'Glacies / Ventus (Melior Esse)', bm: 'SR Point: Derrota a uno de los generales Melior Esse antes de su retirada en turno 5.' },
          { id: '2og-ep18', num: 'Ep. 18', name: 'Proyecto Tsentr y los Lobos del Pasado', boss: 'Alberou / Unidades AI', bm: 'SR Point: Limpia toda la oleada inicial en 4 turnos con Hugo y Aqua en vanguardia.' },
          { id: '2og-ep22', num: 'Ep. 22', name: 'El Retorno de los Guest y el Incidente Gaia Sabers', boss: 'Zebris & Comandantes Guest', bm: 'SR Point: Destruye la nave insignia Guest en un solo ataque combinado o Maximum Break.' },
          { id: '2og-ep26', num: 'Ep. 26', name: 'El Jardín de Baral y la Ruptura del Chokijin', boss: 'Son Ganlong / Guardias Baral', bm: 'SR Point: Derriba a Son Ganlong antes del turno 6 manteniendo el Hagane por encima del 70% HP.' }
        ]
      },
      {
        id: '2og-arc-3',
        label: 'Arco III: Rutas Tierra / Espacio / La Gias',
        scenarios: [
          { id: '2og-ep30', num: 'Ep. 30 (Tierra)', name: 'Trueno Desatado: Jinrai vs RaiOh', boss: 'Jinrai (Prototipo Autónomo)', bm: 'SR Point: Touma reduce a Jinrai por debajo del 30% HP antes del despertar del DaiRaiOh.' },
          { id: '2og-ep32', num: 'Ep. 32 (Tierra)', name: 'Resonancia Sympatia: Rescate de Rimiana', boss: 'Ignis & Contagio (Ruina)', bm: 'SR Point: Joshua persuade/conecta con Rim y derrota a Ignis antes de su huida.' },
          { id: '2og-ep34', num: 'Ep. 34 (Espacio)', name: 'Alas de Project TD: Nacimiento del Hyperion', boss: 'Flota Gaia Sabers & Amara', bm: 'SR Point: Destruye 15 enemigos en 4 turnos y daña severamente al Galilnagant.' },
          { id: '2og-ep36', num: 'Ep. 36 (Espacio)', name: 'Convergencia Tsentr: Ignite y Blaze', boss: 'Eldy Mitte (Vanguardia AI1)', bm: 'SR Point: Derrota a la unidad de prueba de Eldy en el mismo turno que limpias los drones.' },
          { id: '2og-ep39', num: 'Ep. 39 (La Gias)', name: 'Retorno de los Señores Elementales', boss: 'Fuerzas Oscuras de La Gias', bm: 'SR Point: Completa el mapa en 5 turnos usando Cyflash y ataques Twin coordinados.' }
        ]
      },
      {
        id: '2og-arc-4',
        label: 'Arco IV: Clímax — Fábula de Perfectio y el Renacer del ExExbein',
        scenarios: [
          { id: '2og-ep44', num: 'Ep. 44', name: 'El Renacer del ExExbein (Black Hole Buster)', boss: 'Amara (Galilnagant Full Power)', bm: 'SR Point: Ing remata al Galilnagant con el ExExbein en menos de 6 turnos.' },
          { id: '2og-ep49', num: 'Ep. 49', name: 'Colapso del Proyecto Tsentr (Duelo AI1)', boss: 'Eldy Mitte (AI1)', bm: 'SR Point: Derriba a AI1 con Hugo y Aqua sin permitir que regenere al máximo.' },
          { id: '2og-ep53', num: 'Ep. 53', name: 'Fábula de Desesperación: Forte Gigas vs Perfectio', boss: 'Perfectio (Fabularis)', bm: 'SR Point: Destruye a los generales Melior Esse restantes antes de rematar a Perfectio.' },
          { id: '2og-ep58', num: 'Ep. 58', name: 'El Despertar del Shin Ryukooh y la Caída del Sello', boss: 'Son Ganlong / Baral Elite', bm: 'SR Point: Limpia los guardianes de Baral en 5 turnos con Shin Ryukooh en cabeza.' },
          { id: '2og-ep62', num: 'Ep. 62 (Final)', name: 'Más Allá de la Guerra del Sello (Adamatron / Gan Eden)', boss: 'Adamatron / Gan Eden (Núcleo Baral)', bm: 'SR Point Final: Destruye el núcleo de Baral en un turno explosivo tras romper su barrera.' }
        ]
      }
    ],

    // =========================================================================
    // NEW GAME+ Y MODOS ESPECIALES
    // =========================================================================
    ngPlus: {
      title: 'EX-Hard Mode, Special Mode y Maximum Break HD (PS3)',
      intro: 'Al completar 2nd Super Robot Wars OG por primera vez se desbloquean los modos EX-Hard (sin mejoras de mechas ni habilidades PP comprables, ideal para estrategas puros) y Special Mode (desbloqueado tras superar EX-Hard o 2.ª vuelta, permitiendo hasta 15 barras de mejora y FUB instantáneos).',
      carryOver: [
        'Conserva el 50% de Fondos y PP en 2.ª vuelta (75% en 3.ª, 100% desde la 4.ª vuelta).',
        'Conserva registros de derribos acumulados (útil para activar Ace Bonuses desde el Ep. 01).',
        'Permite explorar todas las ramas de ruta (Tierra / Espacio / La Gias) y probar tanto Cerberus Ignite como Garmraid Blaze.',
        'Mantiene el progreso de enciclopedia de robots, pilotos y galería BGM HD.'
      ],
      checklist: [
        { id: '2og-ng1', label: 'Completar la 1.ª partida acumulando 50+ SR Points para el modo Hard.' },
        { id: '2og-ng2', label: 'Superar EX-Hard Mode sin mejoras de unidades para desbloquear Special Mode.' },
        { id: '2og-ng3', label: 'Probar la variante alternativa del Proyecto Tsentr (Cerberus Ignite / Garmraid Blaze).' },
        { id: '2og-ng4', label: 'Desbloquear todos los secretos de ruta (Exbein Boxer/Gunner, Gespenst Mk-II Custom y armas ocultas).' }
      ]
    },

    // =========================================================================
    // LOGROS / TROFEOS (6 ENTRADAS OFICIALES PS3)
    // =========================================================================
    achievements: [
      { id: '2og-ach1', title: 'Renacer del ExExbein', desc: 'Despierta al ExExbein con Ing Egret y dispara el Black Hole Buster Cannon en combate.', pts: 30, tier: 'Oro' },
      { id: '2og-ach2', title: 'Maestro del Maximum Break HD', desc: 'Ejecuta un Maximum Break de 4 unidades simultáneas infligiendo más de 50,000 puntos de daño en un solo ataque.', pts: 30, tier: 'Oro' },
      { id: '2og-ach3', title: 'Resonancia Sympatia', desc: 'Rescata a Rimiana Radcliff, forma el Forte Gigas y derrota a Perfectio.', pts: 35, tier: 'Oro' },
      { id: '2og-ach4', title: 'Comandante EX-Hard', desc: 'Completa la campaña completa en dificultad EX-Hard (sin mejoras de mechas ni PP).', pts: 50, tier: 'Platino' },
      { id: '2og-ach5', title: 'Modo Especial Desbloqueado', desc: 'Desbloquea Special Mode y lleva una unidad emblemática a 15 barras de mejora.', pts: 25, tier: 'Plata' },
      { id: '2og-ach6', title: 'Coleccionista de Ability Slots', desc: 'Activa 10 bonificaciones triples de Ability Slots simultáneamente en tu escuadrón desplegado.', pts: 20, tier: 'Bronce' }
    ]
  };

  // ---------------------------------------------------------------------------
  // 2. SECRETOS AKURASU-GRADE POR RUTA (NS.SECRETS_ROUTES & NS.SECRETS_DB)
  // ---------------------------------------------------------------------------
  NS.SECRETS_ROUTES['2og'] = [
    { id: 'all', label: 'Todas las Rutas' },
    { id: 'earth', label: 'Ruta Tierra (Ruina / DGG)' },
    { id: 'space', label: 'Ruta Espacio (Tsentr / TD)' },
    { id: 'lagias', label: 'Ruta La Gias (Masou Kishin)' },
    { id: 'endgame', label: 'Convergencia y Endgame' }
  ];

  NS.SECRETS_DB['2og'] = [
    {
      id: '2og-sec-exbein-am',
      name: 'Exbein Boxer / Exbein Gunner (Módulos AM Secretos)',
      category: 'Unidad / Módulo',
      routeId: 'endgame',
      route: 'Convergencia (Flags de Ing y Ryoto)',
      chapterNum: 42,
      chapterLabel: 'Cap. 20 → 42',
      triggerStage: 'Misiones de entrenamiento y combate de Ing (Caps. 20–40)',
      obtainStage: 'Intermission Cap. 42 (antes de la evolución a ExExbein)',
      prereqs: 'Alcanzar Ace (50+ derribos) con Ing Egret y Ryoto Hikawa antes del Cap. 41.',
      conditions: 'Subir a Ing a Nv. 38+ y 50+ kills antes de la batalla clave del Exbein; mantener a Ryoto y Rio con alto contador de derribos para habilitar el equipamiento AM Boxer / AM Gunner en las unidades Exbein.',
      tacticalTips: 'Empareja a Ing con Ryoto o Excellen en formación Twin para farmear derribos rápidamente con Continuous Action.',
      missConsequence: 'Solo dispondrás del Exbein estándar y del ExExbein final sin los módulos pesados Boxer/Gunner.',
      unitId: 'exexbein-2og',
      status: 'Verified',
      source: 'Akurasu 2nd OG Secrets / Perfect Bible',
      steps: [
        { cap: 20, capLabel: 'Cap. 07–25', routeId: 'all', kind: 'trigger', action: 'Despliega a Ing en el Ashe en cada mapa y acumula al menos 30 derribos tempranos.' },
        { cap: 40, capLabel: 'Antes Cap. 41', routeId: 'endgame', kind: 'trigger', action: 'Lleva a Ing y Ryoto a 50+ kills (estado Ace) antes de la convergencia de la Guerra del Sello.' },
        { cap: 42, capLabel: 'Intermission Cap. 42', routeId: 'endgame', kind: 'obtain', action: 'Se desbloquean los módulos AM Boxer / Gunner compatibles con la línea Exbein.' }
      ]
    },
    {
      id: '2og-sec-gespenst-custom',
      name: 'Gespenst Mk-II Custom (Type-N / Type-C / Type-G)',
      category: 'Unidad',
      routeId: 'earth',
      route: 'Ruta Tierra (Aggressors / Kai Kitamura)',
      chapterNum: 33,
      chapterLabel: 'Cap. 16 → 33',
      triggerStage: 'Escenarios de la Ruta Tierra con Kai Kitamura y el Equipo Aggressors',
      obtainStage: 'Fin del Cap. 33 (Intermission)',
      prereqs: 'Elegir la Ruta Tierra en la bifurcación media y entrenar a Kai Kitamura.',
      conditions: 'Kai Kitamura debe alcanzar 45+ derribos y derrotar al menos a un jefe de Gaia Sabers en la Ruta Tierra para liberar las variantes avanzadas del Gespenst Mk-II Custom.',
      tacticalTips: 'Equipa el chasis de Kai con Ability Slots de Melee (+10%) y úsalo para rematar enemigos debilitados con Jet Magnum.',
      missConsequence: 'Kai conserva su unidad estándar y pierdes el acceso temprano al chasis personalizado de alta movilidad.',
      unitId: null,
      status: 'Verified',
      source: 'Akurasu 2nd OG Secrets',
      steps: [
        { cap: 16, capLabel: 'Cap. 16–28', routeId: 'earth', kind: 'trigger', action: 'Mantén a Kai Kitamura desplegado en primera línea acumulando derribos.' },
        { cap: 31, capLabel: 'Cap. 31 (Tierra)', routeId: 'earth', kind: 'trigger', action: 'Haz que Kai dé el golpe final a un comandante enemigo de Gaia Sabers.' },
        { cap: 33, capLabel: 'Fin Cap. 33', routeId: 'earth', kind: 'obtain', action: 'Recibes la configuración avanzada del Gespenst Mk-II Custom en el hangar.' }
      ]
    },
    {
      id: '2og-sec-gbankaran',
      name: 'G-Bankaran & Armas Especiales de Michiru / Kota',
      category: 'Unidad / Arma',
      routeId: 'earth',
      route: 'Ruta Tierra (Arco Compatible Kaiser)',
      chapterNum: 35,
      chapterLabel: 'Cap. 24 → 35',
      triggerStage: 'Eventos de Kota Azuma y Michiru Hanaten',
      obtainStage: 'Cap. 35 tras defender el centro de investigación',
      prereqs: 'Mantener a Kota (Compatible Kaiser) y Touma (RaiOh) activos en la Ruta Tierra.',
      conditions: 'Completar el evento de defensa sin que el G-Bankaran sufra daños críticos y alcanzar 40+ derribos con Kota antes del Cap. 35.',
      tacticalTips: 'Coloca a G Compatible Kaiser junto a G-Bankaran usando Support Defend para protegerlo de las oleadas de Baral.',
      missConsequence: 'Pierdes la bonificación de armamento especial y el despliegue extra de apoyo de Michiru.',
      unitId: 'g-compatible-kaiser-2og',
      status: 'Verified',
      source: 'Akurasu 2nd OG Secrets / Perfect Bible',
      steps: [
        { cap: 24, capLabel: 'Cap. 24', routeId: 'earth', kind: 'trigger', action: 'Despliega a Kota Azuma y acumula derribos en las defensas contra Baral.' },
        { cap: 35, capLabel: 'Cap. 35', routeId: 'earth', kind: 'trigger', action: 'Protege al G-Bankaran sin permitir que baje del 50% de HP.' },
        { cap: 35, capLabel: 'Fin Cap. 35', routeId: 'earth', kind: 'obtain', action: 'Se incorporan las mejoras de armamento y el cameo operativo del G-Bankaran.' }
      ]
    },
    {
      id: '2og-sec-fortegigas-rim',
      name: 'Flags de Forte Gigas & Rescate Completo de Rimiana "Rim" Radcliff',
      category: 'Unidad / Piloto',
      routeId: 'earth',
      route: 'Ruta Tierra / Arco Ruina (SRW D)',
      chapterNum: 32,
      chapterLabel: 'Cap. 14 → 32 → 46',
      triggerStage: 'Encuentros de Joshua con Glacies, Ventus y Rimiana (Caps. 14, 23 y 32)',
      obtainStage: 'Cap. 46 (Desbloqueo total de Forte Gigas + Evento Glacies)',
      prereqs: 'Usar a Joshua Radcliff para combatir contra los generales de Ruina en cada aparición.',
      conditions: '1) En Cap. 14 y Cap. 23, haz que Joshua luche contra Glacies y Ventus. 2) En Cap. 32 (Tierra), persuade/enfrenta a Rim con Joshua sin destruirla con otro piloto. 3) Acumula 50+ derribos con Joshua antes del Cap. 45.',
      tacticalTips: 'Equipa al Aile Chevalier con piezas de movilidad y usa Strike/Focus en Joshua para sobrevivir a los contraataques de los Melior Esse.',
      missConsequence: 'El Forte Gigas se retrasa y pierdes diálogos/bonificaciones clave del arco de Glacies y Rim.',
      unitId: 'fortegigas-2og',
      status: 'Verified',
      source: 'Akurasu 2nd OG Secrets / SRW Wiki',
      steps: [
        { cap: 14, capLabel: 'Cap. 14', routeId: 'earth', kind: 'trigger', action: 'Joshua combate directamente contra los generales de Ruina en la Antártida.' },
        { cap: 32, capLabel: 'Cap. 32 (Tierra)', routeId: 'earth', kind: 'trigger', action: 'Usa a Joshua para conectar con Rimiana (Rim) y activar la resonancia Sympatia.' },
        { cap: 46, capLabel: 'Cap. 46', routeId: 'endgame', kind: 'obtain', action: 'Se habilita el despliegue completo de Forte Gigas con Joshua y Rim (2 pilotos).' }
      ]
    },
    {
      id: '2og-sec-tsentr-upgrade',
      name: 'Elección Tsentr: Cerberus Ignite vs Garmraid Blaze (SRW MX)',
      category: 'Unidad',
      routeId: 'space',
      route: 'Ruta Espacio (Proyecto Tsentr)',
      chapterNum: 36,
      chapterLabel: 'Cap. 18 → 36',
      triggerStage: 'Elección de unidad inicial de Hugo y evolución en Cap. 36',
      obtainStage: 'Cap. 36 (Espacio) / Convergencia',
      prereqs: 'Elegir Cerberus (Real Robot) o Garmraid (Super Robot) en el despliegue de Hugo y Aqua.',
      conditions: 'La máquina elegida para Hugo determina su evolución definitiva: Cerberus evoluciona a Cerberus Ignite (Terminus Cannon) y Garmraid a Garmraid Blaze (Burning Breaker). Entrenar a Hugo en la Ruta Espacio desbloquea la evolución con bonificación temprana.',
      tacticalTips: 'Cerberus Ignite sobresale en daño a distancia + Hit & Away; Garmraid Blaze brilla como tanque cuerpo a cuerpo con Burning Breaker.',
      missConsequence: 'Solo puedes obtener una de las dos evoluciones por partida; requiere New Game+ para probar la otra.',
      unitId: 'cerberus-2og',
      status: 'Verified',
      source: 'Akurasu 2nd OG Secrets',
      steps: [
        { cap: 18, capLabel: 'Cap. 18', routeId: 'space', kind: 'trigger', action: 'Selecciona Cerberus (Real) o Garmraid (Super) como unidad de Hugo y Aqua.' },
        { cap: 36, capLabel: 'Cap. 36 (Espacio)', routeId: 'space', kind: 'obtain', action: 'La unidad elegida recibe su actualización definitiva (Ignite o Blaze) junto a su ataque final.' }
      ]
    },
    {
      id: '2og-sec-ing-weapons',
      name: 'Armas Ocultas de Ing & Evolución Temprana del ExExbein',
      category: 'Arma / Evolución',
      routeId: 'endgame',
      route: 'Convergencia (Duelos Ing vs Amara)',
      chapterNum: 44,
      chapterLabel: 'Cap. 10 → 44',
      triggerStage: 'Todos los encuentros entre Ing Egret y Amara (Galilnagant)',
      obtainStage: 'Cap. 44 (Despertar del ExExbein)',
      prereqs: 'Hacer que Ing Egret combata contra Amara en sus apariciones previas y acumular 55+ derribos.',
      conditions: 'Enfrenta a Amara con Ing en el Cap. 10 y en la ruta intermedia, y remata al Galilnagant con Ing en el Cap. 44 para potenciar el equipamiento del ExExbein (Graviton Rifle + Black Hole Buster Cannon a máxima sincronía).',
      tacticalTips: 'Asegúrate de mejorar el Ashe al menos 5 barras en EN y Armas desde temprano: todas las mejoras se transfieren 1:1 al ExExbein.',
      missConsequence: 'Retrasas el acceso a la configuración completa de armas telequinéticas y pierdes bonificaciones de PP en el duelo con Amara.',
      unitId: 'exexbein-2og',
      status: 'Verified',
      source: 'Akurasu 2nd OG Secrets / Perfect Bible',
      steps: [
        { cap: 10, capLabel: 'Cap. 10', routeId: 'all', kind: 'trigger', action: 'Enfrenta al Galilnagant de Amara directamente con Ing en el Ashe.' },
        { cap: 34, capLabel: 'Cap. 34', routeId: 'space', kind: 'trigger', action: 'Mantén a Ing con 50+ derribos y vuelve a cruzar fuego con Amara.' },
        { cap: 44, capLabel: 'Cap. 44', routeId: 'endgame', kind: 'obtain', action: 'Ing despierta al ExExbein con T-Link Slider, Graviton Rifle y Black Hole Buster Cannon.' }
      ]
    },
    {
      id: '2og-sec-lagias-weapons',
      name: 'Armamento Secreto de La Gias & Shishioh Blade (W-Gauge)',
      category: 'Arma',
      routeId: 'lagias',
      route: 'Ruta La Gias / SR Points',
      chapterNum: 39,
      chapterLabel: 'Cap. 01 → 39',
      triggerStage: 'Escenarios de La Gias y contador de SR Points',
      obtainStage: 'Fin del Cap. 39 (Intermission)',
      prereqs: 'Mantener el 75%+ de SR Points obtenidos hasta el Cap. 39 y entrenar a Masaki/Señores Elementales.',
      conditions: 'Elegir la ruta de apoyo a La Gias o cumplir los SR Points de los Masou Kishin y alcanzar 50+ derribos con Masaki para obtener mejoras de armas W-Gauge de élite (Shishioh Blade / Graviton Launcher) y bonificaciones de Prana.',
      tacticalTips: 'Usa Cyflash + Luck de Masaki en los mapas de La Gias para subir derribos y fondos simultáneamente.',
      missConsequence: 'Pierdes una de las mejores espadas W-Gauge para unidades Real Robot como Alteisen Riese o Gespenst Custom.',
      unitId: 'cybuster-2og',
      status: 'Verified',
      source: 'Akurasu 2nd OG Secrets',
      steps: [
        { cap: 4, capLabel: 'Cap. 01–04', routeId: 'lagias', kind: 'trigger', action: 'Obtén los SR Points iniciales de La Gias con Cybuster y los Señores Elementales.' },
        { cap: 39, capLabel: 'Cap. 39 (La Gias)', routeId: 'lagias', kind: 'trigger', action: 'Completa el retorno a La Gias con Masaki en estado Ace (50+ kills).' },
        { cap: 39, capLabel: 'Fin Cap. 39', routeId: 'lagias', kind: 'obtain', action: 'Recibes la Shishioh Blade y armas W-Gauge de grado S en el inventario.' }
      ]
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. RECOMENDACIONES TÁCTICAS DE UNIDADES Y PILOTOS
  // (Se registran tanto con clave plana '2og:<id>' para app.js como bajo ['2og'])
  // ---------------------------------------------------------------------------
  var unitRecs2og = {
    'exexbein-2og': {
      priority: 'MÁXIMA — Mejora el Ashe desde el Cap. 07 (100% transferencia al ExExbein)',
      upgrades: [
        { stat: 'Armas (7–10 barras)', why: 'Dispara el daño del Black Hole Buster Cannon y T-Link Slider en Maximum Break.' },
        { stat: 'EN (6–8 barras)', why: 'Black Hole Buster Cannon (75 EN) y T-Link Field consumen energía rápidamente.' },
        { stat: 'Movilidad (5–7 barras)', why: 'Junto a Telekinesis Nv.9 de Ing lo vuelve prácticamente intocable.' }
      ],
      parts: 'EN Mega Generator + High-Perf Radar / Haro | Ability Slots: 3x Ranged Attack o 3x EN Save.',
      verdict: 'El protagonista absoluto de 2nd OG: versatilidad total, alcance 2-8 y barrera telequinética.'
    },
    'fortegigas-2og': {
      priority: 'ALTA — Doble Piloto + Barrera + Destructor de Jefes Ruina',
      upgrades: [
        { stat: 'Armas (7–10 barras)', why: 'Riot Buster y Final Break borran a los generales Melior Esse y a Perfectio.' },
        { stat: 'EN (6–8 barras)', why: 'Final Break (75 EN) y su Barrier Field requieren gran reserva.' },
        { stat: 'Armadura / HP (4–6 barras)', why: 'Su tamaño L y barrera le permiten tanquear en primera línea con Guard.' }
      ],
      parts: 'Solar Panel + Chobham Armor / Booster | Ability Slots: 3x Attack Up o 3x Barrier/Defense.',
      verdict: 'Fusión perfecta entre potencia y soporte gracias a los Spirits de Rimiana (Bless, Attune, Love).'
    },
    'cerberus-2og': {
      priority: 'ALTA — Núcleo del Proyecto Tsentr con TE Absorber',
      upgrades: [
        { stat: 'Armas (6–9 barras)', why: 'Terminus Cannon (Ignite) o Burning Breaker (Blaze) escalan brutalmente con Soul.' },
        { stat: 'Movilidad (5–7 barras en Ignite) / Armadura (en Blaze)', why: 'Adapta tus mejoras a la rama que elijas para Hugo y Aqua.' },
        { stat: 'EN (5–6 barras)', why: 'Aunque TE Absorber ayuda, sus ataques definitivos consumen 70 EN.' }
      ],
      parts: 'Apogee Motor + Mega Generator | Ability Slots: 3x Crit Up o 3x EN Regen.',
      verdict: 'Doble reserva de SP (Hugo + Aqua) y barrera anti-energía ideal contra AI1 y jefes de haz.'
    },
    'dairaioh-2og': {
      priority: 'ALTA — Rey del Daño Melee Individual',
      upgrades: [
        { stat: 'Armas (8–10 barras)', why: 'Jinrai Raijin-Ken es uno de los golpes cuerpo a cuerpo más destructivos de todo PS3.' },
        { stat: 'HP y Armadura (5–7 barras)', why: 'Necesita aguantar el fuego enemigo mientras avanza con Accel.' },
        { stat: 'EN (5–6 barras)', why: '80 EN por Jinrai Raijin-Ken; complementa su EN Regen (S).' }
      ],
      parts: 'Booster + Chobham Armor / High-Perf Thruster | Ability Slots: 3x Melee Up (+10%).',
      verdict: 'Emparejado con Dygenguar o G Compatible Kaiser forma un Twin imparable.'
    },
    'cybuster-2og': {
      priority: 'MÁXIMA — Limpiador MAP Seguro y Motor Económico',
      upgrades: [
        { stat: 'Armas (7–10 barras)', why: 'Asegura que Cyflash remate grupos enteros en un solo turno.' },
        { stat: 'EN (6–8 barras)', why: 'Cyflash (50 EN) y Cosmo Nova (75 EN) exigen buena reserva pese a Prana Converter.' },
        { stat: 'Movilidad (5–7 barras)', why: 'Con Move 9 y Mob 148+ domina el mapa desde el turno 1.' }
      ],
      parts: 'Solar Panel + Megabooster | Ability Slots: 3x Mobility o 3x EN Save.',
      verdict: 'Indispensable para cumplir SR Points ajustados por turnos y multiplicar fondos con Luck.'
    },
    'alteisen-riese-2og': {
      priority: 'ALTA — Punta de Lanza del ATX Team',
      upgrades: [
        { stat: 'Armas (7–9 barras)', why: 'Maximiza Revolving Bunker y el ataque combinado Rampage Ghost.' },
        { stat: 'Armadura (5–7 barras)', why: 'Absorbe contraataques sin depender de Alert.' },
        { stat: 'EN (4–5 barras)', why: 'Sostiene Rampage Ghost (60 EN) repetidas veces.' }
      ],
      parts: 'A-Adapter / Tesla Drive + Chobham Armor | Ability Slots: 3x Melee Up o 3x Armor Up.',
      verdict: 'Emparejado en Twin con Rein Weissritter sigue siendo un pilar clásico de OG.'
    },
    'srx-2og': {
      priority: 'MÁXIMA — 3 Pilotos + HTB Cannon en Maximum Break',
      upgrades: [
        { stat: 'Armas (8–10 barras en R-1)', why: 'En 2nd OG las mejoras del R-1 potencian el daño del SRX y del HTB Cannon.' },
        { stat: 'EN (7–10 barras)', why: 'HTB Cannon cuesta 100 EN; imprescindible subir EN al máximo.' }
      ],
      parts: 'EN Mega Generator + Solar Panel | Ability Slots: 3x EN Save + 3x Ranged/Melee.',
      verdict: 'El cañón estratégico definitivo contra Perfectio y Adamatron.'
    },
    'dygenguar-2og': {
      priority: 'MÁXIMA — Destructor de Jefes (Tatsumaki Zankantou)',
      upgrades: [
        { stat: 'Armas (8–10 barras)', why: 'Tatsumaki Zankantou con Valor y In-Fight borra barras de jefes de 200,000+ HP.' },
        { stat: 'EN (6–7 barras)', why: '80 EN por Tatsumaki Zankantou.' },
        { stat: 'Armadura (5–6 barras)', why: 'Sanger siempre combate en primera línea.' }
      ],
      parts: 'Haro + Solar Panel | Ability Slots: 3x Melee Up.',
      verdict: 'Junto a Aussenseiter es la pareja Twin más destructiva del frente cuerpo a cuerpo.'
    },
    'ryukooh-2og': {
      priority: 'ALTA — Despertar Shin Ryukooh en el Clímax',
      upgrades: [
        { stat: 'Armas (7–10 barras)', why: 'Shin Ryuo Hazan Ken tiene enorme potencia y barrera-piercing.' },
        { stat: 'EN (5–6 barras)', why: 'Se combina con EN Regen (S) para ataque sostenido.' }
      ],
      parts: 'Booster + Mega Generator | Ability Slots: 3x Melee Up.',
      verdict: 'Dos reservas de SP (Kusuha + Bullet) y regeneración natural de HP y EN.'
    },
    'hyperion-2og': {
      priority: 'ALTA — 3 Pilotos + Movilidad 9',
      upgrades: [
        { stat: 'Movilidad (6–8 barras)', why: 'Evasión prácticamente perfecta en espacio y aire.' },
        { stat: 'Armas (6–9 barras)', why: 'Maneuver GRaMXs es letal con Continuous Action y Zeal.' }
      ],
      parts: 'Apogee Motor + Solar Panel | Ability Slots: 3x Mobility o 3x Ranged Up.',
      verdict: 'Uno de los mejores Real Robots del juego gracias a los 3 pilotos (Ibis, Tsugumi, Sleigh).'
    }
  };

  var pilotRecs2og = {
    'ing-2og': {
      role: 'Protagonista Real/Super Híbrido (ExExbein)',
      skills: [
        { skill: 'Continuous Action (連続行動)', why: 'Permite actuar de nuevo tras derribar un enemigo: clave para SR Points.' },
        { skill: 'Attacker + Gunfight', why: 'Dispara el alcance y daño del Black Hole Buster Cannon y T-Link Slider.' },
        { skill: 'SP Regenerate / Focus', why: 'Sostiene Soul y Valor en los mapas largos del final.' }
      ],
      stats: 'Prioriza Ranged (RNG) y Evade (EVD) tras asegurar habilidades PP.',
      secretTip: 'CLAVE DE SECRETOS: Llega a 50+ derribos antes del Cap. 41 y combate siempre contra Amara con Ing.'
    },
    'joshua-2og': {
      role: 'Vanguardia Anti-Ruina (Aile Chevalier / Forte Gigas)',
      skills: [
        { skill: 'Attacker + Hit & Away', why: 'Permite disparar Riot Buster y recolocar al Forte Gigas en formación.' },
        { skill: 'SP Up / Guard', why: 'Potencia la resistencia frente a los ataques MAP de Perfectio.' }
      ],
      stats: 'Ranged (RNG) y Melee (MEL) equilibrados para Riot Buster y Final Break.',
      secretTip: 'CLAVE DE SECRETOS: Usa siempre a Joshua para hablar/combatir con Rim y los generales de Ruina.'
    },
    'hugo-2og': {
      role: 'Piloto Tsentr Versátil (Cerberus Ignite / Garmraid Blaze)',
      skills: [
        { skill: 'Gunfight (Ignite) o In-Fight (Blaze)', why: 'Especializa a Hugo según la rama elegida en el Proyecto Tsentr.' },
        { skill: 'Attacker + Support Attack', why: 'Excelente compañero en cadenas Maximum Break.' }
      ],
      stats: 'RNG para Cerberus Ignite; MEL y DEF para Garmraid Blaze.',
      secretTip: 'Usa los Spirits de Aqua (Cheer/Bless) para acelerar el nivel de Hugo antes del duelo contra AI1.'
    },
    'touma-2og': {
      role: 'Especialista Melee (DaiRaiOh)',
      skills: [
        { skill: 'In-Fight Nv.7+ (Prioridad #1)', why: 'Aumenta movimiento y daño bruto del Jinrai Raijin-Ken.' },
        { skill: 'Attacker + Guard', why: 'Maximiza daño a 130+ Moral y reduce el daño entrante al 80%.' }
      ],
      stats: 'Invierte PP sobrantes directamente en Melee (MEL).',
      secretTip: 'Con Courage (55 SP) en un turno puede abrir la batalla contra jefes sin depender de apoyos externos.'
    },
    'masaki-2og': {
      role: 'Limpiador MAP / Rey de SR Points (Cybuster)',
      skills: [
        { skill: 'Hit & Away + Attacker', why: 'Permite entrar con Cybird, lanzar Cyflash y salir de rango peligroso.' },
        { skill: 'E-Save (EN Save)', why: 'Reduce el coste de Cyflash y Akashic Buster para limpiar mapas enteros.' }
      ],
      stats: 'Melee (MEL) y Evade (EVD).',
      secretTip: 'CLAVE DE SECRETOS: Alcanza 50+ kills con Masaki antes del Cap. 39 para las recompensas de La Gias.'
    },
    'kyosuke-2og': {
      role: 'Comandante de Contraataque (Alteisen Riese)',
      skills: [
        { skill: 'In-Fight + Attacker', why: 'Lleva Revolving Bunker y Rampage Ghost al techo de daño.' },
        { skill: 'Revenge', why: 'Se apila con su Ace Bonus de contraataque para destrozar oleadas en fase enemiga.' }
      ],
      stats: 'Melee (MEL) y Defense (DEF).',
      secretTip: 'Colócalo en Twin con Excellen para ganar bonificación de daño y acceso constante a Rampage Ghost.'
    },
    'sanger-2og': {
      role: 'Destructor Supremo de Jefes (Dygenguar)',
      skills: [
        { skill: 'In-Fight Nv.9 + Attacker', why: 'Convierte Tatsumaki Zankantou en el mayor pico de daño físico del juego.' },
        { skill: 'SP Up / E-Save', why: 'Permite lanzar Soul/Valor varias veces contra los jefes de la Guerra del Sello.' }
      ],
      stats: 'Todo a Melee (MEL).',
      secretTip: 'Activa Twin con Rätsel (Aussenseiter) para obtener +1 movimiento y Tatsumaki Zankantou instantáneo.'
    },
    'ibis-2og': {
      role: 'As Espacial Supersónico (Hyperion)',
      skills: [
        { skill: 'Continuous Action + Hit & Away', why: 'Aprovecha Move 9 del Hyperion para eliminar dos escuadrones por turno.' },
        { skill: 'Attacker', why: 'Eleva Maneuver GRaMXs a nivel de ataque de jefe-killer.' }
      ],
      stats: 'Evade (EVD) y Ranged (RNG).',
      secretTip: 'Usa los Spirits de Tsugumi y Sleigh para conservar el SP de Ibis exclusivamente para Valor y Zeal.'
    }
  };

  NS.UNIT_RECOMMENDATIONS['2og'] = unitRecs2og;
  NS.PILOT_RECOMMENDATIONS['2og'] = pilotRecs2og;

  var uKey;
  for (uKey in unitRecs2og) {
    if (Object.prototype.hasOwnProperty.call(unitRecs2og, uKey)) {
      NS.UNIT_RECOMMENDATIONS['2og:' + uKey] = unitRecs2og[uKey];
    }
  }
  var pKey;
  for (pKey in pilotRecs2og) {
    if (Object.prototype.hasOwnProperty.call(pilotRecs2og, pKey)) {
      NS.PILOT_RECOMMENDATIONS['2og:' + pKey] = pilotRecs2og[pKey];
    }
  }

  // ---------------------------------------------------------------------------
  // 4. ENCICLOPEDIA DE LORE (NS.LORE_DB)
  // ---------------------------------------------------------------------------
  NS.LORE_DB.storyActs['2og'] = [
    {
      act: 'ACTO I — PRÓLOGO DE LA GIAS Y LA CAÍDA DEL CIELO',
      title: 'Masou Kishin en HD y la Fuga del Ashe',
      chapters: 'Caps. 01–12',
      summary: 'La historia arranca en el reino subterráneo de La Gias, donde Masaki Andoh y los Señores Elementales (Cybuster, Granveil, Gaddess y Zamzeed) combaten una crisis que termina catapultando a los héroes de vuelta a la superficie. Simultáneamente, el misterioso joven Ing Egret escapa de las instalaciones de los Gaia Sabers a bordo del dañado Ashe, desencadenando la persecución de Amara y el Galilnagant.'
    },
    {
      act: 'ACTO II — LA GUERRA DEL SELLO (SEAL WAR)',
      title: 'Convergencia de Ruina, Guest, Proyecto Tsentr y Baral',
      chapters: 'Caps. 13–28',
      summary: 'Mientras la Federación Terrestre se fractura por la facción radical Gaia Sabers, cuatro amenazas convergen sobre la Tierra: la dimensión de desesperación Ruina desde la Antártida (perseguida por Joshua y Rimiana), el retorno de los alienígenas Guest, la conspiración del Proyecto Tsentr y AI1 (Hugo y Aqua), y el despertar del imperio ancestral Baral que inicia la Guerra del Sello.'
    },
    {
      act: 'ACTO III — FRENTES DIVIDIDOS: TIERRA, ESPACIO Y LA GIAS',
      title: 'Despertar del DaiRaiOh, Hyperion y Resonancia Sympatia',
      chapters: 'Caps. 29–42',
      summary: 'Las flotas del Hagane y el Hiryu Custom se dividen en tres frentes críticos. En la Tierra, Touma supera al Jinrai y despierta al DaiRaiOh mientras Joshua rescata a Rim para forjar el Forte Gigas; en el Espacio, Ibis y Sleigh culminan el sueño de Filio Presty con el Hyperion y Hugo perfecciona su máquina Tsentr; en La Gias, los Masou Kishin sellan la brecha subterránea.'
    },
    {
      act: 'ACTO IV — FÁBULA DE PERFECTIO Y EL RENACER DEL EXEXBEIN',
      title: 'El Fin de la Guerra del Sello',
      chapters: 'Caps. 43–62',
      summary: 'Con la convergencia total de todos los héroes, Ing supera su pasado como clon Egret y despierta al ExExbein para derrotar a Amara. La coalición abate a Eldy Mitte (AI1), destruye a Perfectio en Fabularis con el poder del Forte Gigas y, tras el renacer del Shin Ryukooh, derrumba el sello definitivo de Baral (Adamatron / Gan Eden), asegurando la libertad de la Tierra.'
    }
  ];

  NS.LORE_DB.keyCharacters['2og'] = [
    { name: 'Ing Egret', role: 'Protagonista', faction: 'Federación Terrestre / Hagane', pilotId: 'ing-2og', importance: 'Piloto del Ashe y del ExExbein; eje narrativo del conflicto contra Gaia Sabers y Amara.' },
    { name: 'Joshua & Rimiana Radcliff', role: 'Protagonistas (SRW D)', faction: 'Proyecto Geant', pilotId: 'joshua-2og', importance: 'Pilotos del Aile Chevalier y Forte Gigas; corazón dramático del arco de Ruina y Perfectio.' },
    { name: 'Hugo Medio & Aqua Centrum', role: 'Protagonistas (SRW MX)', faction: 'Tsentr Project', pilotId: 'hugo-2og', importance: 'Operadores del Cerberus Ignite / Garmraid Blaze en el enfrentamiento contra Eldy Mitte y AI1.' },
    { name: 'Touma Kanou', role: 'Protagonista (3rd Alpha)', faction: 'Proyecto DGG', pilotId: 'touma-2og', importance: 'Heredero espiritual de Sanger y piloto del DaiRaiOh frente al prototipo Jinrai.' },
    { name: 'Masaki Andoh', role: 'Señor Elemental', faction: 'La Gias', pilotId: 'masaki-2og', importance: 'Protagonista del prólogo de La Gias y líder de los Masou Kishin.' },
    { name: 'Perfectio & Baral', role: 'Antagonistas Supremos', faction: 'Ruina / Baral', pilotId: 'perfectio-pilot-2og', importance: 'Las dos fuerzas apocalípticas que definen el clímax de la Guerra del Sello.' }
  ];

  NS.LORE_DB.factions['2og'] = [
    { name: 'Flota Aliada (Hagane / Hiryu Custom / Kurogane)', type: 'Coalición Protagonista', summary: 'Fuerza combinada que reúne al SRX Team, ATX Team, Project TD, Proyecto Tsentr, DGG y los Masou Kishin contra la Guerra del Sello.' },
    { name: 'Gaia Sabers (GS)', type: 'Facción Federal Radical', summary: 'Organización militarista dentro de la Federación que busca controlar la Tierra mediante fuerza bruta, clones Egret y tecnología Balmar.' },
    { name: 'Ruina (Fabularis)', type: 'Invasores Dimensionales (SRW D)', summary: 'Entidades lideradas por Perfectio y los generales Melior Esse que emergen de la Antártida para sumir el mundo en la desesperación.' },
    { name: 'Baral / Gan Eden', type: 'Imperio Ancestral (3rd Alpha)', summary: 'Antiguos guardianes de la Tierra que desatan la Guerra del Sello para aislar al planeta y subyugar a la humanidad.' },
    { name: 'Guest (Zuvorg Alliance)', type: 'Fuerza Alienígena', summary: 'Imperio mercenario extraterrestre que regresa a la órbita terrestre aprovechando el caos político de la Federación.' },
    { name: 'Reino de Langran (La Gias)', type: 'Aliados Subterráneos', summary: 'Hogar de los cuatro Señores Elementales (Cybuster, Granveil, Gaddess y Zamzeed) que acuden en auxilio de la superficie.' }
  ];

  NS.LORE_DB.chronology['2og'] = [
    { era: 'Nov 2012 (PS3)', title: 'Estreno en Alta Definición de la Saga OG', desc: '2nd Super Robot Wars OG marca el debut de la franquicia OG en PlayStation 3 con sprites HD, fondos 3D dinámicos y Maximum Break HD.' },
    { era: 'Arco Prólogo', title: 'Crisis de La Gias y Fuga del Ashe', desc: 'Los Masou Kishin combaten en el mundo subterráneo mientras Ing escapa de los Gaia Sabers.' },
    { era: 'Guerra del Sello', title: 'Integración Canónica de SRW D, MX y 3rd Alpha', desc: 'Ruina, Proyecto Tsentr (AI1), DaiRaiOh y Baral se funden en una única campaña épica de 62 escenarios.' },
    { era: 'Clímax Final', title: 'Caída de Perfectio y del Sello de Baral', desc: 'ExExbein, Forte Gigas, Shin Ryukooh y los héroes OG cierran la Guerra del Sello abriendo paso hacia Moon Dwellers.' }
  ];

  // ---------------------------------------------------------------------------
  // 5. GUÍA MAESTRA GAMEFAQS-GRADE (NS.GUIDES_DB['2og'])
  // ---------------------------------------------------------------------------
  NS.GUIDES_DB['2og'] = {
    meta: {
      difficulty: 'Alta (Muy táctica en Hard y extrema en EX-Hard)',
      playtime: '65–85 h (62 escenarios + rutas bifurcadas)',
      coreMechanic: 'Maximum Break HD + Twin Battle System + Ability Slot System (3-Slot Matching)',
      overview: '2nd Super Robot Wars OG refina al límite el combate en parejas (Twin) introducido en OGs/OG Gaiden y añade el sistema Ability Slot de 3 ranuras. Dominar la sincronización de 3 Ability Slots iguales, los bonos de Twin y las ráfagas de Maximum Break de 4 unidades es indispensable para pulverizar a Perfectio, AI1 y Adamatron sin quedarte sin EN ni SP.',
      goldenRules: [
        'ABILITY SLOT SYSTEM (3-SLOT MATCHING): Nunca mezcles habilidades al azar. Cada piloto y unidad tiene 3 ranuras; al equipar 3 chips idénticos en la misma unidad (o en la pareja Twin combinada), activas la bonificación correspondiente (+10% Melee/Ranged, +10% Armor, EN Save, Move +1, etc.).',
        'MAXIMUM BREAK HD (4 UNIDADES): Requiere que el líder del Twin tenga la habilidad MB Activator (o 140+ Moral con unidad adyacente en rango) y dos parejas Twin colocadas una al lado de la otra. Dispara 4 armas simultáneas que ignoran reducciones de daño normales y perforan barreras antes del contraataque enemigo.',
        'TWIN ABILITY BONUSES: Cada piloto posee un Twin Spirit y una bonificación pasiva de pareja (ej. +10% daño Melee, +1 Move, +15% Evasión). Forma parejas complementarias (ej. Dygenguar + Aussenseiter, Alteisen Riese + Rein Weissritter, ExExbein + Hyperion).',
        'HERENCIA DE MEJORAS DEL ASHE: Invierte con confianza en el Ashe desde el Cap. 07; el 100% de sus barras de mejora pasan intactas al ExExbein en el Cap. 44.'
      ]
    },
    routeGuide: [
      {
        phase: 'PRÓLOGO Y FASE TEMPRANA (CAPS. 01–18)',
        recommended: 'Prioridad: Entrenar a Masaki, Ing y Joshua',
        title: 'La Gias, el Ashe y la Amenaza de Ruina',
        strategy: 'En La Gias usa a Cybuster para capturar todos los SR Points de límite de turnos. Al llegar a la superficie prioriza subir el Ashe (Ing) y el Aile Chevalier (Joshua) para no sufrir contra los primeros encuentros de Amara y los Melior Esse.',
        warning: 'No dejes pasar los combates directos de Ing contra Amara ni de Joshua contra Ruina si buscas todos los secretos.'
      },
      {
        phase: 'BIFURCACIÓN DE RUTAS (CAPS. 29–39)',
        recommended: '1.ª Partida: Ruta Tierra (Forte Gigas + DaiRaiOh + Kai)',
        title: 'Rutas Tierra / Espacio / La Gias',
        strategy: 'La Ruta Tierra concentra los secretos de Forte Gigas/Rim, DaiRaiOh, G-Bankaran y Gespenst Mk-II Custom. La Ruta Espacio brilla con el Proyecto Tsentr (Cerberus Ignite/Garmraid Blaze) y el Hyperion. La Ruta La Gias potencia a los Señores Elementales y otorga armas W-Gauge de élite.',
        warning: 'Revisa los derribos de Ing (50+), Joshua (50+) y Masaki (50+) antes de la convergencia del Cap. 41.'
      },
      {
        phase: 'ENDGAME Y JEFES FINALES (CAPS. 44–62)',
        recommended: 'Meta: Cadenas Maximum Break + Armor Breaker',
        title: 'Estrategia contra AI1, Perfectio y Baral (Adamatron)',
        strategy: '1) Contra AI1 (Eldy Mitte): evita ataques beam puros por su TE Absorber; usa ataques físicos/especiales (DaiRaiOh, Dygenguar, Alteisen Riese, Forte Gigas). 2) Contra Perfectio: limpia primero a los Melior Esse para bajar su aura, aplica Daunt (Excellen) y Armor Breaker, y encadena dos Maximum Break consecutivos (SRX + R-GUN + ExExbein + Forte Gigas) con Valor/Soul. 3) Contra Adamatron / Baral: reserva los Spirits de Zeal/Awaken y Hope para liquidar sus 240,000+ HP en un solo turno explosivo y neutralizar su regeneración.',
        warning: 'Perfectio y Adamatron tienen 2 acciones por turno y ataques MAP letales: usa Alert/Flash o Guard antes de cerrar el turno.'
      }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Armas (8–10 barras) y EN (7–8 barras) en ExExbein (Ashe), Dygenguar, SRX (R-1) y Forte Gigas.',
        '2.º Full Upgrade Bonus (FUB) en Cybuster, Alteisen Riese, DaiRaiOh y Cerberus Ignite / Garmraid Blaze.',
        '3.º Movilidad (+6 barras) en Hyperion, Rein Weissritter y Cybuster para dominar la fase enemiga.'
      ],
      pilotOrder: [
        'Continuous Action (連続行動) en Ing, Masaki e Ibis para arrasar mapas con SR Points exigentes.',
        'Attacker (+20% daño a 130+ Moral) y In-Fight / Gunfight en tus 6 destructores de jefes principales.',
        'MB Activator (si lo buscas en líderes extra) y SP Regenerate en Rim, Aqua, Lefina y Excellen.'
      ],
      economyTip: 'Combina Cyflash + Luck de Masaki y las parejas Twin con Bless (Rim, Aqua, Lefina) en cada jefe de Gaia Sabers, Ruina y Baral para financiar al menos 8 unidades con Full Upgrade Bonus antes del Cap. 53.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Protagonista / Francotirador T-Link', unit: 'ExExbein (Ing Egret)', unitId: 'exexbein-2og', why: 'Hereda mejoras del Ashe, tiene barrera T-Link, Continuous Action y un Black Hole Buster Cannon devastador en Maximum Break.', build: 'Slots: 3x Ranged Up | Parts: Mega Generator + Haro | PP: Continuous Action, Attacker, Gunfight.' },
      { tier: 'TIER S+', role: 'Destructor de Jefes (2 Pilotos)', unit: 'Forte Gigas (Joshua & Rim)', unitId: 'fortegigas-2og', why: 'Doble reserva de SP (Soul + Bless/Love), barrera defensiva y pegada absurda con Riot Buster y Final Break.', build: 'Slots: 3x Attack Up | Parts: Solar Panel + Booster | PP: Attacker, Hit & Away, SP Up.' },
      { tier: 'TIER S+', role: 'Combinado / Maximum Break', unit: 'Dygenguar + Aussenseiter', unitId: 'dygenguar-2og', why: 'La pareja Twin melee más brutal del juego: Tatsumaki Zankantou + Valor borra a cualquier jefe de Ruina o Baral.', build: 'Slots: 3x Melee Up | Parts: Solar Panel + Haro | PP: In-Fight Nv.9, Attacker.' },
      { tier: 'TIER S', role: 'Limpiador MAP / Economía', unit: 'Cybuster (Masaki Andoh)', unitId: 'cybuster-2og', why: 'Cyflash seguro + Move 9 resuelve el 80% de los SR Points de límite de turnos.', build: 'Slots: 3x EN Save | Parts: Megabooster + Solar Panel | PP: Continuous Action, Attacker.' },
      { tier: 'TIER S', role: 'Cañón Estratégico (3 Pilotos)', unit: 'SRX + R-GUN Powered', unitId: 'srx-2og', why: 'Tres bancos de SP y el ataque combinado más fuerte del juego (HTB Cannon) en Maximum Break.', build: 'Slots: 3x EN Save | Parts: EN Mega Generator | PP: Attacker, In-Fight, SP Regen en Aya.' }
    ],
    missables: [
      { title: 'Exbein Boxer / Gunner (Módulos AM)', when: 'Antes del Cap. 41', detail: 'Ing y Ryoto deben llegar a 50+ derribos antes de la convergencia de la Guerra del Sello.' },
      { title: 'Rescate completo de Rimiana y flags de Forte Gigas', when: 'Caps. 14, 23 y 32 (Ruta Tierra)', detail: 'Haz que Joshua luche siempre contra los Melior Esse y conecte personalmente con Rim en el Cap. 32.' },
      { title: 'Gespenst Mk-II Custom y G-Bankaran', when: 'Caps. 31–35 (Ruta Tierra)', detail: 'Entrena a Kai (45+ kills) y protege al G-Bankaran con Kota durante la defensa contra Baral.' }
    ],
    sources: ['Akurasu Wiki — 2nd Super Robot Wars OG', '2nd SRW OG Official Perfect Bible (Enterbrain)', 'GameFAQs 2nd OG Mechanics & Secrets FAQ']
  };

  // ---------------------------------------------------------------------------
  // 6. ATAQUES COMBINADOS, HISTORIAL Y COBERTURA ESPERADA
  // ---------------------------------------------------------------------------
  NS.COMBAT_DB.combinedAttacks['2og'] = [
    { name: 'Hyper Tronium Buster Cannon (HTB Cannon)', participants: 'SRX + R-GUN Powered', atk: 7600, range: '2-8', cost: '100 EN', req: 'SRX y R-GUN Powered adyacentes · Moral 140', effect: 'El ataque combinado de energía más potente de 2nd OG; ideal para abrir un Maximum Break HD.', status: 'Verified' },
    { name: 'Tatsumaki Zankantou', participants: 'Dygenguar + Aussenseiter', atk: 7400, range: '1-2', cost: '80 EN', req: 'Dygenguar y Aussenseiter adyacentes · Moral 135', effect: 'Sanger cabalga a Aussenseiter en modo Pferd y parte en dos al objetivo con golpe crítico masivo.', status: 'Verified' },
    { name: 'Rampage Ghost', participants: 'Alteisen Riese + Rein Weissritter', atk: 6800, range: '1-2', cost: '60 EN', req: 'Kyosuke y Excellen adyacentes (o en Twin) · Moral 130', effect: 'Asalto coordinado económico y letal de alta tasa crítica.', status: 'Verified' },
    { name: 'Twin Bird Strike', participants: 'Wildwurger + Wildfalken', atk: 6400, range: '1-3', cost: '50 EN', req: 'Arado y Seolla adyacentes · Moral 125', effect: 'Ataque veloz de perforación de barrera muy eficiente en parejas Twin.', status: 'Verified' },
    { name: 'Formation R / Twin Resonance (Forte Gigas)', participants: 'Aile Chevalier + Blanche Neige (Forte Gigas)', atk: 6500, range: '1-3', cost: '75 EN', req: 'Joshua y Rimiana combinados · Moral 130', effect: 'Resonancia Sympatia Final Break que destroza defensas de Ruina.', status: 'Verified' }
  ];

  var unitsList = NS.GAMES_DB['2og'].units;
  var i;
  for (i = 0; i < unitsList.length; i++) {
    var u = unitsList[i];
    NS.UNIT_HISTORY['2og:' + u.id] = {
      debut: u.id === 'exexbein-2og' || u.id === 'galilnagant-2og' ? '2nd Super Robot Wars OG (PS3, 2012)' : 'Integrado en HD en 2nd Super Robot Wars OG (PS3, 2012)',
      development: 'Representa la cumbre tecnológica y artística de la era HD de B.B. Studio en PS3, integrando sistemas Twin, Ability Slots y animaciones cinemáticas 2D/3D.',
      campaignRole: u.lore,
      sagaLegacy: 'Pieza imprescindible de la Guerra del Sello que conecta OG Gaiden con Super Robot Wars OG: The Moon Dwellers.'
    };
  }

  var pilotsList = NS.GAMES_DB['2og'].pilots;
  var j;
  for (j = 0; j < pilotsList.length; j++) {
    var p = pilotsList[j];
    NS.PILOT_HISTORY['2og:' + p.id] = {
      debut: p.id === 'ing-2og' || p.id === 'amara-2og' ? '2nd Super Robot Wars OG (PS3, 2012)' : 'Canonizado en HD en 2nd Super Robot Wars OG (PS3, 2012)',
      background: 'Figura clave de la Guerra del Sello (' + p.faction + '), con perfil táctico y diálogo completamente doblado en la edición de PlayStation 3.',
      campaignRole: p.bio,
      sagaLegacy: 'Consolida la fusión de los elencos originales de SRW D, SRW MX, 3rd Alpha y Masou Kishin dentro de la línea principal Original Generation.'
    };
  }

  NS.EXPECTED_COVERAGE['2og'] = {
    units: 19,
    pilots: 18,
    scenarios: 18,
    weapons: 81,
    parts: 30,
    secrets: 7,
    achievements: 6
  };
})(window);
