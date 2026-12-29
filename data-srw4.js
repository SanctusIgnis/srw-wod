/* =============================================================================
 * SRW WoD — BASE DE DATOS CANÓNICA: 4TH SUPER ROBOT WARS (SNES, 1995)
 * Gran final de la Era Clásica (Guerra DC / Guest). Primer SRW con protagonista
 * original personalizable (Irm / Ring) eligiendo Super Robot (Grungust) o
 * Real Robot (Gespenst / Huckebein). Debut de Dancouga, Daimos, L-Gaim y Zambot 3.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {}, glossary: [], evolution: [] };

  NS.GAMES_DB.srw4 = {
    id: 'srw4',
    shortCode: 'SRW4',
    title: '4th Super Robot Wars',
    platform: 'Super Famicom (SNES)',
    year: 1995,
    accent: 'amber',
    maxUpgradeBars: 8,
    hasSpecialMode: false,
    features: {
      wGauge: false,
      parts: true,
      pp: false,
      bm: false,
      combos: false,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: 'CLÍMAX DE LA SAGA CLÁSICA · DEBUT DE GRUNGUST, GESPENST Y HUCKEBEIN — 1995',
    heroDesc: 'La obra maestra que cerró la saga clásica en Super Famicom. Por primera vez el jugador crea un protagonista original (Irmgard Kazahara o Ring Mao) y elige ruta Super Robot (Grungust) o Real Robot (Gespenst y Huckebein), sentando las bases directas de Original Generation mientras debutan titanes como Dancouga, Daimos, L-Gaim y Zambot 3.',
    featuredUnitIds: ['grungust-srw4', 'huckebein-srw4', 'dancouga-srw4', 'daimos-srw4'],

    units: [
      {
        id: 'grungust-srw4', name: 'Grungust', jp: 'グルンガスト', romaji: 'Gurungasuto', code: 'SRG-01',
        type: 'Super Robot Original (Transformable)', faction: 'Londo Bell / Protagonista Super', pilotId: 'irm-srw4',
        height: '50.0m', weight: '295.0t', status: 'Verified',
        stats: { hp: 5200, en: 220, armor: 1450, mob: 98, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW 4 (1995)', 'Transformación Wing Gust / Gust Lander', 'Keito Raikoken'],
        weapons: [
          { name: 'Boost Knuckle', atk: 1700, range: '1-4', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Final Beam', atk: 2450, range: '1-5', cost: '40 EN', will: '110', tags: ['R'] },
          { name: 'Keito Raikoken', atk: 3800, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Nacimiento histórico de la línea Grungust en 4th SRW (1995).',
        sources: ['ogs_perfect_file'], auditNote: 'Nacimiento histórico de la línea Grungust en 4th SRW (1995).'
      },
      {
        id: 'gespenst-srw4', name: 'Gespenst', jp: 'ゲシュペンスト', romaji: 'Geshupensuto', code: 'PTX-001',
        type: 'Personal Trooper Original', faction: 'Londo Bell / Protagonista', pilotId: 'ring-srw4',
        height: '21.2m', weight: '67.2t', status: 'Verified',
        stats: { hp: 3300, en: 165, armor: 880, mob: 124, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'B', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Debut Histórico en SRW (1995)', 'Jet Magnum', 'Neutron Beam'],
        weapons: [
          { name: 'Plasma Cutter', atk: 1450, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Jet Magnum', atk: 1850, range: '1', cost: '15 EN', will: '105', tags: ['M', 'P'] },
          { name: 'Neutron Beam', atk: 2400, range: '1-5', cost: '40 EN', will: '115', tags: ['R'] }
        ],
        lore: 'Unidad inicial del protagonista original de 4th SRW antes de pasar a Grungust o Huckebein.',
        sources: ['ogs_perfect_file'], auditNote: 'Unidad inicial del protagonista original de 4th SRW antes de pasar a Grungust o Huckebein.'
      },
      {
        id: 'huckebein-srw4', name: 'Huckebein', jp: 'ヒュッケバイン', romaji: 'Hyukkebain', code: 'PTX-008',
        type: 'Personal Trooper (Black Hole Engine)', faction: 'Londo Bell / Protagonista Real', pilotId: 'ring-srw4',
        height: '19.8m', weight: '54.2t', status: 'Verified',
        stats: { hp: 3700, en: 205, armor: 940, mob: 144, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Debut Histórico SRW 4 (1995)', 'Black Hole Cannon', 'Micro Missile'],
        weapons: [
          { name: 'Roche Saber', atk: 1550, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Leap Slasher', atk: 2150, range: '1-4', cost: '20 EN', will: '105', tags: ['R', 'P'] },
          { name: 'Black Hole Cannon', atk: 3550, range: '2-7', cost: '60 EN', will: '125', tags: ['R', 'B'] }
        ],
        lore: 'Unidad definitiva de la Ruta Real Robot en 4th SRW; origen del legendario Vanishing Trooper.',
        sources: ['ogs_perfect_file'], auditNote: 'Unidad definitiva de la Ruta Real Robot en 4th SRW; origen del legendario Vanishing Trooper.'
      },
      {
        id: 'dancouga-srw4', name: 'Dancouga', jp: 'ダンクーガ', romaji: 'Dankuga', code: 'JSD-01',
        type: 'Super Robot Combinado (4 Pilotos)', faction: 'Jūsenki-tai (Cyber Beast Force)', pilotId: 'shinobu-srw4',
        height: '34.6m', weight: '113.0t', status: 'Verified',
        stats: { hp: 5400, en: 215, armor: 1380, mob: 94, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW 4 (1995)', '4 Pilotos (4 Bancos de Spirits)', 'Dankuuken'],
        weapons: [
          { name: 'Daigan', atk: 1850, range: '1-5', cost: '10 Bal', will: '-', tags: ['R'] },
          { name: 'Dankuuken', atk: 3250, range: '1', cost: '40 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Dankuuhou', atk: 3450, range: '1-6', cost: '60 EN', will: '130', tags: ['R'] }
        ],
        lore: '¡Yatte yaru ze! Debut icónico de Dancouga con 4 pilotos simultáneos.',
        sources: ['ogs_perfect_file'], auditNote: '¡Yatte yaru ze! Debut icónico de Dancouga con 4 pilotos simultáneos.'
      },
      {
        id: 'daimos-srw4', name: 'Daimos', jp: 'ダイモス', romaji: 'Daimosu', code: 'TR-DAIMOS',
        type: 'Super Robot Artes Marciales', faction: 'Laboratorio Daimovic', pilotId: 'kazuya-srw4',
        height: '45.0m', weight: '150.0t', status: 'Verified',
        stats: { hp: 4800, en: 205, armor: 1340, mob: 112, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW 4 (1995)', 'Hissatsu Reppuu Seikenzuki', 'Kiriharai (Parry)'],
        weapons: [
          { name: 'Double Blizzard', atk: 1850, range: '1-3', cost: '20 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Fire Blizzard', atk: 2450, range: '1-4', cost: '35 EN', will: '110', tags: ['R'] },
          { name: 'Reppuu Seikenzuki', atk: 3750, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Completó la Trilogía Romántica de Nagahama junto a Combattler V.',
        sources: ['ogs_perfect_file'], auditNote: 'Completó la Trilogía Romántica de Nagahama junto a Combattler V.'
      },
      {
        id: 'lgaim-mk2-srw4', name: 'L-Gaim Mk-II', jp: 'エルガイムMk-II', romaji: 'Erugaimu Maku Tsu', code: 'HM-LG2',
        type: 'Heavy Metal (Transformable)', faction: 'Rebeldes de Pentagona', pilotId: 'daba-srw4',
        height: '24.6m', weight: '32.8t', status: 'Verified',
        stats: { hp: 3600, en: 195, armor: 920, mob: 138, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Debut Histórico SRW 4 (1995)', 'Beam Coat', 'Buster Launcher (MAP)'],
        weapons: [
          { name: 'Power Launcher', atk: 1650, range: '1-5', cost: '10 EN', will: '-', tags: ['R'] },
          { name: 'Buster Launcher', atk: 2950, range: '2-8', cost: '55 EN', will: '115', tags: ['R'] },
          { name: 'Buster Launcher (MAP)', atk: 2400, range: '1-9', cost: '70 EN', will: '120', tags: ['MAP'] }
        ],
        lore: 'Debut de Heavy Metal L-Gaim con el devastador Buster Launcher de largo alcance.',
        sources: ['ogs_perfect_file'], auditNote: 'Debut de Heavy Metal L-Gaim con el devastador Buster Launcher de largo alcance.'
      },
      {
        id: 'zambot-3-srw4', name: 'Zambot 3', jp: 'ザンボット3', romaji: 'Zanbotto Suri', code: 'ZB-03',
        type: 'Super Robot (3 Pilotos)', faction: 'Familia Jin', pilotId: 'kappei-srw4',
        height: '60.0m', weight: '700.0t', status: 'Verified',
        stats: { hp: 5100, en: 200, armor: 1320, mob: 92, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW 4 (1995)', '3 Pilotos', 'Ion Cannon (MAP)', 'Moon Attack'],
        weapons: [
          { name: 'Zambot Cutter', atk: 1650, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Zambot Moon Attack', atk: 3350, range: '1-4', cost: '50 EN', will: '125', tags: ['R'] },
          { name: 'Ion Cannon', atk: 2550, range: '1-7', cost: '65 EN', will: '120', tags: ['MAP'] }
        ],
        lore: 'Debut de Invincible Super Man Zambot 3 en SRW 4.',
        sources: ['ogs_perfect_file'], auditNote: 'Debut de Invincible Super Man Zambot 3 en SRW 4.'
      },
      {
        id: 'billbine-srw4', name: 'Billbine', jp: 'ビルバイン', romaji: 'Birubain', code: 'AB-BILLBINE',
        type: 'Aura Battler', faction: 'Londo Bell / Byston Well', pilotId: 'shou-srw4',
        height: '8.8m', weight: '8.9t', status: 'Verified',
        stats: { hp: 3200, en: 175, armor: 760, mob: 150, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'B' },
        specials: ['Aura Barrier', 'Bunshin', 'Camuflaje Nocturno Secreto'],
        weapons: [
          { name: 'Aura Sword', atk: 1700, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Hyper Aura Giri', atk: 3400, range: '1', cost: '45 EN', will: '120', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Una de las unidades más rotas de SRW 4 por su evasión natural.',
        sources: ['ogs_perfect_file'], auditNote: 'Una de las unidades más rotas de SRW 4 por su evasión natural.'
      },
      {
        id: 'cybuster-srw4', name: 'Cybuster', jp: 'サイバスター', romaji: 'Saibasuta', code: 'AGX-05',
        type: 'Masou Kishin', faction: 'La Gias / Londo Bell', pilotId: 'masaki-srw4',
        height: '28.4m', weight: '38.4t', status: 'Verified',
        stats: { hp: 3900, en: 205, armor: 900, mob: 138, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Cybird', 'Cyflash (MAP)', 'Cosmo Nova'],
        weapons: [
          { name: 'Cyflash', atk: 1850, range: '1-5', cost: '50 EN', will: '110', tags: ['MAP', 'P'] },
          { name: 'Akashic Buster', atk: 2600, range: '1-4', cost: '45 EN', will: '115', tags: ['R', 'P'] },
          { name: 'Cosmo Nova', atk: 3800, range: '1-3', cost: '1 Bal', will: '130', tags: ['R', 'P'] }
        ],
        lore: 'Rey de la limpieza de mapas en 4th SRW.',
        sources: ['ogs_perfect_file'], auditNote: 'Rey de la limpieza de mapas en 4th SRW.'
      },
      {
        id: 'daitarn-3-srw4', name: 'Daitarn 3', jp: 'ダイターン3', romaji: 'Daitan Suri', code: 'DT-03',
        type: 'Super Robot Colosal', faction: 'Haran Foundation', pilotId: 'banjo-srw4',
        height: '120.0m', weight: '800.0t', status: 'Verified',
        stats: { hp: 6200, en: 225, armor: 1520, mob: 90, move: 6, wSpace: 0, size: 'LL' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Sun Attack', 'Transformación', 'Escala LL 120m'],
        weapons: [
          { name: 'Daitarn Javelin', atk: 1950, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Sun Attack', atk: 3850, range: '1-4', cost: '60 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'El golpe individual más alto entre los Super Robots clásicos.',
        sources: ['ogs_perfect_file'], auditNote: 'El golpe individual más alto entre los Super Robots clásicos.'
      },
      {
        id: 'combattler-v-srw4', name: 'Combattler V', jp: 'コン・バトラーV', romaji: 'Kon Batora Bui', code: 'CV-01',
        type: 'Super Robot Combinado (5 Pilotos)', faction: 'Equipo Battle', pilotId: 'hyouma-srw4',
        height: '57.0m', weight: '550.0t', status: 'Verified',
        stats: { hp: 5000, en: 220, armor: 1320, mob: 96, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['5 Pilotos (5 Bancos de Spirits)', 'Choudenji Spin'],
        weapons: [
          { name: 'Choudenji Yo-Yo', atk: 1750, range: '1-3', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Choudenji Spin', atk: 3400, range: '1', cost: '50 EN', will: '125', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Imprescindible contra jefes Guest por sus 5 barras de SP.',
        sources: ['ogs_perfect_file'], auditNote: 'Imprescindible contra jefes Guest por sus 5 barras de SP.'
      },
      {
        id: 'nu-srw4', name: 'Nu Gundam', jp: 'νガンダム', romaji: 'Nyu Gandamu', code: 'RX-93',
        type: 'Real Robot Newtype', faction: 'Londo Bell', pilotId: 'amuro-srw4',
        height: '23.0m', weight: '63.0t', status: 'Verified',
        stats: { hp: 3600, en: 180, armor: 880, mob: 138, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Fin Funnel', 'As de Londo Bell'],
        weapons: [
          { name: 'Beam Rifle', atk: 1800, range: '1-5', cost: '12 Bal', will: '-', tags: ['R'] },
          { name: 'Fin Funnel', atk: 2850, range: '2-8', cost: '12 Bal', will: '110', tags: ['R'] }
        ],
        lore: 'Líder de los Real Robots de la Federación.',
        sources: ['ogs_perfect_file'], auditNote: 'Líder de los Real Robots de la Federación.'
      },
      {
        id: 'zz-srw4', name: 'ZZ Gundam', jp: 'ΖΖガンダム', romaji: 'Daburu Zeta', code: 'MSZ-010',
        type: 'Real Robot Pesado (MAP)', faction: 'Londo Bell', pilotId: 'judau-srw4',
        height: '22.1m', weight: '68.4t', status: 'Verified',
        stats: { hp: 4100, en: 200, armor: 1080, mob: 112, move: 6, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['High Mega Cannon (MAP)', 'Mejora Secreta Full Armor ZZ'],
        weapons: [
          { name: 'Double Beam Rifle', atk: 1950, range: '1-5', cost: '20 EN', will: '-', tags: ['R'] },
          { name: 'High Mega Cannon', atk: 2700, range: '1-7', cost: '70 EN', will: '120', tags: ['MAP'] }
        ],
        lore: 'Uno de los mejores cañones MAP de toda la era Super Famicom.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los mejores cañones MAP de toda la era Super Famicom.'
      },
      {
        id: 'mazinger-z-srw4', name: 'Mazinger Z', jp: 'マジンガーZ', romaji: 'Majinga Zetto', code: 'MZ-01',
        type: 'Super Robot', faction: 'Instituto Fotónico', pilotId: 'koji-srw4',
        height: '18.0m', weight: '20.0t', status: 'Verified',
        stats: { hp: 4300, en: 190, armor: 1280, mob: 90, move: 6, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'B' },
        specials: ['Jet Scrander', 'Breast Fire'],
        weapons: [
          { name: 'Rocket Punch', atk: 1500, range: '1-4', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Breast Fire', atk: 2600, range: '1-3', cost: '45 EN', will: '110', tags: ['R', 'P'] }
        ],
        lore: 'Pilar de los Super Robots clásicos hasta el cierre de la Guerra DC.',
        sources: ['ogs_perfect_file'], auditNote: 'Pilar de los Super Robots clásicos hasta el cierre de la Guerra DC.'
      },
      {
        id: 'getter-dragon-srw4', name: 'Getter Dragon', jp: 'ゲッタードラゴン', romaji: 'Getta Doragon', code: 'GR-G1',
        type: 'Super Robot (3 Pilotos)', faction: 'Instituto Saotome', pilotId: 'ryoma-srw4',
        height: '50.0m', weight: '330.0t', status: 'Verified',
        stats: { hp: 4500, en: 205, armor: 1180, mob: 106, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Open Get', 'Shine Spark', 'Mejora a Shin Getter en tramos finales'],
        weapons: [
          { name: 'Getter Beam', atk: 2300, range: '1-4', cost: '30 EN', will: '105', tags: ['R'] },
          { name: 'Shine Spark', atk: 3650, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P'] }
        ],
        lore: 'Destructor de jefes con Valor + Shine Spark.',
        sources: ['ogs_perfect_file'], auditNote: 'Destructor de jefes con Valor + Shine Spark.'
      }
    ],

    pilots: [
      {"id":"irm-srw4","name":"Irmgard Kazahara","jp":"イルムガルト・カザハラ","age":20,"rank":"Protagonista Super Robot","faction":"Protagonista Original (Super)","mainUnitId":"grungust-srw4","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":142,"rng":132,"hit":136,"evd":124,"def":138,"man":130,"sp":118,"refNote":"4th SRW (SNES, 1995)"},"skills":["Prevail (底力)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Guts","sp":25,"lv":1},{"name":"Strike","sp":15,"lv":5},{"name":"Guard","sp":25,"lv":11},{"name":"Valor","sp":35,"lv":19},{"name":"Love","sp":60,"lv":30},{"name":"Miracle","sp":70,"lv":39}],"bio":"Protagonista original masculino por defecto de 4th SRW. En la ruta Super Robot recibe el colosal Grungust y su espada Keito Raikoken.","sources":["ogs_perfect_file"]},
      {"id":"ring-srw4","name":"Ring Mao","jp":"リン・マオ","age":19,"rank":"Protagonista Real Robot","faction":"Protagonista Original (Real)","mainUnitId":"huckebein-srw4","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":130,"rng":144,"hit":144,"evd":146,"def":120,"man":145,"sp":116,"refNote":"4th SRW (SNES, 1995)"},"skills":["Shield Defense (シールド防御)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":4},{"name":"Luck","sp":35,"lv":11},{"name":"Valor","sp":35,"lv":20},{"name":"Awaken","sp":55,"lv":31},{"name":"Miracle","sp":70,"lv":40}],"bio":"Protagonista original femenina de 4th SRW (fundadora futura de Mao Industries en OG). En la ruta Real Robot estrena el legendario Huckebein con Black Hole Cannon.","sources":["ogs_perfect_file"]},
      {"id":"shinobu-srw4","name":"Shinobu Fujiwara","jp":"藤原忍","age":17,"rank":"Líder Cyber Beast Force","faction":"Jūsenki-tai","mainUnitId":"dancouga-srw4","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":144,"rng":128,"hit":132,"evd":118,"def":134,"man":125,"sp":112,"refNote":"4th SRW (SNES, 1995)"},"skills":["Prevail (底力)","Sword Cut (切り払い)"],"spirits":[{"name":"Spirit","sp":25,"lv":1},{"name":"Guts","sp":25,"lv":6},{"name":"Strike","sp":15,"lv":12},{"name":"Valor","sp":35,"lv":18},{"name":"Super Guts","sp":45,"lv":29}],"bio":"Ardiente comandante del Dancouga en su debut histórico en Super Robot Wars, compartiendo cabina con Sara, Masato y Ryo.","sources":["ogs_perfect_file"]},
      {"id":"kazuya-srw4","name":"Kazuya Ryuzaki","jp":"竜崎一矢","age":18,"rank":"Piloto de Daimos","faction":"Daimovic","mainUnitId":"daimos-srw4","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"B"},"stats":{"mel":150,"rng":120,"hit":138,"evd":126,"def":136,"man":132,"sp":114,"refNote":"4th SRW (SNES, 1995)"},"skills":["Prevail (底力)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Strike","sp":15,"lv":6},{"name":"Guard","sp":25,"lv":12},{"name":"Spirit","sp":25,"lv":17},{"name":"Valor","sp":35,"lv":22},{"name":"Love","sp":60,"lv":33}],"bio":"Maestro de karate que sincroniza cada movimiento corporal con el Super Robot Daimos para ejecutar el letal Reppuu Seikenzuki.","sources":["ogs_perfect_file"]},
      {"id":"daba-srw4","name":"Daba Myroad","jp":"ダバ・マイロード","age":17,"rank":"Príncipe de Yaman / Rebelión","faction":"Pentagona","mainUnitId":"lgaim-mk2-srw4","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":132,"rng":142,"hit":142,"evd":140,"def":120,"man":141,"sp":110,"refNote":"4th SRW (SNES, 1995)"},"skills":["Shield Defense (シールド防御)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":6},{"name":"Strike","sp":15,"lv":12},{"name":"Luck","sp":35,"lv":18},{"name":"Valor","sp":35,"lv":24},{"name":"Love","sp":60,"lv":35}],"bio":"Líder de la resistencia contra Poseidal en el sistema Pentagona, pilotando el L-Gaim Mk-II y su devastador Buster Launcher.","sources":["ogs_perfect_file"]},
      {"id":"kappei-srw4","name":"Kappei Jin","jp":"神勝平","age":12,"rank":"Líder Familia Jin","faction":"Familia Jin","mainUnitId":"zambot-3-srw4","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":136,"rng":126,"hit":128,"evd":118,"def":128,"man":123,"sp":108,"refNote":"4th SRW (SNES, 1995)"},"skills":["Prevail (底力)","Sword Cut (切り払い)"],"spirits":[{"name":"Guts","sp":25,"lv":1},{"name":"Accel","sp":10,"lv":7},{"name":"Luck","sp":35,"lv":13},{"name":"Spirit","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":23}],"bio":"Joven e intrépido piloto principal del Zambot 3 acompañado por Uchuta y Keiko para desatar el Moon Attack.","sources":["ogs_perfect_file"]},
      {"id":"shou-srw4","name":"Shou Zama","jp":"ショウ・ザマ","age":18,"rank":"Guerrero Santo de Byston Well","faction":"Byston Well","mainUnitId":"billbine-srw4","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":148,"rng":124,"hit":144,"evd":154,"def":118,"man":149,"sp":112,"refNote":"4th SRW (SNES, 1995)"},"skills":["Holy Warrior (聖戦士)","Sword Cut (切り払い)","Shield Defense (シールド防御)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Accel","sp":10,"lv":9},{"name":"Spirit","sp":25,"lv":15},{"name":"Valor","sp":35,"lv":22},{"name":"Awaken","sp":55,"lv":33}],"bio":"Con Holy Warrior Nv.9 y el Billbine (o Sirbine secreto), Shou es uno de los mayores ases mata-jefes de todo 4th SRW.","sources":["ogs_perfect_file"]},
      {"id":"masaki-srw4","name":"Masaki Andoh","jp":"マサキ・アンドー","age":17,"rank":"Señor Elemental del Viento","faction":"La Gias","mainUnitId":"cybuster-srw4","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":138,"rng":130,"hit":136,"evd":144,"def":120,"man":140,"sp":110,"refNote":"4th SRW (SNES, 1995)"},"skills":["Prevail (底力)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":10,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Accel","sp":10,"lv":10},{"name":"Luck","sp":35,"lv":16},{"name":"Valor","sp":35,"lv":23},{"name":"Spirit","sp":25,"lv":29}],"bio":"Regresa junto a Londo Bell con el Cybuster para hacer frente a la amenaza extraterrestre de los Guests.","sources":["ogs_perfect_file"]},
      {"id":"banjo-srw4","name":"Banjo Haran","jp":"破嵐万丈","age":18,"rank":"Comandante Daitarn 3","faction":"Haran Foundation","mainUnitId":"daitarn-3-srw4","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":144,"rng":136,"hit":138,"evd":122,"def":142,"man":130,"sp":118,"refNote":"4th SRW (SNES, 1995)"},"skills":["Prevail (底力)","Shield Defense (シールド防御)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Guard","sp":25,"lv":12},{"name":"Luck","sp":30,"lv":17},{"name":"Valor","sp":35,"lv":23},{"name":"Love","sp":65,"lv":35}],"bio":"Carismático millonario y piloto del colosal Daitarn 3, pieza clave contra los blindajes pesados de los comandantes Guest.","sources":["ogs_perfect_file"]},
      {"id":"hyouma-srw4","name":"Hyouma Aoi","jp":"葵豹馬","age":17,"rank":"Líder Equipo Combattler","faction":"Equipo Battle","mainUnitId":"combattler-v-srw4","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":138,"rng":124,"hit":132,"evd":114,"def":134,"man":123,"sp":108,"refNote":"4th SRW (SNES, 1995)"},"skills":["Prevail (底力)","Sword Cut (切り払い)"],"spirits":[{"name":"Guts","sp":25,"lv":1},{"name":"Strike","sp":15,"lv":8},{"name":"Spirit","sp":25,"lv":14},{"name":"Valor","sp":35,"lv":20},{"name":"Super Guts","sp":45,"lv":30}],"bio":"Encabeza a los cinco pilotos del Combattler V, garantizando acceso simultáneo a Valor, Luck, Guard, Trust y Accel.","sources":["ogs_perfect_file"]},
      {"id":"amuro-srw4","name":"Amuro Ray","jp":"アムロ・レイ","age":29,"rank":"Capitán Londo Bell","faction":"Londo Bell","mainUnitId":"nu-srw4","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":138,"rng":150,"hit":152,"evd":150,"def":126,"man":151,"sp":118,"refNote":"4th SRW (SNES, 1995)"},"skills":["Newtype (ニュータイプ)","Shield Defense (シールド防御)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":4},{"name":"Strike","sp":15,"lv":10},{"name":"Spirit","sp":25,"lv":17},{"name":"Valor","sp":35,"lv":23},{"name":"Awaken","sp":55,"lv":33}],"bio":"Veterano líder de Mobile Suits de Londo Bell al mando del Nu Gundam HWS en el cierre de la era Super Famicom.","sources":["ogs_perfect_file"]},
      {"id":"judau-srw4","name":"Judau Ashta","jp":"ジュドー・アーシタ","age":14,"rank":"As Newtype (ZZ Gundam)","faction":"Londo Bell","mainUnitId":"zz-srw4","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":134,"rng":142,"hit":140,"evd":138,"def":124,"man":139,"sp":112,"refNote":"4th SRW (SNES, 1995)"},"skills":["Newtype (ニュータイプ)","Shield Defense (シールド防御)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Guts","sp":25,"lv":1},{"name":"Luck","sp":30,"lv":7},{"name":"Focus","sp":15,"lv":12},{"name":"Strike","sp":15,"lv":17},{"name":"Valor","sp":35,"lv":22},{"name":"Spirit","sp":25,"lv":28}],"bio":"Con Luck + High Mega Cannon MAP del ZZ Gundam, Judau es el motor económico indiscutible de Londo Bell en 4th SRW.","sources":["ogs_perfect_file"]},
      {"id":"koji-srw4","name":"Koji Kabuto","jp":"兜甲児","age":17,"rank":"Piloto Mazinger Z","faction":"Instituto Fotónico","mainUnitId":"mazinger-z-srw4","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"B"},"stats":{"mel":140,"rng":128,"hit":130,"evd":112,"def":140,"man":121,"sp":106,"refNote":"4th SRW (SNES, 1995)"},"skills":["Prevail (底力)","2x Action (2回行動)"],"spirits":[{"name":"Guts","sp":25,"lv":1},{"name":"Strike","sp":15,"lv":6},{"name":"Guard","sp":25,"lv":11},{"name":"Spirit","sp":25,"lv":16},{"name":"Valor","sp":35,"lv":20}],"bio":"Piloto titular de Mazinger Z que recibe el Jet Scrander mejorado y nuevas armas fotónicas en 4th SRW.","sources":["ogs_perfect_file"]},
      {"id":"ryoma-srw4","name":"Ryoma Nagare","jp":"流竜馬","age":17,"rank":"Líder Shin Getter Robo","faction":"Instituto Saotome","mainUnitId":"getter-dragon-srw4","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":146,"rng":124,"hit":132,"evd":118,"def":134,"man":125,"sp":108,"refNote":"4th SRW (SNES, 1995)"},"skills":["Prevail (底力)","2x Action (2回行動)"],"spirits":[{"name":"Strike","sp":15,"lv":1},{"name":"Spirit","sp":25,"lv":7},{"name":"Guts","sp":25,"lv":12},{"name":"Valor","sp":35,"lv":19},{"name":"Awaken","sp":60,"lv":34}],"bio":"Estrena por primera vez en la franquicia al colosal Shin Getter-1 y su ataque Stoner Sunshine.","sources":["ogs_perfect_file"]}
    ],

    arcs: [
      {
        id: 'srw4-earth', name: 'Acto I: Guerra de los Remanentes DC y Guest (Mapas 01–22)',
        scenarios: [
          { id: 'srw4-01', num: 'Mapa 01', name: 'El Inicio del Protagonista Original', boss: 'Fuerzas DC', bm: 'Despliega tu Gespenst personalizado y únete a Londo Bell.' },
          { id: 'srw4-08', num: 'Mapa 08', name: '¡Yatte Yaru Ze! Dancouga y Daimos', boss: 'Generales Baam / Muge', bm: 'Incorpora a Dancouga y Daimos al frente terrestre.' },
          { id: 'srw4-16', num: 'Mapa 16', name: 'Despertar del Grungust / Huckebein', boss: 'Trío Guest (Rofi / Zeb / Seti)', bm: 'Recibe la máquina original definitiva según tu ruta (Super o Real).' },
          { id: 'srw4-22', num: 'Mapa 22', name: 'La Rebelión de Poseidal (L-Gaim)', boss: 'Fuerzas de Poseidal', bm: 'Asegura el L-Gaim Mk-II y prepara el salto al espacio.' }
        ]
      },
      {
        id: 'srw4-space', name: 'Acto II: Asalto Espacial y Cierre de la Saga Clásica (Mapas 23–45)',
        scenarios: [
          { id: 'srw4-30', num: 'Mapa 30', name: 'La Decisión de Marte', boss: 'Comandantes Guest', bm: 'Supera la bifurcación crítica de los mapas espaciales (ruta A vs B).' },
          { id: 'srw4-38', num: 'Mapa 38', name: 'Contraataque de Char y Neo Zeon', boss: 'Haman Karn / Quess', bm: 'Enfrenta a Neo Zeon y reclama los secretos de Mobile Suits.' },
          { id: 'srw4-44', num: 'Mapa Final', name: 'El Juicio de los Guest / Neo Granzon', boss: 'Mekibos / Shu Shirakawa (Ruta Secreta)', bm: 'Cierra la era clásica de Super Robot Wars derrotando al imperio alienígena Guest.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Rutas Super/Real y Versión 4th SRW S (PS1)',
      intro: '4th SRW ofrece dos campañas marcadamente distintas según el perfil del protagonista original (Super Robot con Grungust vs Real Robot con Huckebein), además de múltiples bifurcaciones que cambian los secretos obtenibles.',
      checklist: [
        { id: 'srw4-ng1', label: 'Completar la campaña en Ruta Super Robot (Grungust)' },
        { id: 'srw4-ng2', label: 'Completar la campaña en Ruta Real Robot (Huckebein)' },
        { id: 'srw4-ng3', label: 'Conseguir al Full Armor ZZ Gundam y el Billbine nocturno' },
        { id: 'srw4-ng4', label: 'Desbloquear el duelo final contra Shu Shirakawa / Neo Granzon' }
      ],
      notes: 'Fue portado a PlayStation 1 como 4th Super Robot Wars S (1996) con actuación de voz por primera vez en la saga y música arreglada en CD.'
    },

    achievements: [
      { id: 'srw4-a1', name: 'Espada de la Calamidad', desc: 'Obtén el Grungust en la Ruta Super Robot.', pts: 25 },
      { id: 'srw4-a2', name: 'Vanishing Trooper', desc: 'Obtén el Huckebein en la Ruta Real Robot.', pts: 25 },
      { id: 'srw4-a3', name: 'Furia Bestial', desc: 'Derrota a un jefe Guest con Dankuuken de Dancouga.', pts: 25 },
      { id: 'srw4-a4', name: 'Fin de la Era Clásica', desc: 'Completa 4th Super Robot Wars derrotando al Imperio Guest.', pts: 50 }
    ]
  };

  NS.SECRETS_DB.srw4 = [
  {
    "id": "srw4-sec-fazz",
    "name": "Full Armor ZZ Gundam",
    "category": "Unidad",
    "route": "Ruta Real Robot",
    "triggerStage": "Ruta Espacial (Tramo Medio)",
    "obtainStage": "Capítulo Espacial Avanzado",
    "prereqs": "Desplegar a los protagonistas clave en Ruta Espacial (Tramo Medio).",
    "conditions": "Sigue la ruta de refuerzo de Neo Zeon manteniendo a Judau con alto nivel y sin perder el ZZ Gundam.",
    "tacticalTips": "Recompensa: Equipa el blindaje Full Armor al ZZ Gundam multiplicando su HP, armadura y potencia del High Mega Cannon.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "zz-srw4",
    "status": "Verified",
    "source": "SRW4 (1995)"
  },
  {
    "id": "srw4-sec-sazabi",
    "name": "Sazabi / Qubeley (Secretos de Ruta)",
    "category": "Unidad",
    "route": "Ruta Espacial DC",
    "triggerStage": "Escenarios de Londo Bell",
    "obtainStage": "Tramo Final",
    "prereqs": "Desplegar a los protagonistas clave en Escenarios de Londo Bell.",
    "conditions": "Elige las respuestas de diálogo correctas en la bifurcación de los remanentes de Neo Zeon y convence a los pilotos rivales.",
    "tacticalTips": "Recompensa: Permite capturar y pilotar unidades icónicas de Neo Zeon en la recta final.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "nu-srw4",
    "status": "Secondary Source",
    "source": "SRW4 (1995)"
  },
  {
    "id": "srw4-sec-shu",
    "name": "Batalla Final Secreta contra Shu (Neo Granzon)",
    "category": "Escenario",
    "route": "Campaña Principal",
    "triggerStage": "Toda la Campaña",
    "obtainStage": "Escenario Final Oculto",
    "prereqs": "Desplegar a los protagonistas clave en Toda la Campaña.",
    "conditions": "Completa la campaña por debajo del límite estricto de turnos totales y selecciona aceptar el desafío de Shu Shirakawa.",
    "tacticalTips": "Recompensa: Desbloquea el enfrentamiento definitivo contra el Neo Granzon cerrando el arco clásico.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": null,
    "status": "Verified",
    "source": "SRW4 (1995)"
  }
];

  NS.LORE_DB.storyActs.srw4 = [
    { act: 'ACTO I — EL NACIMIENTO DE LOS ORIGINALES', title: 'Londo Bell y el Nuevo Recluta', summary: 'Tras los hechos de 3rd SRW y EX, los remanentes de los Divine Crusaders se alían con los alienígenas Guest. Un joven piloto original (Irm o Ring) se une a Londo Bell a bordo del Gespenst.' },
    { act: 'ACTO II — SUPER VS REAL', title: 'Grungust y Huckebein', summary: 'Mientras nuevas amenazas surgen en la Tierra (Baam, Muge, Poseidal), el protagonista recibe su máquina definitiva —el Super Robot Grungust o el Real Robot Huckebein— y combate junto a Dancouga, Daimos y L-Gaim.' },
    { act: 'ACTO III — EL JUICIO FINAL', title: 'Fin de la Era Clásica', summary: 'La coalición terrestre asalta la fortaleza espacial de los Guest y pone punto final a la gran continuidad iniciada en 1991 con 2nd SRW.' }
  ];

  var srw4Hist = {
    'grungust-srw4': { debut: '4th Super Robot Wars (SNES, 1995)', summary: 'El primer Super Robot original diseñado específicamente para el jugador de SRW, capaz de transformarse en nave (Wing Gust) y tanque (Gust Lander).', sagaLegacy: 'Dio origen a toda la dinastía Grungust (Type-0, Type-2, Type-3) en SRW OG1 y OG2.' },
    'gespenst-srw4': { debut: '4th Super Robot Wars (SNES, 1995)', summary: 'Originalmente nacido en Hero Senki (1992), en 4th SRW debuta oficialmente como el primer Personal Trooper de Super Robot Wars.', sagaLegacy: 'El molde ancestral del que derivan el Alteisen, Weissritter y toda la línea PTX.' },
    'huckebein-srw4': { debut: '4th Super Robot Wars (SNES, 1995)', summary: 'Real Robot experimental equipado con un Motor de Agujero Negro; rápido, letal y origen del apodo "Vanishing Trooper".', sagaLegacy: 'Pilar fundamental del universo Original Generation y la línea Huckebein Mk-II/Mk-III.' },
    'dancouga-srw4': { debut: '4th Super Robot Wars (SNES, 1995)', summary: 'La bestia mecánica combinada de Shinobu Fujiwara entra en la saga con 4 pilotos y la fuerza bruta del Dankuuken.', sagaLegacy: 'Uno de los debuts más celebrados de la era SNES.' },
    'daimos-srw4': { debut: '4th Super Robot Wars (SNES, 1995)', summary: 'Super Robot de artes marciales pilotado por Kazuya Ryuzaki; capaz de desviar proyectiles y destrozar jefes con su Reppuu Seikenzuki.', sagaLegacy: 'Favorito eterno junto a Combattler V y Voltes V.' },
    'lgaim-mk2-srw4': { debut: '4th Super Robot Wars (SNES, 1995)', summary: 'El Heavy Metal definitivo de Daba Myroad, armado con el icónico Buster Launcher de alcance extremo.', sagaLegacy: 'Representó a Mamoru Nagano en los grandes crossovers clásicos y en SRW 30.' },
    'zambot-3-srw4': { debut: '4th Super Robot Wars (SNES, 1995)', summary: 'Coloso de 60 metros pilotado por tres jóvenes de la familia Jin, famoso por su enorme potencia ofensiva y trágica historia.', sagaLegacy: 'Referente clásico de los Super Robots de Yoshiyuki Tomino en SRW.' }
  };
  Object.keys(srw4Hist).forEach(function (k) { NS.UNIT_HISTORY[k] = srw4Hist[k]; });

  NS.LORE_DB.keyCharacters.srw4 = [
  {
    "name": "Irmgard Kazahara",
    "role": "Protagonista",
    "faction": "Protagonista Original (Super)",
    "pilotId": "irm-srw4",
    "importance": "Protagonista original masculino por defecto de 4th SRW. En la ruta Super Robot recibe el colosal Grungust y su espada Keito Raikoken."
  },
  {
    "name": "Ring Mao",
    "role": "Protagonista",
    "faction": "Protagonista Original (Real)",
    "pilotId": "ring-srw4",
    "importance": "Protagonista original femenina de 4th SRW (fundadora futura de Mao Industries en OG). En la ruta Real Robot estrena el legendario Huckebein con Black Hole Cannon."
  },
  {
    "name": "Shinobu Fujiwara",
    "role": "Aliado Clave",
    "faction": "Jūsenki-tai",
    "pilotId": "shinobu-srw4",
    "importance": "Ardiente comandante del Dancouga en su debut histórico en Super Robot Wars, compartiendo cabina con Sara, Masato y Ryo."
  },
  {
    "name": "Kazuya Ryuzaki",
    "role": "Aliado Clave",
    "faction": "Daimovic",
    "pilotId": "kazuya-srw4",
    "importance": "Maestro de karate que sincroniza cada movimiento corporal con el Super Robot Daimos para ejecutar el letal Reppuu Seikenzuki."
  }
];
  NS.LORE_DB.factions.srw4 = [
  {
    "name": "Londo Bell",
    "type": "Coalición Aliada",
    "summary": "Fuerza élite de la Tierra liderada por Bright Noa junto a los protagonistas originales de Grungust y Huckebein."
  },
  {
    "name": "Divine Crusaders / Poseidal / Guests",
    "type": "Antagonistas",
    "summary": "Alianza de remanentes terrestres y los invasores extraterrestres Guest en el cierre de la Guerra DC."
  }
];
  NS.LORE_DB.chronology.srw4 = [
  {
    "era": "17 Mar 1995",
    "title": "Lanzamiento de 4th SRW en Super Famicom",
    "desc": "Debut de protagonistas personalizables, Huckebein y Grungust."
  },
  {
    "era": "26 Ene 1996",
    "title": "4th SRW Scramble (PlayStation)",
    "desc": "Versión ampliada con actuaciones de voz y escenas 3D."
  }
];
})(window);
