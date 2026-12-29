/* =============================================================================
 * SRW WoD — BASE DE DATOS CANÓNICA: SUPER ROBOT WARS ADVANCE / A (GBA, 2001)
 * El primer SRW de Game Boy Advance. Debut histórico de Axel Almer (Soulgain),
 * Lamia Loveless (Angelg / Vysaga / Ashsaviour), Shadow-Mirror (Vindel Mauser
 * / Zweizergain) y el elenco estelar de G Gundam, Gundam Wing, Nadesico y
 * Grendizer.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {}, glossary: [], evolution: [] };

  NS.GAMES_DB.srwa = {
    id: 'srwa',
    shortCode: 'SRW A',
    title: 'Super Robot Wars Advance (A)',
    platform: 'Game Boy Advance',
    year: 2001,
    accent: 'violet',
    maxUpgradeBars: 10,
    hasSpecialMode: false,
    features: {
      wGauge: false,
      parts: true,
      pp: false,
      bm: false,
      combos: true,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: 'PRIMER SRW DE GBA · DEBUT DE SHADOW-MIRROR, AXEL, LAMIA Y G GUNDAM — 2001',
    heroDesc: 'El debut triunfal de Super Robot Wars en Game Boy Advance. Introdujo los sistemas portátiles de Apoyo Ofensivo/Defensivo, Ataques Combinados y a los legendarios originales de Shadow-Mirror (Axel Almer, Lamia Loveless, Soulgain, Angelg, Vysaga y Zweizergain) —directamente canonizados después en OG2 GBA—, junto a un elenco soñado con G Gundam, Gundam Wing, Nadesico, Daimos, Voltes V y Grendizer.',
    featuredUnitIds: ['soulgain-srwa', 'angelg-srwa', 'god-gundam-srwa', 'wing-zero-srwa'],

    units: [
      {
        id: 'soulgain-srwa', name: 'Soulgain', jp: 'ソウルゲイン', romaji: 'Sourugein', code: 'EG-X',
        type: 'Super Robot Original (Shadow-Mirror)', faction: 'Londo Bell / Axel Almer', pilotId: 'axel-srwa',
        height: '22.4m', weight: '62.8t', status: 'Verified',
        stats: { hp: 5800, en: 200, armor: 1650, mob: 98, move: 6, wSpace: 0, size: 'M' },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW A (2001)', 'HP Regen (S)', 'Code: Kirin'],
        weapons: [
          { name: 'Genbu Kongoudan', atk: 2400, range: '1-4', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Maihime', atk: 3200, range: '1', cost: '25 EN', will: '110', tags: ['M', 'P'] },
          { name: 'Code: Kirin', atk: 4700, range: '1', cost: '50 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Máquina Super Robot elegible de Axel Almer (debut original antes de OG2).',
        sources: ['ogs_perfect_file'], auditNote: 'Máquina Super Robot elegible de Axel Almer (debut original antes de OG2).'
      },
      {
        id: 'angelg-srwa', name: 'Angelg', jp: 'アンジュルグ', romaji: 'Anjurugu', code: 'ASK-AD02',
        type: 'Real Robot Original (Shadow-Mirror)', faction: 'Londo Bell / Lamia Loveless', pilotId: 'lamia-srwa',
        height: '21.8m', weight: '49.5t', status: 'Verified',
        stats: { hp: 4100, en: 185, armor: 1120, mob: 132, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW A (2001)', 'Mirage Sign (Bunshin)', 'Phantom Phoenix'],
        weapons: [
          { name: 'Shadow Lancer', atk: 2100, range: '1-3', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Illusion Arrow', atk: 2950, range: '2-6', cost: '25 EN', will: '110', tags: ['R'] },
          { name: 'Phantom Phoenix', atk: 4400, range: '1-3', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Unidad emblema de Lamia Loveless en SRW Advance (GBA, 2001).',
        sources: ['ogs_perfect_file'], auditNote: 'Unidad emblema de Lamia Loveless en SRW Advance (GBA, 2001).'
      },
      {
        id: 'vysaga-srwa', name: 'Vysaga', jp: 'ヴァイサーガ', romaji: 'Vaisaga', code: 'VR-02',
        type: 'Super/Real Ninja Original', faction: 'Protagonista Original', pilotId: 'lamia-srwa',
        height: '20.9m', weight: '51.4t', status: 'Verified',
        stats: { hp: 4600, en: 195, armor: 1280, mob: 136, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW A (2001)', 'Bunshin + Escudo', 'Koujin Sen'],
        weapons: [
          { name: 'Rekka Blade', atk: 2300, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Koujin Sen', atk: 4600, range: '1', cost: '50 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Una de las unidades más equilibradas y queridas de SRW A (después secreta en OG2).',
        sources: ['ogs_perfect_file'], auditNote: 'Una de las unidades más equilibradas y queridas de SRW A (después secreta en OG2).'
      },
      {
        id: 'ashsaviour-srwa', name: 'Ashsaviour', jp: 'アシュセイヴァー', romaji: 'Ashuseiva', code: 'ASK-G03C',
        type: 'Real Robot (Sword Breakers)', faction: 'Protagonista Original', pilotId: 'axel-srwa',
        height: '21.6m', weight: '56.0t', status: 'Verified',
        stats: { hp: 3900, en: 180, armor: 1080, mob: 130, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Debut Histórico SRW A (2001)', 'Sword Breaker (Remoto)', 'Laser Blade'],
        weapons: [
          { name: 'Halberd Launcher', atk: 2450, range: '2-6', cost: '15 EN', will: '-', tags: ['R'] },
          { name: 'Sword Breaker', atk: 3950, range: '2-7', cost: '45 EN', will: '125', tags: ['R', 'B'] }
        ],
        lore: 'Real Robot original de largo alcance de SRW Advance.',
        sources: ['ogs_perfect_file'], auditNote: 'Real Robot original de largo alcance de SRW Advance.'
      },
      {
        id: 'zweizergain-srwa', name: 'Zweizergain', jp: 'ツヴァイザーゲイン', romaji: 'Tsuvaizagein', code: 'SM-BOSS',
        type: 'Jefe Final (Shadow-Mirror)', faction: 'Shadow-Mirror', pilotId: 'vindel-srwa',
        height: '29.8m', weight: '132.0t', status: 'Verified',
        stats: { hp: 65000, en: 255, armor: 2250, mob: 138, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico SRW A (2001)', 'Jefe Final', 'HP Regen (L)', 'Kirin Kiwami'],
        weapons: [
          { name: 'Gekishinha', atk: 3600, range: '1-6', cost: '20 EN', will: '-', tags: ['R'] },
          { name: 'Mabudachi / Kirin Kiwami', atk: 5400, range: '1-4', cost: '50 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Jefe final de SRW A (y posteriormente jefe emblemático del clímax de OG2 GBA).',
        sources: ['ogs_perfect_file'], auditNote: 'Jefe final de SRW A (y posteriormente jefe emblemático del clímax de OG2 GBA).'
      },
      {
        id: 'god-gundam-srwa', name: 'God Gundam (Burning Gundam)', jp: 'ゴッドガンダム', romaji: 'Goddo Gandamu', code: 'GF13-017NJII',
        type: 'Mobile Fighter (Artes Marciales)', faction: 'Shuffle Alliance', pilotId: 'domon-srwa',
        height: '16.6m', weight: '20.6t', status: 'Verified',
        stats: { hp: 4800, en: 210, armor: 1320, mob: 138, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Hyper Mode (Moral 120+)', 'Bunshin', 'Bakunetsu God Finger', 'Sekiha Tenkyoken'],
        weapons: [
          { name: 'God Slash', atk: 2350, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Bakunetsu God Finger', atk: 3900, range: '1', cost: '35 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Sekiha Tenkyoken', atk: 4650, range: '1-4', cost: '60 EN', will: '135', tags: ['R', 'B'] },
          { name: 'Shuffle Doumei Ken', atk: 5200, range: '1', cost: '60 EN', will: '140', tags: ['M', 'P', 'COMB'] }
        ],
        lore: 'Una de las unidades más devastadoras de SRW Advance con Hyper Mode.',
        sources: ['ogs_perfect_file'], auditNote: 'Una de las unidades más devastadoras de SRW Advance con Hyper Mode.'
      },
      {
        id: 'master-gundam-srwa', name: 'Master Gundam', jp: 'マスターガンダム', romaji: 'Masuta Gandamu', code: 'GF13-001NHII',
        type: 'Mobile Fighter Secreto', faction: 'Escuela del Este Invencible', pilotId: 'master-asia-srwa',
        height: '16.7m', weight: '21.1t', status: 'Verified',
        stats: { hp: 5100, en: 220, armor: 1380, mob: 142, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Unidad Secreta Reclutable', 'Darkness Finger', 'Sekiha Tenkyoken'],
        weapons: [
          { name: 'Master Cloth', atk: 2450, range: '1-3', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Darkness Finger', atk: 4100, range: '1', cost: '35 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Sekiha Tenkyoken', atk: 4800, range: '1-4', cost: '60 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'El secreto más famoso de SRW Advance: reclutar a Master Asia y su Master Gundam.',
        sources: ['ogs_perfect_file'], auditNote: 'El secreto más famoso de SRW Advance: reclutar a Master Asia y su Master Gundam.'
      },
      {
        id: 'wing-zero-srwa', name: 'Wing Gundam Zero', jp: 'ウイングガンダムゼロ', romaji: 'Uingu Gandamu Zero', code: 'XXXG-00W0',
        type: 'Real Robot (Sistema ZERO)', faction: 'Pilotos Gundam / Londo Bell', pilotId: 'heero-srwa',
        height: '16.7m', weight: '8.0t', status: 'Verified',
        stats: { hp: 4100, en: 205, armor: 1180, mob: 138, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Sistema ZERO (Moral 130+)', 'Twin Buster Rifle (MAP)', 'Neo-Bird Mode'],
        weapons: [
          { name: 'Beam Saber', atk: 2150, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Twin Buster Rifle', atk: 3850, range: '2-7', cost: '45 EN', will: '115', tags: ['R', 'B'] },
          { name: 'Rolling Buster Rifle', atk: 3400, range: '1-4', cost: '65 EN', will: '125', tags: ['MAP'] }
        ],
        lore: 'Estrella de Gundam Wing en SRW A con su icónico Rolling Buster Rifle MAP.',
        sources: ['ogs_perfect_file'], auditNote: 'Estrella de Gundam Wing en SRW A con su icónico Rolling Buster Rifle MAP.'
      },
      {
        id: 'deathscythe-srwa', name: 'Gundam Deathscythe Hell', jp: 'ガンダムデスサイズヘル', romaji: 'Desusaizu Heru', code: 'XXXG-01D2',
        type: 'Real Robot Sigiloso', faction: 'Pilotos Gundam', pilotId: 'duo-srwa',
        height: '16.3m', weight: '7.4t', status: 'Verified',
        stats: { hp: 3800, en: 175, armor: 1080, mob: 146, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Active Cloak (Bunshin)', 'Hyper Jammer', 'Críticos Altísimos'],
        weapons: [
          { name: 'Buster Shield', atk: 2100, range: '1-4', cost: '6 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Twin Beam Scythe', atk: 3450, range: '1', cost: '10 EN', will: '105', tags: ['M', 'P'] }
        ],
        lore: 'Asesino de críticos y evasión extrema en GBA.',
        sources: ['ogs_perfect_file'], auditNote: 'Asesino de críticos y evasión extrema en GBA.'
      },
      {
        id: 'nadesico-srwa', name: 'Nadesico', jp: 'ナデシコ', romaji: 'Nadeshiko', code: 'ND-001',
        type: 'Acorazado Espacial (Distortion Field)', faction: 'Nergal / Nadesico', pilotId: 'yurika-srwa',
        height: '150.0m', weight: '9800.0t', status: 'Verified',
        stats: { hp: 11800, en: 240, armor: 1580, mob: 76, move: 6, wSpace: 0, size: 'LL' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['Distortion Field', 'Gravity Blast (MAP)', 'Reabastecimiento Aestivalis'],
        weapons: [
          { name: 'Missile Pod', atk: 2200, range: '2-6', cost: '12 Bal', will: '-', tags: ['R'] },
          { name: 'Gravity Blast', atk: 3700, range: '2-8', cost: '50 EN', will: '120', tags: ['R'] },
          { name: 'Gravity Blast (MAP)', atk: 3200, range: '1-8', cost: '75 EN', will: '125', tags: ['MAP'] }
        ],
        lore: 'Nave nodriza estrella de SRW A con Distortion Field y gran alcance.',
        sources: ['ogs_perfect_file'], auditNote: 'Nave nodriza estrella de SRW A con Distortion Field y gran alcance.'
      },
      {
        id: 'grendizer-srwa', name: 'UFO Robo Grendizer', jp: 'グレンダイザー', romaji: 'Gurendaiza', code: 'GR-UFO',
        type: 'Super Robot (Spazer)', faction: 'Fleed / Instituto Fotónico', pilotId: 'duke-srwa',
        height: '30.0m', weight: '280.0t', status: 'Verified',
        stats: { hp: 5600, en: 215, armor: 1620, mob: 96, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Doble Harken', 'Space Thunder', 'Ataque Combinado Double Burning Fire'],
        weapons: [
          { name: 'Double Harken', atk: 2700, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Space Thunder', atk: 3800, range: '1-5', cost: '45 EN', will: '120', tags: ['R'] },
          { name: 'Final Dynamic Special', atk: 5400, range: '1', cost: '60 EN', will: '135', tags: ['M', 'P', 'COMB'] }
        ],
        lore: 'Triada Mazinger completa en GBA junto a Mazinger Z y Great Mazinger.',
        sources: ['ogs_perfect_file'], auditNote: 'Triada Mazinger completa en GBA junto a Mazinger Z y Great Mazinger.'
      },
      {
        id: 'voltes-v-srwa', name: 'Voltes V', jp: 'ボルテスV', romaji: 'Borutesu Faibu', code: 'VV-01',
        type: 'Super Robot Combinado (5 Pilotos)', faction: 'Fuerza Voltes', pilotId: 'kenichi-srwa',
        height: '58.0m', weight: '600.0t', status: 'Verified',
        stats: { hp: 5500, en: 225, armor: 1480, mob: 92, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['5 Pilotos', 'Tenkuuken V-no-Ji Giri', 'Combo con Combattler V'],
        weapons: [
          { name: 'Choudenji Goma', atk: 2200, range: '1-4', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Tenkuuken V-no-Ji Giri', atk: 4350, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Estrella de la Trilogía Romántica en SRW Advance junto a Combattler V y Daimos.',
        sources: ['ogs_perfect_file'], auditNote: 'Estrella de la Trilogía Romántica en SRW Advance junto a Combattler V y Daimos.'
      },
      {
        id: 'daimos-srwa', name: 'Daimos', jp: 'ダイモス', romaji: 'Daimosu', code: 'TR-DAIMOS',
        type: 'Super Robot Artes Marciales', faction: 'Daimovic', pilotId: 'kazuya-srwa',
        height: '45.0m', weight: '150.0t', status: 'Verified',
        stats: { hp: 5400, en: 210, armor: 1520, mob: 108, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Reppuu Seikenzuki Kai', 'Kiriharai', 'Daño Tope GBA'],
        weapons: [
          { name: 'Fire Blizzard', atk: 2700, range: '1-4', cost: '30 EN', will: '110', tags: ['R'] },
          { name: 'Hissatsu Reppuu Seikenzuki', atk: 4550, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Uno de los mejores matadores de jefes de todo SRW Advance.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los mejores matadores de jefes de todo SRW Advance.'
      },
      {
        id: 'mazinger-z-srwa', name: 'Mazinger Z', jp: 'マジンガーZ', romaji: 'Majinga Zetto', code: 'MZ-01',
        type: 'Super Robot', faction: 'Instituto Fotónico', pilotId: 'koji-srwa',
        height: '18.0m', weight: '20.0t', status: 'Verified',
        stats: { hp: 4800, en: 195, armor: 1550, mob: 88, move: 6, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'B' },
        specials: ['Jet Scrander', 'Breast Fire', 'Double Burning Fire (COMB)'],
        weapons: [
          { name: 'Breast Fire', atk: 3200, range: '1-3', cost: '40 EN', will: '110', tags: ['R', 'P'] },
          { name: 'Double Burning Fire', atk: 4400, range: '1-3', cost: '50 EN', will: '125', tags: ['R', 'COMB'] }
        ],
        lore: 'Tanque de armadura sobresaliente en SRW A.',
        sources: ['ogs_perfect_file'], auditNote: 'Tanque de armadura sobresaliente en SRW A.'
      },
      {
        id: 'getter-dragon-srwa', name: 'Getter Dragon', jp: 'ゲッタードラゴン', romaji: 'Getta Doragon', code: 'GR-G1',
        type: 'Super Robot (3 Pilotos)', faction: 'Instituto Saotome', pilotId: 'ryoma-srwa',
        height: '50.0m', weight: '330.0t', status: 'Verified',
        stats: { hp: 5000, en: 205, armor: 1380, mob: 104, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Open Get', 'Shine Spark', 'Final Dynamic Special (COMB)'],
        weapons: [
          { name: 'Getter Beam', atk: 2700, range: '1-4', cost: '25 EN', will: '105', tags: ['R'] },
          { name: 'Shine Spark', atk: 4450, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Imprescindible en ataques combinados Dynamic en GBA.',
        sources: ['ogs_perfect_file'], auditNote: 'Imprescindible en ataques combinados Dynamic en GBA.'
      }
    ],

    pilots: [
      {"id":"axel-srwa","name":"Axel Almer","jp":"アクセル・アルマー","age":25,"rank":"Capitán Shadow-Mirror (Protagonista)","faction":"Shadow-Mirror / Protagonista","mainUnitId":"soulgain-srwa","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":152,"rng":138,"hit":146,"evd":144,"def":142,"man":145,"sp":118,"refNote":"SRW A (GBA, 2001)"},"skills":["Prevail (底力)","Counter (カウンター)","Support Attack (援護攻撃)","Support Defend (援護防御)"],"spirits":[{"name":"Accel","sp":10,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":11},{"name":"Spirit","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":24},{"name":"Soul","sp":55,"lv":35}],"bio":"Protagonista masculino original de Super Robot Wars A. Sufre amnesia tras saltar de dimensión y combate a sus antiguos camaradas de Shadow-Mirror a bordo del Soulgain.","sources":["ogs_perfect_file"]},
      {"id":"lamia-srwa","name":"Lamia Loveless","jp":"ラミア・ラヴレス","age":19,"rank":"Serie W-17 (Protagonista)","faction":"Shadow-Mirror / Protagonista","mainUnitId":"angelg-srwa","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":144,"rng":146,"hit":148,"evd":150,"def":132,"man":149,"sp":120,"refNote":"SRW A (GBA, 2001)"},"skills":["Prevail (底力)","Counter (カウンター)","Support Attack (援護攻撃)","Shield Defense (シールド防御)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":11},{"name":"Guard","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":25},{"name":"Love","sp":60,"lv":35}],"bio":"Protagonista femenina original de Super Robot Wars A y androide de élite W-17. Despierta conciencia propia junto a Londo Bell pilotando el elegante Angelg o Vysaga.","sources":["ogs_perfect_file"]},
      {"id":"vindel-srwa","name":"Vindel Mauser","jp":"ヴィンデル・マウザー","age":32,"rank":"Comandante Supremo Shadow-Mirror","faction":"Shadow-Mirror (Jefe Final)","mainUnitId":"zweizergain-srwa","status":"Verified","terrain":{"air":"S","gnd":"S","wtr":"A","spc":"S"},"stats":{"mel":158,"rng":154,"hit":158,"evd":148,"def":162,"man":153,"sp":140,"refNote":"SRW A (GBA, 2001)"},"skills":["Commander (指揮官 Nv.4)","Prevail (底力 Nv.9)","Counter (カウンター)"],"spirits":[{"name":"Strike","sp":0,"lv":1},{"name":"Guard","sp":0,"lv":1},{"name":"Valor","sp":0,"lv":1}],"bio":"Líder de Shadow-Mirror convencido de que la humanidad solo evoluciona bajo una guerra perpetua. Aguarda en el final de SRW A al mando del colosal Zweizergain.","sources":["ogs_perfect_file"]},
      {"id":"domon-srwa","name":"Domon Kasshu","jp":"ドモン・カッシュ","age":20,"rank":"King of Hearts (G Gundam)","faction":"Shuffle Alliance","mainUnitId":"god-gundam-srwa","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":160,"rng":122,"hit":146,"evd":148,"def":144,"man":147,"sp":118,"refNote":"SRW A (GBA, 2001)"},"skills":["Meikyou Shisui (明鏡止水)","Prevail (底力)","Counter (カウンター)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Guts","sp":20,"lv":6},{"name":"Strike","sp":15,"lv":12},{"name":"Spirit","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":24},{"name":"Soul","sp":55,"lv":34}],"bio":"Eje ofensivo de SRW A al mando del Shining y God Gundam. Si reclutas a Master Asia, desbloquea el devastador Sekiha Kyuukyoku Tenkyouken combinado.","sources":["ogs_perfect_file"]},
      {"id":"master-asia-srwa","name":"Master Asia","jp":"マスター・アジア","age":49,"rank":"El Invencible del Este (Secreto)","faction":"Este Invencible (Secreto)","mainUnitId":"master-gundam-srwa","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"A","spc":"A"},"stats":{"mel":168,"rng":134,"hit":156,"evd":158,"def":152,"man":157,"sp":125,"refNote":"SRW A (GBA, 2001)"},"skills":["Meikyou Shisui (明鏡止水)","Prevail (底力 Nv.8)","Counter (カウンター)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":6},{"name":"Spirit","sp":25,"lv":14},{"name":"Valor","sp":35,"lv":23},{"name":"Awaken","sp":55,"lv":32},{"name":"Soul","sp":55,"lv":37}],"bio":"Uno de los secretos más codiciados de SRW A en GBA: al cumplir los duelos de Domon, el maestro Toho Fuhai sobrevive y se une con Master Gundam.","sources":["ogs_perfect_file"]},
      {"id":"heero-srwa","name":"Heero Yuy","jp":"ヒイロ・ユイ","age":16,"rank":"Piloto Wing Gundam Zero","faction":"Pilotos Gundam","mainUnitId":"wing-zero-srwa","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":142,"rng":154,"hit":152,"evd":148,"def":136,"man":150,"sp":116,"refNote":"SRW A (GBA, 2001)"},"skills":["ZERO System (ゼロシステム)","Prevail (底力)","Support Attack (援護攻撃)","Shield Defense (シールド防御)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":12},{"name":"Valor","sp":35,"lv":23},{"name":"Awaken","sp":55,"lv":32},{"name":"Soul","sp":55,"lv":36}],"bio":"Con el Sistema ZERO activado a 130+ de Moral y el Twin Buster Rifle de Wing Zero, Heero limpia escuadrones enteros y perfora jefes con precisión total.","sources":["ogs_perfect_file"]},
      {"id":"duo-srwa","name":"Duo Maxwell","jp":"デュオ・マックスウェル","age":16,"rank":"Piloto Gundam Deathscythe Hell","faction":"Pilotos Gundam","mainUnitId":"deathscythe-srwa","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":146,"rng":134,"hit":146,"evd":154,"def":124,"man":150,"sp":114,"refNote":"SRW A (GBA, 2001)"},"skills":["Prevail (底力)","Counter (カウンター)","Support Attack (援護攻撃)","Shield Defense (シールド防御)","Sword Cut (切り払い)"],"spirits":[{"name":"Accel","sp":10,"lv":1},{"name":"Focus","sp":15,"lv":5},{"name":"Alert","sp":10,"lv":10},{"name":"Luck","sp":30,"lv":16},{"name":"Valor","sp":35,"lv":24},{"name":"Soul","sp":55,"lv":35}],"bio":"Especialista en infiltración y golpes críticos del equipo Gundam Wing; casi intocable en primera línea gracias a Hyper Jammer y Focus.","sources":["ogs_perfect_file"]},
      {"id":"yurika-srwa","name":"Yurika Misumaru","jp":"ミスマル・ユリカ","age":20,"rank":"Capitana del Nadesico","faction":"Nadesico","mainUnitId":"nadesico-srwa","status":"Verified","terrain":{"air":"A","gnd":"-","wtr":"B","spc":"S"},"stats":{"mel":110,"rng":136,"hit":138,"evd":118,"def":130,"man":128,"sp":130,"refNote":"SRW A (GBA, 2001)"},"skills":["Commander (指揮官 Nv.4)","IFS","Support Defend (援護防御)"],"spirits":[{"name":"Trust","sp":20,"lv":1},{"name":"Cheer","sp":25,"lv":7},{"name":"Strike","sp":15,"lv":13},{"name":"Bless","sp":35,"lv":19},{"name":"Love","sp":60,"lv":32}],"bio":"Brillante y optimista capitana del acorazado Nadesico. Su aura Commander Nv.4 otorga bonos masivos de acierto y evasión a todas las unidades adyacentes.","sources":["ogs_perfect_file"]},
      {"id":"duke-srwa","name":"Duke Fleed","jp":"デューク・フリード","age":20,"rank":"Príncipe del Planeta Fleed","faction":"Planeta Fleed","mainUnitId":"grendizer-srwa","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"A","spc":"S"},"stats":{"mel":146,"rng":140,"hit":142,"evd":134,"def":146,"man":138,"sp":116,"refNote":"SRW A (GBA, 2001)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Support Defend (援護防御)","Sword Cut (切り払い)"],"spirits":[{"name":"Accel","sp":10,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Guard","sp":25,"lv":13},{"name":"Spirit","sp":25,"lv":19},{"name":"Valor","sp":35,"lv":24},{"name":"Love","sp":60,"lv":34}],"bio":"Piloto del poderoso Grendizer capaz de ejecutar ataques combinados devastadores junto a Mazinger Z y Great Mazinger en SRW A.","sources":["ogs_perfect_file"]},
      {"id":"kenichi-srwa","name":"Kenichi Gou","jp":"剛健一","age":18,"rank":"Líder Equipo Voltes V","faction":"Fuerza Voltes","mainUnitId":"voltes-v-srwa","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":146,"rng":130,"hit":138,"evd":122,"def":140,"man":130,"sp":112,"refNote":"SRW A (GBA, 2001)"},"skills":["Commander (指揮官)","Prevail (底力)","Sword Cut (切り払い)","Support Attack (援護攻撃)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Guts","sp":20,"lv":6},{"name":"Strike","sp":15,"lv":12},{"name":"Guard","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":23},{"name":"Spirit","sp":25,"lv":29}],"bio":"Lidera a los cinco hermanos y compañeros del Voltes V, habilitando el ataque combinado Choudenji junto al Combattler V.","sources":["ogs_perfect_file"]},
      {"id":"kazuya-srwa","name":"Kazuya Ryuzaki","jp":"竜崎一矢","age":18,"rank":"Piloto de Daimos","faction":"Daimovic","mainUnitId":"daimos-srwa","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"B"},"stats":{"mel":154,"rng":124,"hit":142,"evd":130,"def":142,"man":136,"sp":116,"refNote":"SRW A (GBA, 2001)"},"skills":["Prevail (底力 Nv.7)","Counter (カウンター)","Sword Cut (切り払い Nv.8)","Support Defend (援護防御)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Strike","sp":15,"lv":6},{"name":"Guard","sp":25,"lv":12},{"name":"Spirit","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":23},{"name":"Love","sp":60,"lv":33}],"bio":"En SRW A, Daimos y Kazuya son famosos por su tasa extrema de Sword Cut y el demoledor Reppuu Seikenzuki Kai desbloqueable.","sources":["ogs_perfect_file"]},
      {"id":"koji-srwa","name":"Koji Kabuto","jp":"兜甲児","age":17,"rank":"Piloto Mazinger Z","faction":"Instituto Fotónico","mainUnitId":"mazinger-z-srwa","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"B"},"stats":{"mel":144,"rng":132,"hit":134,"evd":116,"def":146,"man":125,"sp":110,"refNote":"SRW A (GBA, 2001)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Support Defend (援護防御)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Strike","sp":15,"lv":6},{"name":"Guard","sp":25,"lv":12},{"name":"Spirit","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":23}],"bio":"Pilar del trío Mazinger en SRW A, indispensable para activar los combos Triple Mazinger Blade y Final Dynamic Special.","sources":["ogs_perfect_file"]},
      {"id":"ryoma-srwa","name":"Ryoma Nagare","jp":"流竜馬","age":17,"rank":"Líder Getter Dragon / Shin Getter","faction":"Instituto Saotome","mainUnitId":"getter-dragon-srwa","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":150,"rng":126,"hit":136,"evd":122,"def":138,"man":129,"sp":112,"refNote":"SRW A (GBA, 2001)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Counter (カウンター)"],"spirits":[{"name":"Strike","sp":15,"lv":1},{"name":"Guts","sp":25,"lv":7},{"name":"Spirit","sp":25,"lv":14},{"name":"Valor","sp":35,"lv":21},{"name":"Awaken","sp":55,"lv":34}],"bio":"Encabeza la potencia ofensiva bruta del Equipo Getter a lo largo de la guerra contra Shadow-Mirror.","sources":["ogs_perfect_file"]}
    ],

    arcs: [
      {
        id: 'srwa-earth', name: 'Acto I: Despertar de Axel / Lamia y el Torneo Gundam Fight (Eps. 01–20)',
        scenarios: [
          { id: 'srwa-01', num: 'Ep. 01', name: 'El Infiltrado de Shadow-Mirror', boss: 'Fuerzas de Zeon / Nergal', bm: 'Elige entre Axel Almer o Lamia Loveless y tu máquina inicial (Soulgain, Angelg, Vysaga o Ashsaviour).' },
          { id: 'srwa-09', num: 'Ep. 09', name: 'El Despegue de la Nadesico', boss: 'Drones Jovianos', bm: 'Protege a la Nadesico y une a los pilotos de Aestivalis.' },
          { id: 'srwa-15', num: 'Ep. 15', name: 'Sangre Caliente: God Gundam vs Master Asia', boss: 'Master Gundam', bm: 'Cumple los requisitos de diálogo de Domon para desbloquear la ruta secreta de Master Asia.' },
          { id: 'srwa-20', num: 'Ep. 20', name: 'Alianza de la Trilogía Romántica y Grendizer', boss: 'Imperio Vega / Boazan', bm: 'Reúne a Voltes V, Combattler V, Daimos y Grendizer.' }
        ]
      },
      {
        id: 'srwa-finale', name: 'Acto II: La Verdad de Shadow-Mirror y Zweizergain (Eps. 21–39)',
        scenarios: [
          { id: 'srwa-28', num: 'Ep. 28', name: 'El Sistema ZERO Despierta', boss: 'White Fang / OZ', bm: 'Domina el campo espacial con Wing Gundam Zero y Deathscythe Hell.' },
          { id: 'srwa-34', num: 'Ep. 34', name: 'Salto Dimensional: El Otro Mundo', boss: 'Lemon Browning / Shadow-Mirror', bm: 'Descubre el origen real de Axel y Lamia frente a Shadow-Mirror.' },
          { id: 'srwa-39', num: 'Ep. 39 (Final)', name: 'El Fin del Espejo: Zweizergain', boss: 'Vindel Mauser (Zweizergain)', bm: 'Derrota al Zweizergain y cierra el portal dimensional de Shadow-Mirror.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Rejugabilidad GBA y Remake SRW A Portable (PSP)',
      intro: 'SRW A permite elegir entre 2 protagonistas (Axel / Lamia) y 5 máquinas originales distintas (incluyendo Angelg, Soulgain, Vysaga, Ashsaviour y Lazangriff), cambiando diálogos y estrategias en cada partida.',
      checklist: [
        { id: 'srwa-ng1', label: 'Completar la campaña con Axel Almer (Soulgain)' },
        { id: 'srwa-ng2', label: 'Completar la campaña con Lamia Loveless (Angelg / Vysaga)' },
        { id: 'srwa-ng3', label: 'Reclutar al legendario Master Asia y su Master Gundam' },
        { id: 'srwa-ng4', label: 'Ejecutar el ataque combinado Final Dynamic Special' }
      ],
      notes: 'En 2008 recibió un remake de altísima dificultad en PSP (Super Robot Wars A Portable) con voces, animaciones tipo PS2 y mecánicas reequilibradas.'
    },

    achievements: [
      { id: 'srwa-a1', name: 'Puño de Kirin', desc: 'Derrota a un jefe con Code: Kirin del Soulgain.', pts: 25 },
      { id: 'srwa-a2', name: 'El Invencible del Este', desc: 'Recluta a Master Asia y al Master Gundam como aliado secreto.', pts: 50 },
      { id: 'srwa-a3', name: 'Fénix Fantasma', desc: 'Ejecuta Phantom Phoenix del Angelg.', pts: 25 },
      { id: 'srwa-a4', name: 'Espejo Roto', desc: 'Derrota a Vindel Mauser (Zweizergain) y completa SRW Advance GBA.', pts: 50 }
    ]
  };

  NS.SECRETS_DB.srwa = [
  {
    "id": "srwa-sec-masterasia",
    "name": "Master Asia y Master Gundam",
    "category": "Unidad",
    "route": "Arco G Gundam",
    "triggerStage": "Ruta Tierra / G Gundam (Eps. 15–26)",
    "obtainStage": "Ep. 32",
    "prereqs": "Desplegar a los protagonistas clave en Ruta Tierra / G Gundam (Eps. 15–26).",
    "conditions": "Selecciona la ruta de G Gundam en las bifurcaciones terrestres, haz que Domon derrote a Master Asia en duelo 1-a-1 y mantén altos los puntos de persuasión.",
    "tacticalTips": "Recompensa: Master Asia sobrevive y se une permanentemente con el Master Gundam (una de las unidades más fuertes del juego).",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "master-gundam-srwa",
    "status": "Verified",
    "source": "SRW A (2001)"
  },
  {
    "id": "srwa-sec-fagundam",
    "name": "Full Armor Gundam (FA-78-1)",
    "category": "Unidad",
    "route": "Ruta Universal Century",
    "triggerStage": "Ruta Espacial (Eps. 12–18)",
    "obtainStage": "Ep. 21",
    "prereqs": "Desplegar a los protagonistas clave en Ruta Espacial (Eps. 12–18).",
    "conditions": "Cumple el número de derribos de Amuro en la ruta espacial y protege la nave nodriza sin bajas.",
    "tacticalTips": "Recompensa: Añade el Full Armor Gundam al hangar de Londo Bell.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "wing-zero-srwa",
    "status": "Secondary Source",
    "source": "SRW A (2001)"
  },
  {
    "id": "srwa-sec-gai",
    "name": "Supervivencia de Gai Daigoji (Nadesico)",
    "category": "Unidad",
    "route": "Campaña Principal",
    "triggerStage": "Ep. 09–11 (Nadesico)",
    "obtainStage": "Ep. 12",
    "prereqs": "Desplegar a los protagonistas clave en Ep. 09–11 (Nadesico).",
    "conditions": "Evita que Gai sea derribado en su mapa clave y haz que Akito lo persuada a tiempo.",
    "tacticalTips": "Recompensa: Gai sobrevive a su destino del anime y desbloquea el ataque combinado Double Gekigan Flare.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": null,
    "status": "Verified",
    "source": "SRW A (2001)"
  }
];

  NS.LORE_DB.storyActs.srwa = [
    { act: 'ACTO I — EL AGENTE SIN MEMORIA', title: 'Axel Almer y Lamia Loveless', summary: 'Al iniciar el salto dimensional de Shadow-Mirror, el protagonista elegido pierde la memoria (Axel) o sufre fallos en su protocolo de infiltración (Lamia) y termina luchando junto a Londo Bell, la Nadesico y los pilotos de G Gundam.' },
    { act: 'ACTO II — CHOQUE DE UNIVERSOS', title: 'Gundam Fight, Wing y la Trilogía Romántica', summary: 'Mientras las fuerzas terrestres enfrentan a los Jovianos, OZ, el Imperio Vega y Devil Gundam, el protagonista estrecha lazos humanos que contradicen la doctrina darwinista de Shadow-Mirror.' },
    { act: 'ACTO III — EL OTRO LADO DEL ESPEJO', title: 'Vindel Mauser y el Zweizergain', summary: 'Al revelarse el plan de Vindel Mauser para sumir este mundo en una guerra perpetua, el protagonista rechaza a Shadow-Mirror y enfrenta al colosal Zweizergain —historia cuya contraparte canonizada se continuaría directamente en SRW OG2 GBA.' }
  ];

  var srwaHist = {
    'soulgain-srwa': { debut: 'Super Robot Wars Advance (GBA, 2001)', summary: 'Super Robot de combate marcial creado por Shadow-Mirror. En SRW A debuta como la opción Super Robot del protagonista antes de convertirse en la máquina insignia de Axel en OG2.', sagaLegacy: 'Uno de los mechas originales más icónicos de toda la historia de Banpresto.' },
    'angelg-srwa': { debut: 'Super Robot Wars Advance (GBA, 2001)', summary: 'Unidad ágil de aspecto angelical equipada con Shadow Lancer y Mirage Sign; máquina emblema de Lamia Loveless.', sagaLegacy: 'Protagonista absoluta del arte de portada y canonizada en OG2 GBA y The Inspector.' },
    'vysaga-srwa': { debut: 'Super Robot Wars Advance (GBA, 2001)', summary: 'Mecha estilizado de espada y velocidad ninja con escudo integrado y Bunshin.', sagaLegacy: 'Tan popular que Banpresto lo escondió como la unidad secreta más codiciada de OG2 GBA.' },
    'zweizergain-srwa': { debut: 'Super Robot Wars Advance (GBA, 2001)', summary: 'Fortaleza móvil de combate marcial pilotada por el comandante Vindel Mauser.', sagaLegacy: 'Su diseño y fraseología de "guerra perpetua" definieron el clímax de SRW A y OG2.' },
    'god-gundam-srwa': { debut: 'Super Robot Wars F (Saturn, 1997)', summary: 'El Mobile Fighter definitivo de Domon Kasshu brilla en GBA con animaciones espectaculares y su ataque combinado Shuffle Doumei Ken.', sagaLegacy: 'Pilar del fandom de Super Robot Wars portátil.' },
    'wing-zero-srwa': { debut: 'Super Robot Wars F Final (Saturn, 1998)', summary: 'El Gundam más temido de After Colony llega a GBA con su Sistema ZERO y el Rolling Buster Rifle MAP.', sagaLegacy: 'Presencia constante en las entregas portátiles más vendidas.' },
    'grendizer-srwa': { debut: 'Super Robot Wars 2 (NES, 1991)', summary: 'El príncipe del planeta Fleed completa en SRW A el trío Mazinger con ataques combinados memorables.', sagaLegacy: 'Clásico indiscutible del linaje Go Nagai en SRW.' },
    'voltes-v-srwa': { debut: 'Super Robot Wars Alpha (PS1, 2000)', summary: 'Super Robot de 5 pilotos que brilla en SRW A junto a Combattler V y Daimos.', sagaLegacy: 'Favorito histórico en Asia y Latinoamérica.' }
  };
  Object.keys(srwaHist).forEach(function (k) { NS.UNIT_HISTORY[k] = srwaHist[k]; });

  NS.LORE_DB.keyCharacters.srwa = [
  {
    "name": "Axel Almer",
    "role": "Protagonista",
    "faction": "Shadow-Mirror / Protagonista",
    "pilotId": "axel-srwa",
    "importance": "Protagonista masculino original de Super Robot Wars A. Sufre amnesia tras saltar de dimensión y combate a sus antiguos camaradas de Shadow-Mirror a bordo del Soulgain."
  },
  {
    "name": "Lamia Loveless",
    "role": "Protagonista",
    "faction": "Shadow-Mirror / Protagonista",
    "pilotId": "lamia-srwa",
    "importance": "Protagonista femenina original de Super Robot Wars A y androide de élite W-17. Despierta conciencia propia junto a Londo Bell pilotando el elegante Angelg o Vysaga."
  },
  {
    "name": "Vindel Mauser",
    "role": "Aliado Clave",
    "faction": "Shadow-Mirror (Jefe Final)",
    "pilotId": "vindel-srwa",
    "importance": "Líder de Shadow-Mirror convencido de que la humanidad solo evoluciona bajo una guerra perpetua. Aguarda en el final de SRW A al mando del colosal Zweizergain."
  },
  {
    "name": "Domon Kasshu",
    "role": "Aliado Clave",
    "faction": "Shuffle Alliance",
    "pilotId": "domon-srwa",
    "importance": "Eje ofensivo de SRW A al mando del Shining y God Gundam. Si reclutas a Master Asia, desbloquea el devastador Sekiha Kyuukyoku Tenkyouken combinado."
  }
];
  NS.LORE_DB.factions.srwa = [
  {
    "name": "Londo Bell / Nadesico / Shuffle Alliance",
    "type": "Coalición Aliada",
    "summary": "Fuerza aliada que acoge a Axel Almer o Lamia Loveless tras su salto dimensional."
  },
  {
    "name": "Shadow-Mirror (Vindel Mauser)",
    "type": "Antagonistas",
    "summary": "Facción de otra dimensión que busca someter la Tierra a una guerra perpetua."
  }
];
  NS.LORE_DB.chronology.srwa = [
  {
    "era": "21 Sep 2001",
    "title": "Lanzamiento de SRW A (Game Boy Advance)",
    "desc": "Debut triunfal de Super Robot Wars en GBA y nacimiento de Shadow-Mirror."
  },
  {
    "era": "19 Jun 2008",
    "title": "Remake SRW A Portable (PSP)",
    "desc": "Versión remasterizada con voces y mayor dificultad táctica."
  }
];
})(window);
