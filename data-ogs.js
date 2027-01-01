/* =============================================================================
 * SRW WoD — BASE DE DATOS: SUPER ROBOT WARS OG: ORIGINAL GENERATIONS (PS2, 2007)
 * Enciclopedia táctica integral del remake definitivo de PlayStation 2 que
 * reúne OG1 Remake, OG2 Remake y el prólogo inédito OG2.5 (Unified Wisdom).
 * Incluye Twin Battle System, Twin Spirits, Maximum Break, Overkill, 17 mechas,
 * 19 pilotos (Jugables, Enemigos y NPC), 18 escenarios clave, 7 secretos
 * Akurasu-grade, guía GameFAQs completa, lore, recomendaciones e historial.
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
  // 1. REGISTRO PRINCIPAL DE OGs (PS2, 2007)
  // ---------------------------------------------------------------------------
  NS.GAMES_DB.ogs = {
    id: 'ogs',
    shortCode: 'OGs',
    title: 'Super Robot Wars OG: Original Generations',
    jpTitle: 'スーパーロボット大戦OG ORIGINAL GENERATIONS',
    platform: 'PlayStation 2 (PS2)',
    year: 2007,
    era: 'Saga OG · Remakes PS2',
    developer: 'Banpresto / Tose',
    publisher: 'Banpresto',
    accent: 'sky',
    maxUpgradeBars: 10,
    hasSpecialMode: true,
    raGameId: 20512,
    features: {
      wGauge: true,
      parts: true,
      pp: true,
      bm: true,
      combos: true,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: 'REMAKE DEFINITIVO PS2 · TWIN BATTLE SYSTEM, MAXIMUM BREAK, ART-1 Y OG2.5 — 2007',
    heroDesc: 'Obra maestra de PlayStation 2 que reconstruye íntegramente OG1 y OG2 con sprites de alta resolución, voces completas, escenarios 3D de cámara dinámica y el prólogo inédito OG2.5 (Unified Wisdom). Introdujo el Twin Battle System, Twin Spirit Commands, Maximum Break, Weapon Overkill y debuts clave como el ART-1 y el Compatible Kaiser.',
    featuredUnitIds: ['art-1-ogs', 'alteisen-riese-ogs', 'dygenguar-ogs', 'srx-ogs'],
    featuredPilotIds: ['kyosuke-ogs', 'ryusei-ogs', 'lamia-ogs', 'sanger-ogs'],

    // -------------------------------------------------------------------------
    // UNIDADES / MECHAS DE OGs (PS2) — 17 UNIDADES ICÓNICAS
    // -------------------------------------------------------------------------
    units: [
      {
        id: 'art-1-ogs', name: 'ART-1', code: 'ART-1', jp: 'ART-1 (アドバンスド・リアル・パーソナルトルーパー・タイプ1)', romaji: 'Advanced Real Personal Trooper Type-1', aliases: ['ART-Wing', 'R-1 Kai'],
        type: 'Personal Trooper Avanzado (Debut OGs PS2)', faction: 'SRX Team', pilotId: 'ryusei-ogs', height: '19.4m', weight: '54.2t',
        stats: { hp: 4600, en: 185, move: 8, mob: 132, armor: 1350, size: 'M', wSpace: 80, cost: 6200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Exclusivo OGs PS2 (Sustituye al R-1 en OG2)', 'Transform (ART-Wing)', 'T-Link Field', 'Twin System Compatible'],
        weapons: [
          { name: 'Chain Saw Tonfa', tags: ['M', 'P'], atk: 3200, range: '1', hit: '+45', crit: '+35', cost: '0', will: '-' },
          { name: 'Boosted Rifle H', tags: ['R', 'P'], atk: 3600, range: '1-5', hit: '+35', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'HMPM (High Maneuverability Plasma Missile)', tags: ['R', 'ALL'], atk: 3900, range: '2-6', hit: '+30', crit: '+15', cost: '8 Bal', will: '105' },
          { name: 'T-Link Blade Knuckle', tags: ['M', 'P', 'B'], atk: 4700, range: '1-2', hit: '+40', crit: '+30', cost: '30 EN', will: '115' },
          { name: 'T-Link Ripper (ART)', tags: ['R', 'P', 'B'], atk: 5100, range: '1-5', hit: '+45', crit: '+30', cost: '35 EN', will: '120' },
          { name: 'ART-Wing Buster Cannon', tags: ['R', 'B'], atk: 5500, range: '2-7', hit: '+30', crit: '+25', cost: '50 EN', will: '130' }
        ],
        lore: 'Estreno absoluto de OGs PS2 en la campaña de OG2: construido en secreto por Mao Industries y Kirk Hamill como banco de pruebas para el Proyecto Banpreios, combina la estructura del R-1 con un Motor Tronium compacto y rango S en Aire y Espacio.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'Exclusivo de PS2 OGs en el arco de OG2 (en GBA OG2 Ryusei mantenía el R-1 estándar hasta formar el SRX). No se combina en SRX.'
      },
      {
        id: 'alteisen-riese-ogs', name: 'Alteisen Riese', code: 'PTX-003C-SP1', jp: 'アルトアイゼン・リーゼ', romaji: 'Arutoaizen Riize', aliases: ['Riese', 'Old Iron Giant'],
        type: 'Personal Trooper de Asalto Pesado', faction: 'ATX Team', pilotId: 'kyosuke-ogs', height: '22.8m', weight: '102.4t',
        stats: { hp: 6200, en: 165, move: 6, mob: 100, armor: 2050, size: 'M', wSpace: 60, cost: 7200 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Heavy Armor Frame', 'Tesla Drive (Vuelo en PS2)', 'Rampage Ghost HD Partner', 'Overkill Specialist'],
        weapons: [
          { name: '5-Barrel Autocannon', tags: ['R', 'P'], atk: 2700, range: '1-3', hit: '+45', crit: '+20', cost: '12 Bal', will: '-' },
          { name: 'Plasma Horn', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+40', crit: '+35', cost: '10 EN', will: '-' },
          { name: 'Avalanche Claymore', tags: ['M', 'P', 'ALL'], atk: 4300, range: '1-2', hit: '+35', crit: '+30', cost: '4 Bal', will: '110' },
          { name: 'Revolving Bunker', tags: ['M', 'P', 'B'], atk: 4900, range: '1', hit: '+35', crit: '+50', cost: '6 Bal', will: '115' },
          { name: 'Aerial Claymore', tags: ['M', 'P', 'B'], atk: 5400, range: '1-2', hit: '+30', crit: '+45', cost: '2 Bal', will: '125' },
          { name: 'Rampage Ghost (OGs HD)', tags: ['M', 'P', 'COMB', 'B'], atk: 6400, range: '1-2', hit: '+35', crit: '+40', cost: '55 EN', will: '130' }
        ],
        lore: 'Reconstrucción radical del Alteisen dañada por los Einst, impulsada con piezas del PTX-007-03 y un Revolving Bunker colosal. En PS2 OGs su Rampage Ghost estrena una coreografía cinematográfica icónica junto al Rein Weissritter.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'En OGs PS2 Avalanche Claymore cuenta con atributo ALL para barrer escuadrones Twin completos.'
      },
      {
        id: 'rein-weissritter-ogs', name: 'Rein Weissritter', code: 'PTX-007-03UN', jp: 'ライン・ヴァイスリッター', romaji: 'Rain Vaisurittaa', aliases: ['Pure White Knight'],
        type: 'Personal Trooper Einst-Fusion', faction: 'ATX Team', pilotId: 'excellen-ogs', height: '21.7m', weight: '62.5t',
        stats: { hp: 5100, en: 185, move: 8, mob: 135, armor: 1350, size: 'M', wSpace: 60, cost: 6800 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['HP Regen (S)', 'EN Regen (S)', 'Flight', 'Rampage Ghost HD Partner'],
        weapons: [
          { name: '3-Barrel Beam Cannon', tags: ['R', 'P'], atk: 2900, range: '1-4', hit: '+45', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Split Beam', tags: ['R', 'ALL'], atk: 3700, range: '2-6', hit: '+35', crit: '+20', cost: '20 EN', will: '105' },
          { name: 'Howling Launcher B', tags: ['R', 'P'], atk: 4200, range: '1-5', hit: '+40', crit: '+25', cost: '15 EN', will: '110' },
          { name: 'Howling Launcher E', tags: ['R', 'B'], atk: 4900, range: '2-7', hit: '+35', crit: '+30', cost: '30 EN', will: '115' },
          { name: 'Howling Launcher X', tags: ['R', 'B'], atk: 5400, range: '2-8', hit: '+35', crit: '+35', cost: '45 EN', will: '125' },
          { name: 'Rampage Ghost (OGs HD)', tags: ['M', 'P', 'COMB', 'B'], atk: 6400, range: '1-2', hit: '+35', crit: '+40', cost: '55 EN', will: '130' }
        ],
        lore: 'El Weissritter transformado orgánicamente por Alfimi y los Einst tras el secuestro de Excellen. Conserva HP/EN Regen nativos y empuña el devastador Howling Launcher de tres modos para respaldar a Kyosuke.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'En Twin Battle System hace pareja perfecta con Alteisen Riese o como francotirador móvil con Hit & Away.'
      },
      {
        id: 'srx-ogs', name: 'SRX', code: 'SRX-00', jp: 'SRX (スーパーロボットXタイプ)', romaji: 'Super Robot X-Type', aliases: ['Variable Formation'],
        type: 'Super Robot Combinado', faction: 'SRX Team', pilotId: 'ryusei-ogs', height: '51.2m', weight: '388.8t',
        stats: { hp: 9200, en: 280, move: 6, mob: 98, armor: 2250, size: '2L', wSpace: 0, cost: 14000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Telekinesis Field', 'EN Regen (S)', '3-Pilot SP Pool (Ryusei/Rai/Aya)', 'Variable Formation'],
        weapons: [
          { name: 'Hi-Finger Launcher', tags: ['R', 'P', 'ALL'], atk: 4000, range: '1-5', hit: '+35', crit: '+15', cost: '25 EN', will: '110' },
          { name: 'Z.O. Sword', tags: ['M', 'P', 'B'], atk: 4700, range: '1', hit: '+40', crit: '+30', cost: '20 EN', will: '115' },
          { name: 'Dominion Ball', tags: ['R', 'B'], atk: 5200, range: '2-6', hit: '+30', crit: '+20', cost: '45 EN', will: '125' },
          { name: 'Tenjou Tenge Nendou Hasaiken', tags: ['M', 'P', 'B'], atk: 6100, range: '1', hit: '+35', crit: '+35', cost: '65 EN', will: '135' },
          { name: 'HTB Cannon', tags: ['R', 'COMB', 'B'], atk: 7200, range: '2-7', hit: '+30', crit: '+30', cost: '100 EN', will: '140' }
        ],
        lore: 'La forma definitiva del Proyecto SRX en PS2: conserva las reservas de Spirit de Ryusei, Rai y Aya, hereda mejoras de los tres componentes y desata el mítico Hyper Tronium Buster Cannon junto al R-GUN Powered.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'En OGs PS2 puede desplegarse como unidad única masiva y participar en cadenas de Maximum Break.'
      },
      {
        id: 'r-gun-powered-ogs', name: 'R-GUN Powered', code: 'RW-1P', jp: 'R-GUNパワード', romaji: 'R-GUN Pawaado', aliases: ['ARGAN', 'Metal Genocider'],
        type: 'Personal Trooper Especial', faction: 'SRX Team', pilotId: 'ryusei-ogs', height: '19.5m', weight: '62.3t',
        stats: { hp: 4800, en: 200, move: 7, mob: 120, armor: 1400, size: 'M', wSpace: 80, cost: 5800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Transform (Metal Genocider)', 'HTB Cannon Partner', 'Twin Sub-Unit Ideal'],
        weapons: [
          { name: 'Beam Katarsword', tags: ['M', 'P'], atk: 3000, range: '1', hit: '+45', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Twin Magna Rifle', tags: ['R', 'P'], atk: 3400, range: '1-5', hit: '+35', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'Hi-Twin Launcher', tags: ['R', 'ALL', 'B'], atk: 4600, range: '2-7', hit: '+30', crit: '+20', cost: '35 EN', will: '115' },
          { name: 'HTB Cannon (Partner)', tags: ['R', 'COMB', 'B'], atk: 7200, range: '2-7', hit: '+30', crit: '+30', cost: '80 EN', will: '140' }
        ],
        lore: 'Cuarta unidad del Proyecto SRX pilotada por Viletta Badim o Mai Kobayashi. Su modo Metal Genocider se acopla al SRX para disparar el HTB Cannon, capaz de perforar cualquier barrera Einst o Inspector.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'En OG1 Remake debe derribarse en el Ep. 30 para conservarse; en OG2 Remake regresa automáticamente.'
      },
      {
        id: 'dygenguar-ogs', name: 'Dygenguar', code: 'DGG-XAM1', jp: 'ダイゼンガー', romaji: 'Daizengaa', aliases: ['Dynamic General Guardian Unit 1', 'Daizengar'],
        type: 'Super Robot (Dynamic General Guardian)', faction: 'Earth Cradle / Hagane', pilotId: 'sanger-ogs', height: '55.4m', weight: '148.6t',
        stats: { hp: 8800, en: 220, move: 6, mob: 96, armor: 2400, size: '2L', wSpace: 0, cost: 9200 },
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Direct Motion Link (DML)', 'Zankantou Colosal', 'Tatsumaki Zankantou Partner', 'Boss Killer #1'],
        weapons: [
          { name: 'General Blaster', tags: ['R', 'P'], atk: 3400, range: '1-4', hit: '+35', crit: '+15', cost: '15 EN', will: '-' },
          { name: 'Guardian\'s Sword', tags: ['M', 'P'], atk: 3900, range: '1', hit: '+40', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Zankantou: Daisharin', tags: ['M', 'P', 'ALL'], atk: 4600, range: '1-3', hit: '+35', crit: '+30', cost: '25 EN', will: '110' },
          { name: 'Zankantou: Raikou Giri', tags: ['M', 'P', 'B'], atk: 5400, range: '1', hit: '+35', crit: '+35', cost: '40 EN', will: '120' },
          { name: 'Zankantou: Unyou no Tachi', tags: ['M', 'P', 'B'], atk: 6200, range: '1-2', hit: '+35', crit: '+45', cost: '60 EN', will: '130' },
          { name: 'Tatsumaki Zankantou', tags: ['M', 'P', 'COMB', 'B'], atk: 7500, range: '1-3', hit: '+40', crit: '+45', cost: '85 EN', will: '140' }
        ],
        lore: 'Primer Dynamic General Guardian diseñado por Bian Zoldark específicamente para el estilo Jigen-ryu de Sanger Zonvolt. En PS2 OGs sus animaciones de Unyou no Tachi y Tatsumaki Zankantou junto al Aussenseiter son legendarias.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'El mayor pico de daño cuerpo a cuerpo de todo OGs PS2 cuando se combina con Valor + In-Fight + Maximum Break.'
      },
      {
        id: 'aussenseiter-ogs', name: 'Aussenseiter', code: 'DGG-XAM2', jp: 'アウセンザイター', romaji: 'Ausenzaitaa', aliases: ['DGG-XAM2', 'Trombe', 'Pferd'],
        type: 'Super Robot de Alta Movilidad', faction: 'Independiente / Hagane', pilotId: 'ratsel-ogs', height: '55.3m', weight: '139.2t',
        stats: { hp: 7200, en: 215, move: 8, mob: 126, armor: 1850, size: 'L', wSpace: 0, cost: 8600 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Transform (Pferd Mode)', 'Tema Musical Trombe! Override', 'Tatsumaki Zankantou Partner'],
        weapons: [
          { name: 'Schulter Platte', tags: ['R', 'P'], atk: 3400, range: '1-5', hit: '+45', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Lanze Kanone', tags: ['R', 'P'], atk: 4200, range: '1-6', hit: '+40', crit: '+25', cost: '20 EN', will: '105' },
          { name: 'Sturm Angriff', tags: ['R', 'ALL', 'B'], atk: 5200, range: '2-7', hit: '+35', crit: '+30', cost: '45 EN', will: '120' },
          { name: 'Tatsumaki Zankantou', tags: ['M', 'P', 'COMB', 'B'], atk: 7500, range: '1-3', hit: '+40', crit: '+45', cost: '85 EN', will: '140' }
        ],
        lore: 'Segundo Dynamic General Guardian, diseñado para el disparo de precisión a larga distancia y transformarse en el corcel mecánico Pferd sobre el que cabalga el Dygenguar durante el Tatsumaki Zankantou.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'Pareja Twin casi obligatoria de Dygenguar: aporta +Move y +Mob a Sanger además del ataque combinado.'
      },
      {
        id: 'cybuster-ogs', name: 'Cybuster', code: 'AGX-05', jp: 'サイバスター', romaji: 'Saibasutaa', aliases: ['Elemental Lord of Wind', 'Cybird'],
        type: 'Masou Kishin (Señor Elemental)', faction: 'La Gias', pilotId: 'masaki-ogs', height: '28.48m', weight: '38.4t',
        stats: { hp: 5400, en: 205, move: 9, mob: 138, armor: 1450, size: 'M', wSpace: 0, cost: 6800 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (Cybird)', 'Prana Converter', 'Cyflash (MAP Seguro Solo Enemigos)'],
        weapons: [
          { name: 'Discutter', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+45', crit: '+35', cost: '0', will: '-' },
          { name: 'High Familiar', tags: ['R', 'ALL'], atk: 3900, range: '2-6', hit: '+40', crit: '+25', cost: '20 EN', will: '110' },
          { name: 'Cyflash', tags: ['R', 'MAP'], atk: 3800, range: '1-5', hit: '+35', crit: '+20', cost: '45 EN', will: '120' },
          { name: 'Akashic Buster', tags: ['M', 'P', 'B'], atk: 5300, range: '1-3', hit: '+40', crit: '+30', cost: '45 EN', will: '125' },
          { name: 'Cosmo Nova', tags: ['R', 'B'], atk: 6300, range: '2-6', hit: '+35', crit: '+35', cost: '2 Bal', will: '140' }
        ],
        lore: 'Señor Elemental del Viento de La Gias. En OGs PS2 brilla doblemente: Cyflash barre parejas Twin enemigas sin dañar aliados y Cosmo Nova remata jefes con una animación estelar espectacular.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'El mejor limpiador de mapas tanto en OG1 Remake como en OG2 Remake y OG2.5.'
      },
      {
        id: 'vysaga-ogs', name: 'Vysaga', code: 'VR-02', jp: 'ヴァイサーガ', romaji: 'Vaisaagaa', aliases: ['Vaisaga', 'Shadow-Mirror Blade'],
        type: 'Personal Trooper Especial (Secreto)', faction: 'Shadow-Mirror → ATX Team', pilotId: 'lamia-ogs', height: '21.8m', weight: '61.2t',
        stats: { hp: 5200, en: 185, move: 7, mob: 136, armor: 1550, size: 'M', wSpace: 60, cost: 7000 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Bunshin (Mirror Image 50% Evasión a 130+ Will)', 'Beam Coat', 'Unidad Secreta OG2'],
        weapons: [
          { name: 'Rekka Blade', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+45', crit: '+35', cost: '0', will: '-' },
          { name: 'Gouha Kishinken', tags: ['R', 'ALL'], atk: 4100, range: '1-5', hit: '+35', crit: '+25', cost: '25 EN', will: '110' },
          { name: 'Kouryuuzan', tags: ['M', 'P', 'B'], atk: 5300, range: '1', hit: '+40', crit: '+40', cost: '35 EN', will: '120' },
          { name: 'Ougi: Kouryuuzan', tags: ['M', 'P', 'B'], atk: 6000, range: '1-2', hit: '+35', crit: '+45', cost: '55 EN', will: '130' }
        ],
        lore: 'Prototipo cuerpo a cuerpo de Shadow-Mirror con estética samurái oculto tras la cadena secreta de Lamia en OG2 Remake. Combina Bunshin (50% evasión absoluta) con Beam Coat y espadas letales.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'Alternativa secreta al Angelg/Ashsaviour en OG2 Remake; considerada ampliamente la mejor montura de Lamia.'
      },
      {
        id: 'wildwurger-ogs', name: 'Wildwurger', code: 'PTX-015R', jp: 'ビルトビルガー', romaji: 'Birutobirugaa', aliases: ['Wurger', 'High Mobility Assault'],
        type: 'Personal Trooper de Asalto (The School)', faction: 'ATX Team / The School', pilotId: 'arado-ogs', height: '21.6m', weight: '68.4t',
        stats: { hp: 5100, en: 165, move: 7, mob: 118, armor: 1650, size: 'M', wSpace: 80, cost: 5800 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Jacket Armor (Purge opcional)', 'Twin Bird Strike Partner', 'Sinergia Wildfalken'],
        weapons: [
          { name: 'M90 Assault Machine Gun', tags: ['R', 'P'], atk: 2700, range: '1-4', hit: '+45', crit: '+15', cost: '12 Bal', will: '-' },
          { name: 'Cold Metal Sword', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Victium Cannon', tags: ['R', 'ALL'], atk: 3800, range: '2-6', hit: '+35', crit: '+20', cost: '20 EN', will: '105' },
          { name: 'Stag Beetle Crusher', tags: ['M', 'P', 'B'], atk: 4900, range: '1', hit: '+35', crit: '+40', cost: '35 EN', will: '120' },
          { name: 'Twin Bird Strike', tags: ['M', 'P', 'COMB', 'B'], atk: 6200, range: '1-3', hit: '+40', crit: '+35', cost: '55 EN', will: '130' }
        ],
        lore: 'Contraparte de combate cercano del proyecto Wild de Mao Industries. Pilotado por Arado Balanga, forma junto al Wildfalken de Seolla una pareja Twin imparable con Twin Bird Strike.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'En OGs PS2 el par Wildwurger + Wildfalken es una de las parejas Twin más económicas y letales de OG2.'
      },
      {
        id: 'wildfalken-ogs', name: 'Wildfalken', code: 'PTX-016L', jp: 'ビルトファルケン', romaji: 'Birutofaruken', aliases: ['Falken'],
        type: 'Personal Trooper de Alta Velocidad', faction: 'ATX Team / The School', pilotId: 'seolla-ogs', height: '21.1m', weight: '51.8t',
        stats: { hp: 4400, en: 165, move: 8, mob: 136, armor: 1200, size: 'M', wSpace: 80, cost: 5600 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Tesla Drive (Vuelo)', 'Twin Bird Strike Partner', 'Alta Evasión'],
        weapons: [
          { name: 'Roche Saber', tags: ['M', 'P'], atk: 3000, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Split Missile', tags: ['R', 'ALL'], atk: 3400, range: '1-5', hit: '+40', crit: '+15', cost: '8 Bal', will: '-' },
          { name: 'Oxtongue Rifle W', tags: ['R', 'P'], atk: 4300, range: '1-6', hit: '+40', crit: '+30', cost: '25 EN', will: '115' },
          { name: 'Twin Bird Strike', tags: ['M', 'P', 'COMB', 'B'], atk: 6200, range: '1-3', hit: '+40', crit: '+35', cost: '55 EN', will: '130' }
        ],
        lore: 'Unidad hermana ligera del Wildwurger equipada con Tesla Drive y el Oxtongue Rifle. Tras rescatar a Seolla Schweizer del control de Neue DC, se convierte en el alma gemela táctica de Arado.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'Excelente movilidad y cobertura de tiro; emparejarla con Arado activa bonos de relación y Twin Bird Strike.'
      },
      {
        id: 'hyperion-ogs', name: 'Hyperion', code: 'YAMD-01H', jp: 'ハイペリオン', romaji: 'Haiperion', aliases: ['Project TD', 'Altairion + Vegaion'],
        type: 'Armored Module Combinado (Project TD)', faction: 'Project TD / Hiryu Custom', pilotId: 'ibis-ogs', height: '27.4m', weight: '62.8t',
        stats: { hp: 6200, en: 230, move: 9, mob: 142, armor: 1550, size: 'M', wSpace: 0, cost: 7800 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Combinación Altairion + Vegaion', '2 Pilotos (Ibis + Sleigh/Tsugumi)', 'G-Territory', 'Maneuver GRaMXs'],
        weapons: [
          { name: 'Sonic Saber', tags: ['M', 'P'], atk: 3500, range: '1', hit: '+45', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Burst Railgun', tags: ['R', 'P', 'ALL'], atk: 4200, range: '1-6', hit: '+40', crit: '+20', cost: '15 EN', will: '110' },
          { name: 'Sonic Driver', tags: ['M', 'P', 'B'], atk: 5400, range: '1-3', hit: '+40', crit: '+35', cost: '40 EN', will: '125' },
          { name: 'Maneuver GRaMXs', tags: ['M', 'P', 'B'], atk: 6500, range: '1-4', hit: '+40', crit: '+40', cost: '75 EN', will: '135' }
        ],
        lore: 'Culminación del sueño espacial de Filio Presty: la fusión en vuelo del Altairion (Ibis y Tsugumi) con el Vegaion (Sleigh Presty). Alcanza velocidades interestelares y dispone de tres pilotos de soporte en cabina.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'En OGs PS2 debuta plenamente en la recta final de OG2 Remake y continúa activo en OG2.5.'
      },
      {
        id: 'compatible-kaiser-ogs', name: 'Compatible Kaiser', code: 'CK-01', jp: 'コンパチブルカイザー', romaji: 'Konpachiburu Kaizaa', aliases: ['Kaiser', 'Fighter Roar'],
        type: 'Super Robot de Combate (Debut OG2.5)', faction: 'Equipo Roar / Coalición', pilotId: 'kota-ogs', height: '42.6m', weight: '185.0t',
        stats: { hp: 8200, en: 210, move: 6, mob: 98, armor: 2150, size: 'L', wSpace: 0, cost: 8000 },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Debut Mundial en OG2.5 (2007)', 'Over Kaiser Sword', 'Espíritu Héroe Tokusatsu'],
        weapons: [
          { name: 'Kaiser Boomerang', tags: ['R', 'P'], atk: 3500, range: '1-4', hit: '+40', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Spiral Knuckle', tags: ['M', 'P'], atk: 4100, range: '1-3', hit: '+35', crit: '+30', cost: '20 EN', will: '110' },
          { name: 'Kaiser Burst', tags: ['R', 'ALL'], atk: 4700, range: '2-6', hit: '+30', crit: '+25', cost: '35 EN', will: '120' },
          { name: 'Kaiser Tornado', tags: ['M', 'P', 'B'], atk: 5600, range: '1-2', hit: '+35', crit: '+35', cost: '50 EN', will: '130' },
          { name: 'Over Kaiser Sword', tags: ['M', 'P', 'B'], atk: 6400, range: '1', hit: '+35', crit: '+40', cost: '65 EN', will: '135' }
        ],
        lore: 'Estreno triunfal de la serie The Great Battle en el universo Original Generation a través del episodio OG2.5. Pilotado por Kota Azuma (Fighter Roar), anticipa los acontecimientos de SRW OG Gaiden.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'Jugable exclusivamente en el arco OG2.5: Unified Wisdom de OGs PS2.'
      },
      {
        id: 'huckebein-boxer-ogs', name: 'Huckebein Mk-III (Boxer / Gunner)', code: 'RTX-011', jp: 'ヒュッケバインMk-III (ボクサー / ガンナー)', romaji: 'Hyukkebain Mk-III Bokusaa / Gannaa', aliases: ['AM Boxer', 'AM Gunner'],
        type: 'Personal Trooper Modular (AM Frame)', faction: 'Mao Industries / Hagane', pilotId: 'ryusei-ogs', height: '21.0m / 36.2m', weight: '65.4t / 192.0t',
        stats: { hp: 7200, en: 215, move: 7, mob: 112, armor: 1950, size: 'L', wSpace: 60, cost: 7400 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Cambio Modular Boxer (Melee) / Gunner (Rango)', 'G-Territory', 'Full Impact Cannon (ALL)'],
        weapons: [
          { name: 'Fang Slasher', tags: ['R', 'P'], atk: 3500, range: '1-5', hit: '+45', crit: '+25', cost: '15 EN', will: '-' },
          { name: 'Geist Knuckle (Boxer)', tags: ['M', 'P'], atk: 4300, range: '1', hit: '+40', crit: '+35', cost: '20 EN', will: '110' },
          { name: 'G-Sword Diver (Boxer)', tags: ['M', 'P', 'B'], atk: 5700, range: '1-2', hit: '+35', crit: '+40', cost: '55 EN', will: '130' },
          { name: 'Full Impact Cannon (Gunner)', tags: ['R', 'ALL', 'B'], atk: 5900, range: '2-8', hit: '+35', crit: '+30', cost: '65 EN', will: '130' }
        ],
        lore: 'Cúspide de la familia Huckebein desarrollada por Mao Industries para Ryoto Hikawa y Rio Mei Long. Puede acoplarse al armazón pesado AM Boxer (combate cuerpo a cuerpo brutal) o a la plataforma espacial AM Gunner (artillería de largo alcance).',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'En OGs PS2 tanto Boxer como Gunner se convierten en piezas clave para romper parejas Twin en OG2 Remake.'
      },
      {
        id: 'ryukooh-ogs', name: 'Ryukooh / Koryuoh', code: 'CHOUKIJIN-01', jp: '龍虎王 / 虎龍王', romaji: 'Ryuukoou / Koryuuou', aliases: ['Dragon Tiger King', 'Grungust Type-3'],
        type: 'Super Robot Místico (Choukijin)', faction: 'Choukijin / ATX Team', pilotId: 'kusuha-ogs', height: '50.0m', weight: '260.0t',
        stats: { hp: 9000, en: 245, move: 7, mob: 112, armor: 2250, size: '2L', wSpace: 0, cost: 9000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Cambio de Forma Ryukooh (Kusuha) ↔ Koryuoh (Bullet)', 'HP Regen (S)', 'EN Regen (S)', '2 Pilotos en Cabina'],
        weapons: [
          { name: 'Ryuou Bakuraiha (Ryukooh)', tags: ['R', 'ALL'], atk: 4300, range: '2-6', hit: '+35', crit: '+25', cost: '30 EN', will: '115' },
          { name: 'Ryuou Habakiri (Ryukooh)', tags: ['M', 'P', 'B'], atk: 6100, range: '1-2', hit: '+35', crit: '+40', cost: '65 EN', will: '130' },
          { name: 'Sonic Javelin (Koryuoh)', tags: ['M', 'P'], atk: 4600, range: '1-3', hit: '+45', crit: '+35', cost: '25 EN', will: '110' },
          { name: 'Tiger Fang Ranbu (Koryuoh)', tags: ['M', 'P', 'B'], atk: 6000, range: '1-2', hit: '+40', crit: '+45', cost: '60 EN', will: '130' }
        ],
        lore: 'Nacido cuando los dioses mecánicos ancestrales Ryuohki y Koohki se fusionaron con el núcleo del Grungust Type-3 de Kusuha y Bullet. Alterna libremente entre la fuerza mística del Ryukooh y la velocidad relámpago del Koryuoh.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'Dos reservas completas de Spirit Commands + HP/EN Regen lo vuelven uno de los mejores todoterreno de OG2 Remake.'
      },
      {
        id: 'zweizergain-ogs', name: 'Zweizergain', code: 'EG-X', jp: 'ツヴァイザーゲイン', romaji: 'Tsuvaizaagein', aliases: ['Soulgain Evolution', 'Jefe Shadow-Mirror'],
        type: 'Jefe Clave OG2 — Unidad Dimensional', faction: 'Shadow-Mirror (Vindel)', pilotId: 'vindel-ogs', height: '38.4m', weight: '124.0t',
        stats: { hp: 165000, en: 420, move: 7, mob: 138, armor: 2750, size: 'L', wSpace: 0, cost: 0 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['HP Regen (M)', 'EN Regen (M)', 'Distortion Field', 'System XN (Salto Dimensional)', 'Jefe Shadow-Mirror'],
        weapons: [
          { name: 'Genbu Goudan', tags: ['R', 'P'], atk: 4800, range: '1-6', hit: '+40', crit: '+25', cost: '20 EN', will: '-' },
          { name: 'Byakko Kou', tags: ['M', 'P', 'ALL'], atk: 5400, range: '1-4', hit: '+40', crit: '+30', cost: '35 EN', will: '115' },
          { name: 'Mabui (Dimensional Cannon)', tags: ['R', 'MAP'], atk: 5800, range: '1-6', hit: '+35', crit: '+25', cost: '65 EN', will: '125' },
          { name: 'Kirin (Zweizergain)', tags: ['M', 'P', 'B'], atk: 6800, range: '1-3', hit: '+40', crit: '+40', cost: '75 EN', will: '130' }
        ],
        lore: 'Máquina suprema del Comandante Vindel Mauser equipada con el System XN para saltar entre dimensiones. Su regeneración masiva y su golpe definitivo Kirin suponen la culminación del conflicto contra Shadow-Mirror.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'Exige cadenas de Maximum Break, Armor Breaker y ataques combinados en un solo turno para superar su HP Regen.'
      },
      {
        id: 'stern-regisseur-ogs', name: 'Stern Regisseur', code: 'EINST-00', jp: 'シュテルン・ノイレジセイア', romaji: 'Shuterun Noirejiseia', aliases: ['Einst Neu Regisseur', 'Odyssea'],
        type: 'Jefe Final OG2 / Enlace OG2.5', faction: 'Einst', pilotId: 'vindel-ogs', height: '142.0m', weight: 'Desconocido',
        stats: { hp: 260000, en: 500, move: 5, mob: 110, armor: 3100, size: '2L', wSpace: 0, cost: 0 },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        specials: ['HP Regen (L)', 'EN Regen (L)', 'Einst Barrier', 'Inmunidad a Estados', 'Jefe Final OG2 Remake'],
        weapons: [
          { name: 'Einst Zweig', tags: ['R', 'ALL'], atk: 5400, range: '1-7', hit: '+35', crit: '+20', cost: '25 EN', will: '-' },
          { name: 'Schmerz Strahl', tags: ['R', 'MAP'], atk: 6200, range: '1-8', hit: '+35', crit: '+25', cost: '70 EN', will: '125' },
          { name: 'Welt Vernichtung', tags: ['R', 'B'], atk: 7400, range: '1-9', hit: '+40', crit: '+35', cost: '90 EN', will: '130' }
        ],
        lore: 'Forma definitiva y consciente del colectivo Einst en el clímax de OG2 Remake, diseñado para borrar la realidad terrestre e imponer un orden absoluto. Su caída abre las grietas dimensionales que desembocan en OG2.5 y la amenaza Odyssea/Shura.',
        status: 'Verified', sources: ['ogs_perfect_file', 'akurasu_ogs'],
        auditNote: 'En modo Hard / Ex-Hard su HP Regen (L) exige coordinación total de Twin Spirits (Valor/Soul) y Maximum Break.'
      }
    ],

    // -------------------------------------------------------------------------
    // PILOTOS DE OGs (PS2) — 18 PERSONAJES (PLAYABLE / ENEMY / NPC)
    // -------------------------------------------------------------------------
    pilots: [
      {
        id: 'ryusei-ogs', name: 'Ryusei Date', jp: 'リュウセイ・ダテ (伊達隆聖)', romaji: 'Ryuusei Date', role: 'playable',
        age: 18, rank: 'Alférez / Líder SRX Team', faction: 'SRX Team', mainUnitId: 'art-1-ogs', status: 'Verified',
        aceBonus: 'Daño de ataques Telekinéticos +10% y Tasa de Crítico +10% (50 Derribos).',
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 184, rng: 176, hit: 204, evd: 208, def: 152, man: 174, sp: 138, refNote: 'OGs PS2 (Nv. 45)' },
        skills: ['Telekinesis (念動力 Nv.8)', 'Prevail (底力 Nv.7)', 'In-Fight (インファイト)', 'Attacker', 'Chain Attack'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 4 }, { name: 'Strike', sp: 15, lv: 9 },
          { name: 'Luck', sp: 25, lv: 17 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Spirit', sp: 30, lv: 33 }
        ],
        bio: 'Protagonista del equipo SRX. En OGs PS2 pilota el R-1 en OG1 Remake y estrena en exclusiva mundial el avanzado ART-1 durante OG2 Remake antes de recombinar al SRX.'
      },
      {
        id: 'kyosuke-ogs', name: 'Kyosuke Nanbu', jp: 'キョウスケ・ナンブ', romaji: 'Kyousuke Nanbu', role: 'playable',
        age: 22, rank: 'Teniente / Comandante ATX Team', faction: 'ATX Team', mainUnitId: 'alteisen-riese-ogs', status: 'Verified',
        aceBonus: 'Probabilidad de Counter +25% y Daño de Contraataque +15% (50 Derribos).',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 196, rng: 164, hit: 206, evd: 192, def: 184, man: 176, sp: 136, refNote: 'OGs PS2 (Nv. 45)' },
        skills: ['Counter (カウンター Nv.8)', 'Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Revenge', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Accel', sp: 10, lv: 3 }, { name: 'Strike', sp: 15, lv: 8 },
          { name: 'Fury', sp: 20, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }
        ],
        bio: 'Apostador nato y comandante del ATX Team. Su calma gélida al mando del Alteisen y Alteisen Riese lo convierte en el rey indiscutible del contraataque y del ataque combinado Rampage Ghost.'
      },
      {
        id: 'excellen-ogs', name: 'Excellen Browning', jp: 'エクセレン・ブロウニング', romaji: 'Ekuseren Burouningu', role: 'playable',
        age: 23, rank: 'Subteniente / ATX Team', faction: 'ATX Team', mainUnitId: 'rein-weissritter-ogs', status: 'Verified',
        aceBonus: 'Daño de Support Attack +15% y Evasión +10% (50 Derribos).',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 154, rng: 194, hit: 214, evd: 218, def: 146, man: 182, sp: 148, refNote: 'OGs PS2 (Nv. 45)' },
        skills: ['Support Attack (援護攻撃 Nv.4)', 'Gunfight (ガンファイト)', 'Hit & Away', 'Prevail', 'SP Regenerate'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Daunt', sp: 30, lv: 18 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Love', sp: 60, lv: 38 }
        ],
        bio: 'Francotiradora estelar del ATX Team y compañera inseparable de Kyosuke. En OG2 Remake su vínculo involuntario con los Einst la lleva al Rein Weissritter y a protagonizar el núcleo dramático de la campaña.'
      },
      {
        id: 'lamia-ogs', name: 'Lamia Loveless', jp: 'ラミア・ラヴレス', romaji: 'Ramia Ravuresu', role: 'playable',
        age: 19, rank: 'W17 / ATX Team', faction: 'Shadow-Mirror → ATX Team', mainUnitId: 'vysaga-ogs', status: 'Verified',
        aceBonus: 'Evasión +10% y Daño de armas cuerpo a cuerpo/disparo +10% a 130+ Will (50 Derribos).',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 188, rng: 186, hit: 212, evd: 216, def: 162, man: 178, sp: 142, refNote: 'OGs PS2 (Nv. 45)' },
        skills: ['Prevail (底力 Nv.7)', 'Support Attack (援護攻撃 Nv.3)', 'Sword Cut (切り払い)', 'Attacker', 'Guard'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Accel', sp: 10, lv: 4 }, { name: 'Alert', sp: 10, lv: 9 },
          { name: 'Strike', sp: 15, lv: 15 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'Androide de combate serie W17 enviada por Shadow-Mirror para infiltrarse en el ATX Team. Su evolución emocional junto a Kyosuke, Excellen y Axel es el eje narrativo de OG2 Remake.'
      },
      {
        id: 'sanger-ogs', name: 'Sanger Zonvolt', jp: 'ゼンガー・ゾンボルト', romaji: 'Zengaa Zonboruto', role: 'playable',
        age: 29, rank: 'Mayor / La Espada que Corta el Mal', faction: 'Earth Cradle / Hagane', mainUnitId: 'dygenguar-ogs', status: 'Verified',
        aceBonus: 'Daño de armas tipo Espada (Zankantou) +15% y +5 Moral inicial (50 Derribos).',
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 208, rng: 148, hit: 204, evd: 182, def: 196, man: 180, sp: 142, refNote: 'OGs PS2 (Nv. 48)' },
        skills: ['Sword Cut (切り払い Nv.9)', 'Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Attacker', 'Guard'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 5 }, { name: 'Iron Wall', sp: 25, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 19 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Fury', sp: 20, lv: 35 }
        ],
        bio: 'Maestro absoluto del estilo Jigen-ryu. En OGs PS2 pasa del Grungust Type-0 (OG1) al mítico Dygenguar (OG2), liderando la carga contra Einst, Inspectores y Shadow-Mirror.'
      },
      {
        id: 'ratsel-ogs', name: 'Rätsel Feinschmecker', jp: 'レーツェル・ファインシュメッカー', romaji: 'Reetseru Fainshumekkaa', role: 'playable',
        age: 29, rank: 'Comandante Enmascarado (Elzam)', faction: 'Independiente / Hagane', mainUnitId: 'aussenseiter-ogs', status: 'Verified',
        aceBonus: 'Movimiento +1 y Puntería/Evasión +10% (50 Derribos).',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        stats: { mel: 182, rng: 202, hit: 222, evd: 220, def: 170, man: 194, sp: 146, refNote: 'OGs PS2 (Nv. 48)' },
        skills: ['Genius (天才)', 'Commander (指揮官 Nv.3)', 'Gunfight (ガンファイト)', 'Hit & Away', 'Support Attack'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 4 }, { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Alert', sp: 10, lv: 16 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 39 }
        ],
        bio: 'Identidad "secreta" de Elzam V. Branstein en OG2 Remake. Pilota el Aussenseiter junto a su viejo amigo Sanger, sobrescribiendo siempre la banda sonora con el inmortal tema Trombe!'
      },
      {
        id: 'masaki-ogs', name: 'Masaki Andoh', jp: 'マサキ・アンドー', romaji: 'Masaki Andoo', role: 'playable',
        age: 17, rank: 'Piloto del Señor Elemental del Viento', faction: 'La Gias', mainUnitId: 'cybuster-ogs', status: 'Verified',
        aceBonus: 'Movimiento +1 y Daño de armas de Viento/MAP +10% (50 Derribos).',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 190, rng: 176, hit: 206, evd: 218, def: 152, man: 174, sp: 142, refNote: 'OGs PS2 (Nv. 45)' },
        skills: ['Prevail (底力 Nv.7)', 'Sword Cut (切り払い)', 'In-Fight (インファイト)', 'Attacker', 'Chain Attack'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Accel', sp: 10, lv: 4 }, { name: 'Luck', sp: 30, lv: 11 },
          { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Zeal', sp: 55, lv: 38 }
        ],
        bio: 'Héroe de La Gias y piloto del Cybuster. Su terrible sentido de la orientación contrasta con su letalidad absoluta limpiando oleadas enteras con Cyflash + Luck.'
      },
      {
        id: 'arado-ogs', name: 'Arado Balanga', jp: 'アラド・バランガ', romaji: 'Arado Baranga', role: 'playable',
        age: 16, rank: 'Bronzo 28 / ATX Team', faction: 'The School → ATX Team', mainUnitId: 'wildwurger-ogs', status: 'Verified',
        aceBonus: 'Ganancia de Experiencia y Fondos +15% al rematar (50 Derribos).',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 188, rng: 158, hit: 192, evd: 194, def: 176, man: 164, sp: 136, refNote: 'OGs PS2 (Nv. 44)' },
        skills: ['Lucky (強運)', 'Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Support Attack', 'Attacker'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 5 }, { name: 'Accel', sp: 10, lv: 10 },
          { name: 'Luck', sp: 25, lv: 17 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Courage', sp: 55, lv: 37 }
        ],
        bio: 'Joven optimista apodado "el fracasado de The School" cuya increíble resistencia, suerte innata y devoción por rescatar a Seolla lo convierten en el piloto titular del Wildwurger.'
      },
      {
        id: 'seolla-ogs', name: 'Seolla Schweizer', jp: 'ゼオラ・シュバイツァー', romaji: 'Zeora Shubaitsaa', role: 'playable',
        age: 16, rank: 'Bronzo 27 / ATX Team', faction: 'The School → ATX Team', mainUnitId: 'wildfalken-ogs', status: 'Verified',
        aceBonus: 'Daño de Support Attack +15% y Tasa de Crítico +15% junto a Arado (50 Derribos).',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 164, rng: 188, hit: 210, evd: 214, def: 148, man: 174, sp: 138, refNote: 'OGs PS2 (Nv. 44)' },
        skills: ['Support Attack (援護攻撃 Nv.3)', 'Gunfight (ガンファイト)', 'Hit & Away', 'Prevail', 'Concentration'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Accel', sp: 10, lv: 16 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Love', sp: 60, lv: 38 }
        ],
        bio: 'Prodigio de The School sometida inicialmente a condicionamiento mental por Neue DC. Tras ser liberada por Arado, despliega todo el potencial del Wildfalken y el Twin Bird Strike.'
      },
      {
        id: 'ibis-ogs', name: 'Ibis Douglas', jp: 'アイビス・ダグラス', romaji: 'Aibisu Dagurasu', role: 'playable',
        age: 19, rank: 'Piloto de Pruebas Project TD', faction: 'Project TD / Hiryu Custom', mainUnitId: 'hyperion-ogs', status: 'Verified',
        aceBonus: 'Evasión +15% y Daño de armas con atributo Velocidad +10% (50 Derribos).',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 182, rng: 184, hit: 212, evd: 222, def: 144, man: 186, sp: 140, refNote: 'OGs PS2 (Nv. 45)' },
        skills: ['Prevail (底力 Nv.7)', 'In-Fight (インファイト)', 'Hit & Away', 'Attacker', 'Chain Attack'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 },
          { name: 'Strike', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Zeal', sp: 55, lv: 38 }
        ],
        bio: 'Tenaz piloto de pruebas de Project TD que sueña con alcanzar las estrellas. Supera la pérdida de su mentor Filio y su rivalidad con Sleigh para completar la combinación Hyperion.'
      },
      {
        id: 'kota-ogs', name: 'Kota Azuma (Fighter Roar)', jp: 'コウタ・アズマ (ファイター・ロア)', romaji: 'Kouta Azuma', role: 'playable',
        age: 17, rank: 'Héroe Compatible Kaiser (Debut OG2.5)', faction: 'Equipo Roar / Coalición', mainUnitId: 'compatible-kaiser-ogs', status: 'Verified',
        aceBonus: 'Daño cuerpo a cuerpo +15% y +5 Moral inicial (OG2.5).',
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 194, rng: 162, hit: 198, evd: 194, def: 182, man: 172, sp: 140, refNote: 'OG2.5 (Nv. 46)' },
        skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Counter (カウンター)', 'Attacker', 'Guard'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 }, { name: 'Accel', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Courage', sp: 55, lv: 37 }
        ],
        bio: 'Estudiante de secundaria de espíritu ardiente que fusiona su conciencia con el legendario Fighter Roar para pilotar al Compatible Kaiser durante el debut exclusivo del episodio OG2.5.'
      },
      {
        id: 'kusuha-ogs', name: 'Kusuha Mizuha & Bullet', jp: 'クスハ・ミズハ & ブルックリン・ラックフィールド', romaji: 'Kusuha Mizuha & Bullet', role: 'playable',
        age: 18, rank: 'Pilotos Choukijin (Ryukooh / Koryuoh)', faction: 'ATX Team / Choukijin', mainUnitId: 'ryukooh-ogs', status: 'Verified',
        aceBonus: 'HP/EN Regen +10% y Daño de armas Choukijin +10% (50 Derribos).',
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 190, rng: 172, hit: 202, evd: 196, def: 178, man: 174, sp: 148, refNote: 'OGs PS2 (Nv. 45)' },
        skills: ['Telekinesis (念動力 Nv.8)', 'Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Support Defend', 'SP Regenerate'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Iron Wall', sp: 25, lv: 12 },
          { name: 'Faith', sp: 35, lv: 20 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Love', sp: 60, lv: 38 }
        ],
        bio: 'Dúo inseparable vinculado a los dioses mecánicos ancestrales Ryuohki y Koohki. Kusuha domina el poder místico del Ryukooh mientras Bullet aporta velocidad y precisión feroz como piloto principal del Koryuoh.'
      },
      {
        id: 'vindel-ogs', name: 'Vindel Mauser', jp: 'ヴィンデル・マウザー', romaji: 'Vinderu Mauzaa', role: 'enemy',
        age: 34, rank: 'Comandante Supremo Shadow-Mirror', faction: 'Shadow-Mirror', mainUnitId: 'zweizergain-ogs', status: 'Verified',
        aceBonus: 'Jefe: +15% Daño contra unidades con Moral < 120 y +10% Reducción de daño.',
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        stats: { mel: 210, rng: 202, hit: 224, evd: 216, def: 208, man: 204, sp: 180, refNote: 'Jefe OG2 Remake' },
        skills: ['Commander (指揮官 Nv.4)', 'Prevail (底力 Nv.9)', 'Counter (カウンター)', 'In-Fight', 'Guard'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 1 }, { name: 'Iron Wall', sp: 25, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 }, { name: 'Valor', sp: 35, lv: 1 }, { name: 'Zeal', sp: 55, lv: 1 }
        ],
        bio: 'Líder implacable de la fuerza invasora extradimensional Shadow-Mirror. Cree firmemente que solo un estado de guerra eterna garantiza la evolución de la humanidad y pilota el temible Zweizergain.'
      },
      {
        id: 'axel-ogs', name: 'Axel Almer', jp: 'アクセル・アルマー', romaji: 'Akuseru Arumaa', role: 'enemy',
        age: 26, rank: 'Capitán Especial Shadow-Mirror', faction: 'Shadow-Mirror', mainUnitId: 'vysaga-ogs', status: 'Verified',
        aceBonus: 'Jefe: Daño +20% al enfrentarse a Kyosuke Nanbu o Lamia Loveless.',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 206, rng: 178, hit: 218, evd: 218, def: 192, man: 184, sp: 160, refNote: 'Jefe OG2 Remake (Soulgain)' },
        skills: ['Prevail (底力 Nv.9)', 'Counter (カウンター)', 'In-Fight (インファイト)', 'Sword Cut', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Accel', sp: 10, lv: 1 }, { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 }, { name: 'Valor', sp: 35, lv: 1 }, { name: 'Fury', sp: 20, lv: 1 }
        ],
        bio: 'Rival personal de Kyosuke Nanbu y antiguo superior de Lamia en el mundo de Shadow-Mirror. Al mando del Soulgain protagoniza algunos de los duelos más intensos de OG2 Remake.'
      },
      {
        id: 'mekibos-ogs', name: 'Mekibos', jp: 'メキボス', romaji: 'Mekibosu', role: 'enemy',
        age: 28, rank: 'Líder de los Cuatro Inspectores', faction: 'Inspectors (Imperio Zuvorg)', mainUnitId: 'zweizergain-ogs', status: 'Verified',
        aceBonus: 'Jefe: Comando Aura +15% a Inspectores cercanos y Puntería +15%.',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 186, rng: 204, hit: 222, evd: 220, def: 190, man: 200, sp: 165, refNote: 'Jefe OG2 Remake (Graterkin II)' },
        skills: ['Commander (指揮官 Nv.4)', 'Prevail (底力 Nv.8)', 'Gunfight', 'Support Attack', 'Guard'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 }, { name: 'Valor', sp: 35, lv: 1 }, { name: 'Drive', sp: 45, lv: 1 }
        ],
        bio: 'Comandante sereno y calculador del escuadrón alienígena Inspector. Aunque invade la Tierra para neutralizar la tecnología EOT, termina respetando la voluntad de la humanidad.'
      },
      {
        id: 'ingram-ogs', name: 'Ingram Prisken', jp: 'イングラム・プリスケン', romaji: 'Inguramu Purisuken', role: 'enemy',
        age: 25, rank: 'Ex-Mayor SRX / Agente Balmar', faction: 'SRX Team → Aerogaters', mainUnitId: 'r-gun-powered-ogs', status: 'Verified',
        aceBonus: 'Telekinesis Nv.9 y +15% de daño con armamento EOT/T-Link.',
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        stats: { mel: 194, rng: 198, hit: 220, evd: 218, def: 176, man: 196, sp: 155, refNote: 'OG1 Remake (R-GUN Rivale)' },
        skills: ['Telekinesis (念動力 Nv.9)', 'Commander (指揮官 Nv.3)', 'Prevail', 'Hit & Away', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Accel', sp: 10, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 36 }
        ],
        bio: 'Mentor original del SRX Team en OG1 Remake y figura trágica cuya deserción hacia los Aerogaters en el Ep. 30 oculta su plan maestro para forjar el arma que liberará a la Tierra.'
      },
      {
        id: 'marion-ogs', name: 'Dra. Marion Radom', jp: 'マリオン・ラドム', romaji: 'Marion Radomu', role: 'npc',
        age: 42, rank: 'Ingeniera Jefe del Proyecto ATX', faction: 'Federación Terrestre / Base Langley', mainUnitId: 'alteisen-riese-ogs', status: 'Verified',
        aceBonus: 'NPC de Ingeniería — Responsable del desarrollo de Alteisen, Weissritter y Alteisen Riese.',
        terrain: { air: '-', gnd: '-', wtr: '-', spc: '-' },
        stats: { mel: 0, rng: 0, hit: 0, evd: 0, def: 0, man: 210, sp: 0, refNote: 'Personaje Clave de Intermission / Lore' },
        skills: ['Ingeniería ATX (Diseño Sin EOT)', 'Reconstrucción Riese', 'Calibración Revolving Bunker'],
        spirits: [
          { name: 'Trust (Apoyo)', sp: 20, lv: 1 }, { name: 'Cheer (Apoyo)', sp: 30, lv: 1 }, { name: 'Bless (Apoyo)', sp: 35, lv: 1 },
          { name: 'Resupply (Base)', sp: 50, lv: 1 }, { name: 'Focus (Táctico)', sp: 15, lv: 1 }, { name: 'Iron Wall (Blindaje)', sp: 25, lv: 1 }
        ],
        bio: 'Genial y excéntrica científica jefa del Proyecto ATX, rival profesional de Kenzo Kobayashi. Desprecia la dependencia ciega de la tecnología alienígena EOT y crea obras brutales de pura ingeniería humana como el Alteisen Riese.'
      },
      {
        id: 'lefina-ogs', name: 'Capitana Lefina Enfield', jp: 'レフィーナ・エンフィールド', romaji: 'Refiina Enfiirudo', role: 'npc',
        age: 23, rank: 'Capitana del Crucero Hiryu Custom', faction: 'Federación Terrestre / Flota Espacial', mainUnitId: 'hyperion-ogs', status: 'Verified',
        aceBonus: 'Aura de Comando (+15% Hit/Evd) y soporte económico con Cheer/Bless en puente.',
        terrain: { air: 'A', gnd: '-', wtr: 'B', spc: 'S' },
        stats: { mel: 120, rng: 176, hit: 196, evd: 148, def: 176, man: 198, sp: 158, refNote: 'Capitana Hiryu Custom (OG1/OG2/OG2.5)' },
        skills: ['Commander (指揮官 Nv.4)', 'Prevail (底力)', 'Hit & Away', 'SP Regenerate'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 6 }, { name: 'Cheer', sp: 30, lv: 12 },
          { name: 'Bless', sp: 35, lv: 18 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Bonds', sp: 60, lv: 38 }
        ],
        bio: 'Joven y brillante capitana del crucero espacial Hiryu Custom. A lo largo de OG1 Remake, OG2 Remake y OG2.5 consolida su liderazgo junto a Tetsuya Onodera como pilar estratégico de la flota terrestre.'
      }
    ],

    // -------------------------------------------------------------------------
    // ARCOS DE CAMPAÑA (3 ARCOS COMPLETOS · 18 ESCENARIOS CON SR POINTS / BM)
    // -------------------------------------------------------------------------
    arcs: [
      {
        id: 'ogs-og1-remake',
        label: 'Episodio OG1 Remake (Guerra DC & Campaña L5 — PS2)',
        scenarios: [
          { id: 'ogs-1-01', num: 'OG1 Ep. 01', name: 'El Despertar del Proyecto SRX / ATX (Rutas Ryusei y Kyosuke)', boss: 'Vanguardia DC / Lion Type-F', bm: 'SR Point: Derriba a todos los enemigos antes del Turno 4 sin perder ningún aliado.' },
          { id: 'ogs-1-12', num: 'OG1 Ep. 12', name: 'Choque de Voluntades: Masaki y el Señor Elemental', boss: 'Guarlion / Flota DC', bm: 'SR Point: Reduce al comandante enemigo por debajo del 30% de HP o derríbalo antes del Turno 5.' },
          { id: 'ogs-1-21', num: 'OG1 Ep. 21', name: 'Convergencia en el Pacífico: Hagane y Hiryu Custom', boss: 'Elzam (Guarlion Trombe) / Sanger', bm: 'SR Point: Derrota al Guarlion Trombe antes de que se retire usando Twin Attack + Valor.' },
          { id: 'ogs-1-22', num: 'OG1 Ep. 22', name: 'Operación SRW: Caída de Isla Aidoneus', boss: 'Dr. Bian Zoldark (Valsion)', bm: 'SR Point: Derriba a Valsion en menos de 6 turnos (evita que Mega Graviton Wave agrupe tus Twins).' },
          { id: 'ogs-1-30', num: 'OG1 Ep. 30', name: 'Deserción de Ingram y Nacimiento del SRX', boss: 'Ingram Prisken (R-GUN)', bm: 'SR Point / Secreto: Derriba el R-GUN antes de que huya para conservar R-GUN Powered y HTB Cannon.' },
          { id: 'ogs-1-42', num: 'OG1 Ep. 41–42', name: 'Asalto a White Star y Duelo Secreto contra Granzon', boss: 'Septuagint / Shu Shirakawa (Granzon)', bm: 'SR Point (Ruta Hard ≥ 32 BM): Derrota a Granzon en el Ep. 42 secreto con Maximum Break y armas Barrier Piercing.' }
        ]
      },
      {
        id: 'ogs-og2-remake',
        label: 'Episodio OG2 Remake (Inspectors, Shadow-Mirror & Einst — PS2)',
        scenarios: [
          { id: 'ogs-2-01', num: 'OG2 Ep. 01', name: 'Sombras desde Otro Mundo: Infiltración de W17', boss: 'Fuerzas Neue DC / Shadow-Mirror', bm: 'SR Point: Limpia el mapa en 4 turnos usando a Lamia (Angelg/Ashsaviour) para sumar puntos de ruta Vysaga.' },
          { id: 'ogs-2-09', num: 'OG2 Ep. 09', name: 'Debut del ART-1 y los Niños de The School', boss: 'Ouka Nagisa / Arado & Seolla', bm: 'SR Point: Derrota al objetivo antes del Turno 5; estreno exclusivo PS2 del ART-1 de Ryusei.' },
          { id: 'ogs-2-18', num: 'OG2 Ep. 18', name: 'Crisis de los Inspectores y Rescate de Seolla', boss: 'Mekibos (Graterkin II) / Aguija', bm: 'SR Point: Persuade a Seolla con Arado y derriba a un Inspector antes de que huyan (Twin + Valor).' },
          { id: 'ogs-2-28', num: 'OG2 Ep. 28', name: 'Earth Cradle: ¡Soy Sanger, la Espada que Corta el Mal!', boss: 'Wodan Ymir (Thruster) / Magus', bm: 'SR Point: Despierta a Dygenguar y Aussenseiter y ejecuta Tatsumaki Zankantou para rematar al jefe.' },
          { id: 'ogs-2-34', num: 'OG2 Ep. 34', name: 'Renacimiento: Alteisen Riese, Rein Weissritter e Hyperion', boss: 'Axel Almer (Soulgain) / Einst', bm: 'SR Point: Completa la combinación Hyperion y vence a Axel en duelo antes del Turno 6.' },
          { id: 'ogs-2-40', num: 'OG2 Ep. 40', name: 'Colapso de Shadow-Mirror en White Star', boss: 'Vindel Mauser (Zweizergain)', bm: 'SR Point: Destruye a Zweizergain sin dejar que regenere usando Armor Breaker + Maximum Break.' },
          { id: 'ogs-2-43', num: 'OG2 Ep. 43', name: 'El Fin del Vacío: Stern Regisseur', boss: 'Stern Regisseur (Einst Final)', bm: 'SR Point Final: Derriba a Stern Regisseur en un turno explosivo encadenando HTB Cannon, Rampage Ghost y Tatsumaki Zankantou.' }
        ]
      },
      {
        id: 'ogs-og25',
        label: 'OG2.5: Unified Wisdom (Prólogo Exclusivo de OG Gaiden — PS2)',
        scenarios: [
          { id: 'ogs-25-01', num: 'OG2.5 Ep. 01', name: 'Las Ruinas de la Guerra y el Despertar de Fighter Roar', boss: 'Vanguardia Shura / Odyssea', bm: 'SR Point: Derrota a todos los enemigos en 4 turnos estrenando al Compatible Kaiser de Kota Azuma.' },
          { id: 'ogs-25-02', num: 'OG2.5 Ep. 02', name: 'Defensa de la Colonia: ART-1 y ATX en Acción', boss: 'Escuadrón Shura / Folka Albark', bm: 'SR Point: Reduce el HP del comandante enemigo al 40% en menos de 5 turnos.' },
          { id: 'ogs-25-03', num: 'OG2.5 Ep. 03', name: 'Rastros de los Einst y el Misterio del Cry Wolves', boss: 'Beowulf / Fuerzas Especiales', bm: 'SR Point: Completa el escenario protegiendo a los transportes civiles y activando Twin Spirits.' },
          { id: 'ogs-25-04', num: 'OG2.5 Ep. 04', name: 'Puerta Dimensional Abierta: La Amenaza Shura', boss: 'Alkaid Naash / Generales Shura', bm: 'SR Point: Derriba al menos a dos generales antes de que finalice el Turno 6.' },
          { id: 'ogs-25-05', num: 'OG2.5 Ep. 05', name: 'Unified Wisdom: Preludio de OG Gaiden', boss: 'Odyssea / Jefe Dimensional OG2.5', bm: 'SR Point Final: Vence al jefe final de OG2.5 usando Over Kaiser Sword y Maximum Break para enlazar con SRW OG Gaiden.' }
        ]
      }
    ],

    // -------------------------------------------------------------------------
    // NEW GAME+ Y LOGROS (6 ENTRADAS)
    // -------------------------------------------------------------------------
    ngPlus: {
      title: 'Ex-Hard Mode, Special Mode y Transferencia entre OG1, OG2 y OG2.5',
      intro: 'Original Generations (PS2) ofrece una rejugabilidad inmensa: completar OG1 y OG2 desbloquea Ex-Hard Mode (sin mejoras de armas y enemigos +3 niveles), Special Mode (hasta 15 barras de mejora y acceso libre a partes) y el episodio exclusivo OG2.5.',
      carryOver: [
        'Al completar una campaña se conserva el 50% (75% y 100% en vueltas sucesivas) de Fondos y Pilot Points (PP).',
        'Los datos guardados de OG1 Remake y OG2 Remake desbloquean bonificaciones y acceso directo a OG2.5: Unified Wisdom.',
        'En Special Mode se amplían las barras de mejora de 10 a 15 y se conservan todas las armas W-Gauge y partes de la partida anterior.',
        'En Ex-Hard Mode no puedes mejorar armas, los enemigos suben +3 niveles y los SR Points exigen dominio absoluto del Twin Battle System y Maximum Break.'
      ],
      checklist: [
        { id: 'ogs-ng1', label: 'Completar OG1 Remake (Rutas Ryusei y Kyosuke) logrando 32+ SR Points para el Ep. 42 contra Granzon.' },
        { id: 'ogs-ng2', label: 'Desbloquear el Vysaga para Lamia y rescatar a Seolla en OG2 Remake.' },
        { id: 'ogs-ng3', label: 'Ejecutar un Maximum Break de 4 unidades contra Zweizergain o Stern Regisseur.' },
        { id: 'ogs-ng4', label: 'Superar los 5 escenarios de OG2.5: Unified Wisdom con Compatible Kaiser.' },
        { id: 'ogs-ng5', label: 'Completar una campaña en modo Ex-Hard sin mejoras de armas.' }
      ]
    },

    achievements: [
      { id: 'ogs-ach1', title: 'Maestro del Twin Battle System', desc: 'Forma 10 parejas Twin activas y ejecuta ataques ALL + Support en una misma misión.', pts: 20, tier: 'Bronce' },
      { id: 'ogs-ach2', title: '¡MAXIMUM BREAK!', desc: 'Activa un Maximum Break completo de 4 mechas (2 parejas Twin) superando los 40,000 de daño en un solo ataque.', pts: 30, tier: 'Plata' },
      { id: 'ogs-ach3', title: 'Espada de Shadow-Mirror', desc: 'Cumple la cadena secreta de Lamia en OG2 Remake y desbloquea el Vysaga.', pts: 35, tier: 'Oro' },
      { id: 'ogs-ach4', title: 'Estrella de la Esperanza (Ep. 42)', desc: 'Alcanza 32+ SR Points en OG1 Remake y derrota al Granzon de Shu Shirakawa.', pts: 40, tier: 'Oro' },
      { id: 'ogs-ach5', title: 'Unified Wisdom (OG2.5)', desc: 'Desbloquea y completa el prólogo inédito OG2.5 con el Compatible Kaiser.', pts: 35, tier: 'Oro' },
      { id: 'ogs-ach6', title: 'Leyenda Ex-Hard & Special Mode', desc: 'Supera Ex-Hard Mode (sin mejoras de armas) y desbloquea el Special Mode de 15 barras.', pts: 50, tier: 'Platino' }
    ]
  };

  // ---------------------------------------------------------------------------
  // 2. RUTAS DE SECRETOS Y BASE DE DATOS AKURASU-GRADE (7 SECRETOS)
  // ---------------------------------------------------------------------------
  NS.SECRETS_ROUTES.ogs = [
    { id: 'all', label: 'Todas las Rutas (OGs PS2)' },
    { id: 'og1-ps2', label: 'OG1 Remake (PS2)' },
    { id: 'og2-ps2', label: 'OG2 Remake (PS2)' },
    { id: 'og25', label: 'OG2.5 (Unified Wisdom)' }
  ];

  NS.SECRETS_DB.ogs = [
    {
      id: 'ogs-sec-008l', name: 'Huckebein 008L (Vanishing Trooper)', category: 'Unidad',
      routeId: 'og1-ps2', route: 'OG1 Remake (PS2)', chapterNum: 29, chapterLabel: 'OG1 Ep. 29 → Ep. 37',
      triggerStage: 'OG1 Ep. 29 (Ryusei) / Ep. 19 (Kyosuke)', obtainStage: 'OG1 Ep. 37 (Intermission)',
      prereqs: 'Entrenar a Ingram Prisken (Ruta Ryusei) o a Viletta Badim (Ruta Kyosuke) desde su incorporación.',
      conditions: 'Ruta Ryusei: Ingram debe alcanzar Nv. 32+ y 20+ derribos antes de finalizar el Ep. 29. Ruta Kyosuke: Viletta debe llegar a Nv. 23+ antes de terminar el Ep. 19 (y derribar el R-GUN en el Ep. 30).',
      tacticalTips: 'En OGs PS2 usa el Twin System emparejando a Ingram/Viletta con un piloto que tenga Cheer/Gain para acelerar su subida de nivel sin sacrificar SR Points.',
      missConsequence: 'Pierdes el Huckebein 008L y su devastador Black Hole Cannon de rango 2-8.',
      unitId: 'r-gun-powered-ogs', status: 'Verified', source: 'Akurasu OGs PS2 Secrets',
      steps: [
        { cap: 19, capLabel: 'OG1 Ep. 19 (Kyosuke)', routeId: 'og1-ps2', kind: 'trigger', action: 'Subir a Viletta a Nivel 23 o superior antes de concluir el Ep. 19.' },
        { cap: 29, capLabel: 'OG1 Ep. 29 (Ryusei)', routeId: 'og1-ps2', kind: 'trigger', action: 'Subir a Ingram a Nivel 32+ y acumular al menos 20 derribos antes de su deserción.' },
        { cap: 37, capLabel: 'OG1 Ep. 37', routeId: 'og1-ps2', kind: 'obtain', action: 'El Huckebein 008L se incorpora automáticamente al hangar en el Intermission.' }
      ]
    },
    {
      id: 'ogs-sec-rgun', name: 'Conservar R-GUN Powered (HTB Cannon)', category: 'Unidad',
      routeId: 'og1-ps2', route: 'OG1 Remake (PS2)', chapterNum: 30, chapterLabel: 'OG1 Ep. 30',
      triggerStage: 'OG1 Ep. 30', obtainStage: 'Fin de OG1 Ep. 30',
      prereqs: 'Mantener un equipo con alto daño explosivo en un solo turno (SRX, Alteisen+Weissritter o Cybuster).',
      conditions: 'Derribar por completo al R-GUN pilotado por Ingram en el Ep. 30 antes de que alcance su umbral de retirada.',
      tacticalTips: 'Usa Armor Breaker + Maximum Break (2 parejas Twin adyacentes) con Valor para borrar su HP restante de un solo golpe sin darle opción de escapar.',
      missConsequence: 'Pierdes el R-GUN Powered en OG1 Remake y te quedas sin el ataque combinado HTB Cannon del SRX en White Star.',
      unitId: 'r-gun-powered-ogs', status: 'Verified', source: 'Akurasu OGs PS2 Secrets',
      steps: [
        { cap: 30, capLabel: 'OG1 Ep. 30', routeId: 'og1-ps2', kind: 'trigger', action: 'Reducir el HP del R-GUN a 0 mediante Valor + Maximum Break / ataque combinado antes de que se retire.' },
        { cap: 30, capLabel: 'Fin OG1 Ep. 30', routeId: 'og1-ps2', kind: 'obtain', action: 'El R-GUN permanece en tu flota y evoluciona a R-GUN Powered para Viletta.' }
      ]
    },
    {
      id: 'ogs-sec-ep42', name: 'Escenario Secreto Ep. 42: Star of Hope (Granzon)', category: 'Escenario / Jefe',
      routeId: 'og1-ps2', route: 'OG1 Remake (PS2)', chapterNum: 42, chapterLabel: 'OG1 Ep. 42',
      triggerStage: 'OG1 Eps. 01–41', obtainStage: 'Tras completar OG1 Ep. 41',
      prereqs: 'Conseguir un mínimo de 32 SR Points (Battle Masteries) a lo largo de OG1 Remake para entrar en Ruta Hard.',
      conditions: 'Al terminar el Ep. 41 (Septuagint) con 32 o más SR Points acumulados, se desbloquea automáticamente el Ep. 42 contra Shu Shirakawa y el Granzon.',
      tacticalTips: 'Equipa armas con Barrier Piercing (B) y prepara Twin Spirits (Strike + Valor + Fury) para atravesar el Distortion Field del Granzon.',
      missConsequence: 'OG1 Remake termina en el Ep. 41 y pierdes el enfrentamiento legendario contra Shu Shirakawa.',
      unitId: 'srx-ogs', status: 'Verified', source: 'Akurasu OGs PS2 Secrets',
      steps: [
        { cap: 41, capLabel: 'OG1 Eps. 01–41', routeId: 'og1-ps2', kind: 'trigger', action: 'Acumular al menos 32 SR Points (dificultad Hard) antes de cerrar el Ep. 41.' },
        { cap: 42, capLabel: 'OG1 Ep. 42', routeId: 'og1-ps2', kind: 'obtain', action: 'Se desbloquea el escenario secreto Star of Hope contra Granzon.' }
      ]
    },
    {
      id: 'ogs-sec-vysaga', name: 'Vysaga (Unidad Secreta de Lamia)', category: 'Unidad',
      routeId: 'og2-ps2', route: 'OG2 Remake (PS2)', chapterNum: 18, chapterLabel: 'OG2 Eps. 01–26',
      triggerStage: 'OG2 Eps. 01–18 (Puntos de Lamia)', obtainStage: 'OG2 Ep. 26 (Evento Shadow-Mirror)',
      prereqs: 'Acumular ≥ 4 puntos de ruta Vysaga en las conversaciones y enfrentamientos tempranos de Lamia.',
      conditions: 'Desplegar a Lamia en los escenarios clave de los primeros 18 capítulos, hacerla combatir contra Axel Almer, cumplir sus diálogos de infiltración y superar el umbral de puntos (4+) frente a Ashsaviour.',
      tacticalTips: 'Si quieres el Vysaga, prioriza que Lamia derribe objetivos clave y combata directamente contra Axel en cada aparición temprana.',
      missConsequence: 'Lamia conserva únicamente el Angelg o recibe el Ashsaviour (sin habilidad Bunshin).',
      unitId: 'vysaga-ogs', status: 'Verified', source: 'Akurasu OGs PS2 Secrets',
      steps: [
        { cap: 8, capLabel: 'OG2 Eps. 01–12', routeId: 'og2-ps2', kind: 'trigger', action: 'Sumar puntos de evento con Lamia enfrentándola a Axel y eligiendo la ruta Tierra/ATX.' },
        { cap: 18, capLabel: 'OG2 Ep. 18', routeId: 'og2-ps2', kind: 'trigger', action: 'Confirmar ≥ 4 puntos secretos de Lamia antes del bloqueo de ruta.' },
        { cap: 26, capLabel: 'OG2 Ep. 26', routeId: 'og2-ps2', kind: 'obtain', action: 'Lamia recibe el Vysaga en lugar del Ashsaviour.' }
      ]
    },
    {
      id: 'ogs-sec-ashsaviour', name: 'Ashsaviour (Unidad Alternativa Shadow-Mirror)', category: 'Unidad',
      routeId: 'og2-ps2', route: 'OG2 Remake (PS2)', chapterNum: 26, chapterLabel: 'OG2 Ep. 26',
      triggerStage: 'OG2 Eps. 01–18', obtainStage: 'OG2 Ep. 26',
      prereqs: 'Tener menos de 4 puntos de ruta Vysaga (ruta estándar alternativa de Lamia).',
      conditions: 'Mantener el contador de puntos secretos de Lamia por debajo de 4 al llegar al Ep. 26; recibirás el Ashsaviour, especialista en combate a distancia con Sword Breaker y Halberd Launcher.',
      tacticalTips: 'En una segunda partida (NG+) desbloquea el Ashsaviour para completar el 100% de la enciclopedia de mechas y probarlo como Twin de largo alcance con Excellen o Viletta.',
      missConsequence: 'Si cumples los requisitos de Vysaga no obtienes Ashsaviour en esa vuelta (son mutuamente excluyentes en una misma partida).',
      unitId: 'vysaga-ogs', status: 'Verified', source: 'Akurasu OGs PS2 Secrets',
      steps: [
        { cap: 18, capLabel: 'OG2 Eps. 01–18', routeId: 'og2-ps2', kind: 'trigger', action: 'Mantener < 4 puntos secretos de Lamia (no activar todos los flags de Vysaga).' },
        { cap: 26, capLabel: 'OG2 Ep. 26', routeId: 'og2-ps2', kind: 'obtain', action: 'Se incorpora el Ashsaviour al hangar aliado.' }
      ]
    },
    {
      id: 'ogs-sec-shishioh', name: 'Shishioh Blade (Espada W-Gauge Secreta)', category: 'Arma',
      routeId: 'og2-ps2', route: 'OG2 Remake (PS2)', chapterNum: 28, chapterLabel: 'OG2 Ep. 28',
      triggerStage: 'OG2 Eps. 01–28', obtainStage: 'Intermission tras OG2 Ep. 28',
      prereqs: 'Alto rendimiento de Bullet o Kyosuke y cumplimiento de SR Points hasta Earth Cradle.',
      conditions: 'Conseguir ≥ 22 SR Points hasta el Ep. 28 y cumplir el objetivo de derribos de Bullet/Kyosuke antes de cerrar Earth Cradle.',
      tacticalTips: 'La Shishioh Blade es la mejor espada equipable W-Gauge de todo OGs PS2: dásela a unidades melee versátiles o a pilotos sin arma definitiva de bajo coste.',
      missConsequence: 'Pierdes la espada W-Gauge de mayor potencia y tasa de crítico del juego.',
      unitId: 'alteisen-riese-ogs', status: 'Verified', source: 'Akurasu OGs PS2 Secrets',
      steps: [
        { cap: 28, capLabel: 'OG2 Eps. 01–28', routeId: 'og2-ps2', kind: 'trigger', action: 'Acumular ≥ 22 SR Points y mantener alto contador de derribos en tus vanguardias.' },
        { cap: 28, capLabel: 'Fin OG2 Ep. 28', routeId: 'og2-ps2', kind: 'obtain', action: 'Recibes la Shishioh Blade en el arsenal W-Gauge.' }
      ]
    },
    {
      id: 'ogs-sec-og25', name: 'Desbloqueo de OG2.5: Unified Wisdom (Compatible Kaiser)', category: 'Campaña Secreta',
      routeId: 'og25', route: 'OG2.5 (Unified Wisdom)', chapterNum: 1, chapterLabel: 'Menú Principal OGs',
      triggerStage: 'Completar OG2 Remake', obtainStage: 'Menú Principal (Nuevo Arco OG2.5)',
      prereqs: 'Completar la campaña principal de OG2 Remake en PlayStation 2 (en cualquier dificultad).',
      conditions: 'Tras ver los créditos finales de OG2 Remake y guardar el archivo Clear Data, aparece la opción OG2.5: Unified Wisdom con 5 capítulos inéditos protagonizados por Kota Azuma (Compatible Kaiser) y el enlace directo a SRW OG Gaiden.',
      tacticalTips: 'Aprovecha el archivo Clear Data para iniciar también Ex-Hard Mode o Special Mode en futuras partidas.',
      missConsequence: 'No podrás jugar el debut del Compatible Kaiser ni ver el prólogo de la invasión Shura hasta terminar OG2 Remake.',
      unitId: 'compatible-kaiser-ogs', status: 'Verified', source: 'Akurasu OGs PS2 Secrets',
      steps: [
        { cap: 43, capLabel: 'Fin OG2 Ep. 43', routeId: 'og25', kind: 'trigger', action: 'Derrotar a Stern Regisseur y guardar el archivo Clear Data.' },
        { cap: 1, capLabel: 'Menú OGs PS2', routeId: 'og25', kind: 'obtain', action: 'Se desbloquea la campaña jugable OG2.5: Unified Wisdom con Compatible Kaiser.' }
      ]
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. RECOMENDACIONES TÁCTICAS DE UNIDADES Y PILOTOS (PS2 OGs)
  // ---------------------------------------------------------------------------
  Object.assign(NS.UNIT_RECOMMENDATIONS, {
    'ogs:art-1-ogs': {
      priority: 'MÁXIMA (OG2 REMAKE) — Movilidad + EN + T-Link Blade Knuckle',
      upgrades: [
        { stat: 'Movilidad (6–8 barras)', why: 'Con 132 base y S en Aire/Espacio se vuelve virtualmente intocable liderando una pareja Twin.' },
        { stat: 'EN (5–6 barras)', why: 'Mantiene activo T-Link Field y permite spammear T-Link Ripper y Buster Cannon.' },
        { stat: 'Armas (7–10 barras)', why: 'HMPM (ALL) limpia parejas Twin enteras y ART-Wing Buster Cannon perfora jefes.' }
      ],
      parts: 'Solar Panel + High-Perf Radar / Apogee Motor.',
      verdict: 'La gran estrella exclusiva de OGs PS2 en OG2: rápido, versátil y letal tanto en solitario como en Twin.'
    },
    'ogs:alteisen-riese-ogs': {
      priority: 'MÁXIMA — Armadura + Armas (Revolving Bunker / Rampage Ghost)',
      upgrades: [
        { stat: 'Armas (8–10 barras)', why: 'Escala directamente el daño brutal de Revolving Bunker, Avalanche Claymore (ALL) y Rampage Ghost.' },
        { stat: 'Armadura y HP (5–7 barras)', why: 'Permite absorber contraataques en primera línea y activar Prevail + Counter de Kyosuke.' },
        { stat: 'EN (4–5 barras)', why: 'Asegura múltiples disparos de Rampage Ghost en combates largos contra jefes.' }
      ],
      parts: 'Mega Booster / Haro + Chobham Armor o Solar Panel.',
      verdict: 'Junto al Rein Weissritter forma el núcleo ofensivo más icónico y confiable de OG2 Remake.'
    },
    'ogs:dygenguar-ogs': {
      priority: 'MÁXIMA — EN + Armas (Unyou no Tachi / Tatsumaki Zankantou)',
      upgrades: [
        { stat: 'Armas (10 barras / FUB)', why: 'Tatsumaki Zankantou con Valor + Maximum Break borra barras de vida de Zweizergain y Stern Regisseur.' },
        { stat: 'EN (6–8 barras)', why: 'Unyou no Tachi (60 EN) y Tatsumaki Zankantou (85 EN) exigen reserva sólida.' },
        { stat: 'Armadura (5 barras)', why: 'Con 2400 base y Prevail Nv.9 de Sanger se vuelve una muralla inamovible.' }
      ],
      parts: 'Haro / Mega Booster (compensa Move 6) + Solar Panel.',
      verdict: 'El rey indiscutible del daño contra jefes de todo Original Generations.'
    },
    'ogs:srx-ogs': {
      priority: 'ALTA — EN + Armas (HTB Cannon)',
      upgrades: [
        { stat: 'EN (7–10 barras)', why: 'HTB Cannon cuesta 100 EN y Dominion Ball 45 EN; fundamental para rondas seguidas.' },
        { stat: 'Armas (8–10 barras)', why: 'Al heredar mejoras en Variable Formation, convierte el HTB Cannon en un aniquilador de jefes.' }
      ],
      parts: 'Mega Generator + Solar Panel + Booster.',
      verdict: 'Tres bancos de Spirit Commands + HTB Cannon lo mantienen en Tier S+ en OG1, OG2 y OG2.5.'
    },
    'ogs:cybuster-ogs': {
      priority: 'MÁXIMA — EN + Movilidad + Cyflash (MAP)',
      upgrades: [
        { stat: 'EN (6–8 barras)', why: 'Cyflash (45 EN) y Akashic Buster (45 EN) se usan cada turno.' },
        { stat: 'Movilidad (6–8 barras)', why: 'Base 138 + Move 9 lo convierten en el mejor explorador y limpiador del juego.' },
        { stat: 'Armas (7–10 barras)', why: 'Aumenta el daño de Cyflash sobre parejas Twin para farmear fondos con Luck.' }
      ],
      parts: 'Solar Panel + High-Perf Radar + EN Chip.',
      verdict: 'Indispensable para cumplir SR Points de límite de turnos en las tres campañas.'
    },
    'ogs:vysaga-ogs': {
      priority: 'ALTA (SECRETO) — Movilidad + EN + Ougi: Kouryuuzan',
      upgrades: [
        { stat: 'Movilidad (7–8 barras)', why: 'Combinada con Bunshin (50% evasión) hace a Lamia casi imposible de tocar.' },
        { stat: 'Armas (7–10 barras)', why: 'Ougi: Kouryuuzan tiene +45 Crit y perfora barreras Einst.' }
      ],
      parts: 'Apogee Motor + Solar Panel.',
      verdict: 'La mejor recompensa secreta de OG2 Remake; supera al Ashsaviour en supervivencia y daño.'
    },
    'ogs:hyperion-ogs': {
      priority: 'ALTA — EN + Movilidad + Maneuver GRaMXs',
      upgrades: [
        { stat: 'EN (6–8 barras)', why: 'Maneuver GRaMXs (75 EN) y G-Territory consumen mucha energía.' },
        { stat: 'Movilidad (6–7 barras)', why: 'Aprovecha su 142 base y Move 9 para cruzar el mapa en un turno.' }
      ],
      parts: 'Solar Panel + Mega Generator.',
      verdict: 'Un relámpago espacial con 3 pilotos en cabina y animaciones espectaculares en PS2.'
    },
    'ogs:compatible-kaiser-ogs': {
      priority: 'ALTA (OG2.5) — EN + Armadura + Over Kaiser Sword',
      upgrades: [
        { stat: 'Armas (6–8 barras)', why: 'Over Kaiser Sword y Kaiser Tornado son tus rematadores principales en OG2.5.' },
        { stat: 'EN y Armadura (5 barras)', why: 'Mantiene la ofensiva constante contra los generales Shura.' }
      ],
      parts: 'Booster + Solar Panel.',
      verdict: 'Estreno memorable en OG2.5 que brilla como punta de lanza Super Robot.'
    }
  });

  Object.assign(NS.PILOT_RECOMMENDATIONS, {
    'ogs:kyosuke-ogs': {
      role: 'Rey del Contraataque / Líder Twin Ofensivo',
      skills: [
        { skill: 'Attacker + In-Fight', why: 'Multiplica el daño de Revolving Bunker y Rampage Ghost además de dar +Move.' },
        { skill: 'SP Regenerate', why: 'Permite lanzar Valor, Fury y Soul sin quedarte seco en mapas finales.' },
        { skill: 'Chain Attack / Twin Command', why: 'Maximiza la sinergia en el Twin Battle System junto a Excellen.' }
      ],
      stats: 'Prioriza Melee (MEL) tras comprar habilidades PP clave.',
      secretTip: 'Empareja a Kyosuke con Excellen (o adyacentes en Maximum Break) para disparar Rampage Ghost con bonos de relación.'
    },
    'ogs:ryusei-ogs': {
      role: 'Vanguardia ART-1 / Piloto Principal SRX',
      skills: [
        { skill: 'Attacker + In-Fight', why: 'Dispara la potencia de T-Link Blade Knuckle y los ataques del SRX.' },
        { skill: 'SP Regenerate', why: 'Imprescindible para sostener Valor y Strike durante combates contra jefes.' },
        { skill: 'Hit & Away', why: 'Brilla en el ART-1 para disparar HMPM (ALL) y reposicionarte.' }
      ],
      stats: 'Melee (MEL) y Skill/Hit.',
      secretTip: 'En OG2 Remake aprovecha al máximo el ART-1 antes de la llegada del SRX completo.'
    },
    'ogs:sanger-ogs': {
      role: 'Aniquilador de Jefes (Dygenguar)',
      skills: [
        { skill: 'In-Fight Nv. 8+ & Attacker', why: 'Lleva el daño de Tatsumaki Zankantou a cifras astronómicas.' },
        { skill: 'SP Regenerate', why: 'Sanger necesita SP constante para Valor + Strike + Fury.' },
        { skill: 'Guard', why: 'Reduce 20% el daño recibido a 130+ Moral.' }
      ],
      stats: 'Invierte todo el PP sobrante en Melee (MEL).',
      secretTip: 'Emparejarlo en Twin con Rätsel (Aussenseiter) otorga bonos de movimiento y acceso instantáneo a Tatsumaki Zankantou.'
    },
    'ogs:lamia-ogs': {
      role: 'Evasora Letal / Espadachina (Vysaga)',
      skills: [
        { skill: 'Attacker + SP Regenerate', why: 'Sostiene Soul/Valor para rematar jefes Shadow-Mirror.' },
        { skill: 'In-Fight (Vysaga) o Gunfight (Ashsaviour)', why: 'Adapta la habilidad según la unidad secreta que desbloquees en el Ep. 26.' },
        { skill: 'Support Attack', why: 'Asiste a Kyosuke o Arado en cadenas contra jefes.' }
      ],
      stats: 'Evade (EVD) y Melee (MEL).',
      secretTip: 'Recuerda sumar ≥ 4 puntos secretos antes del Ep. 18 de OG2 Remake para garantizar el Vysaga.'
    },
    'ogs:excellen-ogs': {
      role: 'Soporte Francotirador / Compañera Twin de Kyosuke',
      skills: [
        { skill: 'Gunfight + Hit & Away', why: 'Alarga el alcance del Howling Launcher y facilita colocarse para Rampage Ghost.' },
        { skill: 'SP Regenerate', why: 'Alimenta Daunt (crucial contra jefes) y Love.' }
      ],
      stats: 'Ranged (RNG) y Evade (EVD).',
      secretTip: 'Usa Daunt para bajar la Moral de Vindel y Stern Regisseur y anular sus habilidades de alto Will.'
    },
    'ogs:masaki-ogs': {
      role: 'Limpiador MAP / Farm de Fondos',
      skills: [
        { skill: 'Attacker + SP Regenerate', why: 'Aumenta el daño de Cyflash y permite lanzar Luck + Zeal en el mismo turno.' },
        { skill: 'E-Save', why: 'Reduce el consumo de EN de Cyflash y Akashic Buster.' }
      ],
      stats: 'Melee (MEL) y Evade (EVD).',
      secretTip: 'Twin con un piloto que tenga Bless/Cheer multiplica los ingresos de toda la campaña.'
    }
  });

  // ---------------------------------------------------------------------------
  // 4. LORE, CRONOLOGÍA, FACCIONES Y PERSONAJES CLAVE
  // ---------------------------------------------------------------------------
  NS.LORE_DB.storyActs.ogs = [
    {
      act: 'EPISODIO I — OG1 REMAKE (GUERRA DC & CAMPAÑA L5)',
      title: 'El Legado de Meteor 3 y el Nacimiento de los Héroes Originales',
      chapters: 'OG1 Eps. 01–42',
      summary: 'Reconstrucción integral en PS2 de la Guerra contra Divine Crusaders (Dr. Bian Zoldark) y la invasión Aerogater en White Star. Ryusei Date (SRX Team) y Kyosuke Nanbu (ATX Team) convergen para enfrentar la deserción de Ingram Prisken y, en Ruta Hard (32+ SR Points), el duelo definitivo contra el Granzon de Shu Shirakawa.'
    },
    {
      act: 'EPISODIO II — OG2 REMAKE (INSPECTORS, SHADOW-MIRROR & EINST)',
      title: 'Tres Frentes Simultáneos y el Estreno del ART-1',
      chapters: 'OG2 Eps. 01–43',
      summary: 'Seis meses tras L5, la Tierra sufre el asalto simultáneo de los invasores extradimensionales Shadow-Mirror (Vindel y Axel), los alienígenas Inspectors (Mekibos) y la entidad biológica Einst. Con el debut exclusivo del ART-1, la resurrección del Alteisen Riese, el despertar del Dygenguar y la combinación Hyperion, la coalición derrota a Stern Regisseur.'
    },
    {
      act: 'EPISODIO III — OG2.5: UNIFIED WISDOM (PRÓLOGO OG GAIDEN)',
      title: 'El Despertar de Fighter Roar y la Sombra de los Shura',
      chapters: 'OG2.5 Eps. 01–05',
      summary: 'Cinco capítulos inéditos creados en exclusiva para OGs PS2 que enlazan el final de OG2 con SRW OG Gaiden. Presenta a Kota Azuma y el Compatible Kaiser, introduce la misteriosa amenaza guerrera de los Shura y deja abiertas las tramas de Beowulf y Odyssea.'
    }
  ];

  NS.LORE_DB.keyCharacters.ogs = [
    { name: 'Kyosuke Nanbu', role: 'Protagonista ATX', faction: 'ATX Team', pilotId: 'kyosuke-ogs', importance: 'Comandante del Alteisen Riese y rival directo de Axel Almer y los Einst.' },
    { name: 'Ryusei Date', role: 'Protagonista SRX', faction: 'SRX Team', pilotId: 'ryusei-ogs', importance: 'Piloto del R-1, ART-1 (debut PS2) y núcleo telequinético del SRX.' },
    { name: 'Lamia Loveless', role: 'Heroína OG2', faction: 'ATX Team', pilotId: 'lamia-ogs', importance: 'Androide W17 de Shadow-Mirror que elige defender la Tierra a bordo del Vysaga/Angelg.' },
    { name: 'Sanger Zonvolt', role: 'Espada que Corta el Mal', faction: 'Earth Cradle / Hagane', pilotId: 'sanger-ogs', importance: 'Maestro Jigen-ryu al mando del Dygenguar y socio de Rätsel Feinschmecker.' },
    { name: 'Kota Azuma (Fighter Roar)', role: 'Protagonista OG2.5', faction: 'Equipo Roar', pilotId: 'kota-ogs', importance: 'Estreno mundial del Compatible Kaiser en el prólogo Unified Wisdom.' },
    { name: 'Vindel Mauser', role: 'Antagonista OG2', faction: 'Shadow-Mirror', pilotId: 'vindel-ogs', importance: 'Comandante del Zweizergain y arquitecto de la invasión dimensional.' }
  ];

  NS.LORE_DB.factions.ogs = [
    { name: 'Coalición Hagane & Hiryu Custom (SRX / ATX)', type: 'Fuerza Aliada', summary: 'Alianza de élite de la Federación Terrestre que integra a los equipos SRX, ATX, Project TD, La Gias y veteranos independientes.' },
    { name: 'Shadow-Mirror', type: 'Invasores Dimensionales', summary: 'Fuerza militar proveniente de una Tierra paralela obsesionada con perpetuar el conflicto armado mediante el System XN.' },
    { name: 'Inspectors (Imperio Zuvorg)', type: 'Fuerza Alienígena', summary: 'Cuatro comandantes de élite liderados por Mekibos encargados de neutralizar la tecnología EOT en la Tierra.' },
    { name: 'Colectivo Einst', type: 'Entidad Biomecánica', summary: 'Seres extradimensionales capaces de asimilar y reconstruir mechas y humanos, culminando en Stern Regisseur.' },
    { name: 'Guerreros Shura (OG2.5)', type: 'Nueva Amenaza', summary: 'Civilización marcial dimensional que irrumpe al final de OG2.5 preparando el terreno para SRW OG Gaiden.' }
  ];

  NS.LORE_DB.chronology.ogs = [
    { era: '28 Jun 2007', title: 'Lanzamiento en PlayStation 2 (Japón)', desc: 'Banpresto lanza Original Generations reuniendo los remakes completos de OG1 y OG2 más el prólogo inédito OG2.5.' },
    { era: 'Innovación PS2', title: 'Nacimiento del Twin Battle System y Maximum Break', desc: 'Establece el estándar mecánico moderno de toda la sub-saga OG posterior (OG Gaiden, 2nd OG y Moon Dwellers).' },
    { era: 'Dic 2007', title: 'Continuación directa: SRW OG Gaiden', desc: 'Los 5 capítulos de OG2.5 sirven de puente directo hacia OG Gaiden, expandiendo el arco de Compatible Kaiser y los Shura.' }
  ];

  // ---------------------------------------------------------------------------
  // 5. GUÍA TÁCTICA COMPLETA ESTILO GAMEFAQS (MECÁNICAS PS2 VS GBA)
  // ---------------------------------------------------------------------------
  NS.GUIDES_DB.ogs = {
    meta: {
      difficulty: 'Media–Alta (Hard) / Muy Alta (Ex-Hard sin mejoras de armas)',
      playtime: '90–120 h (OG1 Remake + OG2 Remake + OG2.5)',
      coreMechanic: 'Twin Battle System (Main/Sub) + Twin Spirits + Maximum Break + Overkill',
      overview: 'Original Generations (PS2) transforma por completo el ritmo táctico de las entregas originales de GBA al introducir el Twin Battle System: puedes emparejar dos mechas en una sola casilla (Unidad Main + Unidad Sub), activar Twin Spirit Commands que afectan a ambos pilotos con un coste reducido, desatar ataques simultáneos de 4 mechas con Maximum Break y rematar enemigos excediendo su HP (Overkill) para generar bonificaciones.',
      goldenRules: [
        'TWIN BATTLE SYSTEM (MAIN / SUB): Empareja unidades con bonos complementarios (por ejemplo, Dygenguar Main + Aussenseiter Sub para +Move/+Mob y acceso inmediato a Tatsumaki Zankantou, o Alteisen Riese + Rein Weissritter).',
        'TWIN SPIRIT COMMANDS: Cada piloto posee un comando exclusivo de Twin (como Twin Accel, Twin Focus, Twin Strike o Twin Valor) que beneficia simultáneamente a Main y Sub ahorrando muchísimo SP.',
        'MAXIMUM BREAK (4 MECHAS): Cuando dos parejas Twin están adyacentes y cumplen los requisitos de habilidad/armamento, pueden lanzar un ataque combinado de 4 unidades con +20% de daño que ignora barreras defensivas enemigas — clave para borrar a Zweizergain y Stern Regisseur.',
        'WEAPON OVERKILL & ATAQUES ALL: Usa armas etiquetadas [ALL] (como Avalanche Claymore, HMPM del ART-1 o Full Impact Cannon) para golpear simultáneamente a Main y Sub enemigos; rematar con Overkill potencia la limpieza de SR Points.',
        'DIFERENCIAS CLAVE VS GBA OG1/OG2: En PS2 OGs debuta el ART-1 para Ryusei en OG2, desaparece el sistema individual estricto de GBA en favor de Twins, se añaden voces completas, animaciones 2D/3D HD, el prólogo OG2.5 (Compatible Kaiser) y los modos Ex-Hard y Special Mode.'
      ]
    },
    routeGuide: [
      {
        phase: 'CAMPAÑA 1 · OG1 REMAKE (PS2)',
        recommended: 'Meta: 32+ SR Points + Conservar R-GUN',
        title: 'Domina el Twin System desde Isla Aidoneus hasta White Star',
        strategy: 'Forma parejas Twin equilibradas combinando un tanque o vanguardia con un francotirador/soporte (ej. Alteisen + Weissritter, Cybuster + Valsione). En el Ep. 30 usa Maximum Break + Valor para derribar al R-GUN de Ingram antes de que huya y asegurar el HTB Cannon.',
        warning: 'Si bajas de 32 SR Points en OG1 Remake perderás el Ep. 42 secreto contra Shu Shirakawa (Granzon).'
      },
      {
        phase: 'CAMPAÑA 2 · OG2 REMAKE (PS2)',
        recommended: 'Prioridad: ART-1, Vysaga y Dygenguar',
        title: 'Gestiona los 3 Frentes (Inspectors, Shadow-Mirror, Einst)',
        strategy: 'Aprovecha el estreno exclusivo del ART-1 de Ryusei como líder Twin de altísima evasión con ataques ALL. Cumple los flags tempranos de Lamia (Eps. 01–18) para desbloquear el Vysaga, rescata a Seolla con Arado y sube al máximo a Dygenguar + Aussenseiter al llegar al Ep. 28.',
        warning: 'Zweizergain (Ep. 40) y Stern Regisseur (Ep. 43) poseen regeneración masiva de HP: aplica Daunt + Armor Breaker y concéntrate en destruirlos en un único turno de Maximum Break + Ataques Combinados.'
      },
      {
        phase: 'CAMPAÑA 3 · OG2.5: UNIFIED WISDOM',
        recommended: 'Prólogo de 5 Mapas con Compatible Kaiser',
        title: 'Domina el Debut de Fighter Roar y los Shura',
        strategy: 'OG2.5 es corto pero intenso: invierte tus fondos directamente en el Compatible Kaiser, ART-1, Alteisen Riese y SRX. Usa Twin Spirits de movilidad (Accel) para cumplir los estrictos SR Points de límite de turnos contra la vanguardia Shura.',
        warning: 'Los generales Shura tienen altísimo daño cuerpo a cuerpo y Counter: debilítalos primero a distancia o utiliza Alert/Iron Wall antes de rematar con Over Kaiser Sword.'
      }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Armas (+7 a +10 barras) en tus líderes de Maximum Break: Dygenguar, Alteisen Riese, SRX, ART-1 y Cybuster.',
        '2.º EN (+6 barras) en unidades con ataques combinados y ALL pesados (SRX, Aussenseiter, Rein Weissritter, Hyperion, Ryukooh).',
        '3.º Movilidad (+6 barras) en evasores líderes de Twin (ART-1, Cybuster, Vysaga, Wildfalken, Hyperion).'
      ],
      pilotOrder: [
        'Attacker (+20% daño a 130+ Will) y SP Regenerate en Kyosuke, Ryusei, Sanger, Lamia y Masaki.',
        'In-Fight (Kyosuke, Sanger, Ryusei, Kota) y Gunfight + Hit & Away (Excellen, Rätsel, Seolla).',
        'Chain Attack y Twin-focused skills para encadenar bajas múltiples en mapas densos de PS2.'
      ],
      economyTip: 'Empareja a Masaki (Cybuster) con un piloto que posea Twin Bless/Cheer y barre escuadrones Twin enteros con Cyflash + Luck: duplicarás los fondos de cada mapa en segundos.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Jefe-Killer Twin / Maximum Break', unit: 'Dygenguar + Aussenseiter', unitId: 'dygenguar-ogs', why: 'Tatsumaki Zankantou + bonos Twin de Rätsel + Maximum Break destruyen a cualquier jefe de OG2 Remake.', build: 'Parts: Haro + Solar Panel | PP: Attacker, In-Fight Nv.8, SP Regen.' },
      { tier: 'TIER S+', role: 'Debut PS2 / Vanguardia ALL', unit: 'ART-1 (Ryusei Date)', unitId: 'art-1-ogs', why: 'Exclusivo de OGs PS2 en OG2: rango S en Aire/Espacio, T-Link Field y misiles ALL para barrer Twins.', build: 'Parts: Solar Panel + High-Perf Radar | PP: Attacker, Hit & Away, SP Regen.' },
      { tier: 'TIER S+', role: 'Asalto / Rampage Ghost HD', unit: 'Alteisen Riese + Rein Weissritter', unitId: 'alteisen-riese-ogs', why: 'Pareja Twin natural con Avalanche Claymore (ALL), Howling Launcher y Rampage Ghost de altísimo crítico.', build: 'Parts: Mega Booster + Chobham Armor | PP: Attacker, Counter, In-Fight.' },
      { tier: 'TIER S', role: 'Limpieza MAP / Economía', unit: 'Cybuster (Masaki Andoh)', unitId: 'cybuster-ogs', why: 'Cyflash golpea a ambas unidades de cada pareja Twin enemiga sin dañar aliados.', build: 'Parts: Solar Panel + Radar | PP: Attacker, E-Save, SP Regen.' }
    ],
    missables: [
      { title: 'Huckebein 008L & R-GUN Powered (OG1 Remake)', when: 'OG1 Eps. 19, 29 y 30', detail: 'Entrena a Ingram (Nv.32+, 20 kills en Ryusei) o Viletta (Nv.23+ en Kyosuke) y derriba al R-GUN en el Ep. 30.' },
      { title: 'Episodio 42 Secreto: Granzon (OG1 Remake)', when: 'Acumular 32+ SR Points', detail: 'Necesitas terminar OG1 Ep. 41 en dificultad Hard (32+ SR Points) para enfrentar a Shu Shirakawa.' },
      { title: 'Vysaga vs Ashsaviour (OG2 Remake)', when: 'OG2 Eps. 01–18 → Ep. 26', detail: 'Acumula ≥ 4 puntos secretos con Lamia para el Vysaga (recomendado); menos de 4 desbloquea el Ashsaviour.' }
    ],
    sources: ['GameFAQs SRW OGs (PS2) Complete Walkthrough & Twin System Guide', 'Akurasu Wiki — Super Robot Wars OGs (PS2)', 'SRW OG Official Perfect File (Enterbrain)']
  };

  // ---------------------------------------------------------------------------
  // 6. ATAQUES COMBINADOS, HISTORIAL Y COBERTURA ESPERADA
  // ---------------------------------------------------------------------------
  NS.COMBAT_DB.combinedAttacks.ogs = [
    { name: 'Rampage Ghost (OGs HD)', participants: 'Alteisen Riese + Rein Weissritter', atk: 6400, range: '1-2', cost: '55 EN', req: 'Kyosuke y Excellen adyacentes o en Twin · Moral 130', effect: 'Coreografía definitiva de asalto frontal y cobertura de haces del ATX Team.', status: 'Verified' },
    { name: 'Tatsumaki Zankantou', participants: 'Dygenguar + Aussenseiter (Pferd Mode)', atk: 7500, range: '1-3', cost: '85 EN', req: 'Sanger y Rätsel adyacentes o en Twin · Moral 140', effect: 'El ataque combinado más icónico de OG: Dygenguar cabalga sobre Aussenseiter y parte en dos al enemigo.', status: 'Verified' },
    { name: 'Hyper Tronium Buster Cannon (HTB)', participants: 'SRX + R-GUN Powered (Metal Genocider)', atk: 7200, range: '2-7', cost: '100 EN', req: 'SRX formado + R-GUN Powered adyacente · Moral 140', effect: 'Disparo de energía Tronium de máxima penetración contra barreras Einst y Balmar.', status: 'Verified' },
    { name: 'Twin Bird Strike', participants: 'Wildwurger + Wildfalken', atk: 6200, range: '1-3', cost: '55 EN', req: 'Arado y Seolla adyacentes o en Twin · Moral 130', effect: 'Asalto aéreo-terrestre coordinado de los supervivientes de The School.', status: 'Verified' },
    { name: 'Maximum Break (4 Unidades)', participants: '2 Parejas Twin Adyacentes (4 Mechas)', atk: 0, range: 'Según arma', cost: 'Variable', req: 'Habilidad/Formación Maximum Break · Moral 130+', effect: 'Ataque simultáneo de 4 unidades con +20% de daño que ignora barreras y Support Defend enemigo.', status: 'Verified' }
  ];

  NS.GAMES_DB.ogs.units.forEach(function (u) {
    NS.UNIT_HISTORY['ogs:' + u.id] = {
      debut: u.id === 'art-1-ogs' || u.id === 'compatible-kaiser-ogs'
        ? 'Super Robot Wars OGs (PS2, 2007)'
        : 'Super Robot Wars OG: Original Generations (PS2, 2007)',
      development: 'Reconstruido en PlayStation 2 con sprites de alta definición, voces completas y plena compatibilidad con el Twin Battle System y Maximum Break.',
      campaignRole: u.lore,
      sagaLegacy: 'Pieza fundamental del estándar dorado de PS2 que definió el futuro visual y mecánico de toda la saga Original Generation.'
    };
  });

  NS.GAMES_DB.ogs.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['ogs:' + p.id] = {
      debut: p.id === 'kota-ogs'
        ? 'SRW OGs — OG2.5: Unified Wisdom (PS2, 2007)'
        : 'Super Robot Wars OG: Original Generations (PS2, 2007)',
      background: 'Personaje clave de la compilación definitiva de PS2 con doblaje japonés completo y Twin Spirit Commands dedicados.',
      campaignRole: p.bio,
      sagaLegacy: 'Consolidó el elenco clásico de OG1/OG2 y tendió el puente narrativo hacia OG Gaiden, 2nd OG y Moon Dwellers.'
    };
  });

  NS.EXPECTED_COVERAGE.ogs = {
    units: 17,
    pilots: 18,
    scenarios: 18,
    weapons: 74,
    parts: 36,
    secrets: 7,
    achievements: 6
  };
})(window);
