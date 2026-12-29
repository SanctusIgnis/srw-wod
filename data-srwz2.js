/* ==========================================================================
   SRW WoD — Base de Datos: 2nd Super Robot Wars Z (PSP, 2011–2012)
   Duología Hakai-hen & Saisei-hen: Brasta, Gurren Lagann, Code Geass R2,
   Gundam 00, Macross Frontier, VOTOMS, Shin Mazinger Z y Getter Armageddon.
   ========================================================================== */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {} };
  NS.COMBAT_DB = NS.COMBAT_DB || { combinedAttacks: {} };
  NS.EXPECTED_COVERAGE = NS.EXPECTED_COVERAGE || {};

  NS.GAMES_DB.srwz2 = {
    id: 'srwz2',
    title: '2nd Super Robot Wars Z (Hakai-hen & Saisei-hen)',
    shortCode: 'SRW Z2',
    jpTitle: '第2次スーパーロボット大戦Z 破界篇 / 再世篇',
    platform: 'PlayStation Portable (PSP)',
    year: 2011,
    era: 'Era Dorada PSP · Duología Saga Z',
    accent: 'amber',
    raGameId: 0,
    features: {
      wGauge: false,
      parts: true,
      pp: true,
      bm: true,
      combos: true,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: 'DUOLOGÍA ÉPICA DE PSP · GURREN LAGANN, CODE GEASS R2, GUNDAM 00 Y MACROSS F — 2011–2012',
    heroDesc: 'La ambiciosa secuela en dos partes de SRW Z en PSP (Hakai-hen 2011 y Saisei-hen 2012, más de 110 mapas combinados). Reunió por primera vez al Dream Team del anime moderno: Tengen Toppa Gurren Lagann, Code Geass R2, Gundam 00, Macross Frontier, VOTOMS y Shin Mazinger Z junto a Crowe Broust y su Li-Brasta.',
    featuredUnitIds: ['brasta-z2', 'gurren-lagann-z2', 'shinkiro-z2', 'oo-raiser-z2'],

    units: [
      {
        id: 'brasta-z2', name: 'Li-Brasta (Brasta)', jp: 'リ・ブラスタ', romaji: 'Ri Burasuta', code: 'AX-55E',
        type: 'Real Robot Esfera (Protagonista)', faction: 'ZEXIS / Crowe Broust', pilotId: 'crowe-z2',
        height: '18.6m', weight: '53.2t', status: 'Verified',
        stats: { hp: 5800, en: 235, armor: 1520, mob: 152, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Mundial (SRW Z2, 2011)', 'Esfera: La Cabra Oscilante', 'VX System / SPIGOT'],
        weapons: [
          { name: 'AX-55 Eagle (Rifle)', atk: 3500, range: '1-6', cost: '10 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Clutch Sniper', atk: 4700, range: '2-8', cost: '30 EN', will: '115', tags: ['R', 'B'] },
          { name: 'SPIGOT-VX (Over-Raiser)', atk: 6400, range: '1-6', cost: '75 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Evolución definitiva del Brasta pilotada por el endeudado pero brillante mercenario Crowe Broust, portador de la Esfera de "La Cabra Oscilante".',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los protagonistas originales más carismáticos y divertidos de toda la franquicia.'
      },
      {
        id: 'gurren-lagann-z2', name: 'Gurren Lagann (Tengen Toppa)', jp: 'グレンラガン', romaji: 'Guren Ragan', code: 'SPIRAL-01',
        type: 'Super Robot Poder Espiral', faction: 'Brigada Dai-Gurren / ZEXIS', pilotId: 'simon-z2',
        height: '15.0m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 9200, en: 280, armor: 2150, mob: 122, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico en SRW (2011)', 'Poder Espiral (HP/EN Regen + Daño)', 'Giga Drill Break'],
        weapons: [
          { name: 'Gurren Boomerang', atk: 3600, range: '1-5', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Full Drillize', atk: 5100, range: '1-3', cost: '40 EN', will: '120', tags: ['M', 'P'] },
          { name: 'Giga Drill Break', atk: 7200, range: '1-3', cost: '85 EN', will: '140', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El legendario taladro que perfora los cielos debuta en SRW Z2 con animaciones deslumbrantes y un Giga Drill Break que crece con la Moral de Simon.',
        sources: ['ogs_perfect_file'], auditNote: 'Su debut en Z2 Hakai-hen y evolución en Saisei-hen son historia pura de PSP.'
      },
      {
        id: 'shinkiro-z2', name: 'Shinkiro', jp: '蜃気楼', romaji: 'Shinkirou', code: 'IFX-V301',
        type: 'Knightmare Frame Táctico', faction: 'Orden de los Caballeros Negros', pilotId: 'lelouch-z2',
        height: '4.67m', weight: '8.06t', status: 'Verified',
        stats: { hp: 4600, en: 230, armor: 1380, mob: 150, move: 7, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico Code Geass (2011)', 'Absolute Defense Territory', 'Tactical Command (Buff Global)', 'Zero Beam (MAP)'],
        weapons: [
          { name: 'Hadron Shot', atk: 3300, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Diffusion Structure Phase Cannon', atk: 5300, range: '1-6', cost: '55 EN', will: '125', tags: ['MAP', 'B'] }
        ],
        lore: 'El Knightmare personal de Zero (Lelouch vi Britannia). Su comando exclusivo Tactical Command potencia a todo el ejército aliado mientras su barrera absoluta lo protege.',
        sources: ['ogs_perfect_file'], auditNote: 'El mejor comandante táctico de soporte de toda la era PSP.'
      },
      {
        id: 'guren-z2', name: 'Guren S.E.I.T.E.N. Eight Elements', jp: '紅蓮聖天八極式', romaji: 'Guren Seiten', code: 'TYPE-02/F1Z',
        type: 'Knightmare Frame Asalto', faction: 'Caballeros Negros / ZEXIS', pilotId: 'kallen-z2',
        height: '4.51m', weight: '7.51t', status: 'Verified',
        stats: { hp: 5100, en: 220, armor: 1450, mob: 168, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Energy Wing (Vuelo)', 'Tamaño S (Evasión Suprema)', 'Radiant Wave Surger'],
        weapons: [
          { name: 'MVS Fork Knife', atk: 3600, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Radiant Wave Surger (Wide)', atk: 5200, range: '1-4', cost: '40 EN', will: '120', tags: ['R', 'P', 'B'] },
          { name: 'Radiant Wave Surger (Full Output)', atk: 6300, range: '1', cost: '65 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Pilotado por Kallen Kouzuki, el Guren S.E.I.T.E.N. domina el combate cercano con evasión descomunal y daño que perfora cualquier barrera.',
        sources: ['ogs_perfect_file'], auditNote: 'Una de las unidades más rotas de Z2 Saisei-hen.'
      },
      {
        id: 'lancelot-z2', name: 'Lancelot Albion', jp: 'ランスロット・アルビオン', romaji: 'Ransurotto Arubion', code: 'Z-01Z',
        type: 'Knightmare Frame Novena Gen.', faction: 'Britannia / ZEXIS', pilotId: 'suzaku-z2',
        height: '5.15m', weight: '9.12t', status: 'Verified',
        stats: { hp: 5200, en: 225, armor: 1480, mob: 170, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Energy Wing', 'Blaze Luminous', 'Geass: ¡VIVE!'],
        weapons: [
          { name: 'Super VARIS', atk: 3900, range: '1-6', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'MVS Full Assault', atk: 6100, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El caballero blanco de Suzaku Kururugi, equipado con Energy Wings y una velocidad de reacción sobrehumana impulsada por el Geass de supervivencia.',
        sources: ['ogs_perfect_file'], auditNote: 'Rival directo del Guren S.E.I.T.E.N. y aliado supremo en Saisei-hen.'
      },
      {
        id: 'oo-raiser-z2', name: '00 Raiser', jp: 'ダブルオーライザー', romaji: 'Daburu Oo Raizaa', code: 'GN-0000+GNR-010',
        type: 'Mobile Suit Twin Drive', faction: 'Celestial Being / ZEXIS', pilotId: 'setsuna-z2',
        height: '18.3m', weight: '75.1t', status: 'Verified',
        stats: { hp: 5800, en: 265, armor: 1620, mob: 164, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico Gundam 00 (2011)', 'Twin Drive (EN Regen)', 'Trans-Am Burst / Raiser Sword'],
        weapons: [
          { name: 'GN Sword III', atk: 4100, range: '1-4', cost: '15 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Trans-Am Raiser', atk: 6300, range: '1-3', cost: '70 EN', will: '135', tags: ['M', 'P', 'B'] },
          { name: 'Raiser Sword (MAP)', atk: 5800, range: '1-8', cost: '75 EN', will: '135', tags: ['MAP', 'B'] }
        ],
        lore: 'Estreno histórico de Mobile Suit Gundam 00 en SRW. Setsuna F. Seiei despierta el modo Innovator y corta naves enteras con la gigantesca Raiser Sword.',
        sources: ['ogs_perfect_file'], auditNote: 'Trans-Am + Innovator lo convierten en uno de los ases supremos de PSP.'
      },
      {
        id: 'vf25f-z2', name: 'VF-25F Messiah (Armored)', jp: 'VF-25F メサイア', romaji: 'Mesaia', code: 'VF-25F',
        type: 'Variable Fighter (SMS)', faction: 'S.M.S. Skull Platoon', pilotId: 'alto-z2',
        height: '14.5m', weight: '8.45t', status: 'Verified',
        stats: { hp: 4800, en: 210, armor: 1320, mob: 162, move: 9, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Macross Frontier (2011)', 'Pinpoint Barrier', 'Super / Tornado / Armored Pack'],
        weapons: [
          { name: 'Gunpod / Micro Missiles', atk: 3400, range: '1-6', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'ISC Maneuver Assault', atk: 5300, range: '1-4', cost: '45 EN', will: '125', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Alto Saotome lidera al escuadrón S.M.S. mientras las canciones de Sheryl Nome y Ranka Lee inspiran a toda la flota ZEXIS.',
        sources: ['ogs_perfect_file'], auditNote: 'Gran movilidad espacial y excelente sinergia con los conciertos de Macross F.'
      },
      {
        id: 'scopedog-z2', name: 'ATM-09-ST Scopedog', jp: 'スコープドッグ', romaji: 'Sukoopudoggu', code: 'ATM-09-ST',
        type: 'Armored Trooper (Tamaño SS)', faction: 'Astragius / ZEXIS', pilotId: 'chirico-z2',
        height: '3.8m', weight: '6.38t', status: 'Verified',
        stats: { hp: 3600, en: 160, armor: 1120, mob: 172, move: 7, wSpace: 0, size: 'S' },
        terrain: { air: 'C', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico VOTOMS (2011)', 'Tamaño S Extremo', 'Arm Punch / Heavy Machinegun'],
        weapons: [
          { name: 'Heavy Machinegun', atk: 3100, range: '1-4', cost: '15 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Arm Punch', atk: 3800, range: '1', cost: '0', will: '-', tags: ['M', 'P', 'B'] },
          { name: 'Assault Combat (Full Burst)', atk: 5100, range: '1-3', cost: '30 EN', will: '120', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Un mecha de producción en masa de apenas 3.8 metros que en manos del legendario Chirico Cuvie (con su habilidad Abnormal Survivor) humilla a dioses y super robots.',
        sources: ['ogs_perfect_file'], auditNote: 'El fenómeno táctico más famoso de SRW Z2: cuando baja del 10% HP, Chirico es invencible.'
      },
      {
        id: 'shin-mazinger-z2', name: 'Mazinger Z (Shin Mazinger)', jp: 'マジンガーZ (真マジンガー)', romaji: 'Shin Majingaa Zetto', code: 'SHIN-MZ',
        type: 'Super Robot Divino (God Scrander)', faction: 'Instituto Fotónico / ZEXIS', pilotId: 'koji-z2',
        height: '18.0m', weight: '20.0t', status: 'Verified',
        stats: { hp: 8900, en: 255, armor: 2400, mob: 102, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Debut Shin Mazinger (2011)', 'Mazinger Power (x1.25 Daño)', 'Big Bang Punch'],
        weapons: [
          { name: 'Rocket Punch (100x)', atk: 3700, range: '1-4', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Photon Power Beam', atk: 4800, range: '1-6', cost: '35 EN', will: '115', tags: ['R'] },
          { name: 'Big Bang Punch', atk: 6800, range: '1', cost: '75 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Versión dirigida por Yasuhiro Imagawa que debuta en Z2 con el colosal puño dorado Big Bang Punch capaz de pulverizar a Mycenae.',
        sources: ['ogs_perfect_file'], auditNote: 'Su pasiva Mazinger Power al 130 de Moral lo hace una bestia ofensiva.'
      },
      {
        id: 'shin-getter-z2', name: 'Shin Getter-1 (Armageddon)', jp: '真ゲッター1', romaji: 'Shin Gettaa Wan', code: 'SG-ARM',
        type: 'Super Robot Rayos Getter', faction: 'Laboratorio Saotome / ZEXIS', pilotId: 'ryoma-z2',
        height: '55.0m', weight: '220.0t', status: 'Verified',
        stats: { hp: 8600, en: 260, armor: 2050, mob: 112, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Transformación (1/2/3)', '3 Pilotos', 'Stoner Sunshine'],
        weapons: [
          { name: 'Getter Tomahawk', atk: 3900, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Getter Beam', atk: 4800, range: '1-5', cost: '35 EN', will: '115', tags: ['R'] },
          { name: 'Stoner Sunshine', atk: 6700, range: '1-4', cost: '70 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Ryoma, Hayato y Benkei (en su versión más salvaje de Armageddon) regresan en PSP como destructores absolutos de jefes.',
        sources: ['ogs_perfect_file'], auditNote: 'Imprescindible en Z2 Saisei-hen contra los Invasores y Uther.'
      },
      {
        id: 'dancouga-nova-z2', name: 'Dancouga Nova (Max God)', jp: 'ダンクーガノヴァ マックスゴッド', romaji: 'Dankuuga Nova', code: 'DN-MAX',
        type: 'Super Robot Combinado (5 Pilotos)', faction: 'Team D / ZEXIS', pilotId: 'aoi-z2',
        height: '42.0m', weight: '165.0t', status: 'Verified',
        stats: { hp: 8200, en: 245, armor: 1920, mob: 114, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico en SRW (2011)', 'Modo Max God', '5 Pilotos en Cabina', 'Dankouken'],
        weapons: [
          { name: 'Boost Nova Knuckle', atk: 3600, range: '1-4', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Dankouken', atk: 5400, range: '1', cost: '45 EN', will: '125', tags: ['M', 'P', 'B'] },
          { name: 'Final Dankou Hou (Max God)', atk: 6500, range: '1-5', cost: '70 EN', will: '135', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Sucesor espiritual del Dancouga clásico dirigido por Masami Obari, debutando en SRW Z2 junto al Dancouga original.',
        sources: ['ogs_perfect_file'], auditNote: 'Comparte ataque combinado con el Dancouga clásico de Shinobu.'
      },
      {
        id: 'dai-guard-z2', name: 'Dai-Guard', jp: 'ダイ・ガード', romaji: 'Dai Gaado', code: 'DG-01',
        type: 'Super Robot Corporativo (3 Pilotos)', faction: 'Seguridad 21st Century / ZEXIS', pilotId: 'akagi-z2',
        height: '25.0m', weight: '158.0t', status: 'Verified',
        stats: { hp: 8400, en: 215, armor: 2100, mob: 92, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'C', gnd: 'S', wtr: 'B', spc: 'B' },
        specials: ['Debut Histórico en SRW (2011)', '3 Pilotos Salariados', 'Knot Buster / Knot Punisher'],
        weapons: [
          { name: 'Drill Arm', atk: 3600, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Knot Buster', atk: 4900, range: '1', cost: '35 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Great Knot Punisher', atk: 6000, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El Super Robot de oficina operado por empleados asalariados de 21st Century Security. Su humor y corazón obrero conquistan a todo ZEXIS.',
        sources: ['ogs_perfect_file'], auditNote: 'Sus 3 pilotos aportan soporte económico (Cheer/Bless) y golpes demoledores.'
      },
      {
        id: 'wing-zero-z2', name: 'Wing Gundam Zero (TV)', jp: 'ウイングガンダムゼロ', romaji: 'Uingu Zero', code: 'XXXG-00W0',
        type: 'Mobile Suit ZERO System', faction: 'Gundam Pilots / ZEXIS', pilotId: 'heero-z2',
        height: '16.7m', weight: '8.0t', status: 'Verified',
        stats: { hp: 5100, en: 210, armor: 1450, mob: 152, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['ZERO System', 'Twin Buster Rifle (MAP)'],
        weapons: [
          { name: 'Twin Buster Rifle', atk: 4400, range: '2-7', cost: '30 EN', will: '110', tags: ['R', 'B'] },
          { name: 'Twin Buster Rifle (MAP)', atk: 4900, range: '1-7', cost: '60 EN', will: '125', tags: ['MAP', 'B'] }
        ],
        lore: 'Heero Yuy regresa con la versión TV de Wing Zero y forma una de las alianzas tácticas más comentadas junto a Setsuna (Gundam 00) y Lelouch.',
        sources: ['ogs_perfect_file'], auditNote: 'Referente absoluto en limpieza de mapas en PSP.'
      },
      {
        id: 'turn-a-z2', name: 'Turn A Gundam', jp: '∀ガンダム', romaji: 'Taan Ee Gandamu', code: 'WD-M01',
        type: 'Mobile Suit Nanomáquinas', faction: 'ZEUTH / ZEXIS', pilotId: 'loran-z2',
        height: '20.0m', weight: '28.6t', status: 'Verified',
        stats: { hp: 5900, en: 235, armor: 1650, mob: 148, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Nano Skin', 'I-Field', 'Moonlight Butterfly (MAP)'],
        weapons: [
          { name: 'Beam Rifle', atk: 3400, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Moonlight Butterfly', atk: 6400, range: '1-7', cost: '80 EN', will: '140', tags: ['MAP', 'B'] }
        ],
        lore: 'Regresa desde SRW Z junto a los veteranos de ZEUTH en Saisei-hen para sellar el destino de los dos mundos.',
        sources: ['ogs_perfect_file'], auditNote: 'Veterano estrella del cruce ZEUTH + ZEXIS.'
      }
    ],

    pilots: [
      { id: 'crowe-z2', name: 'Crowe Broust', jp: 'クロウ・ブルースト', age: 21, rank: 'Protagonista (Firebug / ZEXIS)', faction: 'ZEXIS', mainUnitId: 'brasta-z2', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 162, rng: 186, hit: 206, evd: 206, def: 146, man: 174, sp: 138, refNote: 'SRW Z2 (PSP, 2011)' }, skills: ['Prevail (底力 Nv.7)', 'Gunfight (ガンファイト)', 'Hit & Away', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Luck', sp: 30, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Exsoldado agobiado por una deuda de un millón de créditos que pilota el Brasta y porta la Esfera de La Cabra Oscilante.' },
      { id: 'simon-z2', name: 'Simon', jp: 'シモン', age: 21, rank: 'Líder Brigada Dai-Gurren', faction: 'Brigada Dai-Gurren', mainUnitId: 'gurren-lagann-z2', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 194, rng: 152, hit: 188, evd: 178, def: 176, man: 172, sp: 142, refNote: 'SRW Z2 (PSP, 2011)' }, skills: ['Spiral Power (螺旋力)', 'Prevail (底力 Nv.9)', 'In-Fight (インファイト)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Accel', sp: 10, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'De excavador subterráneo a héroe cósmico; su Poder Espiral escala estadísticas, regeneración y daño sin límites en Z2.' },
      { id: 'lelouch-z2', name: 'Zero (Lelouch vi Britannia)', jp: 'ゼロ (ルルーシュ)', age: 18, rank: 'Comandante Caballeros Negros', faction: 'Caballeros Negros', mainUnitId: 'shinkiro-z2', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 138, rng: 178, hit: 204, evd: 196, def: 142, man: 192, sp: 150, refNote: 'SRW Z2 (PSP, 2011)' }, skills: ['Commander (指揮官 Nv.4)', 'Tactical Command (戦術指揮)', 'Hit & Away', 'SP Regenerate'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Disrupt', sp: 40, lv: 19 }, { name: 'Enable', sp: 65, lv: 32 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Estratega supremo de Code Geass cuya habilidad Tactical Command y su comando Disrupt/Enable redefinen el campo de batalla.' },
      { id: 'kallen-z2', name: 'Kallen Kouzuki', jp: '紅月カレン', age: 18, rank: 'As Caballeros Negros (Guren)', faction: 'Caballeros Negros', mainUnitId: 'guren-z2', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 190, rng: 156, hit: 202, evd: 212, def: 148, man: 172, sp: 134, refNote: 'SRW Z2 (PSP, 2011)' }, skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Counter (カウンター)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 36 }], bio: 'Piloto más letal de la Orden de los Caballeros Negros al mando del Guren S.E.I.T.E.N.' },
      { id: 'suzaku-z2', name: 'Suzaku Kururugi', jp: '枢木スザク', age: 18, rank: 'Knight of Seven (Lancelot)', faction: 'Britannia / ZEXIS', mainUnitId: 'lancelot-z2', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 188, rng: 174, hit: 208, evd: 216, def: 154, man: 176, sp: 136, refNote: 'SRW Z2 (PSP, 2011)' }, skills: ['Geass: Live! (ギアスの呪縛)', 'Prevail (底力 Nv.9)', 'Counter (カウンター)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Guts', sp: 20, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Su habilidad exclusiva Geass: Live! dispara su evasión y críticos cuando cae bajo el 30% de HP.' },
      { id: 'setsuna-z2', name: 'Setsuna F. Seiei', jp: '刹那・F・セイエイ', age: 21, rank: 'Gundam Meister (Innovator)', faction: 'Celestial Being', mainUnitId: 'oo-raiser-z2', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 186, rng: 176, hit: 206, evd: 210, def: 156, man: 174, sp: 138, refNote: 'SRW Z2 (PSP, 2011)' }, skills: ['Innovator (イノベイター)', 'Prevail (底力 Nv.8)', 'Sword Cut (切り払い)', 'Shield Defense (シールド防御)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 11 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Primer humano en despertar como Innovator puro, liderando a Celestial Being a los mandos del 00 Raiser.' },
      { id: 'alto-z2', name: 'Alto Saotome', jp: '早乙女アルト', age: 17, rank: 'Piloto S.M.S. Skull-4', faction: 'S.M.S. (Macross Frontier)', mainUnitId: 'vf25f-z2', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 164, rng: 178, hit: 202, evd: 208, def: 142, man: 168, sp: 132, refNote: 'SRW Z2 (PSP, 2011)' }, skills: ['Prevail (底力)', 'Shoot Down (撃ち落とし)', 'Support Attack (援護攻撃)', 'Hit & Away'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Exactor de kabuki convertido en as aéreo de S.M.S. en la flota colonial Macross Frontier.' },
      { id: 'chirico-z2', name: 'Chirico Cuvie', jp: 'キリコ・キュービィー', age: 18, rank: 'Sobreviviente Anormal (VOTOMS)', faction: 'Independiente / ZEXIS', mainUnitId: 'scopedog-z2', status: 'Verified', terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 182, rng: 192, hit: 218, evd: 218, def: 160, man: 184, sp: 134, refNote: 'SRW Z2 (PSP, 2011)' }, skills: ['Abnormal Survivor (異能生存体)', 'Prevail (底力 Nv.9)', 'Counter (カウンター)', 'Shoot Down (撃ち落とし)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Leyenda viviente de SRW Z2: su habilidad Abnormal Survivor otorga bonos descomunales de acierto, evasión y crítico al borde de la muerte.' },
      { id: 'koji-z2', name: 'Koji Kabuto (Shin Mazinger)', jp: '兜甲児', age: 17, rank: 'Piloto Shin Mazinger Z', faction: 'Instituto Fotónico', mainUnitId: 'shin-mazinger-z2', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 186, rng: 154, hit: 182, evd: 162, def: 182, man: 160, sp: 132, refNote: 'SRW Z2 (PSP, 2011)' }, skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Support Defend (援護防御)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Enfrenta al Dr. Hell y al Imperio Mycenae desatando el Big Bang Punch.' },
      { id: 'ryoma-z2', name: 'Ryoma Nagare (Armageddon)', jp: '流竜馬', age: 25, rank: 'Piloto Shin Getter-1', faction: 'Equipo Getter', mainUnitId: 'shin-getter-z2', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 192, rng: 150, hit: 186, evd: 168, def: 174, man: 164, sp: 134, refNote: 'SRW Z2 (PSP, 2011)' }, skills: ['Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Counter (カウンター)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guts', sp: 20, lv: 6 }, { name: 'Spirit', sp: 25, lv: 13 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Awaken', sp: 55, lv: 36 }], bio: 'Versión veterana y temible de Ryoma Nagare que arrasa en ambos discos de Z2.' },
      { id: 'aoi-z2', name: 'Aoi Hidaka', jp: '飛鷹葵', age: 20, rank: 'Líder Team D (Dancouga Nova)', faction: 'Team D / ZEXIS', mainUnitId: 'dancouga-nova-z2', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, skills: ['Wild Instinct (野生化)', 'Prevail (底力 Nv.8)', 'In-Fight (インファイト)'], stats: { mel: 182, rng: 152, hit: 184, evd: 176, def: 164, man: 160, sp: 132, refNote: 'SRW Z2 (PSP, 2011)' }, spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guts', sp: 20, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Piloto de carreras reclutada para comandar al Dancouga Nova y heredar el grito de batalla Yatte Yaruze!.' },
      { id: 'akagi-z2', name: 'Shunsuke Akagi', jp: '赤木駿介', age: 25, rank: 'Oficial Salariado (Dai-Guard)', faction: '21st Century Security', mainUnitId: 'dai-guard-z2', status: 'Verified', terrain: { air: 'C', gnd: 'S', wtr: 'B', spc: 'B' }, stats: { mel: 178, rng: 146, hit: 178, evd: 158, def: 176, man: 156, sp: 134, refNote: 'SRW Z2 (PSP, 2011)' }, skills: ['Prevail (底力 Nv.8)', 'Support Defend (援護防御)', 'In-Fight (インファイト)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Oficinista entusiasta que demuestra que incluso un robot corporativo con presupuesto limitado puede salvar el planeta.' },
      { id: 'heero-z2', name: 'Heero Yuy', jp: 'ヒイロ・ユイ', age: 16, rank: 'Piloto Wing Zero', faction: 'ZEXIS', mainUnitId: 'wing-zero-z2', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 162, rng: 180, hit: 202, evd: 200, def: 150, man: 170, sp: 132, refNote: 'SRW Z2 (PSP, 2011)' }, skills: ['ZERO System (ゼロシステム)', 'Prevail (底力)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Colabora estrechamente con Celestial Being y Zero en la lucha contra Britannia y los A-Laws.' },
      { id: 'loran-z2', name: 'Loran Cehack', jp: 'ロラン・セアック', age: 17, rank: 'Piloto Turn A Gundam', faction: 'ZEUTH / ZEXIS', mainUnitId: 'turn-a-z2', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 166, rng: 172, hit: 198, evd: 200, def: 154, man: 166, sp: 132, refNote: 'SRW Z2 (PSP, 2011)' }, skills: ['Prevail (底力)', 'Support Attack (援護攻撃)', 'Support Defend (援護防御)', 'Shield Defense (シールド防御)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Trust', sp: 20, lv: 12 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Love', sp: 60, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Veterano de ZEUTH que se reúne con ZEXIS en Saisei-hen para defender la paz de los mundos.' }
    ],

    arcs: [
      {
        id: 'z2-hakai', label: 'Parte 1: Hakai-hen — Destrucción del Mundo (PSP, 2011 · 50 Eps.)',
        scenarios: [
          { id: 'z2-01', num: 'Hakai 01', name: 'Un Millón de Créditos (Crowe y Brasta)', boss: 'Dimension Beasts', bm: 'Debut de Crowe Broust y las primeras bestias dimensionales.' },
          { id: 'z2-25', num: 'Hakai 25', name: 'Rebelión de Zero y Despertar de Gurren Lagann', boss: 'Britannia / Hombres Bestia', bm: 'Unifica a los Caballeros Negros, Celestial Being y la Brigada Dai-Gurren.' },
          { id: 'z2-50', num: 'Hakai 50', name: 'El Fin de Hakai-hen: Gaiou', boss: 'Gaiou (El Rey Destructor)', bm: 'Derrota al temible Gaiou para abrir el paso a Saisei-hen.' }
        ]
      },
      {
        id: 'z2-saisei', label: 'Parte 2: Saisei-hen — Renacimiento (PSP, 2012 · 60 Eps.)',
        scenarios: [
          { id: 'z2-65', num: 'Saisei 25', name: '00 Raiser, Guren S.E.I.T.E.N. y ZEUTH', boss: 'A-Laws / Imperio Insalaum', bm: 'Reúne a ZEXIS con los veteranos de ZEUTH (Setsuko, Rand, Turn A).' },
          { id: 'z2-90', num: 'Saisei 60 (Final)', name: 'Cielo Perforado: El Rey de los Mundos', boss: 'Aim / Uther / El Rey del Nuevo Mundo', bm: 'Culmina la duología de PSP con Giga Drill Break, Raiser Sword y SPIGOT-VX.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Transferencia Hakai-hen → Saisei-hen y Sistema Emblemas (PSP)',
      intro: '2nd SRW Z permite importar tu partida completa de Hakai-hen a Saisei-hen recibiendo bonos masivos de dinero, PP y emblemas según tu rendimiento.',
      carryOver: [
        'Bono de importación de partida clara de Hakai-hen a Saisei-hen en PSP.',
        'Rutas secretas de Code Geass R2 (Zero Requiem / supervivencia de Shirley y Euphemia).'
      ],
      checklist: [
        { id: 'z2-ng1', label: 'Importar Clear Data de Hakai-hen hacia Saisei-hen.' },
        { id: 'z2-ng2', label: 'Desbloquear la Ruta IF de Zero Requiem en Saisei-hen.' },
        { id: 'z2-ng3', label: 'Activar Abnormal Survivor con Chirico Cuvie y vencer a un jefe.' }
      ]
    },

    achievements: [
      { id: 'z2-ach1', title: '¡Perfora los Cielos!', desc: 'Ejecuta el Giga Drill Break de Gurren Lagann en SRW Z2.', pts: 30, tier: 'Oro' },
      { id: 'z2-ach2', title: 'Zero Requiem (Ruta IF)', desc: 'Desbloquea el final secreto de Code Geass R2 en Saisei-hen.', pts: 40, tier: 'Oro' },
      { id: 'z2-ach3', title: 'Sobreviviente Anormal', desc: 'Activa la pasiva invencible de Chirico Cuvie en el Scopedog.', pts: 25, tier: 'Plata' },
      { id: 'z2-ach4', title: 'Maestro de ZEXIS', desc: 'Completa la duología completa Hakai-hen + Saisei-hen.', pts: 50, tier: 'Platino' }
    ]
  };

  NS.SECRETS_DB.srwz2 = [
    { id: 'z2-sec-zero', name: 'Ruta Secreta Zero Requiem (Code Geass R2)', category: 'Escenario', route: 'Saisei-hen', triggerStage: 'Eps. 35–48', obtainStage: 'Ep. 49', prereqs: 'Acumular puntos de Zero y mantener altos derribos con Lelouch, Kallen y Suzaku.', conditions: 'Elegir las rutas de Britannia/Zero y cumplir los diálogos clave entre Lelouch y Suzaku.', tacticalTips: 'Despliega a Shinkiro en cada mapa para usar Tactical Command.', missConsequence: 'Pierdes la bifurcación secreta de R2.', unitId: 'shinkiro-z2', status: 'Verified', source: 'SRW Z2 PSP' },
    { id: 'z2-sec-marida', name: 'Supervivencia de Lockon / Shirley / Four', category: 'Piloto', route: 'Hakai & Saisei', triggerStage: 'Rutas 00 & Geass', obtainStage: 'Campaña', prereqs: 'Cumplir derribos y diálogos específicos de Setsuna y Lelouch.', conditions: 'Derrotar a los rivales clave con los protagonistas en los mapas indicados.', tacticalTips: 'Usa Valor/Soul en los turnos de retirada de jefes.', missConsequence: 'Se sigue el destino trágico del anime original.', unitId: 'oo-raiser-z2', status: 'Verified', source: 'SRW Z2 PSP' },
    {"id":"z2-sec-tengen","name":"Final Espiral Completo (Super Tengen Toppa / Gurren Lagann)","category":"Arma","route":"Saisei-hen · Recta Final","triggerStage":"Eps. 50–58","obtainStage":"Ep. 59","prereqs":"Simon como Ace Pilot (70+ kills) y completar las rutas espaciales de Dai-Gurren.","conditions":"Superar el enfrentamiento contra el Anti-Spiral cumpliendo las condiciones de Moral de Simon.","tacticalTips":"Equipa partes de EN y rango a Gurren Lagann antes del clímax.","missConsequence":"Pierdes bonos de ataque definitivo en la batalla final.","unitId":"gurren-lagann-z2","status":"Verified","source":"SRW Z2 PSP"}
  ];

  NS.LORE_DB.storyActs.srwz2 = [
    { act: 'DISCO 1 — HAKAI-HEN (2011)', title: 'Nace ZEXIS: Gurren Lagann, Geass y Gundam 00', chapters: '50 Episodios', summary: 'En una Tierra paralela fracturada tras el Quiebre Dimensional de SRW Z, el mercenario Crowe Broust se une a Celestial Being, los Caballeros Negros, S.M.S., Dai-Guard y la Brigada Dai-Gurren para frenar al Rey Destructor Gaiou.' },
    { act: 'DISCO 2 — SAISEI-HEN (2012)', title: 'ZEXIS + ZEUTH y la Guerra por el Renacimiento', chapters: '60 Episodios', summary: 'Los mundos de SRW Z y Z2 colisionan definitivamente. Con el regreso de ZEUTH, 00 Raiser, Guren S.E.I.T.E.N., Lancelot Albion y Li-Brasta, los héroes desafían al Imperio Insalaum y las fuerzas que controlan las Esferas.' }
  ];
  NS.LORE_DB.keyCharacters.srwz2 = [
    { name: 'Crowe Broust', role: 'Protagonista', faction: 'ZEXIS', pilotId: 'crowe-z2', importance: 'Protagonista original de Z2 y portador de la Esfera de La Cabra Oscilante.' },
    { name: 'Simon', role: 'Aliado Clave', faction: 'Dai-Gurren', pilotId: 'simon-z2', importance: 'Símbolo del Poder Espiral en su debut histórico en SRW.' },
    { name: 'Lelouch (Zero)', role: 'Aliado Clave', faction: 'Caballeros Negros', pilotId: 'lelouch-z2', importance: 'Mente maestra táctica de ZEXIS en la guerra contra Britannia.' }
  ];
  NS.LORE_DB.factions.srwz2 = [
    { name: 'ZEXIS', type: 'Coalición Aliada', summary: 'Fuerza de élite que integra a Celestial Being, Caballeros Negros, S.M.S., Dai-Gurren y ZEUTH.' },
    { name: 'Imperio Insalaum / A-Laws / Britannia', type: 'Antagonistas', summary: 'Fuerzas invasoras dimensionales y potencias militares enfrentadas a ZEXIS.' }
  ];
  NS.LORE_DB.chronology.srwz2 = [
    { era: '14 Abr 2011', title: 'Lanzamiento de 2nd SRW Z: Hakai-hen (PSP)', desc: 'Éxito masivo en PSP debutando Gurren Lagann, Geass y Gundam 00.' },
    { era: '05 Abr 2012', title: 'Lanzamiento de 2nd SRW Z: Saisei-hen (PSP)', desc: 'Cierre monumental de la era PSP con más de 60 escenarios.' }
  ];

  NS.GAMES_DB.srwz2.units.forEach(function (u) {
    NS.UNIT_HISTORY['srwz2:' + u.id] = {
      debut: '2nd Super Robot Wars Z (PSP, 2011–2012)',
      development: 'Animado en alta definición portátil para PSP con voces completas y cortes dinámicos.',
      campaignRole: u.lore,
      sagaLegacy: 'Definitorio para la generación moderna de fans de Super Robot Wars.'
    };
  });
  NS.GAMES_DB.srwz2.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['srwz2:' + p.id] = {
      debut: '2nd Super Robot Wars Z (PSP, 2011–2012)',
      background: 'Figura clave de ZEXIS a lo largo de la duología Hakai-hen y Saisei-hen.',
      campaignRole: p.bio,
      sagaLegacy: 'Inmortalizado en uno de los elencos más potentes jamás reunidos en un SRW.'
    };
  });

  NS.COMBAT_DB.combinedAttacks.srwz2 = [
    { name: 'Double Dankouken', participants: 'Dancouga + Dancouga Nova', atk: 6600, range: '1', cost: '65 EN', req: 'Adyacentes · Moral 130', effect: 'Cruce generacional entre el equipo clásico de Shinobu y el Team D de Aoi.', status: 'Verified' },
    { name: 'Tactical Geass Strike', participants: 'Shinkiro + Guren S.E.I.T.E.N. + Lancelot Albion', atk: 6500, range: '1-4', cost: '60 EN', req: 'Ruta Zero Requiem · Moral 130', effect: 'Ofensiva coordinada definitiva de Lelouch, Kallen y Suzaku.', status: 'Verified' }
  ];
  NS.EXPECTED_COVERAGE.srwz2 = { units: 14, pilots: 14, scenarios: 5, weapons: 38, parts: 20, secrets: 2, achievements: 4 };
})(window);
