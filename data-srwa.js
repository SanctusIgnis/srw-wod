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
        sources: ['ogs_perfect_file'], auditNote: 'Imprescindible en ataques combinados Dynamic en GBA.'
      }
    ],

    pilots: [
      { id: 'axel-srwa', name: 'Axel Almer', jp: 'アクセル・アルマー', faction: 'Shadow-Mirror / Protagonista', mainUnitId: 'soulgain-srwa', status: 'Verified', stats: { melee: 152, ranged: 138, def: 142, evade: 144, hit: 146, sp: 118 }, spirits: ['Accel', 'Alert', 'Strike', 'Valor', 'Spirit', 'Zeal'], skills: ['Debut Histórico SRW A', 'Prevail', 'Counter'], sources: ['ogs_perfect_file'] },
      { id: 'lamia-srwa', name: 'Lamia Loveless', jp: 'ラミア・ラヴレス', faction: 'Shadow-Mirror / Protagonista', mainUnitId: 'angelg-srwa', status: 'Verified', stats: { melee: 144, ranged: 146, def: 132, evade: 150, hit: 148, sp: 120 }, spirits: ['Focus', 'Alert', 'Strike', 'Valor', 'Guard', 'Love'], skills: ['Debut Histórico SRW A', 'W-17', 'Prevail'], sources: ['ogs_perfect_file'] },
      { id: 'vindel-srwa', name: 'Vindel Mauser', jp: 'ヴィンデル・マウザー', faction: 'Shadow-Mirror (Jefe Final)', mainUnitId: 'zweizergain-srwa', status: 'Verified', stats: { melee: 158, ranged: 154, def: 162, evade: 148, hit: 158, sp: 140 }, spirits: ['Strike', 'Guard', 'Valor'], skills: ['Comandante Shadow-Mirror', 'Prevail Nv.9'], sources: ['ogs_perfect_file'] },
      { id: 'domon-srwa', name: 'Domon Kasshu', jp: 'ドモン・カッシュ', faction: 'Shuffle Alliance', mainUnitId: 'god-gundam-srwa', status: 'Verified', stats: { melee: 160, ranged: 122, def: 144, evade: 148, hit: 146, sp: 118 }, spirits: ['Focus', 'Valor', 'Guts', 'Strike', 'Spirit', 'Love'], skills: ['Meikyou Shisui (Hyper Mode)', 'Counter'], sources: ['ogs_perfect_file'] },
      { id: 'master-asia-srwa', name: 'Master Asia', jp: 'マスター・アジア', faction: 'Este Invencible (Secreto)', mainUnitId: 'master-gundam-srwa', status: 'Verified', stats: { melee: 168, ranged: 134, def: 152, evade: 158, hit: 156, sp: 125 }, spirits: ['Focus', 'Alert', 'Valor', 'Spirit', 'Zeal'], skills: ['Meikyou Shisui', 'El Invencible del Este'], sources: ['ogs_perfect_file'] },
      { id: 'heero-srwa', name: 'Heero Yuy', jp: 'ヒイロ・ユイ', faction: 'Pilotos Gundam', mainUnitId: 'wing-zero-srwa', status: 'Verified', stats: { melee: 142, ranged: 154, def: 136, evade: 148, hit: 152, sp: 116 }, spirits: ['Focus', 'Alert', 'Strike', 'Valor', 'Zeal'], skills: ['Sistema ZERO', 'Prevail'], sources: ['ogs_perfect_file'] },
      { id: 'duo-srwa', name: 'Duo Maxwell', jp: 'デュオ・マックスウェル', faction: 'Pilotos Gundam', mainUnitId: 'deathscythe-srwa', status: 'Verified', stats: { melee: 146, ranged: 134, def: 124, evade: 154, hit: 146, sp: 114 }, spirits: ['Accel', 'Focus', 'Luck', 'Valor', 'Alert'], skills: ['Dios de la Muerte', 'Críticos'], sources: ['ogs_perfect_file'] },
      { id: 'yurika-srwa', name: 'Yurika Misumaru', jp: 'ミスマル・ユリカ', faction: 'Nadesico', mainUnitId: 'nadesico-srwa', status: 'Verified', stats: { melee: 110, ranged: 136, def: 130, evade: 118, hit: 138, sp: 130 }, spirits: ['Trust', 'Bless', 'Cheer', 'Strike', 'Love'], skills: ['Capitana Nadesico', 'Mando'], sources: ['ogs_perfect_file'] },
      { id: 'duke-srwa', name: 'Duke Fleed', jp: 'デューク・フリード', faction: 'Planeta Fleed', mainUnitId: 'grendizer-srwa', status: 'Verified', stats: { melee: 146, ranged: 140, def: 146, evade: 134, hit: 142, sp: 116 }, spirits: ['Accel', 'Guard', 'Valor', 'Strike', 'Spirit'], skills: ['Príncipe de Fleed', 'Prevail'], sources: ['ogs_perfect_file'] },
      { id: 'kenichi-srwa', name: 'Kenichi Gou', jp: '剛健一', faction: 'Fuerza Voltes', mainUnitId: 'voltes-v-srwa', status: 'Verified', stats: { melee: 146, ranged: 130, def: 140, evade: 122, hit: 138, sp: 112 }, spirits: ['Valor', 'Guts', 'Strike', 'Guard', 'Spirit'], skills: ['Equipo 5 Pilotos'], sources: ['ogs_perfect_file'] },
      { id: 'kazuya-srwa', name: 'Kazuya Ryuzaki', jp: '竜崎一矢', faction: 'Daimovic', mainUnitId: 'daimos-srwa', status: 'Verified', stats: { melee: 154, ranged: 124, def: 142, evade: 130, hit: 142, sp: 116 }, spirits: ['Valor', 'Guts', 'Strike', 'Guard', 'Spirit'], skills: ['Kiriharai', 'Prevail'], sources: ['ogs_perfect_file'] },
      { id: 'koji-srwa', name: 'Koji Kabuto', jp: '兜甲児', faction: 'Instituto Fotónico', mainUnitId: 'mazinger-z-srwa', status: 'Verified', stats: { melee: 144, ranged: 132, def: 146, evade: 116, hit: 134, sp: 110 }, spirits: ['Guts', 'Guard', 'Valor', 'Strike'], skills: ['Espíritu Super Robot'], sources: ['ogs_perfect_file'] },
      { id: 'ryoma-srwa', name: 'Ryoma Nagare', jp: '流竜馬', faction: 'Instituto Saotome', mainUnitId: 'getter-dragon-srwa', status: 'Verified', stats: { melee: 150, ranged: 126, def: 138, evade: 122, hit: 136, sp: 112 }, spirits: ['Valor', 'Guts', 'Strike', 'Spirit'], skills: ['Equipo 3 Pilotos'], sources: ['ogs_perfect_file'] }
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
      id: 'srwa-sec-masterasia', name: 'Master Asia y Master Gundam', category: 'Unidad',
      triggerStage: 'Ruta Tierra / G Gundam (Eps. 15–26)', obtainStage: 'Ep. 32',
      req: 'Selecciona la ruta de G Gundam en las bifurcaciones terrestres, haz que Domon derrote a Master Asia en duelo 1-a-1 y mantén altos los puntos de persuasión.',
      reward: 'Master Asia sobrevive y se une permanentemente con el Master Gundam (una de las unidades más fuertes del juego).', status: 'Verified'
    },
    {
      id: 'srwa-sec-fagundam', name: 'Full Armor Gundam (FA-78-1)', category: 'Unidad',
      triggerStage: 'Ruta Espacial (Eps. 12–18)', obtainStage: 'Ep. 21',
      req: 'Cumple el número de derribos de Amuro en la ruta espacial y protege la nave nodriza sin bajas.',
      reward: 'Añade el Full Armor Gundam al hangar de Londo Bell.', status: 'Secondary Source'
    },
    {
      id: 'srwa-sec-gai', name: 'Supervivencia de Gai Daigoji (Nadesico)', category: 'Unidad',
      triggerStage: 'Ep. 09–11 (Nadesico)', obtainStage: 'Ep. 12',
      req: 'Evita que Gai sea derribado en su mapa clave y haz que Akito lo persuada a tiempo.',
      reward: 'Gai sobrevive a su destino del anime y desbloquea el ataque combinado Double Gekigan Flare.', status: 'Verified'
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
})(window);
