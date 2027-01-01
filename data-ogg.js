/* =============================================================================
 * SRW WoD — BASE DE DATOS DE SUPER ROBOT WARS OG GAIDEN (PS2, 2007)
 * Enciclopedia táctica de nivel GBA-grade: 17 Unidades icónicas, 18 Pilotos
 * (jugables, enemigos y NPC), 3 Arcos / 16 Escenarios con SR Points,
 * 6 Secretos verificados por ruta, Recomendaciones de Unidades y Pilotos,
 * Guía Maestra GameFAQs-grade (Twin Battle, Shura, Shuffle Battler),
 * Ataques Combinados, Lore completo e Historia de Unidades y Pilotos.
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
  // 1. REGISTRO PRINCIPAL DE OG GAIDEN (PS2, 2007)
  // ---------------------------------------------------------------------------
  NS.GAMES_DB.ogg = {
    id: 'ogg',
    shortCode: 'OGG',
    title: 'Super Robot Wars OG Gaiden',
    jpTitle: 'スーパーロボット大戦OG外伝',
    platform: 'PlayStation 2 (PS2)',
    year: 2007,
    era: 'Saga OG · Remakes PS2',
    developer: 'Banpresto / Tose',
    publisher: 'Banpresto (JP)',
    accent: 'sky',
    maxUpgradeBars: 10,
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
    heroTagline: 'COMPATIBLE KAISER, REBELIÓN SHURA, AXEL JUGABLE Y DARK BRAIN — PS2 (2007)',
    heroDesc: 'Secuela directa de Super Robot Wars: Original Generations (PS2) que entrelaza por primera vez en el canon OG a Compatible Kaiser (The Great Battle), los Dioses Shura de Compact 3 (Ialdabaoth y Folka Albark), el prólogo de Cry Wolves (SRW MX), los Homúnculos de Duminas (SRW R), el debut jugable de Axel Almer con Soulgain y Alfimi con Persoenlichkeit, además de Free Battle Mode y el minijuego de cartas Shuffle Battler.',

    featuredUnitIds: ['compatible-kaiser-ogg', 'ialdabaoth-ogg', 'soulgain-ogg', 'neogranzon-ogg'],
    featuredPilotIds: ['kota-ogg', 'folka-ogg', 'axel-ogg', 'shu-ogg'],

    // -------------------------------------------------------------------------
    // UNIDADES / MECHAS DE OG GAIDEN (17 UNIDADES ICÓNICAS)
    // -------------------------------------------------------------------------
    units: [
      {
        id: 'compatible-kaiser-ogg',
        name: 'Compatible Kaiser / G Compatible Kaiser',
        code: 'CK-01 / G-CK',
        jp: 'コンパチブルカイザー / Gコンパチブルカイザー',
        romaji: 'Konpachiburu Kaizaa',
        aliases: ['Compati Kaiser', 'G Compatible Kaiser', 'Fighter Roar Unit'],
        type: 'Super Robot (Over-Technology)',
        faction: 'Azuma Lab / Kurogane & Hagane',
        pilotId: 'kota-ogg',
        height: '45.0m (G: 48.0m)',
        weight: '125.0t (G: 185.0t)',
        stats: { hp: 7600, en: 210, move: 6, mob: 105, armor: 1950, size: 'L', wSpace: 0, cost: 8500 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Combine (G Compatible Kaiser con G-Thundergate)', 'HP Regen (S) en modo G', 'EN Regen (S)', 'Barrera Kaiser'],
        weapons: [
          { name: 'Kaiser Boomerang', tags: ['R', 'P'], atk: 3400, range: '1-4', hit: '+35', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Spiral Knuckle', tags: ['M', 'P'], atk: 3900, range: '1-3', hit: '+30', crit: '+30', cost: '20 EN', will: '105' },
          { name: 'Kaiser Tornado', tags: ['R', 'B'], atk: 4700, range: '2-6', hit: '+25', crit: '+20', cost: '35 EN', will: '115' },
          { name: 'Kaiser Burst', tags: ['M', 'P', 'B'], atk: 5400, range: '1-2', hit: '+30', crit: '+35', cost: '55 EN', will: '130' },
          { name: 'Over Kaiser Sword (G Compatible Kaiser)', tags: ['M', 'P', 'B'], atk: 6400, range: '1', hit: '+35', crit: '+40', cost: '75 EN', will: '135' }
        ],
        lore: 'Super Robot legendario nacido de la serie The Great Battle y restaurado por el Dr. Kisaburo Azuma. Pilotado por Kota Azuma tras fusionarse con el espíritu de Fighter Roar; al acoplarse con el G-Thundergate de Shouko evoluciona al colosal G Compatible Kaiser con dos reservas de Spirit Commands.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file', 'srw_wiki_ogg'],
        auditNote: 'El G Compatible Kaiser suma el pool de SP de Shouko (soporte curativo/Cheer) y desbloquea la Over Kaiser Sword.'
      },
      {
        id: 'g-thundergate-ogg',
        name: 'G-Thundergate',
        code: 'G-TG',
        jp: 'Gサンダーゲート',
        romaji: 'Jii Sandaageeto',
        aliases: ['Thunder Gate', 'G-Module'],
        type: 'Nave de Apoyo / Módulo de Combinación',
        faction: 'Azuma Lab / Kurogane',
        pilotId: 'shouko-ogg',
        height: '32.5m',
        weight: '60.0t',
        stats: { hp: 5200, en: 180, move: 7, mob: 112, armor: 1400, size: 'M', wSpace: 0, cost: 4800 },
        terrain: { air: 'S', gnd: 'B', wtr: 'B', spc: 'A' },
        specials: ['Flight', 'Combine (G Compatible Kaiser)', 'Sub-Pilot SP Bank'],
        weapons: [
          { name: 'G-Vulcan', tags: ['R', 'P'], atk: 2400, range: '1-3', hit: '+40', crit: '+15', cost: '12 Bal', will: '-' },
          { name: 'Plasma Cannon', tags: ['R'], atk: 3200, range: '2-6', hit: '+30', crit: '+15', cost: '20 EN', will: '105' },
          { name: 'G-Thundergate Laser', tags: ['R', 'B'], atk: 3800, range: '2-7', hit: '+25', crit: '+20', cost: '35 EN', will: '115' }
        ],
        lore: 'Módulo de soporte aéreo-espacial construido originalmente como complemento del Compatible Kaiser. Pilotado por Shouko Azuma tras ser rescatada de las garras de Duminas, permite ejecutar la combinación G Compatible Kaiser.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg'],
        auditNote: 'En combate conviene mantenerlo combinado como G Compatible Kaiser para maximizar durabilidad y daño.'
      },
      {
        id: 'ialdabaoth-ogg',
        name: 'Ialdabaoth',
        code: 'SHURA-01',
        jp: 'ヤルダバオト',
        romaji: 'Yarudabaoto',
        aliases: ['Yaldabaoth', 'Shura God Folka'],
        type: 'Shura God (Máquina Marcial)',
        faction: 'Shura Rebels / Hagane',
        pilotId: 'folka-ogg',
        height: '29.8m',
        weight: '86.4t',
        stats: { hp: 7200, en: 200, move: 7, mob: 118, armor: 1850, size: 'M', wSpace: 0, cost: 8200 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['HP Regen (S) 10%', 'EN Regen (S) 10%', 'Shura Field', 'Kishin Awakening (Forma Mejorada)'],
        weapons: [
          { name: 'Haou Reppa', tags: ['R', 'P'], atk: 3300, range: '1-4', hit: '+35', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Kishin Rengeki', tags: ['M', 'P'], atk: 4200, range: '1', hit: '+35', crit: '+35', cost: '20 EN', will: '110' },
          { name: 'Haou Gekiretsuken', tags: ['M', 'P', 'B'], atk: 5100, range: '1-2', hit: '+30', crit: '+40', cost: '45 EN', will: '125' },
          { name: 'Shin Haou Gekiretsuken', tags: ['M', 'P', 'B'], atk: 6200, range: '1-2', hit: '+35', crit: '+45', cost: '70 EN', will: '135' }
        ],
        lore: 'Shura God de combate cuerpo a cuerpo pilotado por Folka Albark, procedente de Super Robot Wars Compact 3. Su sistema de flujo de energía interna replica los movimientos de artes marciales del piloto con regeneración natural de HP/EN.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg', 'ogs_perfect_file'],
        auditNote: 'Tras el evento de despertar en la segunda mitad, Ialdabaoth evoluciona visualmente (cabellera llameante) y gana Shin Haou Gekiretsuken.'
      },
      {
        id: 'bylargar-ogg',
        name: 'Bylargar',
        code: 'SHURA-02',
        jp: 'ビレフォール',
        romaji: 'Birefooru',
        aliases: ['Bilefol', 'Yaldbabaoth Rival', 'Shura God Fernando'],
        type: 'Shura God (Máquina Rival)',
        faction: 'Ejército Shura (Sodoma)',
        pilotId: 'fernando-ogg',
        height: '30.4m',
        weight: '89.2t',
        stats: { hp: 38000, en: 280, move: 7, mob: 122, armor: 2100, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['HP Regen (M) 20%', 'EN Regen (M)', 'Shura Armor', 'Prevail Boss'],
        weapons: [
          { name: 'Gouha Reppukyaku', tags: ['R', 'P'], atk: 3600, range: '1-4', hit: '+35', crit: '+25', cost: '15 EN', will: '-' },
          { name: 'Senpuu Rengeki', tags: ['M', 'P'], atk: 4600, range: '1', hit: '+35', crit: '+35', cost: '25 EN', will: '110' },
          { name: 'Haou Rengokuha', tags: ['M', 'P', 'B'], atk: 5900, range: '1-2', hit: '+30', crit: '+40', cost: '60 EN', will: '130' }
        ],
        lore: 'Shura God personal de Fernando Alduck, hermano jurado y gran rival de Folka Albark. Diseñado para asaltos implacables de patadas y ráfagas de aura demoníaca, representa la ortodoxia brutal de los guerreros Shura.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg'],
        auditNote: 'Unidad jefa recurrente del arco Shura; su regeneración de HP obliga a concentrar ataques Twin + Valor en un mismo turno.'
      },
      {
        id: 'soulgain-ogg',
        name: 'Soulgain',
        code: 'EG-X',
        jp: 'ソウルゲイン',
        romaji: 'Sourugein',
        aliases: ['EG-X Soulgain', 'Soul Gain'],
        type: 'Special Assailant (Shadow-Mirror)',
        faction: 'Shadow-Mirror → Kurogane / Hagane',
        pilotId: 'axel-ogg',
        height: '25.5m',
        weight: '114.2t',
        stats: { hp: 7800, en: 220, move: 6, mob: 110, armor: 2050, size: 'M', wSpace: 0, cost: 9000 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Jugable en OG (2007)', 'HP Regen (S) 10%', 'Direct Motion Link', 'Blindaje Pesado Tamaño M'],
        weapons: [
          { name: 'Genbu Goudan', tags: ['R', 'P'], atk: 3400, range: '1-4', hit: '+35', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Seiryuu Rin', tags: ['M', 'P'], atk: 3900, range: '1-3', hit: '+35', crit: '+30', cost: '15 EN', will: '-' },
          { name: 'Byakko Kou', tags: ['M', 'P'], atk: 4400, range: '1', hit: '+35', crit: '+35', cost: '25 EN', will: '110' },
          { name: 'Mai Suzaku', tags: ['M', 'P', 'B'], atk: 5000, range: '1-2', hit: '+30', crit: '+35', cost: '40 EN', will: '120' },
          { name: 'Kirin (Code Kirin)', tags: ['M', 'P', 'B'], atk: 6100, range: '1', hit: '+40', crit: '+45', cost: '65 EN', will: '130' }
        ],
        lore: 'El legendario mecha de combate cuerpo a cuerpo de Axel Almer, originalmente jefe temido en OG2, reconstruido por Kisaburo Azuma y por primera vez 100% jugable en la saga Original Generation. Combina tamaño M con blindaje y HP de Super Robot y el letal puño dimensional Kirin.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file', 'srw_wiki_ogg'],
        auditNote: 'Con HP Regen (S), tamaño M y el Code Kirin con +45% crítico, es una de las unidades Tier S+ indiscutibles de OG Gaiden.'
      },
      {
        id: 'persoenlichkeit-ogg',
        name: 'Persoenlichkeit',
        code: 'EINST-P',
        jp: 'ペルゼイン・リヒカイト',
        romaji: 'Peruzein Rihikaito',
        aliases: ['Persein Lichkeit', 'Alfimi Unit'],
        type: 'Einst Custom Mecha',
        faction: 'Einst → Hagane (Aliado)',
        pilotId: 'alfimi-ogg',
        height: '24.2m',
        weight: '76.0t',
        stats: { hp: 6800, en: 220, move: 7, mob: 120, armor: 1700, size: 'M', wSpace: 0, cost: 8000 },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['HP Regen (S) 10%', 'EN Regen (S) 10%', 'Einst Teletransportación', 'Soporte Curativo (Mabui)'],
        weapons: [
          { name: 'Einst Eisen', tags: ['R', 'P'], atk: 3300, range: '1-5', hit: '+40', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Sange', tags: ['M', 'P'], atk: 4100, range: '1-3', hit: '+35', crit: '+30', cost: '20 EN', will: '110' },
          { name: 'Mabui (Drenaje / Energía)', tags: ['R', 'B'], atk: 4900, range: '2-6', hit: '+35', crit: '+25', cost: '40 EN', will: '120' },
          { name: 'Einst Kugel', tags: ['R', 'P', 'B'], atk: 5700, range: '1-4', hit: '+35', crit: '+30', cost: '60 EN', will: '130' }
        ],
        lore: 'Mecha orgánico Einst de Alfimi, resucitado junto a su piloto tras el colapso del Einst Regisseur. Su capacidad para regenerar HP/EN y el arsenal de Spirit Commands de apoyo de Alfimi (incluyendo Re-Move / Resupply / Bond) lo convierten en una joya táctica.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg'],
        auditNote: 'Debuta como unidad plenamente jugable junto a Axel en el arco medio de OG Gaiden.'
      },
      {
        id: 'neogranzon-ogg',
        name: 'Neo Granzon',
        code: 'AGX-05N',
        jp: 'ネオ・グランゾン',
        romaji: 'Neo Guranzon',
        aliases: ['Neo Granzon (Shu)', 'Emperador Gravitatorio'],
        type: 'Super Robot de Antimateria / Astral',
        faction: 'Independiente (Shu Shirakawa)',
        pilotId: 'shu-ogg',
        height: '32.0m',
        weight: '160.0t',
        stats: { hp: 14500, en: 320, move: 7, mob: 115, armor: 2600, size: 'L', wSpace: 0, cost: 15000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Distortion Field (Reduce Daño 50%)', 'HP Regen (M)', 'EN Regen (M)', 'Jugable en Epílogo & Free Battle'],
        weapons: [
          { name: 'Worm Smasher', tags: ['R', 'P'], atk: 4400, range: '1-6', hit: '+40', crit: '+25', cost: '20 EN', will: '-' },
          { name: 'Graviton Cannon', tags: ['R', 'MAP'], atk: 5200, range: '1-6', hit: '+35', crit: '+20', cost: '55 EN', will: '120' },
          { name: 'Black Hole Cluster', tags: ['R', 'B'], atk: 6400, range: '2-8', hit: '+35', crit: '+35', cost: '70 EN', will: '130' },
          { name: 'Shukutaihou (Degeneracy Cannon)', tags: ['R', 'B'], atk: 7800, range: '2-9', hit: '+45', crit: '+40', cost: '110 EN', will: '140' }
        ],
        lore: 'La forma trascendida del Granzon tras el pacto de Shu Shirakawa con el dios destructivo Volkruss. Aparece en el clímax y epílogo secreto de OG Gaiden (y es jugable en Free Battle Mode), desplegando el mítico Shukutaihou capaz de pulverizar flotas enteras.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file', 'srw_wiki_ogg'],
        auditNote: 'El Shukutaihou (Degeneracy Cannon) posee el mayor ATK base de todo OG Gaiden.'
      },
      {
        id: 'alteisen-riese-ogg',
        name: 'Alteisen Riese',
        code: 'PTX-003C-SP1',
        jp: 'アルトアイゼン・リーゼ',
        romaji: 'Arutoaizen Riize',
        aliases: ['Riese', 'Old Iron Giant'],
        type: 'Personal Trooper de Asalto Pesado',
        faction: 'ATX Team / Kurogane',
        pilotId: 'kyosuke-ogg',
        height: '23.4m',
        weight: '98.5t',
        stats: { hp: 6600, en: 160, move: 6, mob: 98, armor: 1900, size: 'M', wSpace: 140, cost: 6800 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Flight (Tesla Drive)', 'Heavy Armor Frame', 'Rampage Ghost Partner'],
        weapons: [
          { name: '5-Barrel Machine Cannon', tags: ['R', 'P'], atk: 2700, range: '1-4', hit: '+40', crit: '+15', cost: '12 Bal', will: '-' },
          { name: 'Plasma Horn', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+35', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Avalanche Claymore', tags: ['M', 'P'], atk: 4200, range: '1-2', hit: '+35', crit: '+25', cost: '4 Bal', will: '110' },
          { name: 'Revolving Bunker', tags: ['M', 'P', 'B'], atk: 4800, range: '1', hit: '+30', crit: '+45', cost: '6 Bal', will: '115' },
          { name: 'Aerial Claymore', tags: ['M', 'P', 'B'], atk: 5500, range: '1', hit: '+30', crit: '+40', cost: '1 Bal', will: '130' },
          { name: 'Rampage Ghost', tags: ['M', 'P', 'COMB', 'B'], atk: 6300, range: '1', hit: '+35', crit: '+40', cost: '50 EN', will: '135' }
        ],
        lore: 'Versión reconstruida y sobredimensionada del Alteisen por Marion Radom tras OG2. Mantiene su filosofía suicida de combate a quemarropa con el gigantesco Revolving Bunker y el ataque combinado Rampage Ghost junto a Rein Weissritter.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file'],
        auditNote: 'Hereda el liderazgo táctico del ATX Team; ideal como pareja Twin de Rein Weissritter.'
      },
      {
        id: 'rein-weissritter-ogg',
        name: 'Rein Weissritter',
        code: 'PTX-007-03UN',
        jp: 'ライン・ヴァイスリッター',
        romaji: 'Rain Vaisurittaa',
        aliases: ['Pure White Knight', 'Rein Weiss'],
        type: 'Personal Trooper Especial (Einst Fusion)',
        faction: 'ATX Team / Kurogane',
        pilotId: 'excellen-ogg',
        height: '22.3m',
        weight: '64.8t',
        stats: { hp: 5400, en: 185, move: 7, mob: 128, armor: 1400, size: 'M', wSpace: 110, cost: 6600 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['HP Regen (S) 10%', 'Flight', 'Rampage Ghost Partner'],
        weapons: [
          { name: '3-Barrel Beam Cannon', tags: ['R', 'P'], atk: 2800, range: '1-4', hit: '+45', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Howling Launcher B', tags: ['R', 'P'], atk: 3700, range: '1-5', hit: '+35', crit: '+25', cost: '8 Bal', will: '105' },
          { name: 'Howling Launcher E', tags: ['R', 'B'], atk: 4400, range: '2-7', hit: '+30', crit: '+25', cost: '30 EN', will: '115' },
          { name: 'Howling Launcher X', tags: ['R', 'B'], atk: 5100, range: '2-8', hit: '+35', crit: '+30', cost: '45 EN', will: '125' },
          { name: 'Rampage Ghost', tags: ['M', 'P', 'COMB', 'B'], atk: 6300, range: '1', hit: '+35', crit: '+40', cost: '50 EN', will: '135' }
        ],
        lore: 'Evolución del Weissritter impregnada de tecnología Einst tras el incidente de OG2. Su regeneración natural y el Howling Launcher X la consolidan como la mejor unidad de apoyo de largo alcance para Kyosuke.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file'],
        auditNote: 'En Twin Battle con Alteisen Riese permite ejecutar Rampage Ghost en cualquier turno sin perder formación.'
      },
      {
        id: 'dygenguar-ogg',
        name: 'Dygenguar',
        code: 'DGG-XAM1',
        jp: 'ダイゼンガー',
        romaji: 'Daizengaa',
        aliases: ['Dynamic General Guardian Unit 1', 'Daizengar'],
        type: 'Super Robot (DGG Series)',
        faction: 'Kurogane / Espada que Corta el Mal',
        pilotId: 'sanger-ogg',
        height: '55.4m',
        weight: '148.6t',
        stats: { hp: 8200, en: 200, move: 6, mob: 96, armor: 2150, size: 'L', wSpace: 0, cost: 9200 },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Direct Motion Link', 'Zankantou Colosal', 'Tatsumaki Zankantou Partner'],
        weapons: [
          { name: 'General Blaster', tags: ['R', 'P'], atk: 3200, range: '1-4', hit: '+30', crit: '+15', cost: '15 EN', will: '-' },
          { name: 'Guardian\'s Sword', tags: ['M', 'P'], atk: 3800, range: '1', hit: '+35', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Zankantou Daisharin', tags: ['R', 'P'], atk: 4400, range: '1-4', hit: '+30', crit: '+30', cost: '25 EN', will: '115' },
          { name: 'Zankantou Unyou no Tachi', tags: ['M', 'P', 'B'], atk: 5600, range: '1', hit: '+35', crit: '+40', cost: '50 EN', will: '130' },
          { name: 'Tatsumaki Zankantou', tags: ['M', 'P', 'COMB', 'B'], atk: 6800, range: '1-3', hit: '+40', crit: '+45', cost: '75 EN', will: '135' }
        ],
        lore: 'Dynamic General Guardian Unidad 1, forjado específicamente para el estilo marcial Jigen-ryu de Sanger Zonvolt. En OG Gaiden vuelve a ser el verdugo definitivo de los Dioses Shura y de Dark Brain gracias al Tatsumaki Zankantou.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file'],
        auditNote: 'Con In-Fight + Attacker + Valor, su Tatsumaki Zankantou atraviesa la regeneración de cualquier jefe Shura.'
      },
      {
        id: 'aussenseiter-ogg',
        name: 'Aussenseiter',
        code: 'DGG-XAM2',
        jp: 'アウセンザイター',
        romaji: 'Ausenzaitaa',
        aliases: ['Dynamic General Guardian Unit 2', 'Pferd Mode', 'Trombe'],
        type: 'Super Robot Artillero / Corcel',
        faction: 'Kurogane / Rätsel',
        pilotId: 'sanger-ogg',
        height: '52.8m',
        weight: '132.4t',
        stats: { hp: 7000, en: 210, move: 7, mob: 122, armor: 1750, size: 'L', wSpace: 0, cost: 8800 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Transform (Pferd Mode)', 'Tema Trombe! Prioritario', 'Tatsumaki Zankantou Partner'],
        weapons: [
          { name: 'Schulter Platte', tags: ['R', 'P'], atk: 3300, range: '1-5', hit: '+40', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Lanze Kanone', tags: ['R', 'B'], atk: 4300, range: '2-7', hit: '+35', crit: '+25', cost: '25 EN', will: '110' },
          { name: 'Sturm Angriff', tags: ['R', 'B'], atk: 5200, range: '2-8', hit: '+35', crit: '+30', cost: '45 EN', will: '125' },
          { name: 'Tatsumaki Zankantou', tags: ['M', 'P', 'COMB', 'B'], atk: 6800, range: '1-3', hit: '+40', crit: '+45', cost: '75 EN', will: '135' }
        ],
        lore: 'Dynamic General Guardian Unidad 2 pilotada por Rätsel Feinschmecker (Elzam V. Branstein). Se transforma en el corcel mecánico Pferd para que Dygenguar lo cabalgue y ejecute el legendario Tatsumaki Zankantou.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file'],
        auditNote: 'Formar Twin Unit entre Dygenguar y Aussenseiter resuelve el movimiento de Sanger y garantiza Tatsumaki Zankantou en todo momento.'
      },
      {
        id: 'srx-ogg',
        name: 'SRX / ART-1',
        code: 'SRX-00 / ART-1',
        jp: 'SRX / ART-1',
        romaji: 'Esu Aaru Ekkusu / Ei Aaru Tii Wan',
        aliases: ['Super Robot X-Type', 'Advanced Real Personal Trooper 1'],
        type: 'Super Robot Combinado / PT Avanzado',
        faction: 'SRX Team / Hagane',
        pilotId: 'ryusei-ogg',
        height: '51.2m (ART-1: 19.6m)',
        weight: '388.8t (ART-1: 52.4t)',
        stats: { hp: 8600, en: 260, move: 6, mob: 98, armor: 2100, size: 'LL', wSpace: 0, cost: 12000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Telekinesis Field', 'Tronium Engine', '3 Pilotos (Ryusei/Rai/Aya)', 'ART-1 Alternativo'],
        weapons: [
          { name: 'Z.O. Sword / Cold Metal Blade', tags: ['M', 'P', 'B'], atk: 4400, range: '1', hit: '+35', crit: '+30', cost: '20 EN', will: '110' },
          { name: 'Hi-Finger Launcher', tags: ['R', 'P'], atk: 4000, range: '1-5', hit: '+30', crit: '+20', cost: '25 EN', will: '110' },
          { name: 'Dominion Ball', tags: ['R', 'B'], atk: 4900, range: '2-6', hit: '+30', crit: '+25', cost: '45 EN', will: '125' },
          { name: 'Tenjou Tenge Nendou Hasaiken', tags: ['M', 'P', 'B'], atk: 5800, range: '1', hit: '+35', crit: '+35', cost: '60 EN', will: '130' },
          { name: 'HTB Cannon', tags: ['R', 'COMB', 'B'], atk: 6900, range: '2-8', hit: '+30', crit: '+30', cost: '100 EN', will: '140' }
        ],
        lore: 'El arma suprema del equipo SRX continúa en primera línea en OG Gaiden, junto al prototipo ART-1 (Advanced Real Personal Trooper) que Ryusei pilota en misiones donde el R-1 se encuentra en mantenimiento.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file'],
        auditNote: 'El trío de SP del SRX más el HTB Cannon con Mai/Viletta en R-GUN Powered sigue siendo uno de los mayores picos de daño del juego.'
      },
      {
        id: 'gespenst-mk2-m-cw-ogg',
        name: 'Gespenst Mk-II M Custom (Cry Wolves)',
        code: 'RPT-007K-P1',
        jp: 'ゲシュペンストMk-II・Mカスタム (クライウルブズ)',
        romaji: 'Geshupensuto Mk-II M Kasutamu',
        aliases: ['Cry Wolves Gespenst', 'Albero Gespenst', 'Werkbau Cameo'],
        type: 'Personal Trooper Especial (Cry Wolves)',
        faction: 'Cry Wolves / Federación Terrestre',
        pilotId: 'hugo-ogg',
        height: '21.4m',
        weight: '64.2t',
        stats: { hp: 5100, en: 150, move: 6, mob: 112, armor: 1550, size: 'M', wSpace: 150, cost: 4600 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Prólogo Cry Wolves (SRW MX)', 'Alto W-Space (150)', 'Jet Magnum'],
        weapons: [
          { name: 'M950 Machine Gun', tags: ['R', 'P'], atk: 2400, range: '1-3', hit: '+45', crit: '+15', cost: '12 Bal', will: '-' },
          { name: 'Plasma Stake', tags: ['M', 'P'], atk: 3300, range: '1', hit: '+35', crit: '+35', cost: '10 EN', will: '-' },
          { name: 'Mega Beam Rifle', tags: ['R'], atk: 3700, range: '2-6', hit: '+30', crit: '+20', cost: '25 EN', will: '105' },
          { name: 'Jet Magnum', tags: ['M', 'P', 'B'], atk: 4500, range: '1', hit: '+35', crit: '+40', cost: '35 EN', will: '120' }
        ],
        lore: 'Unidad insignia del escuadrón Cry Wolves liderado por Albero Est junto a su hijo Foglia Est y Hugo Medio. Protagoniza el trágico prólogo de OG Gaiden que adapta el origen de SRW MX (y anticipa la llegada futura de Werkbau y Medius Locus).',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg'],
        auditNote: 'El prólogo de Cry Wolves en OG Gaiden sirve de puente directo hacia 2nd Super Robot Wars OG.'
      },
      {
        id: 'r-blade-ogg',
        name: 'R-Blade / Wildraubtier (Cry Wolves)',
        code: 'RPT-010 / PTX-014',
        jp: 'R-ブレード / ビルトラプター',
        romaji: 'Aaru Bureedo / Birutoraputaa',
        aliases: ['R-Blade Custom', 'Wildraubtier Schnabel'],
        type: 'Personal Trooper Ligero de Reconocimiento',
        faction: 'Cry Wolves / Federación Terrestre',
        pilotId: 'hugo-ogg',
        height: '19.4m',
        weight: '51.8t',
        stats: { hp: 4600, en: 145, move: 7, mob: 122, armor: 1320, size: 'M', wSpace: 120, cost: 4400 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Alta Movilidad', 'Blade Tonfa', 'Transformación Flyer (Wildraubtier)'],
        weapons: [
          { name: 'Blade Tonfa', tags: ['M', 'P'], atk: 2900, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'G-Railgun', tags: ['R', 'P'], atk: 3200, range: '1-5', hit: '+35', crit: '+20', cost: '10 Bal', will: '-' },
          { name: 'Twin Beam Cannon', tags: ['R'], atk: 3800, range: '2-6', hit: '+30', crit: '+20', cost: '25 EN', will: '110' }
        ],
        lore: 'Personal Trooper ágil utilizado por Foglia Est y Hugo Medio dentro del escuadrón Cry Wolves durante las operaciones de escolta y el asalto sorpresa de los Homúnculos de Duminas.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg'],
        auditNote: 'Excelente movilidad temprana para cubrir al Gespenst de Albero en los capítulos iniciales.'
      },
      {
        id: 'valsione-r-ogg',
        name: 'Valsione R / Cybuster',
        code: 'VAL-02R / AGX-05',
        jp: 'ヴァルシオーネR / サイバスター',
        romaji: 'Varushioone Aaru / Saibasutaa',
        aliases: ['Valsione Type-R', 'Cybaster', 'La Gias Duo'],
        type: 'Masou Kishin / Armored Module Reformado',
        faction: 'La Gias / Hagane',
        pilotId: 'masaki-ogg',
        height: '24.8m / 28.48m',
        weight: '40.1t / 38.4t',
        stats: { hp: 6200, en: 205, move: 8, mob: 132, armor: 1550, size: 'M', wSpace: 0, cost: 7200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['MAP Seguro (Cyflash / Psy-Blaster)', 'Prana Converter', 'Transform (Cybird)'],
        weapons: [
          { name: 'Discutter / Engetsu Sappou', tags: ['M', 'P'], atk: 3600, range: '1', hit: '+45', crit: '+35', cost: '10 EN', will: '-' },
          { name: 'Cyflash / Psy-Blaster', tags: ['R', 'MAP'], atk: 3900, range: '1-5', hit: '+35', crit: '+20', cost: '45 EN', will: '120' },
          { name: 'Akashic Buster / Cross Smasher', tags: ['M', 'P', 'B'], atk: 5300, range: '1-4', hit: '+35', crit: '+35', cost: '50 EN', will: '130' },
          { name: 'Cosmo Nova', tags: ['R', 'B'], atk: 6100, range: '2-6', hit: '+35', crit: '+35', cost: '2 Bal', will: '135' }
        ],
        lore: 'Masaki Andoh (Cybuster) y Lune Zoldark (Valsione R rediseñado en La Gias) regresan para rastrear las anomalías dimensionales de Shu Shirakawa y aportar los dos mejores ataques MAP seguros del juego.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file'],
        auditNote: 'El Valsione R estrena en OG Gaiden su diseño estilizado de La Gias y la técnica Engetsu Sappou.'
      },
      {
        id: 'alkaid-ogg',
        name: 'Alkaid (Arkd)',
        code: 'SHURA-KING',
        jp: 'アルカイド',
        romaji: 'Arukaido',
        aliases: ['Arkd', 'Shura King Mecha'],
        type: 'Shura God Supremo (Rey Shura)',
        faction: 'Ejército Shura (Sodoma)',
        pilotId: 'alkaid-ogg',
        height: '33.6m',
        weight: '104.0t',
        stats: { hp: 85000, en: 350, move: 7, mob: 128, armor: 2450, size: 'L', wSpace: 0, cost: 0 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['HP Regen (M) 20%', 'EN Regen (L)', 'Shura King Barrier', '2 Acciones por Turno (Jefe)'],
        weapons: [
          { name: 'Haou Shingekiha', tags: ['R', 'P'], atk: 4400, range: '1-5', hit: '+40', crit: '+30', cost: '20 EN', will: '-' },
          { name: 'Shura Tenbu', tags: ['M', 'P'], atk: 5400, range: '1-2', hit: '+40', crit: '+40', cost: '35 EN', will: '115' },
          { name: 'Haou Kyouran', tags: ['M', 'P', 'B'], atk: 6800, range: '1-3', hit: '+35', crit: '+45', cost: '75 EN', will: '130' }
        ],
        lore: 'El Shura God soberano de Alkaid Naash, Rey de los Shura. Su potencia física pura, barrera de aura y regeneración masiva en la fortaleza móvil Sodoma lo convierten en la prueba definitiva para Folka e Ialdabaoth.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg'],
        auditNote: 'El duelo de Folka contra Alkaid es el clímax emocional de la trama Compact 3 dentro de OG Gaiden.'
      },
      {
        id: 'dark-brain-ogg',
        name: 'Dark Brain',
        code: 'FINAL-BOSS',
        jp: 'ダークブレイン',
        romaji: 'Daaku Burein',
        aliases: ['Emperador del Mal', 'Dark Brain Final Form'],
        type: 'Entidad Dimensional (Jefe Final)',
        faction: 'Dark Brain Army / Sodoma',
        pilotId: 'dark-brain-ogg',
        height: '62.0m',
        weight: 'Desconocido',
        stats: { hp: 240000, en: 500, move: 6, mob: 120, armor: 2700, size: '2L', wSpace: 0, cost: 0 },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        specials: ['HP Regen (L) 30%', 'EN Regen (L)', 'Dark Barrier (Anula <2500)', '2 Acciones / Mapa Final', 'Homenaje The Great Battle'],
        weapons: [
          { name: 'Dark Lightning', tags: ['R', 'P'], atk: 4800, range: '1-6', hit: '+40', crit: '+25', cost: '20 EN', will: '-' },
          { name: 'Dark Flash (MAP)', tags: ['R', 'MAP'], atk: 5300, range: '1-7', hit: '+35', crit: '+20', cost: '60 EN', will: '120' },
          { name: 'Brain Storm', tags: ['R', 'B'], atk: 6400, range: '2-8', hit: '+40', crit: '+35', cost: '55 EN', will: '125' },
          { name: 'Dark Pressure', tags: ['M', 'P', 'B'], atk: 7600, range: '1-5', hit: '+45', crit: '+40', cost: '90 EN', will: '135' }
        ],
        lore: 'El archienemigo ancestral de Fighter Roar en la saga The Great Battle y jefe final absoluto de Super Robot Wars OG Gaiden. Manipuló a Duminas y a los Shura desde las sombras para absorber la energía de Sodoma y sumir las dimensiones en la oscuridad.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg'],
        auditNote: 'Con 240.000+ HP en fase final y HP Regen (L), exige Armor Breaker, Daunt y ataques combinados (Over Kaiser Sword, Tatsumaki Zankantou, Rampage Ghost, HTB Cannon).'
      }
    ],

    // -------------------------------------------------------------------------
    // PILOTOS Y PERSONAJES DE OG GAIDEN (18 PERSONAJES: 12 JUGABLES, 4 ENEMIGOS, 2 NPC)
    // -------------------------------------------------------------------------
    pilots: [
      {
        id: 'kota-ogg',
        name: 'Kota Azuma (Fighter Roar)',
        jp: 'コウタ・アズマ (ファイター・ロア)',
        romaji: 'Kouta Azuma',
        aliases: ['Fighter Roar', 'Roar'],
        role: 'playable',
        age: 18,
        rank: 'Protagonista / Piloto Compatible Kaiser',
        faction: 'Azuma Lab / Kurogane',
        mainUnitId: 'compatible-kaiser-ogg',
        aceBonus: 'ACE (50 Derribos): +10% de daño en armas cuerpo a cuerpo y +5 Moral inicial.',
        stats: { mel: 186, rng: 162, hit: 194, evd: 188, def: 168, man: 166, sp: 140, refNote: 'Referencia Alta PS2 (OGG)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Prevail (底力 Nv.7)', 'In-Fight (インファイト)', 'Support Attack (援護攻撃)', 'Guard', 'Attacker'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 },
          { name: 'Strike', sp: 15, lv: 4 },
          { name: 'Accel', sp: 10, lv: 9 },
          { name: 'Spirit', sp: 25, lv: 16 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Courage', sp: 55, lv: 36 }
        ],
        bio: 'Nieto mayor del Dr. Kisaburo Azuma y protagonista central de OG Gaiden. Tras fusionarse con la armadura de Fighter Roar para proteger a su hermana Shouko, pilota el Compatible Kaiser y lidera la batalla final contra Dark Brain.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg']
      },
      {
        id: 'folka-ogg',
        name: 'Folka Albark',
        jp: 'フォルカ・アルバーク',
        romaji: 'Foruka Arubaaku',
        aliases: ['Shura Rebel', 'Compact 3 Hero'],
        role: 'playable',
        age: 20,
        rank: 'Guerrero Shura Rebelde',
        faction: 'Shura Rebels / Hagane',
        mainUnitId: 'ialdabaoth-ogg',
        aceBonus: 'ACE (50 Derribos): +15% probabilidad de Crítico y +10% daño al contraatacar.',
        stats: { mel: 194, rng: 152, hit: 198, evd: 196, def: 174, man: 172, sp: 142, refNote: 'Referencia Alta PS2 (OGG)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Counter (カウンター)', 'Attacker', 'SP Regenerate'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 5 },
          { name: 'Guard', sp: 20, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 19 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Soul', sp: 55, lv: 38 }
        ],
        bio: 'Guerrero Shura que rechaza la filosofía darwinista de conquista de su pueblo y deserta para proteger a los inocentes de la Tierra. Al mando de Ialdabaoth protagoniza duelos memorables contra su hermano jurado Fernando y el Rey Alkaid.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg']
      },
      {
        id: 'axel-ogg',
        name: 'Axel Almer',
        jp: 'アクセル・アルマー',
        romaji: 'Akuseru Arumaa',
        aliases: ['Captain Axel', 'Amnesiac Ace'],
        role: 'playable',
        age: 24,
        rank: 'Ex-Comandante Shadow-Mirror',
        faction: 'Shadow-Mirror → Kurogane',
        mainUnitId: 'soulgain-ogg',
        aceBonus: 'ACE (50 Derribos): +15% de daño en contraataques y +10% precisión final.',
        stats: { mel: 196, rng: 170, hit: 204, evd: 198, def: 178, man: 180, sp: 144, refNote: 'Referencia Élite PS2 (OGG)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Counter (カウンター)', 'Guard', 'Attacker'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Focus', sp: 15, lv: 6 },
          { name: 'Strike', sp: 15, lv: 12 },
          { name: 'Guard', sp: 20, lv: 18 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Soul', sp: 55, lv: 37 }
        ],
        bio: 'Antiguo comandante de Shadow-Mirror dado por muerto tras OG2. Rescatado amnésico por Kisaburo Azuma, se convierte en mentor malhablado pero leal de Kota y pilota por primera vez de forma jugable al Soulgain.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg']
      },
      {
        id: 'alfimi-ogg',
        name: 'Alfimi',
        jp: 'アルフィミィ',
        romaji: 'Arufimii',
        aliases: ['Einst Girl', 'Persoenlichkeit Pilot'],
        role: 'playable',
        age: 16,
        rank: 'Resonadora Einst',
        faction: 'Einst → Hagane (Aliada)',
        mainUnitId: 'persoenlichkeit-ogg',
        aceBonus: 'ACE (50 Derribos): +10 SP recuperados al inicio de cada turno aliado.',
        stats: { mel: 168, rng: 182, hit: 202, evd: 204, def: 158, man: 178, sp: 168, refNote: 'Referencia Élite PS2 (OGG)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        skills: ['SP Regenerate', 'Support Attack (援護攻撃)', 'Support Defend (援護防御)', 'Prevail (底力 Nv.6)', 'Mental'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Trust', sp: 20, lv: 7 },
          { name: 'Bless', sp: 40, lv: 15 },
          { name: 'Valor', sp: 35, lv: 24 },
          { name: 'Bond', sp: 50, lv: 31 },
          { name: 'Renew (Re-Move)', sp: 65, lv: 39 }
        ],
        bio: 'Enigmática chica creada por los Einst con un vínculo profundo hacia Excellen y Axel. Al revivir en OG Gaiden lucha del lado de la humanidad, aportando uno de los mejores arsenales de Spirit Commands de soporte del juego.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg']
      },
      {
        id: 'kyosuke-ogg',
        name: 'Kyosuke Nanbu',
        jp: 'キョウスケ・ナンブ',
        romaji: 'Kyousuke Nanbu',
        aliases: ['ATX Leader', 'Beowulf Counterpart'],
        role: 'playable',
        age: 22,
        rank: 'Teniente / Líder ATX Team',
        faction: 'ATX Team / Kurogane',
        mainUnitId: 'alteisen-riese-ogg',
        aceBonus: 'ACE (50 Derribos): +10% de daño en contraataques y +10% Crítico en ataques Melee.',
        stats: { mel: 192, rng: 166, hit: 196, evd: 186, def: 172, man: 174, sp: 140, refNote: 'Referencia Élite PS2 (OGG)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Counter (カウンター)', 'In-Fight (インファイト)', 'Prevail (底力 Nv.7)', 'Support Attack (援護攻撃)', 'Attacker'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Strike', sp: 15, lv: 6 },
          { name: 'Guard', sp: 20, lv: 14 },
          { name: 'Spirit', sp: 25, lv: 20 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Fury', sp: 35, lv: 34 }
        ],
        bio: 'Comandante imperturbable del ATX Team a bordo del Alteisen Riese. En OG Gaiden debe lidiar con el regreso de Axel Almer —su némesis de otra dimensión— ahora como compañero de armas.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'excellen-ogg',
        name: 'Excellen Browning',
        jp: 'エクセレン・ブロウニング',
        romaji: 'Ekuseren Burouningu',
        aliases: ['White Knight', 'Excellen'],
        role: 'playable',
        age: 23,
        rank: 'Teniente / ATX Team',
        faction: 'ATX Team / Kurogane',
        mainUnitId: 'rein-weissritter-ogg',
        aceBonus: 'ACE (50 Derribos): +10% precisión y +10% daño en Support Attack.',
        stats: { mel: 154, rng: 192, hit: 206, evd: 208, def: 148, man: 172, sp: 148, refNote: 'Referencia Élite PS2 (OGG)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Gunfight (ガンファイト)', 'Support Attack (援護攻撃)', 'Hit & Away', 'Prevail (底力 Nv.6)', 'SP Regenerate'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Alert', sp: 10, lv: 6 },
          { name: 'Strike', sp: 15, lv: 12 },
          { name: 'Daunt', sp: 30, lv: 20 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Soul', sp: 55, lv: 37 }
        ],
        bio: 'Compañera inseparable de Kyosuke y piloto del Rein Weissritter. Su espíritu Daunt es vital para neutralizar la moral y barreras de los jefes Shura y Dark Brain.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'ryusei-ogg',
        name: 'Ryusei Date',
        jp: 'リュウセイ・ダテ',
        romaji: 'Ryuusei Date',
        aliases: ['SRX Pilot', 'Ryu'],
        role: 'playable',
        age: 18,
        rank: 'Alférez / Piloto SRX & ART-1',
        faction: 'SRX Team / Hagane',
        mainUnitId: 'srx-ogg',
        aceBonus: 'ACE (50 Derribos): +10% daño con armas telequinéticas (T-Link) y +5 Moral inicial.',
        stats: { mel: 188, rng: 174, hit: 198, evd: 196, def: 162, man: 170, sp: 144, refNote: 'Referencia Alta PS2 (OGG)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Telekinesis (念動力 Nv.8)', 'In-Fight (インファイト)', 'Prevail (底力 Nv.7)', 'Attacker', 'Support Attack (援護攻撃)'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Focus', sp: 15, lv: 5 },
          { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Spirit', sp: 25, lv: 18 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Awaken', sp: 55, lv: 37 }
        ],
        bio: 'Entusiasta de los Super Robots y corazón del equipo SRX. Hace gran amistad inmediata con Kota Azuma por su pasión compartida por los héroes clásicos como Fighter Roar.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'sanger-ogg',
        name: 'Sanger Zonvolt',
        jp: 'ゼンガー・ゾンボルト',
        romaji: 'Zengaa Zonboruto',
        aliases: ['Sword That Cleaves Evil', 'Mayor Sanger'],
        role: 'playable',
        age: 30,
        rank: 'Mayor / Maestro Jigen-ryu',
        faction: 'Kurogane',
        mainUnitId: 'dygenguar-ogg',
        aceBonus: 'ACE (50 Derribos): +15% daño en armas de Espada / Melee al superar 130 de Moral.',
        stats: { mel: 204, rng: 148, hit: 198, evd: 178, def: 188, man: 176, sp: 146, refNote: 'Referencia Élite PS2 (OGG)' },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Sword Cut (切り払い Nv.9)', 'In-Fight (インファイト)', 'Prevail (底力 Nv.9)', 'Attacker', 'Guard'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 },
          { name: 'Strike', sp: 15, lv: 5 },
          { name: 'Guard', sp: 20, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 18 },
          { name: 'Valor', sp: 35, lv: 24 },
          { name: 'Fury', sp: 35, lv: 33 }
        ],
        bio: 'La Espada que Corta el Mal regresa con el Dygenguar para enfrentar a los guerreros Shura de igual a igual, imponiendo respeto incluso al Rey Alkaid Naash.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'lamia-ogg',
        name: 'Lamia Loveless',
        jp: 'ラミア・ラヴレス',
        romaji: 'Ramia Ravuresu',
        aliases: ['W17', 'Angelg / Vysaga Pilot'],
        role: 'playable',
        age: 21,
        rank: 'Teniente / ATX Team',
        faction: 'ATX Team / Kurogane',
        mainUnitId: 'alteisen-riese-ogg',
        aceBonus: 'ACE (50 Derribos): +10% evasión final y +10% daño en contraataques.',
        stats: { mel: 182, rng: 184, hit: 202, evd: 206, def: 160, man: 176, sp: 142, refNote: 'Referencia Alta PS2 (OGG)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Prevail (底力 Nv.7)', 'Support Attack (援護攻撃)', 'Counter (カウンター)', 'Hit & Away', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Alert', sp: 10, lv: 6 },
          { name: 'Strike', sp: 15, lv: 12 },
          { name: 'Guard', sp: 20, lv: 18 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Soul', sp: 55, lv: 37 }
        ],
        bio: 'Androide W17 redimida que lucha en el ATX Team con Angelg o Vysaga. Su reencuentro con un Axel Almer amnésico es uno de los hilos emocionales más potentes de OG Gaiden.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg']
      },
      {
        id: 'hugo-ogg',
        name: 'Hugo Medio (Cry Wolves)',
        jp: 'ヒューゴ・メディオ',
        romaji: 'Hyuugo Medio',
        aliases: ['Albero Est', 'Foglia Est', 'Cry Wolves'],
        role: 'playable',
        age: 24,
        rank: 'Suboficial Cry Wolves (Cameo Prólogo)',
        faction: 'Cry Wolves / Federación Terrestre',
        mainUnitId: 'gespenst-mk2-m-cw-ogg',
        aceBonus: 'ACE (50 Derribos): +10% daño y precisión al combatir en formación Twin.',
        stats: { mel: 176, rng: 178, hit: 194, evd: 192, def: 158, man: 168, sp: 132, refNote: 'Prólogo Cry Wolves (OGG)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail (底力 Nv.6)', 'Support Attack (援護攻撃)', 'Hit & Away', 'Counter (カウンター)'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Focus', sp: 15, lv: 5 },
          { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Guard', sp: 20, lv: 17 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Spirit', sp: 25, lv: 32 }
        ],
        bio: 'Veterano del escuadrón mercenario Cry Wolves junto al capitán Albero Est y Foglia Est. Tras sobrevivir gravemente herido a la emboscada de Duminas en el prólogo de OG Gaiden, su destino queda ligado al futuro proyecto TE-Engine.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg']
      },
      {
        id: 'masaki-ogg',
        name: 'Masaki Andoh',
        jp: 'マサキ・アンドー',
        romaji: 'Masaki Andoo',
        aliases: ['Elemental Lord of Wind', 'Cybuster Pilot'],
        role: 'playable',
        age: 18,
        rank: 'Señor Elemental del Viento',
        faction: 'La Gias / Hagane',
        mainUnitId: 'valsione-r-ogg',
        aceBonus: 'ACE (50 Derribos): +15% daño en ataques MAP (Cyflash) y +5 Moral inicial.',
        stats: { mel: 188, rng: 172, hit: 200, evd: 212, def: 158, man: 174, sp: 144, refNote: 'Referencia Élite PS2 (OGG)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prana (プラーナ)', 'In-Fight (インファイト)', 'Prevail (底力 Nv.7)', 'Attacker', 'SP Regenerate'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Focus', sp: 15, lv: 5 },
          { name: 'Luck', sp: 35, lv: 13 },
          { name: 'Spirit', sp: 25, lv: 19 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Zeal', sp: 60, lv: 36 }
        ],
        bio: 'Piloto del Cybuster que acude a la superficie junto a Lune Zoldark (Valsione R) para investigar la inminente resurrección de Shu Shirakawa y ayudar a detener la invasión Shura.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'ogs_perfect_file']
      },
      {
        id: 'shu-ogg',
        name: 'Shu Shirakawa',
        jp: 'シュウ・シラカワ',
        romaji: 'Shuu Shirakawa',
        aliases: ['Dr. Shu', 'Cristopher Zeo', 'Neo Granzon Pilot'],
        role: 'playable',
        age: 26,
        rank: 'Científico Genio / Piloto Neo Granzon',
        faction: 'Independiente (La Gias)',
        mainUnitId: 'neogranzon-ogg',
        aceBonus: 'ACE (50 Derribos): +15% daño final con armas Gravitatorias y +20% Precisión.',
        stats: { mel: 180, rng: 212, hit: 224, evd: 210, def: 186, man: 218, sp: 162, refNote: 'Estadísticas Supremas (Epílogo / Free Battle)' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        skills: ['Genius (天才)', 'Prevail (底力 Nv.9)', 'Hit & Away', 'Attacker', 'SP Regenerate'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 5 },
          { name: 'Guard', sp: 20, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 18 },
          { name: 'Valor', sp: 35, lv: 24 },
          { name: 'Soul', sp: 55, lv: 35 }
        ],
        bio: 'El brillante y enigmático creador del Granzon. Resucitado en el clímax oculto de OG Gaiden mediante el pacto con Volkruss, desata al Neo Granzon y sienta las bases de la saga Masou Kishin y 2nd OG.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg']
      },
      {
        id: 'fernando-ogg',
        name: 'Fernando Alduck',
        jp: 'フェルナンド・アルドゥク',
        romaji: 'Ferunando Aruduku',
        aliases: ['Shura Rival', 'Bylargar Pilot'],
        role: 'enemy',
        age: 22,
        rank: 'Comandante Shura',
        faction: 'Ejército Shura (Sodoma)',
        mainUnitId: 'bylargar-ogg',
        aceBonus: 'Jefe Shura: +15% daño en armas cuerpo a cuerpo al tener menos del 50% HP.',
        stats: { mel: 192, rng: 158, hit: 196, evd: 190, def: 176, man: 168, sp: 130, refNote: 'Jefe Rival Shura (OGG)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Counter (カウンター)', 'Attacker'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Focus', sp: 15, lv: 8 },
          { name: 'Spirit', sp: 25, lv: 16 },
          { name: 'Guard', sp: 20, lv: 22 },
          { name: 'Valor', sp: 35, lv: 28 },
          { name: 'Guts', sp: 20, lv: 34 }
        ],
        bio: 'Hermano jurado de Folka Albark que considera la deserción de este una traición imperdonable al código Shura. Persigue obsesivamente a Ialdabaoth a bordo del Bylargar hasta su trágico duelo final.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg']
      },
      {
        id: 'alkaid-ogg',
        name: 'Alkaid Naash',
        jp: 'アルカイド・ナアシュ',
        romaji: 'Arukaido Naashu',
        aliases: ['Shura King', 'Rey Alkaid'],
        role: 'enemy',
        age: 38,
        rank: 'Rey de los Shura',
        faction: 'Ejército Shura (Sodoma)',
        mainUnitId: 'alkaid-ogg',
        aceBonus: 'Jefe Supremo Shura: +20% de daño cuerpo a cuerpo y Moral inicial 120.',
        stats: { mel: 208, rng: 168, hit: 204, evd: 194, def: 192, man: 184, sp: 150, refNote: 'Jefe Rey Shura (OGG)' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        skills: ['Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Guard', 'Attacker', 'Commander (指揮官 Nv.4)'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Guard', sp: 20, lv: 10 },
          { name: 'Spirit', sp: 25, lv: 18 },
          { name: 'Guts', sp: 20, lv: 25 },
          { name: 'Valor', sp: 35, lv: 32 },
          { name: 'Fury', sp: 35, lv: 38 }
        ],
        bio: 'Soberano marcial del pueblo Shura y piloto del colosal Alkaid. Aunque orgulloso y despiadado, respeta el honor genuino del combate y reconoce finalmente la fuerza de Folka y Sanger antes de caer ante la traición de Dark Brain.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg']
      },
      {
        id: 'dark-brain-ogg',
        name: 'Dark Brain',
        jp: 'ダークブレイン',
        romaji: 'Daaku Burein',
        aliases: ['Emperor of Darkness', 'Jefe Final OGG'],
        role: 'enemy',
        age: 999,
        rank: 'Jefe Final Absoluto',
        faction: 'Dark Brain Army',
        mainUnitId: 'dark-brain-ogg',
        aceBonus: 'Jefe Final: 2 Acciones por turno, inmunidad a estados alterados y HP Regen (L).',
        stats: { mel: 210, rng: 212, hit: 218, evd: 188, def: 204, man: 206, sp: 180, refNote: 'Jefe Final (Cap. 36)' },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        skills: ['Prevail (底力 Nv.9)', 'Guard', 'Attacker', 'SP Regenerate', 'Commander (指揮官 Nv.4)'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Guard', sp: 20, lv: 10 },
          { name: 'Spirit', sp: 25, lv: 18 },
          { name: 'Fury', sp: 35, lv: 26 },
          { name: 'Valor', sp: 35, lv: 32 },
          { name: 'Guts', sp: 20, lv: 38 }
        ],
        bio: 'Entidad maligna de otra dimensión y némesis eterna de Fighter Roar. Tras manipular a Duminas y usurpar el núcleo energético de Sodoma, desata su verdadera forma en el clímax de OG Gaiden.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg']
      },
      {
        id: 'duminas-ogg',
        name: 'Duminas',
        jp: 'デュミナス',
        romaji: 'Dyuminasu',
        aliases: ['Duminass', 'Unified Wisdom Leader'],
        role: 'enemy',
        age: 99,
        rank: 'Creadora de los Homúnculos',
        faction: 'Unified Wisdom (Duminas)',
        mainUnitId: 'dark-brain-ogg',
        aceBonus: 'Jefa Intermedia: +15% daño a distancia y recuperación de EN cada turno.',
        stats: { mel: 162, rng: 196, hit: 204, evd: 192, def: 174, man: 190, sp: 145, refNote: 'Antagonista SRW R / OGG' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        skills: ['Prevail (底力 Nv.8)', 'Gunfight (ガンファイト)', 'Guard', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 8 },
          { name: 'Guard', sp: 20, lv: 15 },
          { name: 'Spirit', sp: 25, lv: 22 },
          { name: 'Valor', sp: 35, lv: 29 },
          { name: 'Alert', sp: 10, lv: 35 }
        ],
        bio: 'Ser artificial procedente de SRW R obsesionada con alcanzar la perfección mediante la captura del Compatible Kaiser y el Time Flow Engine. Crea a los tres Homúnculos (Lalia, Tiss y Despinis) antes de ser traicionada por Dark Brain.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg']
      },
      {
        id: 'shouko-ogg',
        name: 'Shouko Azuma',
        jp: 'ショウコ・アズマ',
        romaji: 'Shouko Azuma',
        aliases: ['Sub-Pilot G Compatible Kaiser', 'Hermana de Kota'],
        role: 'npc',
        age: 15,
        rank: 'Sub-Piloto G-Thundergate',
        faction: 'Azuma Lab / Kurogane',
        mainUnitId: 'g-thundergate-ogg',
        aceBonus: 'Sub-Piloto (G Compatible Kaiser): Aporta banco completo de SP de apoyo a Kota.',
        stats: { mel: 120, rng: 142, hit: 172, evd: 168, def: 130, man: 152, sp: 150, refNote: 'Sub-Piloto / NPC de Soporte' },
        terrain: { air: 'S', gnd: 'B', wtr: 'B', spc: 'A' },
        skills: ['SP Regenerate', 'Support Defend (援護防御)', 'Prevail (底力 Nv.4)', 'Mental'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 },
          { name: 'Cheer', sp: 25, lv: 8 },
          { name: 'Focus', sp: 15, lv: 14 },
          { name: 'Bless', sp: 40, lv: 22 },
          { name: 'Faith', sp: 45, lv: 30 },
          { name: 'Love', sp: 60, lv: 38 }
        ],
        bio: 'Hermana menor de Kota Azuma. Secuestrada inicialmente por Duminas por su afinidad con la tecnología del Compatible Kaiser, es rescatada y se une como piloto del G-Thundergate y sub-piloto del G Compatible Kaiser.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg']
      },
      {
        id: 'kisaburo-ogg',
        name: 'Dr. Kisaburo Azuma',
        jp: 'キサブロー・アズマ',
        romaji: 'Kisaburoo Azuma',
        aliases: ['Abuelo Azuma', 'Creador del Compatible Kaiser'],
        role: 'npc',
        age: 68,
        rank: 'Ingeniero Jefe / Mentor',
        faction: 'Azuma Lab / Kurogane',
        mainUnitId: 'compatible-kaiser-ogg',
        aceBonus: 'NPC Técnico: Responsable de reparar el Soulgain y diseñar el G-Thundergate.',
        stats: { mel: 100, rng: 110, hit: 140, evd: 120, def: 110, man: 195, sp: 100, refNote: 'NPC Científico (No combate)' },
        terrain: { air: 'C', gnd: 'A', wtr: 'C', spc: 'C' },
        skills: ['Mechanic (整備)', 'Commander (指揮官 Nv.2)', 'Analysis'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 },
          { name: 'Cheer', sp: 25, lv: 10 },
          { name: 'Scan', sp: 5, lv: 15 },
          { name: 'Bless', sp: 40, lv: 24 },
          { name: 'Faith', sp: 45, lv: 30 },
          { name: 'Renew', sp: 60, lv: 36 }
        ],
        bio: 'Abuelo de Kota y Shouko, ex-ingeniero del Proyecto Super Robot. Encuentra a un Axel Almer malherido tras OG2, repara el Soulgain en secreto y restaura el Compatible Kaiser para enfrentar a Duminas y Dark Brain.',
        status: 'Verified',
        sources: ['ogg_akurasu', 'srw_wiki_ogg']
      }
    ],

    // -------------------------------------------------------------------------
    // ARCOS Y ESCENARIOS CON SR POINTS (3 ARCOS · 16 ESCENARIOS CLAVE)
    // -------------------------------------------------------------------------
    arcs: [
      {
        id: 'ogg-arc1',
        label: 'Arco I — Prólogo Cry Wolves & Unified Wisdom (Caps. 01–05)',
        scenarios: [
          { id: 'ogg-01', num: 'Cap. 01', name: 'Lobos que Aúllan en la Oscuridad (Cry Wolves)', boss: 'Escuadrón Rebelde DC', bm: 'SR Point: Derribar a todos los enemigos antes del fin del Turno 4 sin que caiga ningún miembro de Cry Wolves.' },
          { id: 'ogg-02', num: 'Cap. 02', name: 'El Niño y el Gigante (Despertar de Fighter Roar)', boss: 'Homúnculo Lalia (Duminas)', bm: 'SR Point: Reducir el HP de Lalia por debajo del 30% con Compatible Kaiser antes del Turno 5.' },
          { id: 'ogg-03', num: 'Cap. 03', name: 'La Emboscada de Unified Wisdom', boss: 'Tiss & Despinis (Homúnculos)', bm: 'SR Point: Derrotar al menos a uno de los Homúnculos antes de que se retiren en el Turno 6.' },
          { id: 'ogg-04', num: 'Cap. 04', name: 'Tragedia de Cry Wolves', boss: 'Duminas (Vanguardia)', bm: 'SR Point: Proteger la base federal y destruir 12 unidades enemigas en menos de 5 turnos.' },
          { id: 'ogg-05', num: 'Cap. 05', name: 'El Regreso del Kurogane y ATX Team', boss: 'Mizal Touval (Shura Recon)', bm: 'SR Point: Derribar a Mizal antes de que escape (HP < 40%) usando Rampage Ghost o Support Attack.' }
        ]
      },
      {
        id: 'ogg-arc2',
        label: 'Arco II — Invasión de los Shura y el Despertar de Compatible Kaiser (Caps. 06–19)',
        scenarios: [
          { id: 'ogg-06', num: 'Cap. 06', name: 'El Desertores de los Dioses Marciales (Folka)', boss: 'Fernando Alduck (Bylargar)', bm: 'SR Point: Derribar al Bylargar de Fernando antes de su retirada en el Turno 5.' },
          { id: 'ogg-09', num: 'Cap. 09', name: 'El Hombre sin Memoria (Axel Almer & Soulgain)', boss: 'Homúnculos de Duminas', bm: 'SR Point: Completar el mapa en 5 turnos y activar el diálogo de batalla entre Axel y Lamia.' },
          { id: 'ogg-11', num: 'Cap. 11', name: 'Ecos Einst: El Regreso de Alfimi', boss: 'Fuerzas Shura & Einst', bm: 'SR Point: Mantener a Persoenlichkeit con más del 50% HP y derrotar al comandante Shura.' },
          { id: 'ogg-14', num: 'Cap. 14', name: 'Rescate de Shouko · Combinación G Compatible Kaiser', boss: 'Duminas & Lalia', bm: 'SR Point: Ejecutar la combinación G Compatible Kaiser y derribar a Duminas antes del Turno 6.' },
          { id: 'ogg-17', num: 'Cap. 17', name: 'Hermanos Jurados: Ialdabaoth vs Bylargar', boss: 'Fernando Alduck (Bylargar)', bm: 'SR Point: Folka debe asestar el golpe final a Fernando antes del Turno 7.' },
          { id: 'ogg-19', num: 'Cap. 19', name: 'Puertas de Sodoma: Duelo contra el Rey Alkaid', boss: 'Alkaid Naash (Alkaid)', bm: 'SR Point: Derrotar al Rey Alkaid en un solo turno tras activar su regeneración de HP (M).' }
        ]
      },
      {
        id: 'ogg-arc3',
        label: 'Arco III — Sodoma, Dark Brain y la Resurrección de Shu (Caps. 20–36 + Epílogo)',
        scenarios: [
          { id: 'ogg-22', num: 'Cap. 22', name: 'Colapso de Unified Wisdom', boss: 'Duminas (Forma Final)', bm: 'SR Point: Destruir a los tres Homúnculos en el mismo turno antes de rematar a Duminas.' },
          { id: 'ogg-27', num: 'Cap. 27', name: 'Despertar del Kishin (Shin Ialdabaoth)', boss: 'Guardia Real Shura / Magnus Ald', bm: 'SR Point: Derrotar a Magnus Ald con Shin Haou Gekiretsuken antes del Turno 6.' },
          { id: 'ogg-32', num: 'Cap. 32', name: 'Núcleo de Sodoma · La Sombra de Dark Brain', boss: 'Dark Brain (Primera Forma)', bm: 'SR Point: Reducir el HP de Dark Brain a 0 antes del Turno 7 sin perder ninguna nave nodriza.' },
          { id: 'ogg-36', num: 'Cap. 36 (Final)', name: 'El Emperador de la Oscuridad (Dark Brain Final)', boss: 'Dark Brain (Forma Definitiva)', bm: 'SR Point Final: Derrotar a Dark Brain con G Compatible Kaiser, Ialdabaoth, Soulgain, Dygenguar y SRX.' },
          { id: 'ogg-ep', num: 'Epílogo Secreto', name: 'El Despertar de Neo Granzon (Shu Shirakawa)', boss: 'Ejército de La Gias / Voluntad de Volkruss', bm: 'Desbloqueo: Completar la campaña principal abre el epílogo de Shu Shirakawa y Neo Granzon en Free Battle.' }
        ]
      }
    ],

    // -------------------------------------------------------------------------
    // NEW GAME+, FREE BATTLE & SHUFFLE BATTLER
    // -------------------------------------------------------------------------
    ngPlus: {
      title: 'EX-Hard Mode, Special Mode, Free Battle & Shuffle Battler (PS2)',
      intro: 'Completar OG Gaiden desbloquea EX-Hard Mode (sin mejoras de armas/unidades y enemigos +3 niveles), Special Mode (15 barras de mejora), Free Battle Mode (combates personalizados con Neo Granzon y jefes Shura) y cartas raras para el minijuego Shuffle Battler.',
      carryOver: [
        'Conserva 50% de fondos (100% en 3.ª partida), PP acumulados de todos los pilotos y registro de derribos.',
        'Desbloquea Free Battle Mode donde puedes desplegar a Shu Shirakawa en el Neo Granzon y probar combinaciones Twin libremente.',
        'Desbloquea sobres de cartas raras (Compatible Kaiser, Neo Granzon, Dark Brain, Shura Gods) en Shuffle Battler.'
      ],
      checklist: [
        { id: 'ogg-ng1', label: 'Completar la campaña con 80%+ SR Points para desbloquear todas las armas secretas.' },
        { id: 'ogg-ng2', label: 'Desbloquear y ejecutar Over Kaiser Sword con G Compatible Kaiser.' },
        { id: 'ogg-ng3', label: 'Superar el Torneo Maestro del minijuego de cartas Shuffle Battler.' },
        { id: 'ogg-ng4', label: 'Probar al Neo Granzon (Shukutaihou) en Free Battle Mode.' }
      ]
    },

    // -------------------------------------------------------------------------
    // LOGROS / HITOS DE COLECCIONISMO (6 ENTRADAS)
    // -------------------------------------------------------------------------
    achievements: [
      { id: 'ogg-ach1', title: '¡G Compatible Kaiser!', desc: 'Rescata a Shouko Azuma, combina G-Thundergate con Compatible Kaiser y remata a un jefe con Over Kaiser Sword.', pts: 30, tier: 'Oro' },
      { id: 'ogg-ach2', title: 'Puño de la Otra Dimensión', desc: 'Recluta permanentemente a Axel Almer (Soulgain) y ejecuta Code Kirin contra un Shura God.', pts: 25, tier: 'Plata' },
      { id: 'ogg-ach3', title: 'Renacimiento Einst', desc: 'Incorpora a Alfimi (Persoenlichkeit) y utiliza Renew/Bond para revertir un turno crítico contra Alkaid.', pts: 25, tier: 'Plata' },
      { id: 'ogg-ach4', title: 'Dios de la Guerra Shura', desc: 'Despierta la forma definitiva de Ialdabaoth con Folka Albark y vence a Fernando y al Rey Alkaid.', pts: 35, tier: 'Oro' },
      { id: 'ogg-ach5', title: 'Campeón de Shuffle Battler', desc: 'Completa el modo historia del minijuego de cartas Shuffle Battler y obtén las cartas raras de OG Gaiden.', pts: 30, tier: 'Oro' },
      { id: 'ogg-ach6', title: 'Soberano de Free Battle & Neo Granzon', desc: 'Derrota a Dark Brain en el Cap. 36 y desbloquea a Shu Shirakawa (Neo Granzon) en Free Battle Mode.', pts: 50, tier: 'Platino' }
    ]
  };

  // ---------------------------------------------------------------------------
  // 2. SECRETOS ORGANIZADOS POR RUTA (AKURASU-GRADE)
  // ---------------------------------------------------------------------------
  NS.SECRETS_ROUTES.ogg = [
    { id: 'all', label: 'Todas las Rutas' },
    { id: 'shura', label: 'Arco Shura (Folka & Sodoma)' },
    { id: 'crywolves', label: 'Prólogo Cry Wolves & Unified Wisdom' },
    { id: 'endgame', label: 'Endgame · Armas Secretas & Post-Game' }
  ];

  NS.SECRETS_DB.ogg = [
    {
      id: 'ogg-sec-axel',
      name: 'Axel Almer & Soulgain (Reclutamiento y Eventos Secretos)',
      category: 'Unidad',
      routeId: 'shura',
      route: 'Arco Shura / Historia Principal',
      chapterNum: 9,
      chapterLabel: 'Cap. 09–16',
      triggerStage: 'Cap. 09 (Llegada de Axel)',
      obtainStage: 'Cap. 09 (Permanente) + Bonus Cap. 16',
      prereqs: 'Mantener con vida a Axel y Lamia en sus enfrentamientos contra Duminas y los Shura.',
      conditions: 'Axel se une con el Soulgain reparado por Kisaburo en el Cap. 09. Para desbloquear sus diálogos ocultos de memoria y el bono de PP/arma de Soulgain, enfrenta a Axel contra Lamia (evento), Kyosuke (entrenamiento) y los comandantes Shura acumulando ≥ 30 derribos antes del Cap. 16.',
      tacticalTips: 'Empareja a Soulgain en Twin con Persoenlichkeit o Alteisen Riese: el Code Kirin con Attacker y Valor derrite a los jefes con regeneración.',
      missConsequence: 'Aunque Axel se une por historia, omitir sus eventos y contador de derribos te hace perder bonificaciones de PP y un arma W-Gauge rara.',
      unitId: 'soulgain-ogg',
      status: 'Verified',
      source: 'Akurasu OG Gaiden / SRW Wiki',
      steps: [
        { cap: 9, capLabel: 'Cap. 09', routeId: 'shura', kind: 'trigger', action: 'Axel debuta pilotando Soulgain junto a Kota; asegúrate de activar su conversación de combate con Lamia.' },
        { cap: 15, capLabel: 'Cap. 10–15', routeId: 'shura', kind: 'trigger', action: 'Acumula ≥ 30 derribos con Axel y mantén su nivel a la par de Kyosuke.' },
        { cap: 16, capLabel: 'Cap. 16', routeId: 'shura', kind: 'obtain', action: 'Se consolidan los eventos de memoria de Axel y Soulgain queda a pleno rendimiento con Code Kirin.' }
      ]
    },
    {
      id: 'ogg-sec-alfimi',
      name: 'Alfimi & Persoenlichkeit (Unidad Jugable)',
      category: 'Unidad',
      routeId: 'shura',
      route: 'Arco Shura / Einst',
      chapterNum: 11,
      chapterLabel: 'Cap. 11',
      triggerStage: 'Cap. 11 (Ecos Einst)',
      obtainStage: 'Fin del Cap. 11',
      prereqs: 'Desplegar a Kyosuke, Excellen y Axel en el mapa de aparición de Alfimi.',
      conditions: 'Proteger a Alfimi (Persoenlichkeit) de la emboscada Shura/Duminas en el Cap. 11, acercar a Excellen o Axel para el evento de diálogo y completar el escenario sin que caiga.',
      tacticalTips: 'Invierte PP de inmediato en SP Regenerate y Mental para Alfimi: su Renew (Re-Move) y Bond cambian el ritmo de todo el endgame.',
      missConsequence: 'Perder el objetivo de protección provoca Game Over o retrasa la sincronización de eventos con Excellen.',
      unitId: 'persoenlichkeit-ogg',
      status: 'Verified',
      source: 'Akurasu OG Gaiden',
      steps: [
        { cap: 11, capLabel: 'Cap. 11', routeId: 'shura', kind: 'trigger', action: 'Protege a Persoenlichkeit y activa los diálogos con Excellen y Axel.' },
        { cap: 11, capLabel: 'Fin Cap. 11', routeId: 'shura', kind: 'obtain', action: 'Alfimi y Persoenlichkeit se incorporan permanentemente al hangar aliado.' }
      ]
    },
    {
      id: 'ogg-sec-gck',
      name: 'G Compatible Kaiser + Over Kaiser Sword',
      category: 'Unidad',
      routeId: 'crywolves',
      route: 'Arco Unified Wisdom / Azuma',
      chapterNum: 14,
      chapterLabel: 'Cap. 14',
      triggerStage: 'Cap. 14 (Rescate de Shouko)',
      obtainStage: 'Cap. 14 (Mitad de Escenario)',
      prereqs: 'Subir a Kota Azuma a Nivel 20+ y mejorar al menos 3 barras de EN/Armas en Compatible Kaiser.',
      conditions: 'Rescatar a Shouko Azuma en el Cap. 14 y acercar Compatible Kaiser al G-Thundergate para activar la combinación definitiva G Compatible Kaiser y el ataque Over Kaiser Sword.',
      tacticalTips: 'Las mejoras de Compatible Kaiser se transfieren al G Compatible Kaiser; no malgastes fondos excesivos en G-Thundergate por separado.',
      missConsequence: 'Retrasar el rescate complica enormemente el SR Point del Cap. 14 contra Duminas.',
      unitId: 'compatible-kaiser-ogg',
      status: 'Verified',
      source: 'Akurasu OG Gaiden / SRW Wiki',
      steps: [
        { cap: 14, capLabel: 'Cap. 14 (Inicio)', routeId: 'crywolves', kind: 'trigger', action: 'Rompe el cerco de los Homúnculos de Duminas para liberar a Shouko en el G-Thundergate.' },
        { cap: 14, capLabel: 'Cap. 14 (Evento)', routeId: 'crywolves', kind: 'obtain', action: 'Ejecuta la combinación G Compatible Kaiser y desbloquea la Over Kaiser Sword.' }
      ]
    },
    {
      id: 'ogg-sec-shishioh',
      name: 'Shishioh Blade (Arma Secreta W-Gauge)',
      category: 'Arma',
      routeId: 'endgame',
      route: 'Campaña Principal (SR Points)',
      chapterNum: 20,
      chapterLabel: 'Cap. 20',
      triggerStage: 'Caps. 01–20',
      obtainStage: 'Intermission tras Cap. 20',
      prereqs: 'Mantener ruta Hard / acumular ≥ 16 SR Points antes del Cap. 20.',
      conditions: 'Alcanzar ≥ 16 SR Points acumulados y superar los 50 derribos con al menos dos pilotos de vanguardia (Kota, Kyosuke o Folka) al cerrar el Cap. 20.',
      tacticalTips: 'Equípala en Alteisen Riese, Gespenst Mk-II S (Kai) o cualquier PT de combate cercano con alto W-Space.',
      missConsequence: 'Pierdes la mejor espada intercambiable W-Gauge de OG Gaiden (alto crítico y bajo coste EN).',
      unitId: null,
      status: 'Verified',
      source: 'Akurasu OG Gaiden Secrets',
      steps: [
        { cap: 20, capLabel: 'Caps. 01–20', routeId: 'endgame', kind: 'trigger', action: 'Acumula ≥ 16 SR Points y lleva a 2 pilotos principales a estado ACE (50+ kills).' },
        { cap: 20, capLabel: 'Intermission Cap. 20', routeId: 'endgame', kind: 'obtain', action: 'Recibes la Shishioh Blade en el inventario de armas W-Gauge.' }
      ]
    },
    {
      id: 'ogg-sec-weapons',
      name: 'Armas Secretas W-Gauge (Boost Hammer, Graviton Launcher & G-Impact Stake)',
      category: 'Arma',
      routeId: 'crywolves',
      route: 'Prólogo Cry Wolves & Jefes que Huyen',
      chapterNum: 17,
      chapterLabel: 'Caps. 04–22',
      triggerStage: 'Caps. 04, 14 y 22',
      obtainStage: 'Al derribar jefes antes de su retirada',
      prereqs: 'Preparar unidades Twin con Valor + Support Attack para evitar retiradas por umbral de HP.',
      conditions: 'Derribar (no dejar escapar) a los Homúnculos de Duminas en el Cap. 04/14 y a los comandantes Shura (Mizal / Fernando) antes de su umbral de retirada para cobrar sus drops exclusivos de armas W-Gauge y partes de armadura.',
      tacticalTips: 'El Boost Hammer y el Armor Breaker son esenciales para perforar la defensa de Alkaid y Dark Brain.',
      missConsequence: 'Si los jefes huyen pierdes definitivamente sus drops de armas pesadas y partes raras.',
      unitId: null,
      status: 'Verified',
      source: 'Akurasu OG Gaiden',
      steps: [
        { cap: 4, capLabel: 'Cap. 04', routeId: 'crywolves', kind: 'trigger', action: 'Remata a Tiss/Lalia con un golpe combinado antes de que bajen del 30% HP.' },
        { cap: 17, capLabel: 'Cap. 17', routeId: 'shura', kind: 'obtain', action: 'Derriba al Bylargar de Fernando y los comandantes Shura para obtener armas W-Gauge de élite.' }
      ]
    },
    {
      id: 'ogg-sec-neogranzon',
      name: 'Neo Granzon en Free Battle & Cartas Raras Shuffle Battler',
      category: 'Modo / Unidad',
      routeId: 'endgame',
      route: 'Post-Game / Free Battle',
      chapterNum: 36,
      chapterLabel: 'Cap. 36 + Epílogo',
      triggerStage: 'Cap. 36 (Dark Brain)',
      obtainStage: 'Menú Extra tras completar OG Gaiden',
      prereqs: 'Completar la campaña principal de OG Gaiden (Cap. 36) y guardar datos Clear.',
      conditions: 'Al terminar la campaña y ver el epílogo de la resurrección de Shu Shirakawa, se desbloquean Free Battle Mode (con Neo Granzon seleccionable), EX-Hard Mode, Special Mode y los mazos/cartas legendarias de Shuffle Battler.',
      tacticalTips: 'En Free Battle puedes probar libremente al Neo Granzon con Shukutaihou contra Dark Brain o los Reyes Shura.',
      missConsequence: 'No es perdible; se desbloquea siempre al completar el juego (y los rangos S en Free Battle dan cartas extra).',
      unitId: 'neogranzon-ogg',
      status: 'Verified',
      source: 'Akurasu OG Gaiden / SRW Wiki',
      steps: [
        { cap: 36, capLabel: 'Cap. 36', routeId: 'endgame', kind: 'trigger', action: 'Derrota a Dark Brain y completa el epílogo de Shu Shirakawa.' },
        { cap: 36, capLabel: 'Clear Data', routeId: 'endgame', kind: 'obtain', action: 'Accede a Free Battle Mode con Neo Granzon y a los sobres legendarios de Shuffle Battler.' }
      ]
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. RECOMENDACIONES DE UNIDADES Y PILOTOS (CLAVES 'ogg:<id>')
  // ---------------------------------------------------------------------------
  NS.UNIT_RECOMMENDATIONS['ogg:compatible-kaiser-ogg'] = {
    priority: 'MÁXIMA — EN + Armadura + Armas (Heredadas por G Compatible Kaiser)',
    upgrades: [
      { stat: 'Armas (7–10 barras)', why: 'Kaiser Burst y Over Kaiser Sword son tus rematadores principales contra Duminas y Dark Brain.' },
      { stat: 'EN (6–8 barras)', why: 'Over Kaiser Sword consume 75 EN; aunque tiene EN Regen, necesita colchón para contraatacar.' },
      { stat: 'HP y Armadura (5–7 barras)', why: 'Con tamaño L y HP Regen (S) en modo G, se convierte en un tanque inamovible.' }
    ],
    parts: 'Mega Booster (Move +2) + Solar Panel / Haro.',
    verdict: 'Protagonista absoluto de OG Gaiden. Al combinarse con G-Thundergate gana un segundo banco de SP y escala a Tier S+.'
  };
  NS.UNIT_RECOMMENDATIONS['ogg:ialdabaoth-ogg'] = {
    priority: 'MÁXIMA — Armas + Movilidad + EN',
    upgrades: [
      { stat: 'Armas (7–10 barras)', why: 'Shin Haou Gekiretsuken tiene +45% crítico y destroza a cualquier Shura God.' },
      { stat: 'Movilidad (5–7 barras)', why: 'Su tamaño M y alta evasión de Folka le permiten esquivar o absorber golpes con HP Regen.' },
      { stat: 'EN (5–6 barras)', why: 'Sostiene ataques pesados en cadenas Twin Attack.' }
    ],
    parts: 'Steel Soul / Thruster + Large Generator.',
    verdict: 'Uno de los mejores mechas marciales de toda la era PS2; sobresale en duelos 1 vs 1 contra jefes.'
  };
  NS.UNIT_RECOMMENDATIONS['ogg:soulgain-ogg'] = {
    priority: 'MÁXIMA — Armadura + Armas (Code Kirin) + EN',
    upgrades: [
      { stat: 'Armas (7–10 barras)', why: 'Code Kirin (6100 ATK, +45 Crit) perfora barreras y regeneración enemiga.' },
      { stat: 'Armadura y HP (5–7 barras)', why: 'Junto a HP Regen (S) y tamaño M, Axel puede lanzarse al centro del mapa enemigo sin morir.' },
      { stat: 'EN (5–6 barras)', why: 'Permite encadenar Mai Suzaku y Kirin durante toda la batalla.' }
    ],
    parts: 'Booster / Mega Booster + Chobham Armor o Hero\'s Mark.',
    verdict: 'El debut jugable soñado de Axel Almer. Tanque, pegada brutal y contraataque letal.'
  };
  NS.UNIT_RECOMMENDATIONS['ogg:persoenlichkeit-ogg'] = {
    priority: 'ALTA — EN + Movilidad + Armas',
    upgrades: [
      { stat: 'EN (5–6 barras)', why: 'Mabui y Einst Kugel requieren reserva estable; complementa su EN Regen (S).' },
      { stat: 'Movilidad (5–6 barras)', why: 'Asegura que Alfimi sobreviva en vanguardia mientras apoya con Renew y Bond.' },
      { stat: 'Armas (5 barras)', why: 'Excelente daño de apoyo en Twin Attack junto a Soulgain o Rein Weissritter.' }
    ],
    parts: 'SP Drink / High-Perf Radar + Apogee Motor.',
    verdict: 'La mejor unidad híbrida de soporte/daño de OG Gaiden gracias al kit de Spirits de Alfimi.'
  };
  NS.UNIT_RECOMMENDATIONS['ogg:alteisen-riese-ogg'] = {
    priority: 'ALTA — Armas + Armadura + EN',
    upgrades: [
      { stat: 'Armas (7–10 barras)', why: 'Revolving Bunker y Rampage Ghost son vitales para derribar jefes que huyen.' },
      { stat: 'Armadura (5–6 barras)', why: 'Alteisen Riese vive en rango 1 recibiendo golpes y devolviendo críticos mortales.' },
      { stat: 'EN (4–5 barras)', why: 'Necesario para repetir Rampage Ghost en mapas largos.' }
    ],
    parts: 'Hero\'s Mark / Booster + Chobham Armor.',
    verdict: 'Mantiene su corona de OG2; siempre emparejado en Twin con Rein Weissritter.'
  };
  NS.UNIT_RECOMMENDATIONS['ogg:dygenguar-ogg'] = {
    priority: 'MÁXIMA — Armas + EN + Armadura',
    upgrades: [
      { stat: 'Armas (8–10 barras)', why: 'Tatsumaki Zankantou es el golpe combinado más consistente contra Alkaid y Dark Brain.' },
      { stat: 'EN (6–7 barras)', why: 'Tatsumaki Zankantou cuesta 75 EN por uso.' },
      { stat: 'Armadura (4–5 barras)', why: 'Ya parte de 2150 base; con 5 barras es prácticamente inmortal.' }
    ],
    parts: 'Mega Booster + Solar Panel.',
    verdict: 'Imprescindible en pareja Twin con Aussenseiter.'
  };
  NS.UNIT_RECOMMENDATIONS['ogg:srx-ogg'] = {
    priority: 'ALTA — EN + Armas (HTB Cannon)',
    upgrades: [
      { stat: 'EN (7–8 barras)', why: 'HTB Cannon consume 100 EN; imprescindible maximizar reserva y equipar Solar Panel.' },
      { stat: 'Armas (7–9 barras)', why: 'Multiplica el pico de daño del HTB Cannon junto a los 3 bancos de SP.' }
    ],
    parts: 'Solar Panel + Large Generator.',
    verdict: 'Nuke definitivo para los últimos 5 capítulos de Sodoma.'
  };
  NS.UNIT_RECOMMENDATIONS['ogg:valsione-r-ogg'] = {
    priority: 'ALTA — Movilidad + EN + MAP',
    upgrades: [
      { stat: 'EN (6 barras)', why: 'Cyflash y Psy-Blaster son tus mejores limpiadores de oleadas Shura.' },
      { stat: 'Movilidad (6 barras)', why: 'Cybuster y Valsione R son casi intocables en terreno aéreo.' }
    ],
    parts: 'Solar Panel + Thruster.',
    verdict: 'Fundamentales para cumplir SR Points con límite estricto de turnos.'
  };

  NS.PILOT_RECOMMENDATIONS['ogg:kota-ogg'] = {
    role: 'Vanguardia Super Robot / Protagonista',
    skills: [
      { skill: 'In-Fight (Prioridad #1)', why: 'Potencia Over Kaiser Sword y Kaiser Burst además de añadir +Movimiento.' },
      { skill: 'Attacker', why: '+20% de daño al superar 130 de Moral: imprescindible contra Dark Brain.' },
      { skill: 'SP Regenerate', why: 'Mantiene activos Valor y Courage junto al soporte de Shouko.' }
    ],
    stats: 'Sube habilidades PP primero y luego Melee (MEL) y Defense (DEF).',
    secretTip: 'Al combinar con G-Thundergate, usa el Cheer/Bless de Shouko en todos los remates de jefes.'
  };
  NS.PILOT_RECOMMENDATIONS['ogg:folka-ogg'] = {
    role: 'Duelista Marcial / Cazador de Jefes Shura',
    skills: [
      { skill: 'In-Fight + Attacker', why: 'Convierte a Shin Haou Gekiretsuken en una máquina de críticos devastadores.' },
      { skill: 'Counter / Revenge', why: 'Potencia su altísima tasa de contraataque en fase enemiga.' },
      { skill: 'SP Regenerate', why: 'Sostiene Soul (55 SP) y Valor en los combates largos de Sodoma.' }
    ],
    stats: 'Melee (MEL) y Evade (EVD).',
    secretTip: 'Debes dar el golpe final a Fernando en el Cap. 17 para asegurar el SR Point y eventos clave.'
  };
  NS.PILOT_RECOMMENDATIONS['ogg:axel-ogg'] = {
    role: 'Tanque Ofensivo / Rey del Contraataque',
    skills: [
      { skill: 'Attacker + In-Fight', why: 'Eleva Code Kirin a cifras absurdas de daño directo.' },
      { skill: 'Revenge', why: 'Sinergia directa con su Ace Bonus (+15% daño en contraataques).' },
      { skill: 'SP Regenerate', why: 'Permite lanzar Soul y Guard en múltiples turnos consecutivos.' }
    ],
    stats: 'Melee (MEL) y Defense (DEF).',
    secretTip: 'Consigue sus 30+ derribos antes del Cap. 16 y activa sus conversaciones con Lamia.'
  };
  NS.PILOT_RECOMMENDATIONS['ogg:alfimi-ogg'] = {
    role: 'Soporte Supremo (Renew / Bond / Bless)',
    skills: [
      { skill: 'SP Up + Mental', why: 'Aumenta su reserva de SP y abarata Renew (Re-Move) y Bond.' },
      { skill: 'Support Attack', why: 'Aprovecha su alta precisión con Einst Kugel en pareja Twin.' }
    ],
    stats: 'Todo el PP enfocado a economía de SP.',
    secretTip: 'Usar Renew de Alfimi sobre G Compatible Kaiser o Dygenguar permite liquidar a Dark Brain en un solo turno.'
  };
  NS.PILOT_RECOMMENDATIONS['ogg:sanger-ogg'] = {
    role: 'Verdugo de Jefes (Tatsumaki Zankantou)',
    skills: [
      { skill: 'In-Fight Nv. 7+ & Attacker', why: 'Dispara el daño del Tatsumaki Zankantou por encima de cualquier otro ataque combinado.' },
      { skill: 'SP Regenerate', why: 'Asegura Valor + Fury en cada turno decisivo.' }
    ],
    stats: 'Melee (MEL) puro.',
    secretTip: 'Siempre en Twin Unit con Rätsel (Aussenseiter) para heredar su movilidad y lanzar Tatsumaki Zankantou.'
  };
  NS.PILOT_RECOMMENDATIONS['ogg:kyosuke-ogg'] = {
    role: 'Asalto Frontal / Contraataque Crítico',
    skills: [
      { skill: 'In-Fight + Attacker + Revenge', why: 'Maximiza Revolving Bunker y Rampage Ghost.' },
      { skill: 'SP Regenerate', why: 'Sostiene Fury (ignora barreras Shura) + Valor.' }
    ],
    stats: 'Melee (MEL) y Defense (DEF).',
    secretTip: 'Fury (35 SP) atraviesa la barrera de Dark Brain y Alkaid sin reducción de daño.'
  };

  // ---------------------------------------------------------------------------
  // 4. LORE, ACTOS DE HISTORIA, PERSONAJES CLAVE, FACCIONES Y CRONOLOGÍA
  // ---------------------------------------------------------------------------
  NS.LORE_DB.storyActs.ogg = [
    {
      act: 'ACTO I — CRY WOLVES Y UNIFIED WISDOM',
      title: 'La Emboscada de los Homúnculos y el Despertar de Fighter Roar',
      chapters: 'Caps. 01–05',
      summary: 'Tras el final de la guerra contra los Inspectores y los Einst, el escuadrón federal Cry Wolves (Albero, Foglia y Hugo) sufre una devastadora emboscada de los misteriosos Homúnculos de Duminas. En paralelo, el joven Kota Azuma despierta el poder de Fighter Roar y del Compatible Kaiser para defender a su familia, atrayendo la atención del Kurogane y el ATX Team.'
    },
    {
      act: 'ACTO II — INVASIÓN SHURA Y EL REGRESO DE AXEL',
      title: 'Ialdabaoth, Soulgain y la Fortaleza Móvil Sodoma',
      chapters: 'Caps. 06–19',
      summary: 'Desde otra dimensión irrumpe el belicoso pueblo de los Shura liderado por el Rey Alkaid Naash a bordo de la fortaleza Sodoma. Folka Albark deserta con Ialdabaoth para unirse a la Tierra, mientras un Axel Almer amnésico (rescatado por Kisaburo Azuma) y una resucitada Alfimi se suman al frente aliado. Tras rescatar a Shouko, Kota despierta al G Compatible Kaiser.'
    },
    {
      act: 'ACTO III — DARK BRAIN Y LA RESURRECCIÓN DE SHU',
      title: 'El Emperador de la Oscuridad y la Sombra de Volkruss',
      chapters: 'Caps. 20–36 + Epílogo',
      summary: 'Se revela que Dark Brain, antiguo némesis de Fighter Roar, manipuló tanto a Duminas como a la invasión Shura para absorber el poder de Sodoma. Unidos en una coalición total, G Compatible Kaiser, Shin Ialdabaoth, Soulgain, SRX, Dygenguar y Alteisen Riese derrotan a Dark Brain. En el epílogo oculto, Shu Shirakawa regresa de entre los muertos al mando del Neo Granzon.'
    }
  ];

  NS.LORE_DB.keyCharacters.ogg = [
    { name: 'Kota Azuma (Fighter Roar)', role: 'Protagonista', faction: 'Azuma Lab / Kurogane', pilotId: 'kota-ogg', importance: 'Piloto del Compatible Kaiser / G Compatible Kaiser y heredero del espíritu de Fighter Roar.' },
    { name: 'Folka Albark', role: 'Co-Protagonista', faction: 'Shura Rebels', pilotId: 'folka-ogg', importance: 'Guerrero Shura desertor que empuña a Ialdabaoth contra su propio pueblo.' },
    { name: 'Axel Almer', role: 'Aliado Clave (Debut Jugable)', faction: 'Kurogane', pilotId: 'axel-ogg', importance: 'Ex-enemigo de OG2 que lucha amnésico junto a Kota en el Soulgain.' },
    { name: 'Alfimi', role: 'Aliada Clave', faction: 'Hagane', pilotId: 'alfimi-ogg', importance: 'Piloto Einst de Persoenlichkeit con un rol vital de soporte táctico.' },
    { name: 'Alkaid Naash', role: 'Antagonista Shura', faction: 'Ejército Shura', pilotId: 'alkaid-ogg', importance: 'Rey de los Shura y prueba definitiva para Folka.' },
    { name: 'Dark Brain', role: 'Jefe Final', faction: 'Dark Brain Army', pilotId: 'dark-brain-ogg', importance: 'Mente maestra dimensional homenaje a The Great Battle.' },
    { name: 'Shu Shirakawa', role: 'Epílogo / Free Battle', faction: 'La Gias', pilotId: 'shu-ogg', importance: 'Resucita con el Neo Granzon preparando el terreno para 2nd OG y Masou Kishin.' }
  ];

  NS.LORE_DB.factions.ogg = [
    { name: 'Kurogane & Hagane (Coalición OG)', type: 'Fuerza Aliada', summary: 'Alianza de las tripulaciones de ATX Team, SRX Team, Azuma Lab, Folka, Axel y Alfimi contra las amenazas interdimensionales.' },
    { name: 'Ejército Shura (Sodoma)', type: 'Invasores Dimensionales', summary: 'Civilización guerrera obsesionada con la ley del más fuerte que combate en Shura Gods impulsados por energía marcial.' },
    { name: 'Unified Wisdom (Duminas)', type: 'Antagonistas', summary: 'Facción liderada por Duminas y sus tres Homúnculos (Lalia, Tiss y Despinis), manipulados en secreto por Dark Brain.' },
    { name: 'Cry Wolves', type: 'Escuadrón Federal', summary: 'Unidad de élite liderada por Albero Est junto a Foglia Est y Hugo Medio; su tragedia en el prólogo abre la trama de SRW MX en OG.' }
  ];

  NS.LORE_DB.chronology.ogg = [
    { era: '27 Dic 2007', title: 'Lanzamiento en PlayStation 2 (Japón)', desc: 'Secuela independiente de SRW Original Generations (PS2) que incorpora Compact 3, Great Battle, SRW R y el prólogo de MX.' },
    { era: 'Canon OG', title: 'Puente entre OG2 y 2nd SRW OG (PS3)', desc: 'Establece la incorporación de Axel, Alfimi, Kota y Folka al elenco fijo, y prepara la resurrección de Shu y el arco Cry Wolves.' }
  ];

  // ---------------------------------------------------------------------------
  // 5. GUÍA MAESTRA GAMEFAQS-GRADE (TWIN BATTLE, SHURA, COMPATIBLE KAISER, SHUFFLE BATTLER)
  // ---------------------------------------------------------------------------
  NS.GUIDES_DB.ogg = {
    meta: {
      difficulty: 'Media–Alta (Exigente en Hard / Jefes Shura con HP Regen)',
      playtime: '35–45 h (Historia) + 15 h (Free Battle & Shuffle Battler)',
      coreMechanic: 'Twin Battle System + W-Gauge + Full Upgrade Bonus + Shuffle Battler',
      overview: 'OG Gaiden refina el Twin Battle System de PS2 OGs en una campaña más compacta (36 episodios) pero con picos de dificultad memorables contra los Shura Gods y Dark Brain. Dominar las parejas Twin, contrarrestar la regeneración masiva de HP de los jefes y explotar la combinación G Compatible Kaiser + Renew de Alfimi te permitirá obtener el 100% de SR Points.',
      goldenRules: [
        'Empareja siempre unidades complementarias en Twin Battle: un tanque/melee al frente (Dygenguar, Alteisen Riese, Soulgain) con su pareja de ataque combinado o soporte (Aussenseiter, Rein Weissritter, Persoenlichkeit).',
        'Los jefes Shura (Fernando, Alkaid) y Dark Brain regeneran 20%–30% de HP cada turno: nunca los desgastes lentamente; acumula Moral, aplica Armor Breaker + Daunt y remátalos en un solo turno explosivo.',
        'Invierte las mejoras de Kota directamente en Compatible Kaiser: todas las barras se transfieren automáticamente al G Compatible Kaiser cuando se acopla G-Thundergate.',
        'Aprovecha el minijuego Shuffle Battler en el menú principal para desbloquear cartas raras y practicar sinergias del universo OG.'
      ]
    },
    routeGuide: [
      {
        phase: 'PRÓLOGO Y APERTURA (CAPS. 01–08)',
        recommended: 'Prioridad: Entrenar a Kota y Folka desde el inicio',
        title: 'Cry Wolves, Duminas y la Llegada de los Shura',
        strategy: 'En los mapas de Cry Wolves usa Support Attack entre Albero, Foglia y Hugo para asegurar los SR Points sin bajas. Cuando debuten Compatible Kaiser e Ialdabaoth, concéntrate en subir sus armas y EN para poder frenar a Lalia, Tiss y Fernando antes de sus umbrales de retirada.',
        warning: 'Varios jefes tempranos (Mizal, Fernando, Homúnculos) huyen al bajar del 30%–40% HP; guarda siempre un Valor + ataque combinado para el golpe de gracia.'
      },
      {
        phase: 'ARCO MEDIO (CAPS. 09–22)',
        recommended: 'Hito Clave: Axel (Cap. 09), Alfimi (Cap. 11) y G Compatible Kaiser (Cap. 14)',
        title: 'Consolidación del Escuadrón y Asalto a Sodoma',
        strategy: 'Al recibir a Axel (Soulgain) y Alfimi (Persoenlichkeit), fórmalos en Twin o úsalos como ancla de vanguardia. En el Cap. 14 desbloqueas el G Compatible Kaiser: aprovecha el pool de SP de Shouko (Cheer/Bless/Trust) para multiplicar tus ingresos y experiencia en cada mapa.',
        warning: 'No dejes atrás los 16 SR Points antes del Cap. 20 si quieres conseguir la espada secreta Shishioh Blade.'
      },
      {
        phase: 'ENDGAME Y POST-GAME (CAPS. 23–36 + FREE BATTLE)',
        recommended: 'Meta: Derrotar a Alkaid y Dark Brain en 1–2 turnos',
        title: 'Núcleo de Sodoma, Dark Brain y Neo Granzon',
        strategy: 'Contra Alkaid y Dark Brain (240.000 HP, Dark Barrier y HP Regen L), abre el turno reduciendo su Moral con Daunt (Excellen) y su armadura con Armor Breaker. Luego encadena Fury/Valor con Tatsumaki Zankantou, Over Kaiser Sword, Code Kirin, Shin Haou Gekiretsuken, Rampage Ghost y HTB Cannon, refrescando a tu mejor atacante con Renew de Alfimi.',
        warning: 'Dark Flash (MAP) de Dark Brain cubre un radio enorme: mantén a las unidades frágiles fuera de su zona o protegidas con Alert/Guard.'
      }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Armas y EN (7–10 barras) en Compatible Kaiser, Ialdabaoth, Soulgain y Dygenguar.',
        '2.º Full Upgrade Bonus (FUB) en Alteisen Riese, Rein Weissritter y Persoenlichkeit para dominar Twin Battle.',
        '3.º EN y Movilidad en Cybuster, Valsione R y SRX para limpiar mapas con SR Points de límite de turnos.'
      ],
      pilotOrder: [
        'Attacker + In-Fight en Kota, Folka, Axel, Sanger y Kyosuke.',
        'SP Regenerate + Mental en Alfimi, Shouko (si aplica), Excellen y Aya para sostener Renew, Daunt y Bless.',
        'Revenge / Counter en Axel y Kyosuke para maximizar sus Ace Bonus.'
      ],
      economyTip: 'Usa Bless de Shouko (G Compatible Kaiser) y Alfimi sobre cada jefe Shura y Homúnculo; con el dinero extra podrás cerrar varios FUB antes del Cap. 30. En Shuffle Battler, construye mazos balanceados entre costes bajos de despliegue (Gespenst/Lion) y rematadores (SRX/Alteisen/Compatible Kaiser).'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Protagonista / 2 Pilotos', unit: 'G Compatible Kaiser (Kota & Shouko)', unitId: 'compatible-kaiser-ogg', why: 'Over Kaiser Sword + HP/EN Regen + doble banco de Spirit Commands (Courage + Bless/Trust).', build: 'Parts: Mega Booster + Solar Panel | PP: In-Fight, Attacker, SP Regen.' },
      { tier: 'TIER S+', role: 'Tanque / Contraataque', unit: 'Soulgain (Axel Almer)', unitId: 'soulgain-ogg', why: 'Tamaño M con blindaje de Super Robot, HP Regen (S) y Code Kirin con +45% crítico.', build: 'Parts: Hero\'s Mark + Booster | PP: Attacker, In-Fight, Revenge.' },
      { tier: 'TIER S+', role: 'Destructor de Jefes', unit: 'Dygenguar + Aussenseiter', unitId: 'dygenguar-ogg', why: 'Twin Unit perfecta: Tatsumaki Zankantou pulveriza la regeneración de Alkaid y Dark Brain.', build: 'Parts: Mega Booster + Solar Panel | PP: In-Fight, Attacker, SP Regen.' },
      { tier: 'TIER S', role: 'Duelista / Soporte', unit: 'Ialdabaoth (Folka) + Persoenlichkeit (Alfimi)', unitId: 'ialdabaoth-ogg', why: 'Shin Haou Gekiretsuken aporta daño masivo mientras Alfimi otorga Renew (Re-Move) y Bond.', build: 'Parts: Steel Soul (Ialdabaoth), SP Drink (Persoenlichkeit) | PP: Attacker, SP Up.' }
    ],
    missables: [
      { title: 'Shishioh Blade (Arma Secreta W-Gauge)', when: 'Hasta Cap. 20', detail: 'Requiere acumular ≥ 16 SR Points y 2 pilotos ACE antes del cierre del Cap. 20.' },
      { title: 'Drops de Armas Secretas (Boost Hammer / Graviton)', when: 'Caps. 04, 14 y 17', detail: 'Derriba a los Homúnculos y comandantes Shura antes de que activen su retirada automática por HP.' },
      { title: 'Eventos Ocultos de Memoria de Axel Almer', when: 'Caps. 09–16', detail: 'Activa las conversaciones de Axel con Lamia/Kyosuke y alcanza 30+ derribos antes del Cap. 16.' }
    ],
    sources: ['Akurasu Wiki — SRW OG Gaiden', 'GameFAQs OG Gaiden Walkthrough & Secrets FAQ', 'SRW OG Official Perfect File']
  };

  // ---------------------------------------------------------------------------
  // 6. ATAQUES COMBINADOS, HISTORIA DE UNIDADES/PILOTOS Y COBERTURA ESPERADA
  // ---------------------------------------------------------------------------
  NS.COMBAT_DB.combinedAttacks.ogg = [
    {
      name: 'Over Kaiser Sword (G Compatible Kaiser)',
      participants: 'Compatible Kaiser (Kota) + G-Thundergate (Shouko)',
      atk: 6400,
      range: '1',
      cost: '75 EN',
      req: 'Combinación G Compatible Kaiser activa · Moral 135',
      effect: 'Espadazo colosal de energía que ignora parte de las barreras enemigas; ataque insignia de OG Gaiden.',
      status: 'Verified'
    },
    {
      name: 'Tatsumaki Zankantou',
      participants: 'Dygenguar (Sanger) + Aussenseiter (Rätsel)',
      atk: 6800,
      range: '1-3',
      cost: '75 EN',
      req: 'Sanger y Rätsel adyacentes o en la misma Twin Unit · Moral 135',
      effect: 'Aussenseiter adopta modo Pferd y carga junto a Dygenguar para asestar el tajo definitivo.',
      status: 'Verified'
    },
    {
      name: 'Rampage Ghost',
      participants: 'Alteisen Riese (Kyosuke) + Rein Weissritter (Excellen)',
      atk: 6300,
      range: '1',
      cost: '50 EN',
      req: 'Kyosuke y Excellen adyacentes o en Twin Unit · Moral 135',
      effect: 'Asalto coordinado económico en EN y altísimo crítico para rematar jefes que huyen.',
      status: 'Verified'
    },
    {
      name: 'HTB Cannon (Hyper Tronium Buster Cannon)',
      participants: 'SRX (Ryusei/Rai/Aya) + R-GUN Powered (Mai/Viletta)',
      atk: 6900,
      range: '2-8',
      cost: '100 EN',
      req: 'SRX combinado y R-GUN Powered adyacente · Moral 140',
      effect: 'Disparo estratégico de largo alcance capaz de atravesar las defensas de Sodoma y Dark Brain.',
      status: 'Verified'
    }
  ];

  NS.GAMES_DB.ogg.units.forEach(function (u) {
    NS.UNIT_HISTORY['ogg:' + u.id] = {
      debut: 'Super Robot Wars OG Gaiden (PS2, 2007)',
      development: 'Integrado en la continuidad PS2 de Original Generation con soporte completo del Twin Battle System y animaciones de alta fluidez.',
      campaignRole: u.lore,
      sagaLegacy: 'Pieza fundamental del puente narrativo entre OG2 y 2nd Super Robot Wars OG (PS3).'
    };
  });

  NS.GAMES_DB.ogg.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['ogg:' + p.id] = {
      debut: 'Super Robot Wars OG Gaiden (PS2, 2007)',
      background: p.bio,
      campaignRole: 'Personaje clave (' + p.role + ') dentro del conflicto de Unified Wisdom, los Shura y Dark Brain.',
      sagaLegacy: 'Consolidó la expansión del universo Original Generation hacia títulos clásicos de Banpresto como Great Battle, Compact 3, R y MX.'
    };
  });

  NS.EXPECTED_COVERAGE.ogg = {
    units: 17,
    pilots: 18,
    scenarios: 16,
    weapons: 68,
    parts: 32,
    secrets: 6,
    achievements: 6
  };
})(window);
