/* =============================================================================
 * SRW WoD — BASE DE DATOS: SUPER ROBOT WARS OG: THE MOON DWELLERS (PS4/PS3, 2016)
 * Edición Enciclopedia Táctica Nivel GBA: debut OG de SRW J (Granteed Dracodeus,
 * Bellzelute Brigandi, Fury), SRW GC/XO (Soul Saber, Gadisword) y cruce oficial
 * de Endless Frontier (Haken Browning & Aschen Brödel en Gespenst Haken).
 * Primer SRW OG con localización oficial en inglés (Sudeste Asiático, PS4).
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
  // 1. REGISTRO PRINCIPAL DE OG: THE MOON DWELLERS (PS4 / PS3, 2016)
  // ---------------------------------------------------------------------------
  NS.GAMES_DB.ogmd = {
    id: 'ogmd',
    shortCode: 'Moon Dwellers',
    title: 'SRW OG: The Moon Dwellers',
    jpTitle: 'スーパーロボット大戦OG ムーン・デュエラーズ',
    platform: 'PS4 / PS3',
    year: 2016,
    developer: 'B.B. Studio',
    publisher: 'Bandai Namco Entertainment (JP / SEA EN)',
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
    heroTagline: '25° ANIVERSARIO · SRW J, SRW GC/XO Y ENDLESS FRONTIER CONVERGEN BAJO LA LUNA — PS4 / PS3 (2016)',
    heroDesc: 'Primera entrega de la saga Original Generation en PlayStation 4 y primer título principal con traducción oficial al inglés (edición Asia). Adapta íntegramente las tramas de Super Robot Wars J (Touya Shiun, Calvina Coulange y el Imperio Fury), Super Robot Wars GC/XO (Soul Saber y los Gadisword) y el cruce histórico de Endless Frontier (Haken Browning y Aschen Brödel), manteniendo el sistema Twin Battle, Maximum Break y W-Gauge.',
    featuredUnitIds: ['granteed-dracodeus-ogmd', 'bellzelute-brigandi-ogmd', 'soulsaber-ogmd', 'gespenst-haken-ogmd'],
    featuredPilotIds: ['touya-ogmd', 'calvina-ogmd', 'haken-ogmd', 'alvan-ogmd'],

    // Unidades / Mechas de SRW OG: The Moon Dwellers (15 unidades icónicas)
    units: [
      {
        id: 'granteed-dracodeus-ogmd', name: 'Granteed Dracodeus', code: 'GRANTEED-D', jp: 'グランティード・ドラコデウス', romaji: 'Gurantiido Dorakodeusu', aliases: ['Granteed', 'Dracodeus', 'Orgon Knight'],
        type: 'Super Robot Orgon (SRW J)', faction: 'Fury (Prototipo) / Hagane', pilotId: 'touya-ogmd', height: '38.4m', weight: '132.0t',
        stats: { hp: 8900, en: 280, move: 7, mob: 122, armor: 2250, size: 'L', wSpace: 60, cost: 9500 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Orgon Cloud (Barrera 1500 + EN Regen)', 'Sub-Piloto Elegible (Katia / Melua / Festenia)', 'Evolución del Granteed (SRW J)', 'Orgon Extractor'],
        weapons: [
          { name: 'Orgon Beam Cannon', tags: ['R', 'P'], atk: 3700, range: '1-5', hit: '+35', crit: '+15', cost: '15 EN', will: '-' },
          { name: 'Tempest Lancer', tags: ['M', 'P'], atk: 4500, range: '1-2', hit: '+35', crit: '+25', cost: '25 EN', will: '110' },
          { name: 'Orgon Sword', tags: ['M', 'P', 'B'], atk: 5400, range: '1', hit: '+30', crit: '+30', cost: '40 EN', will: '120' },
          { name: 'Infinity Calibur', tags: ['M', 'P', 'B'], atk: 7100, range: '1-2', hit: '+35', crit: '+35', cost: '85 EN', will: '140' }
        ],
        lore: 'Forma definitiva del Granteed tras acoplarse con la unidad de apoyo Orgon de E-Selda. Heredero directo del Super Robot protagonista de SRW J, cambia sus ataques finales y diálogos según la sub-piloto elegida (Katia, Melua o Festenia).',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'Hereda mejoras directas del Granteed base. Su barrera Orgon Cloud absorbe 1500 de daño y otorga evasión extra.'
      },
      {
        id: 'bellzelute-brigandi-ogmd', name: 'Bellzelute Brigandi', code: 'BELLZELUTE-B', jp: 'ベルゼルート・ブリガンディ', romaji: 'Beruzeruuto Burigandi', aliases: ['Bellzelute', 'Brigandi'],
        type: 'Real Robot Orgon / Artillería (SRW J)', faction: 'Ashary Kreutzer / Hiryu Custom', pilotId: 'calvina-ogmd', height: '24.6m', weight: '78.4t',
        stats: { hp: 7200, en: 270, move: 8, mob: 158, armor: 1750, size: 'M', wSpace: 60, cost: 9200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Orgon Cloud (Barrera 1500)', 'Sub-Piloto Elegible (Festenia / Katia / Melua)', 'Sistema Brigandi (SRW J)', 'Flight'],
        weapons: [
          { name: 'Orgon Rifle', tags: ['R', 'P'], atk: 3800, range: '1-6', hit: '+40', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'Orgon Blaster', tags: ['R'], atk: 4700, range: '2-7', hit: '+35', crit: '+20', cost: '30 EN', will: '115' },
          { name: 'Gunner Striker', tags: ['R', 'P', 'B'], atk: 5600, range: '1-6', hit: '+30', crit: '+25', cost: '45 EN', will: '125' },
          { name: 'Orgon Rifle (Full Power / Brigandi)', tags: ['R', 'B'], atk: 6900, range: '2-8', hit: '+35', crit: '+30', cost: '80 EN', will: '140' }
        ],
        lore: 'Versión blindada y hiper-armada del Bellzelute de Calvina Coulange mediante el módulo Brigandi. Combina la evasión de un Real Robot con el alcance de artillería más devastador de los debutantes de SRW J.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'El remate cambia visualmente según la sub-piloto (Tenia es la pareja canónica en Ruta Calvina).'
      },
      {
        id: 'soulsaber-ogmd', name: 'Super Soul Saber FF / GG', code: 'SOUL-SABER', jp: 'スーパーソウルセイバーFF / GG', romaji: 'Suupaa Souru Seibaa', aliases: ['Soul Saber FF', 'Soul Saber GG', 'Soul Lancer'],
        type: 'Super Robot Modular (SRW GC / XO)', faction: 'Mogami Heavy Industries / EFG', pilotId: 'akimi-ogmd', height: '27.4m', weight: '84.5t',
        stats: { hp: 7800, en: 250, move: 7, mob: 138, armor: 1950, size: 'M', wSpace: 60, cost: 8200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Cambio de Equipamiento FF (Vuelo/Melee) ↔ GG (Artillería)', 'Doble Piloto (Akimi & Akemi)', 'Debut OG de SRW GC/XO'],
        weapons: [
          { name: 'Breaker Beam', tags: ['R', 'P'], atk: 3500, range: '1-5', hit: '+35', crit: '+15', cost: '15 EN', will: '-' },
          { name: 'High-Output Plasma Blade', tags: ['M', 'P'], atk: 4400, range: '1', hit: '+40', crit: '+25', cost: '20 EN', will: '110' },
          { name: 'Soul Twin Lancer', tags: ['M', 'P', 'B'], atk: 5300, range: '1-3', hit: '+30', crit: '+30', cost: '40 EN', will: '125' },
          { name: 'Super Soul Saber Burst', tags: ['M', 'P', 'B'], atk: 6700, range: '1-4', hit: '+35', crit: '+30', cost: '75 EN', will: '135' }
        ],
        lore: 'Prototipo experimental de Mogami Heavy Industries rescatado directamente de Super Robot Wars GC/XO. Los gemelos Akimi y Akemi Akatsuki alternan los paquetes FF (combate aéreo cercano) y GG (asalto pesado).',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'Dos pools de Spirit Commands desde el inicio lo convierten en una joya para el arco de los Gadisword.'
      },
      {
        id: 'gespenst-haken-ogmd', name: 'Gespenst Haken', code: 'PTX-001H', jp: 'ゲシュペンスト・ハーケン', romaji: 'Geshupensuto Haaken', aliases: ['Phantom', 'PTX-001H', 'Endless Frontier Gespenst'],
        type: 'Personal Trooper Especial (Endless Frontier)', faction: 'Endless Frontier / Hagane', pilotId: 'haken-ogmd', height: '21.6m', weight: '66.2t',
        stats: { hp: 6900, en: 240, move: 8, mob: 162, armor: 1720, size: 'M', wSpace: 100, cost: 8400 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Cruce Oficial Endless Frontier', 'Doble Piloto (Haken & Aschen)', 'Night Fowl Revolver', 'W-Space 100'],
        weapons: [
          { name: 'Night Fowl', tags: ['R', 'P'], atk: 3600, range: '1-5', hit: '+45', crit: '+30', cost: '12 Bal', will: '-' },
          { name: 'Texas Hold \'Em', tags: ['M', 'P'], atk: 4400, range: '1-2', hit: '+40', crit: '+35', cost: '20 EN', will: '110' },
          { name: 'Jackpot / Seven Stud', tags: ['M', 'P', 'B'], atk: 5400, range: '1-3', hit: '+35', crit: '+40', cost: '40 EN', will: '120' },
          { name: 'Phantom Showdown (Best Flush)', tags: ['M', 'P', 'B'], atk: 6800, range: '1-2', hit: '+40', crit: '+45', cost: '75 EN', will: '135' }
        ],
        lore: 'El legendario "Phantom" de Super Robot Taisen OG Saga: Endless Frontier reconstruido como un Personal Trooper de pleno derecho para Haken Browning y Aschen Brödel al cruzar el Cross Gate hacia el universo OG principal.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'Homenaje total al sistema de combos de Endless Frontier, con críticas altísimas y apoyo de Aschen en cabina.'
      },
      {
        id: 'raftclans-aurun-ogmd', name: 'Raftclans Aurun', code: 'RAFTCLANS-A', jp: 'ラフトクランズ・アウルン', romaji: 'Rafutokuranzu Aurun', aliases: ['Raftclans', 'Raftclans Faunea', 'Orgon Knight'],
        type: 'Caballero Orgon (Fury)', faction: 'Fury / Aliado Secreto', pilotId: 'alvan-ogmd', height: '34.2m', weight: '118.6t',
        stats: { hp: 9200, en: 280, move: 8, mob: 152, armor: 2200, size: 'L', wSpace: 0, cost: 9800 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Orgon Cloud (Barrera 1500 + Evasión)', 'EN Regen (S)', 'Reclutable Secreto (Al-Van Lanks)', 'Orgon Sword'],
        weapons: [
          { name: 'Orgon Claw', tags: ['M', 'P'], atk: 3900, range: '1-2', hit: '+40', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Orgon Rifle (Aurun)', tags: ['R', 'P'], atk: 4600, range: '2-6', hit: '+35', crit: '+20', cost: '25 EN', will: '110' },
          { name: 'Orgon Sword', tags: ['M', 'P', 'B'], atk: 5600, range: '1-2', hit: '+35', crit: '+35', cost: '45 EN', will: '125' },
          { name: 'Orgon Sword (Full Power)', tags: ['M', 'P', 'B'], atk: 7000, range: '1-3', hit: '+35', crit: '+40', cost: '80 EN', will: '140' }
        ],
        lore: 'El majestuoso caballero mecánico dorado de la Orden de Caballeros Fury pilotado por Al-Van Lanks. Temido rival durante gran parte de la campaña, puede unirse permanentemente a tu flota en el tramo final si cumples su cadena secreta.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'Al reclutarlo conserva su Orgon Cloud intacta, siendo uno de los mejores todoterreno del endgame.'
      },
      {
        id: 'coustwell-brachium-ogmd', name: 'Coustwell Brachium', code: 'COUSTWELL-B', jp: 'クストウェル・ブラキウム', romaji: 'Kusutoweru Burakiumu', aliases: ['Coustwell', 'Brachium'],
        type: 'Caballero Orgon Melee (Fury)', faction: 'Fury (Jua-Mu Dalby)', pilotId: 'juamu-ogmd', height: '31.5m', weight: '109.4t',
        stats: { hp: 8100, en: 250, move: 8, mob: 148, armor: 2050, size: 'L', wSpace: 0, cost: 8800 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Orgon Cloud (Barrera 1500)', 'Especialista Artes Marciales Orgon', 'Unidad Secreta Capturable'],
        weapons: [
          { name: 'Orgon Knuckle', tags: ['M', 'P'], atk: 3800, range: '1', hit: '+40', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Orgon Driver', tags: ['M', 'P'], atk: 4700, range: '1-2', hit: '+35', crit: '+30', cost: '25 EN', will: '115' },
          { name: 'Orgon Buster', tags: ['R', 'P'], atk: 5100, range: '1-5', hit: '+30', crit: '+20', cost: '35 EN', will: '120' },
          { name: 'Orgon Breaker (Brachium)', tags: ['M', 'P', 'B'], atk: 6600, range: '1', hit: '+35', crit: '+40', cost: '70 EN', will: '135' }
        ],
        lore: 'Unidad Fury de asalto cuerpo a cuerpo que debutó como secreto en SRW J y regresa en Moon Dwellers en manos del impulsivo Jua-Mu Dalby. También puede desbloquearse como recompensa secreta para el bando aliado.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'Excelente movilidad y ataques post-movimiento; ideal para pilotos cuerpo a cuerpo.'
      },
      {
        id: 'exexbein-ogmd', name: 'ExExbein', code: 'PTX-EXH', jp: 'エグゼクスバイン', romaji: 'Eguzekusubain', aliases: ['Ash Evolution', 'EX-Huckebein'],
        type: 'Personal Trooper Telequinético', faction: 'Federación Terrestre / Hagane', pilotId: 'ing-ogmd', height: '21.8m', weight: '61.5t',
        stats: { hp: 7400, en: 270, move: 8, mob: 166, armor: 1850, size: 'M', wSpace: 90, cost: 9000 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['T-Link Field', 'Black Hole Engine', 'Strike Shield (T-Link Slider)'],
        weapons: [
          { name: 'T-Link Saber', tags: ['M', 'P'], atk: 3600, range: '1', hit: '+45', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Graviton Rifle', tags: ['R', 'P'], atk: 4400, range: '1-6', hit: '+40', crit: '+25', cost: '20 EN', will: '110' },
          { name: 'T-Link Slider', tags: ['R', 'P', 'B'], atk: 5400, range: '1-6', hit: '+40', crit: '+30', cost: '40 EN', will: '120' },
          { name: 'Black Hole Buster Cannon', tags: ['R', 'B'], atk: 7000, range: '2-8', hit: '+35', crit: '+35', cost: '85 EN', will: '140' }
        ],
        lore: 'Culminación absoluta de la línea Huckebein y evolución del Ash de 2nd OG. Pilotado por Ing Egret, combina la movilidad extrema de un Real Robot con el poder devastador del Black Hole Buster Cannon.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'Uno de los mejores francotiradores telequinéticos de Moon Dwellers.'
      },
      {
        id: 'alteisen-riese-ogmd', name: 'Alteisen Riese', code: 'PTX-003C-SP1', jp: 'アルトアイゼン・リーゼ', romaji: 'Arutoaizen Riize', aliases: ['Old Iron Giant', 'Riese'],
        type: 'Personal Trooper de Asalto Pesado', faction: 'ATX Team / Hagane', pilotId: 'kyosuke-ogmd', height: '22.4m', weight: '102.6t',
        stats: { hp: 7900, en: 220, move: 7, mob: 132, armor: 2150, size: 'M', wSpace: 100, cost: 8000 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Heavy Armor Frame', 'Rampage Ghost Partner', 'Alto Crítico Base'],
        weapons: [
          { name: 'Plasma Horn', tags: ['M', 'P'], atk: 3600, range: '1', hit: '+40', crit: '+35', cost: '10 EN', will: '-' },
          { name: 'Revolving Bunker', tags: ['M', 'P', 'B'], atk: 4900, range: '1', hit: '+35', crit: '+50', cost: '6 Bal', will: '110' },
          { name: 'Avalanche Claymore', tags: ['M', 'P'], atk: 4700, range: '1-3', hit: '+35', crit: '+30', cost: '3 Bal', will: '115' },
          { name: 'Aerial Claymore', tags: ['M', 'P', 'B'], atk: 5800, range: '1-2', hit: '+30', crit: '+45', cost: '1 Bal', will: '130' },
          { name: 'Rampage Ghost (Twin)', tags: ['M', 'P', 'COMB', 'B'], atk: 7100, range: '1-2', hit: '+35', crit: '+40', cost: '60 EN', will: '135' }
        ],
        lore: 'El incansable titán de asalto de Kyosuke Nanbu regresa en HD para liderar el frente contra Fury y los Gadisword. Su sinergia con Rein Weissritter sigue siendo sinónimo de daño crítico puro.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'Revolving Bunker perfora barreras (B) y no depende de EN: oro puro contra Orgon Cloud.'
      },
      {
        id: 'rein-weissritter-ogmd', name: 'Rein Weissritter', code: 'PTX-007-03UN', jp: 'ライン・ヴァイスリッター', romaji: 'Rain Vaisurittaa', aliases: ['Pure White Knight'],
        type: 'Personal Trooper (Einst Refit)', faction: 'ATX Team / Hagane', pilotId: 'excellen-ogmd', height: '22.3m', weight: '62.8t',
        stats: { hp: 6500, en: 245, move: 8, mob: 164, armor: 1620, size: 'M', wSpace: 90, cost: 7800 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['HP Regen (S)', 'Flight (Tesla Drive)', 'Rampage Ghost Partner'],
        weapons: [
          { name: 'Split Beam Cannon', tags: ['R', 'P'], atk: 3400, range: '1-5', hit: '+45', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Howling Launcher B', tags: ['R', 'P'], atk: 4300, range: '1-6', hit: '+35', crit: '+25', cost: '8 Bal', will: '110' },
          { name: 'Howling Launcher X', tags: ['R', 'B'], atk: 5400, range: '2-8', hit: '+35', crit: '+30', cost: '40 EN', will: '125' },
          { name: 'Rampage Ghost (Twin)', tags: ['M', 'P', 'COMB', 'B'], atk: 7100, range: '1-2', hit: '+35', crit: '+40', cost: '60 EN', will: '135' }
        ],
        lore: 'La evolución orgánica-mecánica del Weissritter de Excellen Browning. Su regeneración de HP, largo alcance y el apoyo de Support Attack hacen que su dúo Twin con Alteisen Riese sea insustituible.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'Formar Twin con Kyosuke activa Rampage Ghost sin esfuerzo de posicionamiento.'
      },
      {
        id: 'srx-ogmd', name: 'SRX (+ R-GUN Powered)', code: 'SRX-00', jp: 'SRX (スーパーロボットXタイプ)', romaji: 'Super Robot X-Type', aliases: ['Variable Formation', 'HTB Cannon Unit'],
        type: 'Super Robot Combinado', faction: 'SRX Team / Hagane', pilotId: 'ryusei-ogmd', height: '51.2m', weight: '388.8t',
        stats: { hp: 10500, en: 310, move: 7, mob: 118, armor: 2400, size: '2L', wSpace: 0, cost: 13000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Telekinesis Field', 'Tronium Engine', '3-Pilot Pool (Ryusei/Rai/Aya)', 'HTB Cannon con R-GUN Powered'],
        weapons: [
          { name: 'Z.O. Sword', tags: ['M', 'P', 'B'], atk: 4700, range: '1', hit: '+35', crit: '+30', cost: '20 EN', will: '115' },
          { name: 'Dominion Ball', tags: ['R', 'B'], atk: 5200, range: '2-6', hit: '+30', crit: '+20', cost: '40 EN', will: '125' },
          { name: 'Tenjou Tenge Nendou Hasaiken', tags: ['M', 'P', 'B'], atk: 6400, range: '1', hit: '+30', crit: '+35', cost: '65 EN', will: '135' },
          { name: 'Hyper Tronium Buster Cannon (HTB)', tags: ['R', 'COMB', 'B'], atk: 7800, range: '2-8', hit: '+30', crit: '+30', cost: '100 EN', will: '140' }
        ],
        lore: 'El arma estratégica definitiva de la Federación Terrestre, ensamblada por Ryusei, Rai y Aya. Acompañado por el R-GUN Powered de Viletta, su HTB Cannon continúa siendo uno de los ataques más destructivos contra jefes de 200,000+ HP.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'En PS4 su Maximum Break junto a R-GUN Powered y Dygenguar borra cualquier barrera Fury.'
      },
      {
        id: 'dygenguar-ogmd', name: 'Dygenguar (& Aussenseiter)', code: 'DGG-XAM1', jp: 'ダイゼンガー (& アウセンザイター)', romaji: 'Daizengaa', aliases: ['Dynamic General Guardian', 'Tatsumaki Zankantou'],
        type: 'Super Robot Espadachín', faction: 'Kurogane / Hagane', pilotId: 'sanger-ogmd', height: '55.4m', weight: '185.6t',
        stats: { hp: 9800, en: 270, move: 7, mob: 120, armor: 2350, size: 'L', wSpace: 0, cost: 10500 },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Colossal Blade (Zankantou)', 'Tatsumaki Zankantou con Aussenseiter', 'Doble Ataque Combinado'],
        weapons: [
          { name: 'Dynamic Knuckle', tags: ['M', 'P'], atk: 4000, range: '1-3', hit: '+35', crit: '+25', cost: '15 EN', will: '-' },
          { name: 'Zankantou Daisharin', tags: ['M', 'P'], atk: 5100, range: '1-4', hit: '+35', crit: '+30', cost: '30 EN', will: '115' },
          { name: 'Zankantou Unyo no Tachi', tags: ['M', 'P', 'B'], atk: 6500, range: '1', hit: '+35', crit: '+40', cost: '60 EN', will: '130' },
          { name: 'Tatsumaki Zankantou', tags: ['M', 'P', 'COMB', 'B'], atk: 7700, range: '1-3', hit: '+35', crit: '+45', cost: '85 EN', will: '140' }
        ],
        lore: 'La Espada que Corta el Mal de Sanger Zonvolt junto a su eterno corcel negro Aussenseiter (Rätsel Feinschmecker). Indispensables para abrir brecha en la fortaleza lunar de Fury.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'Empareja a Dygenguar con Aussenseiter en unidad Twin para lanzar Tatsumaki Zankantou a voluntad.'
      },
      {
        id: 'forte-gigas-ogmd', name: 'Forte Gigas', code: 'F-GIGAS', jp: 'フォルテギガス', romaji: 'Forute Gigasu', aliases: ['Aile Chevalier + Blanche Neige', 'Gigas'],
        type: 'Super Robot Combinado (SRW D)', faction: 'Federación Terrestre / Hagane', pilotId: 'joshua-ogmd', height: '42.6m', weight: '192.0t',
        stats: { hp: 9100, en: 280, move: 7, mob: 128, armor: 2250, size: 'L', wSpace: 0, cost: 9400 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Doble Piloto (Joshua & Rim)', 'Sympathy Link (SRW D)', 'Barrera de Resonancia'],
        weapons: [
          { name: 'Giga Burst', tags: ['R', 'P'], atk: 4200, range: '1-5', hit: '+35', crit: '+20', cost: '20 EN', will: '-' },
          { name: 'Disaster Blaster', tags: ['R', 'B'], atk: 5400, range: '2-7', hit: '+30', crit: '+25', cost: '45 EN', will: '120' },
          { name: 'Riot Buster', tags: ['M', 'P', 'B'], atk: 6800, range: '1-3', hit: '+35', crit: '+35', cost: '75 EN', will: '135' }
        ],
        lore: 'Fusión definitiva de los hermanos Joshua Radcliff y Cliana Rimskaya (SRW D), consolidado en Moon Dwellers como uno de los Super Robots con doble pool de SP más equilibrados de toda la flota.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'Combina gran blindaje con alcance versátil y el doble SP de Joshua + Rim.'
      },
      {
        id: 'g-compatible-kaiser-ogmd', name: 'G Compatible Kaiser', code: 'G-CKAISER', jp: 'Gコンパチブルカイザー', romaji: 'Jii Konpachiburu Kaizaa', aliases: ['Compatible Kaiser', 'G Thunder Gate'],
        type: 'Super Robot Combinado (Fighter Roar)', faction: 'Equipo Compatible / Hagane', pilotId: 'kota-ogmd', height: '48.0m', weight: '220.0t',
        stats: { hp: 9600, en: 275, move: 7, mob: 118, armor: 2300, size: 'L', wSpace: 0, cost: 9600 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Doble Piloto (Kota & Shouko)', 'Over Kaiser Sword', 'Doble Pool de SP'],
        weapons: [
          { name: 'Spiral Knuckle', tags: ['M', 'P'], atk: 4100, range: '1-4', hit: '+35', crit: '+25', cost: '15 EN', will: '-' },
          { name: 'Kaiser Boomerang', tags: ['R', 'P'], atk: 4600, range: '1-5', hit: '+35', crit: '+20', cost: '25 EN', will: '110' },
          { name: 'Kaiser Burst', tags: ['R', 'B'], atk: 5600, range: '1-6', hit: '+30', crit: '+25', cost: '45 EN', will: '125' },
          { name: 'Over Kaiser Sword', tags: ['M', 'P', 'B'], atk: 7200, range: '1-2', hit: '+35', crit: '+35', cost: '85 EN', will: '140' }
        ],
        lore: 'Unión del Compatible Kaiser con el G Thunder Gate pilotado por Kota Azuma (Fighter Roar) y su hermana Shouko. Su enorme potencia cuerpo a cuerpo y los Spirits de apoyo de Shouko lo hacen brillar en Moon Dwellers.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'Over Kaiser Sword tiene animaciones espectaculares en 1080p y altísimo daño base.'
      },
      {
        id: 'granzon-ogmd', name: 'Granzon', code: 'AGX-01', jp: 'グランゾン', romaji: 'Guranzon', aliases: ['Black Hole Machine', 'Shu Granzon'],
        type: 'Máquina Singularidad (Aliado)', faction: 'Independiente / Coalición OG', pilotId: 'shu-ogmd', height: '27.8m', weight: '132.5t',
        stats: { hp: 9400, en: 320, move: 7, mob: 144, armor: 2450, size: 'L', wSpace: 0, cost: 11000 },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Distortion Field (Reduce 50% daño)', 'Aliado Jugable en Moon Dwellers', 'Gravitron Cannon MAP', 'EN Regen (S)'],
        weapons: [
          { name: 'Granworm Sword', tags: ['M', 'P'], atk: 4300, range: '1-2', hit: '+40', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Worm Smasher', tags: ['R', 'B'], atk: 5200, range: '2-8', hit: '+35', crit: '+25', cost: '30 EN', will: '110' },
          { name: 'Gravitron Cannon', tags: ['R', 'MAP'], atk: 5400, range: '1-6', hit: '+30', crit: '+20', cost: '65 EN', will: '125' },
          { name: 'Black Hole Cluster', tags: ['R', 'B'], atk: 7300, range: '2-9', hit: '+35', crit: '+35', cost: '85 EN', will: '135' }
        ],
        lore: 'La temida máquina de antimateria de Shu Shirakawa lucha del lado aliado en Moon Dwellers para contener el colapso del Cross Gate y frenar la ambición de Gu-Landon. Su Distortion Field y Black Hole Cluster dominan el tablero.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'Uno de los pocos títulos OG donde puedes desplegar a Shu y al Granzon de forma prolongada.'
      },
      {
        id: 'zui-gadin-ogmd', name: 'Zui Gadin', code: 'ZUI-GADIN', jp: 'ズィー＝ガディン', romaji: 'Zuii Gadin', aliases: ['Zwerg', 'Gu-Landon Flagship', 'Jefe Final Fury'],
        type: 'Jefe Final — Fortaleza Orgon Fury', faction: 'Imperio Fury (Gu-Landon Goetz)', pilotId: 'gulandon-ogmd', height: '142.0m', weight: 'Desconocido',
        stats: { hp: 280000, en: 500, move: 6, mob: 120, armor: 3200, size: '2L', wSpace: 0, cost: 0 },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        specials: ['Orgon Cloud Superior (Barrera 2500)', 'HP Regen (S) / EN Regen (M)', 'Doble Acción (2x Turno)', 'Jefe Final de SRW OG: MD'],
        weapons: [
          { name: 'Orgon Beam', tags: ['R'], atk: 5200, range: '2-8', hit: '+35', crit: '+20', cost: '20 EN', will: '-' },
          { name: 'Orgon Cannon', tags: ['R', 'MAP'], atk: 5900, range: '1-7', hit: '+30', crit: '+20', cost: '60 EN', will: '120' },
          { name: 'Orgon Sword (Colosal)', tags: ['M', 'P', 'B'], atk: 6500, range: '1-3', hit: '+35', crit: '+30', cost: '45 EN', will: '125' },
          { name: 'Lastrum (Juicio Orgon)', tags: ['R', 'B'], atk: 7600, range: '2-9', hit: '+35', crit: '+35', cost: '90 EN', will: '135' }
        ],
        lore: 'La máquina divina definitiva del Imperio Fury comandada por Gu-Landon Goetz (evolución canónica del jefe final de SRW J). Protegida por una barrera Orgon Cloud suprema y un gigantesco pool de HP, exige dominar Maximum Break y Direct Attack.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file'],
        auditNote: 'Jefe final canónico de la campaña Fury en la Luna. Requiere Armor Breaker + Fury/Direct Attack.'
      }
    ],

    // Pilotos de SRW OG: The Moon Dwellers (20 personajes: 14 Playable, 4 Enemy, 2 NPC)
    pilots: [
      {
        id: 'touya-ogmd', name: 'Touya Shiun', jp: 'トーヤ・シウン (紫雲統夜)', romaji: 'Touya Shiun', aliases: ['Touya'],
        role: 'playable', roleType: 'playable', rank: 'Protagonista (SRW J / Granteed)', age: 17, faction: 'Hagane / Granteed', mainUnitId: 'granteed-dracodeus-ogmd',
        aceBonus: 'ACE (50 Derribos): Al llegar a 130+ de Moral, recibe +15% de daño final y +15% de precisión/evasión con Granteed.',
        stats: { mel: 186, rng: 164, hit: 198, evd: 194, def: 172, man: 168, sp: 138, refNote: 'Referencia Media PS4 (OGMD)' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        skills: ['Prevail (底力 Nv.7)', 'In-Fight (インファイト)', 'Guard', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Guts', sp: 20, lv: 18 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'Estudiante japonés cuya vida cambia para siempre cuando Katia y Melua entregan el Granteed en su patio trasero. Hijo de E-Selda Shun (caballero Fury renegado), madura de joven indeciso a salvador de la Tierra y la Luna.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'calvina-ogmd', name: 'Calvina Coulange', jp: 'カルヴィナ・クーランジュ', romaji: 'Karuvina Kuuranju', aliases: ['Calvina'],
        role: 'playable', roleType: 'playable', rank: 'Protagonista (SRW J / Bellzelute)', age: 21, faction: 'Ashary Kreutzer / Hiryu Custom', mainUnitId: 'bellzelute-brigandi-ogmd',
        aceBonus: 'ACE (50 Derribos): +15% de daño y +20% de tasa de crítico al usar armas de rango contra enemigos Fury.',
        stats: { mel: 158, rng: 192, hit: 212, evd: 210, def: 152, man: 180, sp: 142, refNote: 'Referencia Media PS4 (OGMD)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        skills: ['Gunfight (ガンファイト)', 'Hit & Away', 'Prevail (底力 Nv.6)', 'Support Attack (援護攻撃)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 4 }, { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Snipe', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 37 }
        ],
        bio: 'Ex-teniente de élite de la Federación y única sobreviviente de la masacre de Ashary Kreutzer perpetrada por Al-Van Lanks. Inicia su campaña impulsada por la venganza al mando del Bellzelute.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'katia-ogmd', name: 'Katia Grignard', jp: 'カティア・グリニャール', romaji: 'Katia Gurinyaaru', aliases: ['Katia'],
        role: 'playable', roleType: 'playable', rank: 'Sub-Piloto Táctica (SRW J)', age: 17, faction: 'Hagane / Granteed', mainUnitId: 'granteed-dracodeus-ogmd',
        aceBonus: 'Sub-Piloto: Aporta alta precisión, Spirit Commands de soporte táctico (Bless, Attune, Direct Attack) y bonus de control Orgon.',
        stats: { mel: 148, rng: 162, hit: 196, evd: 186, def: 154, man: 174, sp: 148, refNote: 'Sub-Piloto PS4 (OGMD)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        skills: ['SP Up', 'Support Defend', 'Prevail (底力)', 'Concentration'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 }, { name: 'Attune', sp: 20, lv: 7 }, { name: 'Focus', sp: 15, lv: 13 },
          { name: 'Bless', sp: 35, lv: 20 }, { name: 'Fury (Direct Attack)', sp: 25, lv: 28 }, { name: 'Love', sp: 60, lv: 40 }
        ],
        bio: 'Joven seria, responsable y gran conocedora de los sistemas del Granteed. Hija de un ingeniero vinculado a Fury, ofrece el mejor kit táctico de precisión y ruptura de barreras (Fury/Direct Attack) para Touya o Calvina.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'festenia-ogmd', name: 'Festenia Muse (Tenia)', jp: 'フェステニア・ミューズ (テニア)', romaji: 'Fesutenia Myuuzu', aliases: ['Tenia'],
        role: 'playable', roleType: 'playable', rank: 'Sub-Piloto de Asalto (SRW J)', age: 17, faction: 'Hiryu Custom / Bellzelute', mainUnitId: 'bellzelute-brigandi-ogmd',
        aceBonus: 'Sub-Piloto: Aporta potencia bruta ofensiva (Valor, Accel, Spirit) y la mejor sinergia de daño en Granteed Dracodeus / Bellzelute.',
        stats: { mel: 176, rng: 164, hit: 186, evd: 188, def: 166, man: 162, sp: 140, refNote: 'Sub-Piloto PS4 (OGMD)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        skills: ['In-Fight', 'Prevail (底力)', 'Attacker', 'SP Up'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Guts', sp: 20, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 19 }, { name: 'Valor', sp: 35, lv: 27 }, { name: 'Zeal', sp: 50, lv: 39 }
        ],
        bio: 'Energética, directa y con un apetito legendario. Acompaña inicialmente a Calvina Coulange como contrapeso luminoso a su sed de venganza, y aporta Accel + Zeal en cabina.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'melua-ogmd', name: 'Melua Melna Meia', jp: 'メルア・メルナ・メイア', romaji: 'Merua Meruna Meia', aliases: ['Melua'],
        role: 'playable', roleType: 'playable', rank: 'Sub-Piloto de Soporte (SRW J)', age: 16, faction: 'Hagane / Granteed', mainUnitId: 'granteed-dracodeus-ogmd',
        aceBonus: 'Sub-Piloto: Especialista en economía y curación (Cheer, Faith, Luck, Rouse), ideal para farmear dinero y sostener el EN.',
        stats: { mel: 142, rng: 158, hit: 188, evd: 192, def: 148, man: 170, sp: 154, refNote: 'Sub-Piloto PS4 (OGMD)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        skills: ['SP Regenerate', 'SP Up', 'Luck Boost', 'Concentration'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 }, { name: 'Cheer', sp: 25, lv: 8 }, { name: 'Luck', sp: 30, lv: 15 },
          { name: 'Faith', sp: 35, lv: 22 }, { name: 'Rouse', sp: 35, lv: 30 }, { name: 'Hope', sp: 50, lv: 38 }
        ],
        bio: 'Dulce, amable y amante de los dulces que fue rescatada por E-Selda. Su reserva de SP es la mayor de las tres sub-pilotos, permitiendo curar, elevar Moral (Rouse) y duplicar dinero/EXP con facilidad.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'akimi-ogmd', name: 'Akimi & Akemi Akatsuki', jp: 'アキミ & アケミ・アカツキ', romaji: 'Akimi & Akemi Akatsuki', aliases: ['Gemelos Akatsuki', 'Soul Saber Duo'],
        role: 'playable', roleType: 'playable', rank: 'Pilotos de Prueba Mogami (SRW GC/XO)', age: 16, faction: 'Mogami / Hagane', mainUnitId: 'soulsaber-ogmd',
        aceBonus: 'ACE (50 Derribos): +10% de daño en armas combinadas y +15 de SP inicial para ambos gemelos al comenzar cada mapa.',
        stats: { mel: 180, rng: 176, hit: 200, evd: 202, def: 164, man: 172, sp: 140, refNote: 'Referencia Media PS4 (OGMD)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        skills: ['Prevail (底力 Nv.7)', 'Support Attack (援護攻撃)', 'Continuous Action', 'Twin Spirit'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Trust', sp: 20, lv: 17 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 37 }
        ],
        bio: 'Hermanos gemelos de gran sincronía que debutan en OG adaptando la historia de Super Robot Wars GC/XO. Luchan contra los alienígenas Gadisword mientras perfeccionan el Super Soul Saber.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'haken-ogmd', name: 'Haken Browning', jp: 'ハーケン・ブロウニング', romaji: 'Haaken Buurouningu', aliases: ['Bounty Hunter', 'Endless Frontier Hero'],
        role: 'playable', roleType: 'playable', rank: 'Cazarrecompensas (Endless Frontier)', age: 23, faction: 'Endless Frontier / Hagane', mainUnitId: 'gespenst-haken-ogmd',
        aceBonus: 'ACE (50 Derribos): +20% de tasa de crítico y +15% de daño en contraataques ("¡Es hora del espectáculo!").',
        stats: { mel: 188, rng: 184, hit: 212, evd: 216, def: 162, man: 182, sp: 144, refNote: 'Referencia Media PS4 (OGMD)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        skills: ['Counter (カウンター)', 'Prevail (底力 Nv.8)', 'In-Fight', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Luck', sp: 30, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'El carismático protagonista de Super Robot Taisen OG Saga: Endless Frontier (DS) atraviesa el Cross Gate junto a Aschen. Su parecido con Beowulf/Kyosuke y sus modales de caballero pistolero roban cada escena.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'aschen-ogmd', name: 'Aschen Brödel', jp: 'アシェン・ブレイデル', romaji: 'Ashen Bureideru', aliases: ['Code ATA', 'W07'],
        role: 'playable', roleType: 'playable', rank: 'Androide W-Number (Sub-Piloto)', age: 0, faction: 'Endless Frontier / Hagane', mainUnitId: 'gespenst-haken-ogmd',
        aceBonus: 'Sub-Piloto: Proporciona Analyze, Direct Attack (Fury) y Precision a Haken, convirtiendo al Gespenst Haken en un asesino de jefes.',
        stats: { mel: 174, rng: 178, hit: 208, evd: 204, def: 168, man: 180, sp: 146, refNote: 'Sub-Piloto PS4 (OGMD)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        skills: ['SP Up', 'Support Attack', 'Prevail (底力)', 'Analyze Boost'],
        spirits: [
          { name: 'Analyze', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Accel', sp: 10, lv: 12 },
          { name: 'Fury (Direct Attack)', sp: 25, lv: 20 }, { name: 'Bless', sp: 35, lv: 28 }, { name: 'Love', sp: 60, lv: 40 }
        ],
        bio: 'Androide creada en la línea W-Number (hermana lejana de Lamia Loveless) con modo de combate sarcástico y lealtad absoluta hacia Haken Browning.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'kyosuke-ogmd', name: 'Kyosuke Nanbu', jp: 'キョウスケ・ナンブ', romaji: 'Kyousuke Nanbu', aliases: ['Capitán ATX'],
        role: 'playable', roleType: 'playable', rank: 'Capitán ATX Team', age: 23, faction: 'ATX Team / Hagane', mainUnitId: 'alteisen-riese-ogmd',
        aceBonus: 'ACE (50 Derribos): +20% daño en contraataques y +20% tasa de crítico base.',
        stats: { mel: 196, rng: 166, hit: 206, evd: 192, def: 182, man: 176, sp: 142, refNote: 'Referencia Media PS4 (OGMD)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Counter (カウンター)', 'In-Fight', 'Prevail (底力 Nv.8)', 'Support Attack'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 },
          { name: 'Fury (Direct Attack)', sp: 25, lv: 20 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'Veterano imperturbable del ATX Team que guía a los nuevos reclutas (Touya, Akimi y Haken) mientras mantiene su imparable sociedad táctica con Excellen.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'excellen-ogmd', name: 'Excellen Browning', jp: 'エクセレン・ブロウニング', romaji: 'Ekuseren Buurouningu', aliases: ['Excellen'],
        role: 'playable', roleType: 'playable', rank: 'Teniente ATX Team', age: 24, faction: 'ATX Team / Hagane', mainUnitId: 'rein-weissritter-ogmd',
        aceBonus: 'ACE (50 Derribos): +15% de daño en Support Attack y +15% de evasión.',
        stats: { mel: 150, rng: 192, hit: 210, evd: 214, def: 150, man: 178, sp: 148, refNote: 'Referencia Media PS4 (OGMD)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Gunfight', 'Support Attack (援護攻撃 Nv.3)', 'Hit & Away', 'Prevail (底力)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Daunt', sp: 30, lv: 14 },
          { name: 'Strike', sp: 15, lv: 20 }, { name: 'Valor', sp: 35, lv: 27 }, { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'Corazón humorístico del ATX Team y francotiradora sin igual. Su encuentro con Haken Browning (quien comparte su apellido y carisma) protagoniza los momentos más divertidos del juego.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'ryusei-ogmd', name: 'Ryusei Date', jp: 'リュウセイ・ダテ', romaji: 'Ryuusei Date', aliases: ['Ryu', 'Líder SRX'],
        role: 'playable', roleType: 'playable', rank: 'Alférez SRX Team', age: 19, faction: 'SRX Team / Hagane', mainUnitId: 'srx-ogmd',
        aceBonus: 'ACE (50 Derribos): +10% daño y +15% precisión al activar ataques telequinéticos o del SRX.',
        stats: { mel: 190, rng: 178, hit: 206, evd: 204, def: 170, man: 174, sp: 142, refNote: 'Referencia Media PS4 (OGMD)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Telekinesis (念動力 Nv.9)', 'In-Fight', 'Prevail (底力)', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'Apasionado fan de los Super Robots que entabla amistad inmediata con Touya y Akimi. Al mando del SRX junto a Rai y Aya aporta la máxima potencia de fuego combinada.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'ing-ogmd', name: 'Ing Egret', jp: 'イング', romaji: 'Ingu', aliases: ['Protagonista 2nd OG'],
        role: 'playable', roleType: 'playable', rank: 'Piloto ExExbein', age: 17, faction: 'Hagane / SRX Asociado', mainUnitId: 'exexbein-ogmd',
        aceBonus: 'ACE (50 Derribos): Reduce 20% el coste EN de todas las armas telequinéticas y Black Hole.',
        stats: { mel: 176, rng: 194, hit: 214, evd: 216, def: 156, man: 182, sp: 142, refNote: 'Referencia Media PS4 (OGMD)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Telekinesis (念動力 Nv.9)', 'Gunfight', 'Hit & Away', 'Prevail (底力)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Fury (Direct Attack)', sp: 25, lv: 19 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'Héroe de 2nd Super Robot Wars OG, ahora consolidado como as del ExExbein. Su serenidad y dominio telequinético sirven de ejemplo para Touya Shiun.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'sanger-ogmd', name: 'Sanger Zonvolt', jp: 'ゼンガー・ゾンボルト', romaji: 'Zengaa Zonboruto', aliases: ['La Espada que Corta el Mal'],
        role: 'playable', roleType: 'playable', rank: 'Mayor / Maestro Jigen-ryu', age: 30, faction: 'Kurogane / Hagane', mainUnitId: 'dygenguar-ogmd',
        aceBonus: 'ACE (50 Derribos): +15% de daño con armas de espada (Zankantou) y +10 de Moral al inicio del mapa.',
        stats: { mel: 204, rng: 148, hit: 202, evd: 174, def: 194, man: 180, sp: 144, refNote: 'Referencia Media PS4 (OGMD)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Sword Cut (切り払い Nv.9)', 'In-Fight', 'Prevail (底力 Nv.9)', 'Attacker'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 },
          { name: 'Fury (Direct Attack)', sp: 25, lv: 19 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Courage', sp: 55, lv: 38 }
        ],
        bio: 'Guerrero indomable del Dygenguar. En Moon Dwellers cruza espadas con los Caballeros Fury y demuestra junto a Rätsel por qué su Zankantou no conoce obstáculo capaz de detenerla.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'joshua-ogmd', name: 'Joshua Radcliff (& Rim)', jp: 'ジョシュア・ラドクリフ', romaji: 'Joshua Radokurifu', aliases: ['Josh'],
        role: 'playable', roleType: 'playable', rank: 'Piloto Forte Gigas (SRW D)', age: 20, faction: 'Hagane', mainUnitId: 'forte-gigas-ogmd',
        aceBonus: 'ACE (50 Derribos): +10% daño y +15% evasión al combatir junto a Rim en Forte Gigas.',
        stats: { mel: 184, rng: 182, hit: 204, evd: 204, def: 172, man: 176, sp: 140, refNote: 'Referencia Media PS4 (OGMD)' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        skills: ['Prevail (底力 Nv.7)', 'Support Attack', 'Guard', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Alert', sp: 10, lv: 11 },
          { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 37 }
        ],
        bio: 'Protagonista de SRW D y piloto del poderoso Forte Gigas junto a Rim. Su experiencia contra amenazas dimensionales es vital en el arco del Cross Gate.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'kota-ogmd', name: 'Kota Azuma (& Shouko)', jp: 'コウタ・アズマ (吾妻コウタ)', romaji: 'Kouta Azuma', aliases: ['Fighter Roar'],
        role: 'playable', roleType: 'playable', rank: 'Piloto G Compatible Kaiser', age: 18, faction: 'Equipo Compatible / Hagane', mainUnitId: 'g-compatible-kaiser-ogmd',
        aceBonus: 'ACE (50 Derribos): +15% de daño cuerpo a cuerpo al superar 130 de Moral.',
        stats: { mel: 194, rng: 156, hit: 194, evd: 180, def: 184, man: 170, sp: 138, refNote: 'Referencia Media PS4 (OGMD)' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        skills: ['Prevail (底力 Nv.8)', 'In-Fight', 'Guard', 'Attacker'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Accel', sp: 10, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Courage', sp: 55, lv: 37 }
        ],
        bio: 'Joven portador del espíritu de Fighter Roar que pilota el G Compatible Kaiser junto a su hermana Shouko, aportando sangre caliente clásica y enorme aguante en vanguardia.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'shu-ogmd', name: 'Shu Shirakawa', jp: 'シュウ・シラカワ', romaji: 'Shuu Shirakawa', aliases: ['Dr. Shu', 'Piloto del Granzon'],
        role: 'playable', roleType: 'playable', rank: 'Genio de la Antimateria (Aliado)', age: 26, faction: 'Independiente / Coalición OG', mainUnitId: 'granzon-ogmd',
        aceBonus: 'ACE (50 Derribos): +15% de precisión/evasión y +20% de daño en armas gravitatorias (Worm Smasher / Black Hole Cluster).',
        stats: { mel: 178, rng: 206, hit: 224, evd: 214, def: 188, man: 210, sp: 162, refNote: 'Referencia Media PS4 (OGMD)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        skills: ['Genius (天才)', 'Commander (指揮官 Nv.3)', 'Prevail (底力 Nv.8)', 'Hit & Away'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Fury (Direct Attack)', sp: 25, lv: 14 },
          { name: 'Guard', sp: 25, lv: 20 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Soul', sp: 55, lv: 36 }
        ],
        bio: 'El científico más enigmático de toda la franquicia SRW se alía abiertamente con la tripulación del Hagane en Moon Dwellers para investigar el Cross Gate y desmantelar los planes de Gu-Landon.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'alvan-ogmd', name: 'Al-Van Lanks', jp: 'アル＝ヴァン・ランクス', romaji: 'Aru-Van Rankusu', aliases: ['Caballero Fury', 'Rival de Calvina'],
        role: 'enemy', roleType: 'enemy', rank: 'Comandante Caballero Fury (Reclutable Secreto)', age: 27, faction: 'Imperio Fury / Aliado Secreto', mainUnitId: 'raftclans-aurun-ogmd',
        aceBonus: 'Rival / ACE Secreto: +15% de daño con Orgon Sword y reducción de daño extra al defender aliados.',
        stats: { mel: 196, rng: 184, hit: 214, evd: 212, def: 184, man: 188, sp: 148, refNote: 'Jefe / Aliado Secreto PS4' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        skills: ['Sword Cut (切り払い Nv.8)', 'Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 8 }, { name: 'Alert', sp: 10, lv: 14 },
          { name: 'Fury (Direct Attack)', sp: 25, lv: 22 }, { name: 'Valor', sp: 35, lv: 30 }, { name: 'Soul', sp: 55, lv: 40 }
        ],
        bio: 'Noble pero atormentado caballero del Imperio Fury y verdugo de la base Ashary Kreutzer bajo órdenes superiores. Su duelo ideológico con Calvina y su lealtad hacia Touya permiten reclutarlo en el secreto más codiciado del juego.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'gulandon-ogmd', name: 'Gu-Landon Goetz', jp: 'グ＝ランドン・ゴッツ', romaji: 'Gu-Randon Gottsu', aliases: ['Líder Militar Fury', 'Jefe Final'],
        role: 'enemy', roleType: 'enemy', rank: 'Comandante Supremo de Fury', age: 42, faction: 'Imperio Fury', mainUnitId: 'zui-gadin-ogmd',
        aceBonus: 'Jefe Final: Doble acción por turno, inmunidad a estados alterados y regeneración masiva de Moral.',
        stats: { mel: 198, rng: 204, hit: 220, evd: 186, def: 208, man: 198, sp: 180, refNote: 'Jefe Final PS4 (OGMD)' },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        skills: ['Commander (指揮官 Nv.4)', 'Prevail (底力 Nv.9)', 'Guard', '2x Action (2回行動)'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 10 }, { name: 'Spirit', sp: 25, lv: 20 },
          { name: 'Fury', sp: 25, lv: 30 }, { name: 'Valor', sp: 35, lv: 40 }, { name: 'Guts', sp: 20, lv: 45 }
        ],
        bio: 'Autócrata militarista de los Fury que secuestra el poder de su pueblo en la Luna para subyugar a los habitantes de la Tierra y borrar a las razas inferiores mediante el Zui Gadin.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'juamu-ogmd', name: 'Jua-Mu Dalby', jp: 'ジュア＝ム・ダルビー', romaji: 'Jua-Mu Darubii', aliases: ['Caballero Fury'],
        role: 'enemy', roleType: 'enemy', rank: 'Oficial Caballero Fury', age: 22, faction: 'Imperio Fury', mainUnitId: 'coustwell-brachium-ogmd',
        aceBonus: 'Rival Fury: Gana Moral acelerada al enfrentarse a Touya Shiun o Calvina Coulange.',
        stats: { mel: 188, rng: 168, hit: 200, evd: 198, def: 170, man: 166, sp: 136, refNote: 'Rival PS4 (OGMD)' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        skills: ['In-Fight', 'Prevail (底力 Nv.7)', 'Counter', 'Attacker'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Strike', sp: 15, lv: 10 }, { name: 'Spirit', sp: 25, lv: 20 },
          { name: 'Guard', sp: 25, lv: 28 }, { name: 'Valor', sp: 35, lv: 35 }, { name: 'Guts', sp: 20, lv: 42 }
        ],
        bio: 'Ambicioso y despiadado subordinado de Al-Van obsesionado con demostrar la supremacía de Fury. Pilota el Coustwell Brachium y más tarde un Raftclans modificado en su descenso hacia la locura.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'eselda-ogmd', name: 'E-Selda Shun / XN-L', jp: 'イー＝セルダ・シュン / XN-L', romaji: 'Ii-Seruda Shun', aliases: ['Entidad del Cross Gate', 'Padre de Touya'],
        role: 'enemy', roleType: 'enemy', rank: 'Caballero Renegado / Núcleo Cross Gate', age: 38, faction: 'Fury (Disidente) / Cross Gate', mainUnitId: null,
        aceBonus: 'Figura Clave / Jefe Cross Gate: Conecta el origen del Granteed con la amenaza dimensional de XN-L.',
        stats: { mel: 192, rng: 194, hit: 214, evd: 204, def: 192, man: 196, sp: 165, refNote: 'Jefe Especial PS4 (OGMD)' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        skills: ['Prevail (底力 Nv.9)', 'Commander (指揮官 Nv.3)', 'Guard', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 10 }, { name: 'Guard', sp: 25, lv: 20 },
          { name: 'Fury', sp: 25, lv: 30 }, { name: 'Valor', sp: 35, lv: 38 }, { name: 'Soul', sp: 55, lv: 45 }
        ],
        bio: 'E-Selda fue el noble caballero Fury que robó el Granteed y engendró a Touya antes de caer; su legado se entrelaza con la crisis del Cross Gate y la entidad dimensional XN-L que amenaza con devorar ambas realidades.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'sieglinde-ogmd', name: 'Sieglinde', jp: 'ジークリンデ', romaji: 'Jiikurinde', aliases: ['Enlace Gadisword', 'Oficial de Inteligencia'],
        role: 'npc', roleType: 'npc', rank: 'Analista y Enlace Técnico (NPC)', age: 25, faction: 'Alianza Terrestre / Inteligencia', mainUnitId: null,
        aceBonus: 'NPC Clave: Aporta análisis de campo sobre las distorsiones del Cross Gate y el armamento de los Gadisword.',
        stats: { mel: 110, rng: 118, hit: 145, evd: 140, def: 120, man: 176, sp: 120, refNote: 'NPC de Trama (OGMD)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        skills: ['Commander (指揮官)', 'Analyze', 'Tactical Intel'],
        spirits: [
          { name: 'Analyze', sp: 15, lv: 1 }, { name: 'Trust', sp: 20, lv: 10 }, { name: 'Cheer', sp: 25, lv: 18 },
          { name: 'Bless', sp: 35, lv: 25 }, { name: 'Attune', sp: 20, lv: 32 }, { name: 'Hope', sp: 50, lv: 40 }
        ],
        bio: 'Personaje clave de apoyo en la retaguardia y análisis técnico durante los incidentes del Cross Gate y las incursiones espaciales de los Gadisword.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'lefina-ogmd', name: 'Capitana Lefina Enfield', jp: 'レフィーナ・エンフィールド', romaji: 'Refiina Enfiirudo', aliases: ['Capitana Hiryu Custom'],
        role: 'npc', roleType: 'npc', rank: 'Capitana del Hiryu Custom (Puente)', age: 25, faction: 'Federación Terrestre / Hiryu Custom', mainUnitId: null,
        aceBonus: 'Comandante de Nave: Aura Commander Nv.4 y Spirits de economía (Cheer / Bless) indispensables en toda la campaña.',
        stats: { mel: 132, rng: 176, hit: 196, evd: 162, def: 178, man: 198, sp: 156, refNote: 'Comandante Puente (OGMD)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        skills: ['Commander (指揮官 Nv.4)', 'Prevail (底力)', 'Hit & Away', 'SP Regenerate'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 7 }, { name: 'Cheer', sp: 25, lv: 14 },
          { name: 'Bless', sp: 35, lv: 22 }, { name: 'Trust', sp: 20, lv: 30 }, { name: 'Faith', sp: 40, lv: 38 }
        ],
        bio: 'Experimentada comandante del acorazado espacial Hiryu Custom. Acoge a Calvina Coulange y coordina junto al Hagane la defensa contra Fury y la ofensiva final sobre la Luna.',
        status: 'Verified', sources: ['ogmd_akurasu', 'ogs_perfect_file']
      }
    ],

    // 3 Arcos Narrativos Completos (16 Escenarios + SR Points)
    arcs: [
      {
        id: 'ogmd-arc1',
        label: 'Arco I — Prólogo: Touya vs Calvina y la Invasión Fury',
        scenarios: [
          { id: 'md-01', num: 'Cap. 01', name: 'El Chico y el Caballero Blanco (Ruta Touya) / Venganza en Ashary Kreutzer (Ruta Calvina)', boss: 'Vanguardia Fury (Vorlent)', bm: 'SR Point: Derribar a todos los enemigos en 4 turnos sin perder ninguna unidad aliada.' },
          { id: 'md-03', num: 'Cap. 03', name: 'Duelo con el Caballero Dorado: Al-Van Lanks', boss: 'Al-Van Lanks (Raftclans Aurun)', bm: 'SR Point: Reducir el HP de Al-Van por debajo del 70% antes del turno 5 (en Modo Normal).' },
          { id: 'md-06', num: 'Cap. 06', name: 'Despertar del Soul Saber y los Gadisword', boss: 'Comandante Siebel (Gadisword)', bm: 'SR Point: Derrotar al jefe Gadisword antes de que escape usando el Soul Saber FF/GG.' },
          { id: 'md-09', num: 'Cap. 09', name: 'Convergencia de Destinos: Granteed y Bellzelute', boss: 'Jua-Mu Dalby (Coustwell Brachium)', bm: 'SR Point: Derribar a Jua-Mu (NO dejarlo huir) tras eliminar al resto de la escolta Fury.' },
          { id: 'md-12', num: 'Cap. 12', name: 'La Sombra de la Luna y la Elección de Sub-Piloto', boss: 'Flota de Invasión Fury', bm: 'SR Point: Completar el mapa en 5 turnos activando al menos un Maximum Break.' }
        ]
      },
      {
        id: 'ogmd-arc2',
        label: 'Arco II — El Cross Gate, Endless Frontier (Haken) y los Gadisword',
        scenarios: [
          { id: 'md-16', num: 'Cap. 16', name: 'El Cazarrecompensas del Otro Mundo: Haken Browning', boss: 'Mechas del Cross Gate / Phantom', bm: 'SR Point: Haken debe conseguir al menos 3 derribos antes del turno 5.' },
          { id: 'md-20', num: 'Cap. 20', name: 'Asalto a la Fortaleza Espacial Gadisword', boss: 'Helluga / Jefes Gadisword', bm: 'SR Point: Derribar al acorazado enemigo en un solo turno tras romper su barrera.' },
          { id: 'md-24', num: 'Cap. 24', name: 'La Verdad de E-Selda y el Origen de Touya', boss: 'Al-Van Lanks (Raftclans) + Jua-Mu', bm: 'SR Point: Enfrentar a Al-Van con Touya y Calvina y derribar a Jua-Mu en menos de 6 turnos.' },
          { id: 'md-28', num: 'Cap. 28', name: 'Resonancia del Cross Gate: Shu Shirakawa y el Granzon', boss: 'Entidades XN / Guardia Dimensional', bm: 'SR Point: Eliminar 12 enemigos en un solo turno (ideal con Gravitron Cannon / MAP).' },
          { id: 'md-32', num: 'Cap. 32', name: 'Evolución Suprema: Granteed Dracodeus y Bellzelute Brigandi', boss: 'Jua-Mu Dalby (Raftclans Mod.)', bm: 'SR Point: Derrotar al jefe con Touya o Calvina en su nueva forma evolucionada.' },
          { id: 'md-36', num: 'Cap. 36', name: 'El Juicio del Cross Gate (XN-L)', boss: 'XN-L (Núcleo Dimensional)', bm: 'SR Point: Derrotar a XN-L antes del turno 7 usando ataques con Barrier Piercing.' }
        ]
      },
      {
        id: 'ogmd-arc3',
        label: 'Arco III — Asalto a la Luna: Granteed Dracodeus vs Gu-Landon',
        scenarios: [
          { id: 'md-39', num: 'Cap. 39', name: 'Operación Luna: Ruptura del Escudo Orgon', boss: 'Defensa Orbital Fury', bm: 'SR Point: Destruir los generadores Orgon en menos de 5 turnos sin bajas.' },
          { id: 'md-41', num: 'Cap. 41', name: 'Espada Contra Espada: Duelo Decisivo con Al-Van', boss: 'Al-Van Lanks (Raftclans Aurun)', bm: 'SR Point: Cumplir las conversaciones de Touya y Calvina con Al-Van (llave para reclutarlo).' },
          { id: 'md-43', num: 'Cap. 43', name: 'El Fin de la Obsesión: Jua-Mu Dalby', boss: 'Jua-Mu Dalby (Raftclans Oscuro)', bm: 'SR Point: Derrotar a Jua-Mu tras eliminar toda su guardia en 6 turnos.' },
          { id: 'md-45', num: 'Cap. 45', name: 'El Trono de los Habitantes de la Luna', boss: 'Guardia Imperial Fury + Vorlent Élite', bm: 'SR Point: Despejar el pasillo lunar sin que el Hagane ni el Hiryu Custom bajen del 70% HP.' },
          { id: 'md-47', num: 'Cap. 47 (Final)', name: 'The Moon Dwellers: Granteed Dracodeus vs Zui Gadin', boss: 'Gu-Landon Goetz (Zui Gadin)', bm: 'Batalla Final: Destruye la barrera Orgon Cloud suprema de Gu-Landon y sella el destino de la Tierra y la Luna.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Beginner Mode vs Normal / Ex-Hard, Special Mode y Edición Inglesa PS4 (SEA)',
      intro: 'SRW OG: The Moon Dwellers marcó dos hitos: fue el primer OG en ofrecer un Beginner Mode (sin límite de SR Points y con fondos/partes extra para novatos) y el primer OG lanzado oficialmente en inglés para PS4 en el Sudeste Asiático (agosto de 2016). Al completar el juego en Normal se desbloquea Ex-Hard Mode (sin mejoras de armas ni PP) y Special Mode (15 barras de mejora).',
      carryOver: [
        'Conserva 50% (o hasta 100% en vueltas sucesivas) de Fondos, PP acumulados, derribos y partes de equipamiento.',
        'Desbloquea Ex-Hard Mode (dificultad máxima sin upgrades) y Special Mode (permite 15 barras de mejora en todos los mechas).',
        'Permite elegir la otra ruta inicial (Touya vs Calvina) y probar las 3 sub-pilotos de SRW J (Katia, Melua, Festenia) para ver todas las animaciones finales.'
      ],
      checklist: [
        { id: 'md-ng1', label: 'Completar la campaña en Modo Normal (NO Beginner) para activar SR Points y desbloquear Ex-Hard.' },
        { id: 'md-ng2', label: 'Reclutar a Al-Van Lanks (Raftclans Aurun) cumpliendo todos sus flags con Touya y Calvina.' },
        { id: 'md-ng3', label: 'Desbloquear el Coustwell Brachium y todas las armas secretas W-Gauge.' },
        { id: 'md-ng4', label: 'Ver las 3 variantes de ataques finales del Granteed Dracodeus (Katia, Melua y Festenia).' }
      ]
    },

    achievements: [
      { id: 'md-ach1', title: 'Habitantes de la Luna', desc: 'Completa la campaña principal de SRW OG: The Moon Dwellers derrotando a Gu-Landon Goetz.', pts: 50, tier: 'Platino' },
      { id: 'md-ach2', title: '¡Es Hora del Espectáculo!', desc: 'Ejecuta el Phantom Showdown del Gespenst Haken con Haken Browning y Aschen Brödel.', pts: 25, tier: 'Plata' },
      { id: 'md-ach3', title: 'Redención del Caballero Dorado', desc: 'Recluta permanentemente a Al-Van Lanks y al Raftclans Aurun en tu flota.', pts: 35, tier: 'Oro' },
      { id: 'md-ach4', title: 'Maestro del Maximum Break', desc: 'Supera los 50,000 de daño en un solo ataque Maximum Break contra un jefe Fury con Orgon Cloud.', pts: 30, tier: 'Oro' },
      { id: 'md-ach5', title: 'Más Allá del Modo Principiante', desc: 'Consigue al menos 38 SR Points en Modo Normal (sin bajar a Beginner Mode) para desbloquear Ex-Hard.', pts: 35, tier: 'Oro' },
      { id: 'md-ach6', title: 'Puente al Mundo (PS4 SEA EN 2016)', desc: 'Completa tanto la Ruta Touya (Granteed Dracodeus) como la Ruta Calvina (Bellzelute Brigandi) en NG+.', pts: 40, tier: 'Oro' }
    ]
  };

  // ---------------------------------------------------------------------------
  // 2. RUTAS DE SECRETOS Y BASE DE SECRETOS AKURASU-GRADE (OGMD)
  // ---------------------------------------------------------------------------
  NS.SECRETS_ROUTES.ogmd = [
    { id: 'all', label: 'Todas las Rutas' },
    { id: 'touya', label: 'Ruta Touya (Granteed)' },
    { id: 'calvina', label: 'Ruta Calvina (Bellzelute)' },
    { id: 'common', label: 'Común / Convergencia y Luna' }
  ];

  NS.SECRETS_DB.ogmd = [
    {
      id: 'ogmd-sec-alvan', name: 'Reclutar a Al-Van Lanks y Raftclans Aurun', category: 'Unidad / Piloto',
      routeId: 'common', route: 'Ambas Rutas (Crítico en Touya y Calvina)', chapterNum: 41, chapterLabel: 'Cap. 03–41',
      triggerStage: 'Cap. 03, Cap. 24 y Cap. 41', obtainStage: 'Tras el Cap. 41 (Arco Lunar)',
      prereqs: 'Mantener a Touya Shiun y Calvina Coulange con estado ACE (50+ derribos cada uno) antes del Cap. 41.',
      conditions: '1) Enfrentar a Al-Van con Touya y/o Calvina en todos sus encuentros previos (Cap. 03, Cap. 24) activando sus diálogos de combate. 2) En el Cap. 41, activar la conversación especial de Calvina/Touya con Al-Van y derrotarlo con Touya o Calvina sin usar ataques MAP.',
      missConsequence: 'Al-Van cae en combate o se retira definitivamente y pierdes el Raftclans Aurun (una de las mejores unidades del juego) para el asalto final.',
      tacticalTips: 'Equipa Hit & Away en Calvina y Direct Attack (Fury) con Katia para perforar la Orgon Cloud de Al-Van y darle el golpe de gracia limpio.',
      unitId: 'raftclans-aurun-ogmd', status: 'Verified', source: 'Akurasu SRW OG: Moon Dwellers Secrets',
      steps: [
        { cap: 3, capLabel: 'Cap. 03', routeId: 'common', kind: 'trigger', action: 'Combate con Touya o Calvina contra Al-Van Lanks para disparar su diálogo inicial.' },
        { cap: 24, capLabel: 'Cap. 24', routeId: 'common', kind: 'trigger', action: 'Vuelve a enfrentar a Al-Van con Touya y Calvina y logra al menos 50 derribos (ACE) en ambos.' },
        { cap: 41, capLabel: 'Cap. 41', routeId: 'common', kind: 'trigger', action: 'Activa las conversaciones de combate y remata a Al-Van con Touya o Calvina.' },
        { cap: 41, capLabel: 'Fin Cap. 41', routeId: 'common', kind: 'obtain', action: 'Al-Van Lanks se une permanentemente pilotando el Raftclans Aurun.' }
      ]
    },
    {
      id: 'ogmd-sec-subpilots', name: 'Elección de Sub-Pilotos SRW J (Katia / Melua / Festenia) y Remates Exclusivos', category: 'Mecánica / Evento',
      routeId: 'touya', route: 'Ruta Touya y Ruta Calvina', chapterNum: 12, chapterLabel: 'Cap. 12 y Cap. 32',
      triggerStage: 'Cap. 12 (Elección) / Cap. 32 (Evolución)', obtainStage: 'Inmediato al elegir sub-piloto',
      prereqs: 'Alcanzar la convergencia del Cap. 12 tras la llegada del Bellzelute y el Granteed.',
      conditions: 'Elegir qué sub-piloto (Katia Grignard, Melua Melna Meia o Festenia Muse) acompaña a Touya en el Granteed y cuál a Calvina en el Bellzelute. La elegida para el Granteed determina el diálogo y variación de animación del Infinity Calibur al evolucionar a Granteed Dracodeus (Cap. 32).',
      missConsequence: 'No se pierde la unidad, pero la sub-piloto elegida bloquea su kit de Spirit Commands y su escena romántica/final hasta el siguiente NG+.',
      tacticalTips: 'Katia ofrece Direct Attack (Fury) y Bless (mejor contra jefes Fury); Festenia da Valor/Zeal (máximo daño); Melua aporta Cheer/Luck/Rouse (mejor economía).',
      unitId: 'granteed-dracodeus-ogmd', status: 'Verified', source: 'Akurasu SRW OG: Moon Dwellers Secrets',
      steps: [
        { cap: 12, capLabel: 'Cap. 12', routeId: 'touya', kind: 'trigger', action: 'Selecciona a Katia, Melua o Festenia como sub-piloto titular del Granteed (y la restante para Bellzelute).' },
        { cap: 32, capLabel: 'Cap. 32', routeId: 'common', kind: 'obtain', action: 'Desbloqueas la variación exclusiva de Infinity Calibur en Granteed Dracodeus y Gunner Striker en Bellzelute Brigandi.' }
      ]
    },
    {
      id: 'ogmd-sec-haken', name: 'Mejoras Especiales del Gespenst Haken y Eventos Endless Frontier', category: 'Unidad / Evento',
      routeId: 'common', route: 'Común (Arco Cross Gate)', chapterNum: 16, chapterLabel: 'Cap. 16–28',
      triggerStage: 'Cap. 16 (Llegada de Haken)', obtainStage: 'Cap. 28 (Desbloqueo Phantom Showdown)',
      prereqs: 'Desplegar a Haken Browning regularmente tras su llegada en el Cap. 16.',
      conditions: 'Subir a Haken a 40+ derribos antes del Cap. 28 y activar sus diálogos de campo con Kyosuke Nanbu, Excellen Browning y Lamia Loveless.',
      missConsequence: 'El ataque definitivo Phantom Showdown se desbloquea más tarde y pierdes el bonus temprano de piezas de Endless Frontier.',
      tacticalTips: 'Aprovecha el enorme crítico del Night Fowl y el Spirit Analyze de Aschen para que Haken acumule derribos rápidamente.',
      unitId: 'gespenst-haken-ogmd', status: 'Verified', source: 'Akurasu SRW OG: Moon Dwellers Secrets',
      steps: [
        { cap: 16, capLabel: 'Cap. 16', routeId: 'common', kind: 'trigger', action: 'Consigue el SR Point de Haken (3+ derribos) en su mapa de debut.' },
        { cap: 24, capLabel: 'Cap. 24', routeId: 'common', kind: 'trigger', action: 'Alcanza 40+ derribos con Haken antes del arco del Cross Gate.' },
        { cap: 28, capLabel: 'Cap. 28', routeId: 'common', kind: 'obtain', action: 'Gespenst Haken desbloquea todo su potencial ofensivo y partes especiales de Endless Frontier.' }
      ]
    },
    {
      id: 'ogmd-sec-coustwell', name: 'Coustwell Brachium (Captura / Unidad Secreta Fury)', category: 'Unidad',
      routeId: 'calvina', route: 'Ambas Rutas (Prioridad Calvina / Touya)', chapterNum: 9, chapterLabel: 'Cap. 09 y Cap. 32',
      triggerStage: 'Cap. 09 y Cap. 24', obtainStage: 'Intermission tras Cap. 32',
      prereqs: 'No dejar escapar a Jua-Mu Dalby en sus apariciones tempranas.',
      conditions: 'Derribar al Coustwell Brachium de Jua-Mu en el Cap. 09 y volver a derrotarlo antes de que huya en el Cap. 24 usando a Touya o Calvina.',
      missConsequence: 'Pierdes la posibilidad de obtener el chasis Coustwell Brachium para tu escuadrón aliado.',
      tacticalTips: 'En el Cap. 09 Jua-Mu huye al bajar del 30% de HP: prepárale un ataque Twin + Support Attack o Maximum Break para derribarlo de golpe.',
      unitId: 'coustwell-brachium-ogmd', status: 'Verified', source: 'Akurasu SRW OG: Moon Dwellers Secrets',
      steps: [
        { cap: 9, capLabel: 'Cap. 09', routeId: 'calvina', kind: 'trigger', action: 'Remata al Coustwell Brachium de Jua-Mu antes de su umbral de retirada.' },
        { cap: 24, capLabel: 'Cap. 24', routeId: 'common', kind: 'trigger', action: 'Derrota de nuevo a Jua-Mu con Touya o Calvina.' },
        { cap: 32, capLabel: 'Fin Cap. 32', routeId: 'common', kind: 'obtain', action: 'El Coustwell Brachium queda disponible como unidad secreta en el hangar.' }
      ]
    },
    {
      id: 'ogmd-sec-wgauge', name: 'Armas Secretas W-Gauge (Shishioh Blade, Graviton Launcher y Boost Hammer)', category: 'Arma',
      routeId: 'common', route: 'Ambas Rutas (SR Points + Derribos)', chapterNum: 28, chapterLabel: 'Cap. 20–36',
      triggerStage: 'Cap. 20, Cap. 28 y Cap. 36', obtainStage: 'Intermission de cada hito',
      prereqs: 'Jugar en Modo Normal (SR Points activos) y mantener al menos 80% de SR Points obtenidos.',
      conditions: 'Acumular 20+ SR Points antes del Cap. 25 (Shishioh Blade), 28+ SR Points antes del Cap. 32 (Graviton Launcher) y tener a Kyosuke/Ryusei/Haken en estado ACE (50+ kills).',
      missConsequence: 'No recibes el armamento W-Gauge de élite capaz de equiparse en Gespenst Haken, Alteisen Riese o ExExbein.',
      tacticalTips: 'La Shishioh Blade equipada en Gespenst Haken o en un PT de asalto perfora barreras Orgon Cloud con enorme tasa de crítico.',
      unitId: null, status: 'Verified', source: 'Akurasu SRW OG: Moon Dwellers Secrets',
      steps: [
        { cap: 25, capLabel: 'Cap. 25', routeId: 'common', kind: 'obtain', action: 'Con 20+ SR Points obtienes la Shishioh Blade en el inventario W-Gauge.' },
        { cap: 32, capLabel: 'Cap. 32', routeId: 'common', kind: 'obtain', action: 'Con 28+ SR Points obtienes el Graviton Launcher para artilleros W-Gauge.' },
        { cap: 36, capLabel: 'Cap. 36', routeId: 'common', kind: 'obtain', action: 'Con 3+ pilotos ACE adicionales desbloqueas el Boost Hammer con efecto Armor Breaker.' }
      ]
    },
    {
      id: 'ogmd-sec-soulsaber', name: 'Equipamiento Completo del Super Soul Saber (FF & GG)', category: 'Unidad / Mejora',
      routeId: 'touya', route: 'Común (Arco Gadisword)', chapterNum: 20, chapterLabel: 'Cap. 06–20',
      triggerStage: 'Cap. 06 y Cap. 20', obtainStage: 'Tras Cap. 20',
      prereqs: 'Entrenar a Akimi y Akemi Akatsuki por encima de Nv. 25 y 30+ derribos antes del Cap. 20.',
      conditions: 'Derrotar a los comandantes Gadisword en el Cap. 06 y Cap. 20 dando el golpe de gracia con el Soul Saber para liberar el paquete Super Soul Saber FF/GG con ataques completos.',
      missConsequence: 'La evolución completa se retrasa varios capítulos y pierdes el bonus de piezas de Mogami Heavy Industries.',
      tacticalTips: 'Usa la forma FF para mapas aéreos y cambia a GG en mapas espaciales o contra acorazados pesados.',
      unitId: 'soulsaber-ogmd', status: 'Verified', source: 'Akurasu SRW OG: Moon Dwellers Secrets',
      steps: [
        { cap: 6, capLabel: 'Cap. 06', routeId: 'touya', kind: 'trigger', action: 'Derrota al comandante Gadisword con Akimi & Akemi en el Soul Saber.' },
        { cap: 20, capLabel: 'Cap. 20', routeId: 'common', kind: 'obtain', action: 'Desbloqueas el Super Soul Saber FF/GG al máximo rendimiento tras completar el arco Gadisword.' }
      ]
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. RECOMENDACIONES TÁCTICAS DE UNIDADES Y PILOTOS (OGMD)
  // ---------------------------------------------------------------------------
  NS.UNIT_RECOMMENDATIONS['ogmd:granteed-dracodeus-ogmd'] = {
    priority: 'MÁXIMA — EN + Armadura + Armas (Infinity Calibur)',
    upgrades: [
      { stat: 'EN (7–10 barras)', why: 'Infinity Calibur (85 EN) y Orgon Cloud drenan energía rápidamente si contraatacas mucho.' },
      { stat: 'Armas (7–10 barras)', why: 'Escala todo el daño del Granteed base y se hereda intacto al evolucionar a Dracodeus.' },
      { stat: 'Armadura / HP (5–7 barras)', why: 'Combinado con Orgon Cloud (barrera 1500) lo vuelve un muro casi impenetrable.' }
    ],
    parts: 'Solar Panel / Orgon Generator + High-Perf Radar o Steel Soul.',
    verdict: 'El pilar ofensivo y defensivo absoluto de Moon Dwellers. Invierte desde el Cap. 1 sin miedo.'
  };
  NS.UNIT_RECOMMENDATIONS['ogmd:bellzelute-brigandi-ogmd'] = {
    priority: 'MÁXIMA — Movilidad + EN + Armas',
    upgrades: [
      { stat: 'Movilidad (7–9 barras)', why: 'Base 158 + Orgon Cloud permiten esquivar oleadas enteras de Fury.' },
      { stat: 'Armas (7–10 barras)', why: 'Gunner Striker y Orgon Rifle Full Power funden jefes a rango 2-8.' },
      { stat: 'EN (5–7 barras)', why: 'Sostiene disparos de largo alcance y Support Attack en fase aliada.' }
    ],
    parts: 'Apogee Motor + High-Perf Radar + EN Chip.',
    verdict: 'La mejor unidad Real Robot de larga distancia del debut de SRW J.'
  };
  NS.UNIT_RECOMMENDATIONS['ogmd:gespenst-haken-ogmd'] = {
    priority: 'ALTA — Movilidad + Armas + W-Gauge (Shishioh Blade)',
    upgrades: [
      { stat: 'Movilidad (6–8 barras)', why: 'Con 162 base y la alta EVD de Haken domina el frente sin recibir daño.' },
      { stat: 'Armas (6–8 barras)', why: 'Phantom Showdown con +45 crítico y Valor/Soul borra jefes.' },
      { stat: 'EN (4–6 barras)', why: 'Asegura varios usos de Jackpot y Phantom Showdown por mapa.' }
    ],
    parts: 'Haro / Booster + Cartridge o EN Generator.',
    verdict: 'El debut más carismático y divertido de todo OGMD; indispensable en pareja Twin.'
  };
  NS.UNIT_RECOMMENDATIONS['ogmd:soulsaber-ogmd'] = {
    priority: 'ALTA — EN + Movilidad/Armadura + Armas',
    upgrades: [
      { stat: 'Armas (6–8 barras)', why: 'Aprovecha la doble reserva de SP de Akimi y Akemi para rematar jefes.' },
      { stat: 'EN (5–7 barras)', why: 'Super Soul Saber Burst (75 EN) requiere buen colchón energético.' }
    ],
    parts: 'EN Mega Generator + Booster.',
    verdict: 'Gran versatilidad gracias al cambio FF/GG y doble pool de Spirit Commands.'
  };
  NS.UNIT_RECOMMENDATIONS['ogmd:raftclans-aurun-ogmd'] = {
    priority: 'ALTA (SECRETO) — Armas + EN',
    upgrades: [
      { stat: 'Armas (7–10 barras)', why: 'Orgon Sword Full Power (7000 ATK, +40 Crit) destroza a Gu-Landon.' },
      { stat: 'EN (5–6 barras)', why: 'Complementa su EN Regen innato para spammear Orgon Sword.' }
    ],
    parts: 'Steel Soul + Solar Panel.',
    verdict: 'Si lo reclutas en el Cap. 41, entra directo a tu escuadrón titular final.'
  };
  NS.UNIT_RECOMMENDATIONS['ogmd:srx-ogmd'] = {
    priority: 'ALTA — EN + Armas (HTB Cannon)',
    upgrades: [
      { stat: 'EN (8–10 barras)', why: 'HTB Cannon cuesta 100 EN y es tu botón nuclear contra el Zui Gadin.' },
      { stat: 'Armas (7–10 barras)', why: 'Maximiza el pico de daño en Maximum Break junto a R-GUN Powered.' }
    ],
    parts: 'Solar Panel + Mega Generator + Haro.',
    verdict: 'Imprescindible contra jefes de 200,000+ HP en el tramo lunar.'
  };
  NS.UNIT_RECOMMENDATIONS['ogmd:granzon-ogmd'] = {
    priority: 'ALTA — EN + Armas (Black Hole Cluster)',
    upgrades: [
      { stat: 'EN (6–8 barras)', why: 'Gravitron Cannon (MAP) y Black Hole Cluster consumen bastante energía.' },
      { stat: 'Armas (7–9 barras)', why: 'Black Hole Cluster perfora barreras a rango 2-9 con precisión perfecta.' }
    ],
    parts: 'Solar Panel + High-Perf Radar.',
    verdict: 'El mejor destructor a distancia del tramo medio-final gracias a Distortion Field.'
  };

  NS.PILOT_RECOMMENDATIONS['ogmd:touya-ogmd'] = {
    role: 'Vanguardia Super Robot / Líder Granteed Dracodeus',
    skills: [
      { skill: 'Attacker', why: '+20% daño al llegar a 130+ Moral: multiplica Infinity Calibur.' },
      { skill: 'In-Fight', why: 'Sube el daño cuerpo a cuerpo y suma +1 Movimiento al Granteed.' },
      { skill: 'MB Activator / SP Regen', why: 'Permite iniciar Maximum Break con facilidad en el frente.' }
    ],
    stats: 'Prioriza habilidades PP y luego sube Melee (MEL) y Defense (DEF).',
    secretTip: 'Llega a 50+ derribos (ACE) antes del Cap. 41 para asegurar el reclutamiento de Al-Van Lanks.'
  };
  NS.PILOT_RECOMMENDATIONS['ogmd:calvina-ogmd'] = {
    role: 'Francotiradora Orgon / Líder Bellzelute Brigandi',
    skills: [
      { skill: 'Gunfight', why: 'Aumenta alcance y potencia del Orgon Rifle y Gunner Striker.' },
      { skill: 'Hit & Away', why: 'Dispara a rango 7-8 y recolócate en formación Twin.' },
      { skill: 'Attacker / Continuous Action', why: 'Permite limpiar dos enemigos por turno en mapas con límite de turnos.' }
    ],
    stats: 'Ranged (RNG) y Evade (EVD).',
    secretTip: 'Clave para reclutar a Al-Van Lanks: activa siempre sus diálogos de combate contra él.'
  };
  NS.PILOT_RECOMMENDATIONS['ogmd:haken-ogmd'] = {
    role: 'Asesino de Críticos / Vanguardia Twin (Endless Frontier)',
    skills: [
      { skill: 'Attacker', why: 'Multiplica los críticos constantes del Gespenst Haken.' },
      { skill: 'In-Fight', why: 'Potencia Texas Hold \'Em, Jackpot y Phantom Showdown.' },
      { skill: 'SP Up / Guard', why: 'Sostiene Focus/Valor mientras Aschen cubre Analyze y Direct Attack.' }
    ],
    stats: 'Melee (MEL) y Skill/Man (para disparar críticos cada golpe).',
    secretTip: 'Aprovecha Analyze + Direct Attack (Fury) de Aschen para ignorar las barreras Orgon Cloud de Fury.'
  };
  NS.PILOT_RECOMMENDATIONS['ogmd:shu-ogmd'] = {
    role: 'Artillero Supremo / Limpiador MAP (Granzon)',
    skills: [
      { skill: 'Attacker', why: 'Dispara el daño de Black Hole Cluster y Gravitron Cannon.' },
      { skill: 'Continuous Action', why: 'Te permite posicionarte, lanzar MAP y rematar objetivos clave.' },
      { skill: 'SP Regenerate', why: 'Mantiene Direct Attack y Soul listos contra jefes Fury.' }
    ],
    stats: 'Ranged (RNG).',
    secretTip: 'Su Fury (Direct Attack) anula el Orgon Cloud de Gu-Landon y permite que Black Hole Cluster golpee a daño pleno.'
  };

  // ---------------------------------------------------------------------------
  // 4. ENCICLOPEDIA DE LORE, FACCIÓN Y CRONOLOGÍA (OGMD)
  // ---------------------------------------------------------------------------
  NS.LORE_DB.storyActs.ogmd = [
    {
      act: 'ACTO I — LA INVASIÓN FURY Y LOS HEREDEROS DE SRW J',
      title: 'Touya Shiun, Calvina Coulange y el Secreto de la Luna',
      chapters: 'Caps. 01–15',
      summary: 'Mientras la Tierra intenta recuperarse de la Guerra de los Sellos (2nd OG), el misterioso Imperio Fury despierta en la cara oculta de la Luna. El joven Touya Shiun hereda el Granteed de manos de Katia y Melua, mientras la teniente Calvina Coulange persigue a Al-Van Lanks en el Bellzelute para vengar la destrucción de Ashary Kreutzer.'
    },
    {
      act: 'ACTO II — CROSS GATE, ENDLESS FRONTIER Y LOS GADISWORD',
      title: 'Haken Browning y el Super Soul Saber',
      chapters: 'Caps. 16–36',
      summary: 'Las anomalías del Cross Gate traen desde Endless Frontier al cazarrecompensas Haken Browning y a la androide Aschen Brödel a bordo del Gespenst Haken. Simultáneamente, los gemelos Akimi y Akemi Akatsuki (Soul Saber) combaten a los invasores Gadisword mientras Shu Shirakawa une fuerzas con el Hagane para contener a la entidad dimensional XN-L.'
    },
    {
      act: 'ACTO III — ASALTO A LA LUNA: GRANTEED DRACODEUS VS ZUI GADIN',
      title: 'El Fin del Juicio Orgon',
      chapters: 'Caps. 37–47',
      summary: 'Con el despertar del Granteed Dracodeus y el Bellzelute Brigandi, la flota del Hagane y el Hiryu Custom lanza la ofensiva definitiva sobre la fortaleza lunar de Fury. Tras resolver el destino de Al-Van Lanks y Jua-Mu Dalby, los héroes de toda la saga OG derrotan al Zui Gadin de Gu-Landon Goetz.'
    }
  ];

  NS.LORE_DB.keyCharacters.ogmd = [
    { name: 'Touya Shiun', role: 'Protagonista (SRW J)', faction: 'Hagane / Granteed', pilotId: 'touya-ogmd', importance: 'Hijo de E-Selda Shun y piloto del Granteed Dracodeus; puente entre la humanidad y los Fury.' },
    { name: 'Calvina Coulange', role: 'Co-Protagonista (SRW J)', faction: 'Hiryu Custom / Bellzelute', pilotId: 'calvina-ogmd', importance: 'Piloto del Bellzelute Brigandi cuya búsqueda de venganza contra Al-Van vertebra el drama emocional del juego.' },
    { name: 'Haken Browning & Aschen', role: 'Cruce Histórico Endless Frontier', faction: 'Endless Frontier / Hagane', pilotId: 'haken-ogmd', importance: 'Primer salto oficial de los protagonistas de Endless Frontier al universo principal de OG.' },
    { name: 'Al-Van Lanks', role: 'Rival / Aliado Secreto', faction: 'Imperio Fury', pilotId: 'alvan-ogmd', importance: 'Caballero dorado del Raftclans Aurun y eje del secreto más importante de la campaña.' },
    { name: 'Gu-Landon Goetz', role: 'Antagonista Principal', faction: 'Imperio Fury', pilotId: 'gulandon-ogmd', importance: 'Comandante supremo del Zui Gadin que pretende imponer el dominio absoluto de Fury desde la Luna.' }
  ];

  NS.LORE_DB.factions.ogmd = [
    { name: 'Flota Hagane & Hiryu Custom (Alianza OG)', type: 'Coalición Aliada', summary: 'Reúne al ATX Team, SRX Team, Kurogane (Dygenguar), Forte Gigas, G Compatible Kaiser, Soul Saber y los recién llegados de SRW J y Endless Frontier.' },
    { name: 'Imperio Fury (Los Habitantes de la Luna)', type: 'Antagonistas Principales', summary: 'Antigua civilización alienígena oculta en la Luna durante milenios, armada con tecnología Orgon Cloud y Caballeros Mecánicos (Raftclans, Coustwell, Zui Gadin).' },
    { name: 'Gadisword', type: 'Fuerza Invasora (SRW GC/XO)', summary: 'Imperio estelar de mercenarios espaciales que irrumpe en la esfera terrestre buscando recursos y tecnología, enfrentando directamente al Super Soul Saber.' },
    { name: 'Endless Frontier / Cross Gate', type: 'Dimensión Paralela', summary: 'Plano dimensional fracturado del que provienen Haken Browning y Aschen Brödel, amenazado por la entidad XN-L.' }
  ];

  NS.LORE_DB.chronology.ogmd = [
    { era: '30 Jun 2016 (JP)', title: 'Estreno 25° Aniversario en PS4 y PS3', desc: 'Lanzamiento japonés de SRW OG: The Moon Dwellers celebrando los 25 años de Super Robot Wars.' },
    { era: '5 Ago 2016 (SEA)', title: 'Primer SRW OG Oficial en Inglés en PS4', desc: 'Bandai Namco Asia lanza la edición oficial en inglés para el Sudeste Asiático, abriendo la era moderna de lanzamientos localizados en consola.' },
    { era: 'Cruce Canónico', title: 'Integración Total de SRW J, GC/XO y Endless Frontier', desc: 'Unifica tres de los títulos favoritos de los fans dentro de la línea temporal principal de Original Generation.' }
  ];

  // ---------------------------------------------------------------------------
  // 5. GUÍA MAESTRA TÁCTICA ESTILO GAMEFAQS (GUIDES_DB.ogmd)
  // ---------------------------------------------------------------------------
  NS.GUIDES_DB.ogmd = {
    meta: {
      difficulty: 'Media–Alta (Normal / Ex-Hard) · Accesible en Beginner Mode',
      playtime: '55–75 h (47 capítulos)',
      coreMechanic: 'Twin Battle + Maximum Break PS4 + Orgon Cloud + Sub-Pilotos SRW J',
      overview: 'SRW OG: The Moon Dwellers hereda el motor de 2nd OG en 1080p/60fps para PS4 y exige dominar dos pilares: la ruptura de las barreras Orgon Cloud de Fury y el uso coordinado de Maximum Break con escuadrones Twin. Además, elegir bien entre Beginner Mode y Modo Normal desde el minuto 1 define si podrás obtener SR Points y desbloquear Ex-Hard.',
      goldenRules: [
        'NO selecciones Beginner Mode si buscas SR Points, armas secretas W-Gauge o Ex-Hard Mode: Beginner desactiva los SR Points de forma permanente en esa partida.',
        'Para romper las barreras Orgon Cloud de Fury (que absorben 1500–2500 de daño y reducen precisión), usa Direct Attack (Spirit "Fury"), armas con tag B (Barrier Piercing), Armor Breaker y Maximum Break.',
        'Aprovecha el sistema de Sub-Pilotos de SRW J: Katia te da Direct Attack + Bless (ideal para jefes Fury), Festenia da Zeal + Valor (máximo DPS), y Melua da Cheer + Luck + Rouse (máxima economía).',
        'Equipa habilidades MB Activator (en tus líderes Twin) y arma parejas con ataques combinados (Alteisen + Weissritter, Dygenguar + Aussenseiter, SRX + R-GUN Powered) para derretir jefes de 280,000 HP.'
      ]
    },
    routeGuide: [
      {
        phase: 'INICIO · ELECCIÓN DE PROTAGONISTA Y MODO',
        recommended: 'Modo Normal · 1.ª Partida: Ruta Touya (Granteed)',
        title: 'Ruta Touya (Super Robot) vs Ruta Calvina (Real Robot) & Beginner vs Normal',
        strategy: 'Ruta Touya te entrega antes al Granteed (tanque imparable con Orgon Cloud) y presenta la trama de los Fury desde el punto de vista de un civil. Ruta Calvina destaca por su intensidad dramática contra Al-Van Lanks y te da antes el Bellzelute. Elige siempre Modo Normal para acceder a los SR Points y secretos W-Gauge.',
        warning: 'En Beginner Mode ganas dinero extra al inicio, pero pierdes acceso a los SR Points y a la ruta de dificultad Hard/Ex-Hard.'
      },
      {
        phase: 'ELECCIÓN DE SUB-PILOTOS (CAP. 12) Y CROSS GATE (CAPS. 16–36)',
        recommended: 'Katia en Granteed · Festenia en Bellzelute (o viceversa)',
        title: 'Sinergia de Sub-Pilotos SRW J y Debut de Haken Browning',
        strategy: 'Asigna a Katia con Touya si quieres Direct Attack (Fury) gratis para perforar Orgon Cloud desde mitad de campaña, o a Festenia si prefieres doble turno con Zeal. Cuando llegue Haken Browning (Cap. 16), invierte en su movilidad y usa el Analyze de Aschen en cada jefe Fury/Gadisword.',
        warning: 'No dejes escapar a Jua-Mu Dalby en el Cap. 09 ni en el Cap. 24 si quieres desbloquear el Coustwell Brachium.'
      },
      {
        phase: 'ENDGAME LUNAR (CAPS. 37–47)',
        recommended: 'Objetivo: Reclutar a Al-Van (Cap. 41) + Maximum Break vs Zui Gadin',
        title: 'Cómo Vencer la Orgon Cloud Suprema de Gu-Landon Goetz',
        strategy: 'Antes de atacar al Zui Gadin (280,000 HP), aplica Analyze (Aschen), Armor Breaker (arma W-Gauge Boost Hammer) y Daunt (Excellen) para bajar su Moral y reducir su barrera. Luego encadena Maximum Break con 4 unidades (ej. Granteed Dracodeus + Bellzelute Brigandi + SRX + Dygenguar) bajo Valor/Soul y Direct Attack.',
        warning: 'Gu-Landon tiene Doble Acción (2x turno) y un Orgon Cannon MAP devastador: mantén tus unidades fuera de la línea de fuego o protegidas con Alert/Guard.'
      }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Granteed (hereda todo a Dracodeus) y Bellzelute (hereda todo a Brigandi): Armas + EN al 70%–100%.',
        '2.º Gespenst Haken, Super Soul Saber y ExExbein: Movilidad + Armas para dominar los mapas con límite de turnos.',
        '3.º SRX, Dygenguar, Alteisen Riese y Granzon: EN + Armas para maximizar los turnos de Maximum Break.'
      ],
      pilotOrder: [
        'Attacker (+20% daño a 130+ Moral) en Touya, Calvina, Haken, Kyosuke, Sanger y Shu.',
        'MB Activator en tus 4 líderes de escuadrón Twin para desatar Maximum Break en un solo turno.',
        'In-Fight (Touya, Haken, Sanger, Kyosuke) y Gunfight + Hit & Away (Calvina, Excellen, Ing, Shu).'
      ],
      economyTip: 'Combina Bless (Katia/Lefina/Aschen) y Luck (Melua/Haken) en TODOS los jefes Fury y Gadisword; con el bonus de Twin y SR Points financiarás 8–10 unidades al 100%.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Tanque / Jefe-Killer', unit: 'Granteed Dracodeus (Touya + Katia/Festenia)', unitId: 'granteed-dracodeus-ogmd', why: 'Orgon Cloud + Infinity Calibur + doble reserva de SP lo coronan como el rey indiscutible de OGMD.', build: 'Parts: Solar Panel + Steel Soul | PP: Attacker, In-Fight, MB Activator.' },
      { tier: 'TIER S+', role: 'Artillería / Evasión', unit: 'Bellzelute Brigandi (Calvina + Tenia/Katia)', unitId: 'bellzelute-brigandi-ogmd', why: 'Alcance masivo, Orgon Cloud y Gunner Striker con altísima evasión natural.', build: 'Parts: Apogee Motor + High-Perf Radar | PP: Gunfight, Hit & Away, Attacker.' },
      { tier: 'TIER S+', role: 'Singularidad / MAP', unit: 'Granzon (Shu Shirakawa)', unitId: 'granzon-ogmd', why: 'Distortion Field + Gravitron Cannon MAP + Black Hole Cluster (rango 2-9) con Direct Attack innato.', build: 'Parts: Solar Panel + Radar | PP: Attacker, Continuous Action, SP Regen.' },
      { tier: 'TIER S', role: 'Críticos / Soporte Analyze', unit: 'Gespenst Haken (Haken & Aschen)', unitId: 'gespenst-haken-ogmd', why: 'Críticos garantizados, W-Space 100 para Shishioh Blade y Aschen aportando Analyze + Direct Attack.', build: 'Parts: Haro + EN Generator | PP: Attacker, In-Fight, Counter.' },
      { tier: 'TIER S', role: 'Dúos Combinados', unit: 'SRX + R-GUN / Dygenguar + Aussenseiter', unitId: 'srx-ogmd', why: 'HTB Cannon y Tatsumaki Zankantou siguen siendo los mayores picos de daño bruto en Maximum Break.', build: 'Parts: Mega Generator + Booster | PP: Attacker, MB Activator.' }
    ],
    missables: [
      { title: 'Reclutamiento de Al-Van Lanks (Raftclans Aurun)', when: 'Caps. 03, 24 y 41', detail: 'Exige estado ACE en Touya y Calvina más activar todos los diálogos de combate y rematarlo con uno de ellos en el Cap. 41.' },
      { title: 'Desactivar Beginner Mode para SR Points y Ex-Hard', when: 'Inicio de Partida (Cap. 01)', detail: 'Si eliges Beginner Mode no podrás conseguir SR Points ni desbloquear las armas secretas W-Gauge ligadas a SR Points.' },
      { title: 'Coustwell Brachium (Derrotar a Jua-Mu temprano)', when: 'Caps. 09 y 24', detail: 'Debes derribar a Jua-Mu antes de que huya por umbral de HP en ambos capítulos.' }
    ],
    sources: ['Akurasu Wiki — SRW OG: The Moon Dwellers', 'GameFAQs SRW OG: Moon Dwellers Tactical & Secrets Guide', 'SRW OG Official Perfect File']
  };

  // ---------------------------------------------------------------------------
  // 6. ATAQUES COMBINADOS, HISTORIA DE UNIDADES/PILOTOS Y COBERTURA ESPERADA
  // ---------------------------------------------------------------------------
  NS.COMBAT_DB.combinedAttacks.ogmd = [
    { name: 'Rampage Ghost (OGMD HD)', participants: 'Alteisen Riese + Rein Weissritter', atk: 7100, range: '1-2', cost: '60 EN', req: 'Kyosuke & Excellen en Twin o adyacentes · Moral 135', effect: 'Asalto combinado icónico con +40% crítico y perforación de barrera (B).', status: 'Verified' },
    { name: 'Tatsumaki Zankantou', participants: 'Dygenguar + Aussenseiter', atk: 7700, range: '1-3', cost: '85 EN', req: 'Sanger & Rätsel en Twin o adyacentes · Moral 140', effect: 'Tajo supremo a lomos de Trombe; ignora barreras Orgon Cloud con daño masivo.', status: 'Verified' },
    { name: 'Hyper Tronium Buster Cannon (HTB)', participants: 'SRX + R-GUN Powered', atk: 7800, range: '2-8', cost: '100 EN', req: 'SRX & Viletta adyacentes · Moral 140', effect: 'El disparo combinado más poderoso de la flota terrestre contra el Zui Gadin.', status: 'Verified' },
    { name: 'Maximum Break (4 Unidades Twin)', participants: '2 Escuadrones Twin Adyacentes (4 Mechas)', atk: 9500, range: 'Variable', cost: '100% Barra MB / 140 Moral', req: 'Líder con MB Activator + 4 armas en rango simultáneo', effect: 'Ignora parcialmente barreras defensivas (como Orgon Cloud) y ejecuta 4 ataques encadenados antes del contraataque enemigo.', status: 'Verified' }
  ];

  var uList = NS.GAMES_DB.ogmd.units;
  for (var i = 0; i < uList.length; i++) {
    var u = uList[i];
    NS.UNIT_HISTORY['ogmd:' + u.id] = {
      debut: u.id.indexOf('granteed') !== -1 || u.id.indexOf('bellzelute') !== -1 || u.id.indexOf('raftclans') !== -1 || u.id.indexOf('coustwell') !== -1 || u.id.indexOf('zui-gadin') !== -1
        ? 'Super Robot Wars J (GBA, 2005) → Debut HD OG en Moon Dwellers (2016)'
        : (u.id === 'soulsaber-ogmd'
          ? 'Super Robot Wars GC / XO (2004/2006) → Debut HD OG en Moon Dwellers (2016)'
          : (u.id === 'gespenst-haken-ogmd'
            ? 'SRT OG Saga: Endless Frontier (DS, 2008) → Debut OG Principal en Moon Dwellers (2016)'
            : 'Saga Super Robot Wars OG → Edición PS4/PS3 Moon Dwellers (2016)')),
      development: 'Integrado en el motor HD 1080p de B.B. Studio para el 25° aniversario con sistema Twin Battle, Maximum Break y animaciones renovadas.',
      campaignRole: u.lore,
      sagaLegacy: 'Pieza emblemática de SRW OG: The Moon Dwellers, primera entrega OG en PS4 y primer lanzamiento oficial en inglés en Asia.'
    };
  }

  var pList = NS.GAMES_DB.ogmd.pilots;
  for (var j = 0; j < pList.length; j++) {
    var p = pList[j];
    NS.PILOT_HISTORY['ogmd:' + p.id] = {
      debut: (p.id === 'touya-ogmd' || p.id === 'calvina-ogmd' || p.id === 'katia-ogmd' || p.id === 'festenia-ogmd' || p.id === 'melua-ogmd' || p.id === 'alvan-ogmd' || p.id === 'gulandon-ogmd' || p.id === 'juamu-ogmd' || p.id === 'eselda-ogmd')
        ? 'Super Robot Wars J (GBA, 2005) → Debut OG en Moon Dwellers (2016)'
        : (p.id === 'akimi-ogmd'
          ? 'Super Robot Wars GC / XO (2004/2006) → Debut OG en Moon Dwellers (2016)'
          : (p.id === 'haken-ogmd' || p.id === 'aschen-ogmd'
            ? 'SRT OG Saga: Endless Frontier (DS, 2008) → Debut OG en Moon Dwellers (2016)'
            : 'Saga Super Robot Wars OG → Moon Dwellers (2016)')),
      background: p.bio,
      campaignRole: p.aceBonus,
      sagaLegacy: 'Protagonista o figura clave del capítulo lunar de Original Generation y del 25° aniversario de la franquicia.'
    };
  }

  NS.EXPECTED_COVERAGE.ogmd = {
    units: 15,
    pilots: 22,
    scenarios: 16,
    weapons: 60,
    parts: 25,
    secrets: 6,
    achievements: 6
  };
})(window);
