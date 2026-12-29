/* =============================================================================
 * SRW WoD — BASE DE DATOS CANÓNICA: SUPER ROBOT WARS EX (SUPER FAMICOM, 1994)
 * Las 3 Campañas de La Gias: Capítulo de Masaki, Capítulo de Ryune y Capítulo
 * de Shu. Debut de los Señores Elementales (Granveil, Gaddes, Zamzeed),
 * Valsione R, Aura Battler Dunbine y GoShogun.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {}, glossary: [], evolution: [] };

  NS.GAMES_DB.srwex = {
    id: 'srwex',
    shortCode: 'EX',
    title: 'Super Robot Wars EX',
    platform: 'Super Famicom (SNES)',
    year: 1994,
    accent: 'emerald',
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
    heroTagline: 'CRÓNICAS DE LA GIAS · TRES CAMPAÑAS (MASAKI / RYUNE / SHU) — 1994',
    heroDesc: 'Tras la guerra contra los Inspectores, los héroes de la superficie son invocados al mundo subterráneo de La Gias. Primer SRW dividido en tres campañas jugables independientes (incluyendo la legendaria ruta secreta protagonizada por Shu Shirakawa), donde debutan los cuatro Señores Elementales (Masou Kishin), el Valsione R y Aura Battler Dunbine.',
    featuredUnitIds: ['cybuster-srwex', 'valsione-r-srwex', 'neo-granzon-srwex', 'billbine-srwex'],

    units: [
      {
        id: 'cybuster-srwex', name: 'Cybuster', jp: 'サイバスター', romaji: 'Saibasuta', code: 'AGX-05',
        type: 'Masou Kishin (Viento)', faction: 'Reino de Langran / La Gias', pilotId: 'masaki-srwex',
        height: '28.4m', weight: '38.4t', status: 'Verified',
        stats: { hp: 3800, en: 200, armor: 880, mob: 135, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Transformación Cybird', 'Cyflash (MAP)', 'Protagonista Ruta Masaki'],
        weapons: [
          { name: 'Discutter', atk: 1550, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'High Familiar', atk: 1650, range: '2-6', cost: '10 EN', will: '-', tags: ['R'] },
          { name: 'Cyflash', atk: 1750, range: '1-5', cost: '50 EN', will: '110', tags: ['MAP', 'P'] },
          { name: 'Akashic Buster', atk: 2450, range: '1-4', cost: '45 EN', will: '115', tags: ['R', 'P'] },
          { name: 'Cosmo Nova', atk: 3600, range: '1-3', cost: '1 Bal', will: '130', tags: ['R', 'P'] }
        ],
        lore: 'Estrella del Capítulo de Masaki en SRW EX (SNES, 1994).',
        sources: ['ogs_perfect_file'], auditNote: 'Estrella del Capítulo de Masaki en SRW EX (SNES, 1994).'
      },
      {
        id: 'granveil-srwex', name: 'Granveil', jp: 'グランヴェール', romaji: 'Guranveru', code: 'MK-FIRE',
        type: 'Masou Kishin (Fuego)', faction: 'Reino de Langran / La Gias', pilotId: 'yanglong-srwex',
        height: '27.8m', weight: '39.2t', status: 'Verified',
        stats: { hp: 3600, en: 190, armor: 850, mob: 120, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'D', spc: 'B' },
        specials: ['Debut Histórico EX (1994)', 'Espíritu Elemental de Fuego', 'Caloric Smash'],
        weapons: [
          { name: 'Flame Sword', atk: 1650, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Caloric Smash', atk: 2400, range: '1-5', cost: '35 EN', will: '110', tags: ['R'] },
          { name: 'Megiddo Flame', atk: 2800, range: '1-5', cost: '60 EN', will: '125', tags: ['MAP'] }
        ],
        lore: 'Debut de Granveil y Huang Yang Long como Señor Elemental del Fuego.',
        sources: ['ogs_perfect_file'], auditNote: 'Debut de Granveil y Huang Yang Long como Señor Elemental del Fuego.'
      },
      {
        id: 'gaddes-srwex', name: 'Gaddes', jp: 'ガッデス', romaji: 'Gaddesu', code: 'MK-WATER',
        type: 'Masou Kishin (Agua)', faction: 'Reino de Langran / La Gias', pilotId: 'tytti-srwex',
        height: '26.5m', weight: '34.8t', status: 'Verified',
        stats: { hp: 3400, en: 205, armor: 760, mob: 126, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'B' },
        specials: ['Debut Histórico EX (1994)', 'Espíritu Elemental de Agua', 'Dominio Acuático A'],
        weapons: [
          { name: 'Trident', atk: 1500, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Hydro Pressure', atk: 2150, range: '2-6', cost: '30 EN', will: '105', tags: ['R'] },
          { name: 'Fenrir Crash', atk: 2700, range: '1-5', cost: '50 EN', will: '120', tags: ['R'] }
        ],
        lore: 'Debut de Gaddes y Tytti Noorbuck en SRW EX.',
        sources: ['ogs_perfect_file'], auditNote: 'Debut de Gaddes y Tytti Noorbuck en SRW EX.'
      },
      {
        id: 'zamzeed-srwex', name: 'Zamzeed', jp: 'ザムジード', romaji: 'Zamujido', code: 'MK-EARTH',
        type: 'Masou Kishin (Tierra)', faction: 'Reino de Langran / La Gias', pilotId: 'mio-srwex',
        height: '29.2m', weight: '46.5t', status: 'Verified',
        stats: { hp: 4300, en: 185, armor: 1080, mob: 104, move: 6, wSpace: 0, size: 'M' },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'C' },
        specials: ['Debut Histórico EX (1994)', 'Espíritu Elemental de Tierra', 'Reparación Natural en Tierra'],
        weapons: [
          { name: 'Vibrational Fist', atk: 1650, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Resonance Quake', atk: 2350, range: '1-4', cost: '35 EN', will: '110', tags: ['M', 'P'] },
          { name: 'Super Vibration Fist', atk: 2850, range: '1', cost: '45 EN', will: '125', tags: ['M', 'P'] }
        ],
        lore: 'Debut de Zamzeed y Mio Sasuga (tanque elemental de tierra).',
        sources: ['ogs_perfect_file'], auditNote: 'Debut de Zamzeed y Mio Sasuga (tanque elemental de tierra).'
      },
      {
        id: 'valsione-r-srwex', name: 'Valsione R', jp: 'ヴァルシオーネR', romaji: 'Varushione R', code: 'VAL-02R',
        type: 'Super Robot Humanoide (Remodelado)', faction: 'Alianza La Gias / Ryune', pilotId: 'lune-srwex',
        height: '20.4m', weight: '41.5t', status: 'Verified',
        stats: { hp: 3700, en: 195, armor: 820, mob: 138, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico EX (1994)', 'Protagonista Ruta Ryune', 'Psychoblaster (MAP)'],
        weapons: [
          { name: 'Divine Arm', atk: 1600, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Cross Smasher', atk: 2300, range: '1-5', cost: '35 EN', will: '110', tags: ['R'] },
          { name: 'Psychoblaster', atk: 1850, range: '1-4', cost: '50 EN', will: '115', tags: ['MAP', 'P'] }
        ],
        lore: 'Rediseño icónico femenino del Valsione realizado por los alquimistas de Langran en EX.',
        sources: ['ogs_perfect_file'], auditNote: 'Rediseño icónico femenino del Valsione realizado por los alquimistas de Langran en EX.'
      },
      {
        id: 'granzon-srwex', name: 'Granzon', jp: 'グランゾン', romaji: 'Guranzon', code: 'AGX-01',
        type: 'Super Robot Gravitatorio', faction: 'Shu Shirakawa (Ruta Shu)', pilotId: 'shu-srwex',
        height: '28.5m', weight: '124.0t', status: 'Verified',
        stats: { hp: 5600, en: 240, armor: 1450, mob: 112, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['Protagonista Ruta Shu', 'Distortion Field', 'Black Hole Cluster'],
        weapons: [
          { name: 'Granworm Sword', atk: 1850, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Worm Smasher', atk: 2250, range: '2-6', cost: '20 EN', will: '-', tags: ['R'] },
          { name: 'Gravitron Cannon', atk: 2500, range: '1-5', cost: '60 EN', will: '115', tags: ['MAP'] },
          { name: 'Black Hole Cluster', atk: 3700, range: '1-6', cost: '60 EN', will: '125', tags: ['R'] }
        ],
        lore: 'Primera vez en la saga que Granzon es unidad protagonista jugable.',
        sources: ['ogs_perfect_file'], auditNote: 'Primera vez en la saga que Granzon es unidad protagonista jugable.'
      },
      {
        id: 'neo-granzon-srwex', name: 'Neo Granzon', jp: 'ネオ・グランゾン', romaji: 'Neo Guranzon', code: 'AGX-01N',
        type: 'Unidad Secreta Suprema (Volkruss)', faction: 'Shu Shirakawa', pilotId: 'shu-srwex',
        height: '32.8m', weight: '158.0t', status: 'Verified',
        stats: { hp: 9200, en: 255, armor: 1950, mob: 132, move: 7, wSpace: 0, size: 'LL' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['Unidad Jugable Secreta (Ruta Shu)', 'Distortion Field', 'Shukutaihou (Degeneracy Cannon)'],
        weapons: [
          { name: 'Worm Smasher', atk: 2600, range: '2-7', cost: '20 EN', will: '-', tags: ['R'] },
          { name: 'Black Hole Cluster', atk: 4200, range: '1-7', cost: '60 EN', will: '120', tags: ['R'] },
          { name: 'Shukutaihou', atk: 5800, range: '1-8', cost: '100 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Única entrega clásica donde puedes controlar al Neo Granzon en campaña (secreto de la Ruta Shu).',
        sources: ['ogs_perfect_file'], auditNote: 'Única entrega clásica donde puedes controlar al Neo Granzon en campaña (secreto de la Ruta Shu).'
      },
      {
        id: 'billbine-srwex', name: 'Billbine', jp: 'ビルバイン', romaji: 'Birubain', code: 'AB-BILLBINE',
        type: 'Aura Battler (Transformable)', faction: 'Byston Well / La Gias', pilotId: 'shou-srwex',
        height: '8.8m', weight: '8.9t', status: 'Verified',
        stats: { hp: 3100, en: 170, armor: 720, mob: 148, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'B' },
        specials: ['Debut Histórico EX (1994)', 'Aura Barrier', 'Bunshin (Double Image)', 'Tamaño S Evasivo'],
        weapons: [
          { name: 'Aura Sword', atk: 1650, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Aura Cannon', atk: 1950, range: '1-4', cost: '20 EN', will: '105', tags: ['R'] },
          { name: 'Hyper Aura Giri', atk: 3250, range: '1', cost: '45 EN', will: '120', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Debut de Aura Battler Dunbine en SRW: rey absoluto de la evasión y daño cuerpo a cuerpo.',
        sources: ['ogs_perfect_file'], auditNote: 'Debut de Aura Battler Dunbine en SRW: rey absoluto de la evasión y daño cuerpo a cuerpo.'
      },
      {
        id: 'dunbine-srwex', name: 'Dunbine', jp: 'ダンバイン', romaji: 'Danbain', code: 'AB-DUNBINE',
        type: 'Aura Battler', faction: 'Byston Well / La Gias', pilotId: 'shou-srwex',
        height: '6.9m', weight: '6.4t', status: 'Verified',
        stats: { hp: 2600, en: 150, armor: 640, mob: 140, move: 7, wSpace: 0, size: 'S' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'C' },
        specials: ['Debut Histórico EX (1994)', 'Aura Barrier', 'Hyper Aura Giri'],
        weapons: [
          { name: 'Aura Shot', atk: 1200, range: '1-3', cost: '8 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Aura Sword', atk: 1500, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Hyper Aura Giri', atk: 2700, range: '1', cost: '40 EN', will: '120', tags: ['M', 'P'] }
        ],
        lore: 'Máquina inicial de Shou Zama antes de recibir al Billbine.',
        sources: ['ogs_perfect_file'], auditNote: 'Máquina inicial de Shou Zama antes de recibir al Billbine.'
      },
      {
        id: 'goshogun-srwex', name: 'GoShogun', jp: 'ゴーショーグン', romaji: 'Goshogun', code: 'GS-01',
        type: 'Super Robot (3 Pilotos)', faction: 'Good Thunder', pilotId: 'shingo-srwex',
        height: '52.5m', weight: '720.0t', status: 'Verified',
        stats: { hp: 4600, en: 200, armor: 1180, mob: 96, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico EX (1994)', '3 Pilotos (Shingo / Killy / Remy)', 'Go Flasher'],
        weapons: [
          { name: 'Go Saber', atk: 1650, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Space Bazooka', atk: 2100, range: '1-5', cost: '6 Bal', will: '-', tags: ['R'] },
          { name: 'Go Flasher', atk: 3000, range: '1-5', cost: '50 EN', will: '120', tags: ['R'] }
        ],
        lore: 'Debut de Sengoku Majin GoShogun con 3 bancos de Spirit Commands.',
        sources: ['ogs_perfect_file'], auditNote: 'Debut de Sengoku Majin GoShogun con 3 bancos de Spirit Commands.'
      },
      {
        id: 'zeta-srwex', name: 'Zeta Gundam', jp: 'Ζガンダム', romaji: 'Zeta Gandamu', code: 'MSZ-006',
        type: 'Real Robot Transformable', faction: 'Invocados de la Superficie', pilotId: 'kamille-srwex',
        height: '19.8m', weight: '62.3t', status: 'Verified',
        stats: { hp: 3100, en: 160, armor: 760, mob: 128, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Waverider', 'Hyper Mega Launcher', 'Escudo'],
        weapons: [
          { name: 'Beam Saber', atk: 1400, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Beam Rifle', atk: 1650, range: '1-5', cost: '10 Bal', will: '-', tags: ['R'] },
          { name: 'Hyper Mega Launcher', atk: 2450, range: '2-7', cost: '45 EN', will: '110', tags: ['R'] }
        ],
        lore: 'Kamille acompaña a Masaki en La Gias.',
        sources: ['ogs_perfect_file'], auditNote: 'Kamille acompaña a Masaki en La Gias.'
      },
      {
        id: 'nu-srwex', name: 'Nu Gundam', jp: 'νガンダム', romaji: 'Nyu Gandamu', code: 'RX-93',
        type: 'Real Robot Newtype', faction: 'Invocados de la Superficie', pilotId: 'amuro-srwex',
        height: '23.0m', weight: '63.0t', status: 'Verified',
        stats: { hp: 3500, en: 175, armor: 840, mob: 134, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Fin Funnel (Newtype)', 'Escudo', 'As de la Ruta Masaki'],
        weapons: [
          { name: 'Beam Rifle', atk: 1750, range: '1-5', cost: '12 Bal', will: '-', tags: ['R'] },
          { name: 'New Hyper Bazooka', atk: 1950, range: '1-6', cost: '6 Bal', will: '-', tags: ['R'] },
          { name: 'Fin Funnel', atk: 2700, range: '2-8', cost: '12 Bal', will: '110', tags: ['R'] }
        ],
        lore: 'Refuerzo estelar en La Gias.',
        sources: ['ogs_perfect_file'], auditNote: 'Refuerzo estelar en La Gias.'
      },
      {
        id: 'mazinger-z-srwex', name: 'Mazinger Z', jp: 'マジンガーZ', romaji: 'Majinga Zetto', code: 'MZ-01',
        type: 'Super Robot', faction: 'Invocados de la Superficie', pilotId: 'koji-srwex',
        height: '18.0m', weight: '20.0t', status: 'Verified',
        stats: { hp: 4100, en: 185, armor: 1200, mob: 88, move: 6, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'B' },
        specials: ['Jet Scrander', 'Breast Fire', 'Tanque Ruta Ryune'],
        weapons: [
          { name: 'Rocket Punch', atk: 1450, range: '1-4', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Breast Fire', atk: 2450, range: '1-3', cost: '45 EN', will: '110', tags: ['R', 'P'] }
        ],
        lore: 'Koji lucha codo a codo con Ryune en su capítulo.',
        sources: ['ogs_perfect_file'], auditNote: 'Koji lucha codo a codo con Ryune en su capítulo.'
      },
      {
        id: 'getter-dragon-srwex', name: 'Getter Dragon', jp: 'ゲッタードラゴン', romaji: 'Getta Doragon', code: 'GR-G1',
        type: 'Super Robot (3 Pilotos)', faction: 'Invocados de la Superficie', pilotId: 'ryoma-srwex',
        height: '50.0m', weight: '330.0t', status: 'Verified',
        stats: { hp: 4300, en: 195, armor: 1120, mob: 102, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Open Get (Dragon / Liger / Poseidon)', 'Shine Spark'],
        weapons: [
          { name: 'Double Tomahawk', atk: 1650, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Getter Beam', atk: 2200, range: '1-4', cost: '30 EN', will: '105', tags: ['R'] },
          { name: 'Shine Spark', atk: 3450, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P'] }
        ],
        lore: 'Escolta ofensivo principal de Ryune Zoldark en La Gias.',
        sources: ['ogs_perfect_file'], auditNote: 'Escolta ofensivo principal de Ryune Zoldark en La Gias.'
      }
    ],

    pilots: [
      {"id":"masaki-srwex","name":"Masaki Andoh","jp":"マサキ・アンドー","age":17,"rank":"Señor Elemental del Viento","faction":"Langran / La Gias","mainUnitId":"cybuster-srwex","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":136,"rng":128,"hit":134,"evd":142,"def":118,"man":138,"sp":108,"refNote":"SRW EX (SNES, 1994)"},"skills":["Prevail (底力)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":10,"lv":1},{"name":"Alert","sp":10,"lv":4},{"name":"Accel","sp":10,"lv":8},{"name":"Luck","sp":35,"lv":14},{"name":"Valor","sp":35,"lv":21},{"name":"Spirit","sp":25,"lv":28}],"bio":"Protagonista del Capítulo de Masaki en La Gias y piloto del Cybuster. Lidera la defensa del reino de Langran junto a sus familiares Shiro y Kuro.","sources":["ogs_perfect_file"]},
      {"id":"yanglong-srwex","name":"Huang Yang Long","jp":"ホワン・ヤンロン","age":24,"rank":"Señor Elemental del Fuego","faction":"Langran / La Gias","mainUnitId":"granveil-srwex","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":138,"rng":132,"hit":136,"evd":130,"def":122,"man":133,"sp":102,"refNote":"SRW EX (SNES, 1994)"},"skills":["Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Strike","sp":15,"lv":6},{"name":"Guard","sp":25,"lv":12},{"name":"Spirit","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":24},{"name":"Awaken","sp":60,"lv":34}],"bio":"Exprofesor de historia y elegido del Masou Kishin de fuego Granveil. Aporta disciplina táctica y poder ofensivo flameante en La Gias.","sources":["ogs_perfect_file"]},
      {"id":"tytti-srwex","name":"Tytti Noorbuck","jp":"テュッティ・ノールバック","age":20,"rank":"Señora Elemental del Agua","faction":"Langran / La Gias","mainUnitId":"gaddes-srwex","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"S","spc":"A"},"stats":{"mel":124,"rng":136,"hit":138,"evd":134,"def":112,"man":136,"sp":115,"refNote":"SRW EX (SNES, 1994)"},"skills":["Prevail (底力)","2x Action (2回行動)"],"spirits":[{"name":"Trust","sp":20,"lv":1},{"name":"Focus","sp":15,"lv":6},{"name":"Strike","sp":15,"lv":11},{"name":"Luck","sp":35,"lv":17},{"name":"Valor","sp":35,"lv":24},{"name":"Love","sp":60,"lv":33}],"bio":"Elegida nórdica del Masou Kishin acuático Gaddes y mentora serena de los jóvenes pilotos de Langran.","sources":["ogs_perfect_file"]},
      {"id":"mio-srwex","name":"Mio Sasuga","jp":"ミオ・サスガ","age":15,"rank":"Señora Elemental de la Tierra","faction":"Langran / La Gias","mainUnitId":"zamzeed-srwex","status":"Verified","terrain":{"air":"B","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":132,"rng":116,"hit":128,"evd":126,"def":134,"man":127,"sp":112,"refNote":"SRW EX (SNES, 1994)"},"skills":["Prevail (底力)","2x Action (2回行動)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Guard","sp":25,"lv":11},{"name":"Luck","sp":30,"lv":16},{"name":"Valor","sp":35,"lv":23},{"name":"Super Guts","sp":45,"lv":31}],"bio":"Joven practicante de Aikido que hereda el colosal Masou Kishin terrestre Zamzeed, destacando por su carisma y resistencia.","sources":["ogs_perfect_file"]},
      {"id":"lune-srwex","name":"Lune Zoldark","jp":"リューネ・ゾルダーク","age":16,"rank":"Protagonista Capítulo de Ryune","faction":"Alianza La Gias","mainUnitId":"valsione-r-srwex","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":134,"rng":130,"hit":134,"evd":140,"def":114,"man":137,"sp":110,"refNote":"SRW EX (SNES, 1994)"},"skills":["Prevail (底力)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Accel","sp":10,"lv":10},{"name":"Luck","sp":35,"lv":16},{"name":"Valor","sp":35,"lv":23},{"name":"Love","sp":60,"lv":34}],"bio":"Protagonista del segundo capítulo de SRW EX al mando del renovado Valsione R, encabezando su propia campaña en La Gias.","sources":["ogs_perfect_file"]},
      {"id":"shu-srwex","name":"Shu Shirakawa","jp":"シュウ・シラカワ","age":25,"rank":"Protagonista Capítulo de Shu","faction":"Independiente (Ruta Shu)","mainUnitId":"granzon-srwex","status":"Verified","terrain":{"air":"S","gnd":"S","wtr":"A","spc":"S"},"stats":{"mel":140,"rng":152,"hit":152,"evd":140,"def":148,"man":146,"sp":135,"refNote":"SRW EX (SNES, 1994)"},"skills":["Prevail (底力)","2x Action (2回行動)"],"spirits":[{"name":"Scan","sp":5,"lv":1},{"name":"Focus","sp":15,"lv":5},{"name":"Strike","sp":15,"lv":10},{"name":"Guard","sp":25,"lv":17},{"name":"Valor","sp":35,"lv":25},{"name":"Awaken","sp":55,"lv":35}],"bio":"Resucitado en La Gias, protagoniza la legendaria tercera campaña de SRW EX buscando romper su vínculo con el dios oscuro Volkruss a bordo del Granzon / Neo Granzon.","sources":["ogs_perfect_file"]},
      {"id":"shou-srwex","name":"Shou Zama","jp":"ショウ・ザマ","age":18,"rank":"Guerrero Santo (Aura Battler)","faction":"Byston Well","mainUnitId":"billbine-srwex","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":146,"rng":124,"hit":142,"evd":152,"def":116,"man":147,"sp":110,"refNote":"SRW EX (SNES, 1994)"},"skills":["Holy Warrior (聖戦士)","Sword Cut (切り払い)","Shield Defense (シールド防御)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Accel","sp":10,"lv":9},{"name":"Spirit","sp":25,"lv":15},{"name":"Valor","sp":35,"lv":22},{"name":"Awaken","sp":55,"lv":33}],"bio":"Guerrero Aura invocado desde Byston Well a La Gias. Su habilidad Holy Warrior potencia exponencialmente la Aura Sword del Dunbine y Billbine.","sources":["ogs_perfect_file"]},
      {"id":"shingo-srwex","name":"Shingo Hojo","jp":"北条真吾","age":20,"rank":"Líder Equipo Good Thunder","faction":"Good Thunder","mainUnitId":"goshogun-srwex","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":132,"rng":130,"hit":130,"evd":118,"def":128,"man":124,"sp":105,"refNote":"SRW EX (SNES, 1994)"},"skills":["Prevail (底力)","Sword Cut (切り払い)","Shield Defense (シールド防御)"],"spirits":[{"name":"Guts","sp":25,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Spirit","sp":25,"lv":14},{"name":"Valor","sp":35,"lv":21},{"name":"Awaken","sp":60,"lv":34}],"bio":"Piloto principal del Goshogun acompañado en cabina por Killy Gagley y Remy Shimada, aportando tres reservas simultáneas de Spirit Commands.","sources":["ogs_perfect_file"]},
      {"id":"kamille-srwex","name":"Kamille Bidan","jp":"カミーユ・ビダン","age":17,"rank":"As Newtype (AEUG)","faction":"Invocados","mainUnitId":"zeta-srwex","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":134,"rng":142,"hit":144,"evd":142,"def":116,"man":143,"sp":108,"refNote":"SRW EX (SNES, 1994)"},"skills":["Newtype (ニュータイプ)","Sword Cut (切り払い)","Shield Defense (シールド防御)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":11},{"name":"Spirit","sp":25,"lv":17},{"name":"Valor","sp":35,"lv":22},{"name":"Awaken","sp":60,"lv":35}],"bio":"Invocado a La Gias con el Zeta Gundam, Kamille destaca como uno de los mejores pilotos Newtype disponibles en la campaña de Masaki.","sources":["ogs_perfect_file"]},
      {"id":"amuro-srwex","name":"Amuro Ray","jp":"アムロ・レイ","age":29,"rank":"Capitán Londo Bell","faction":"Invocados","mainUnitId":"nu-srwex","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":136,"rng":148,"hit":150,"evd":148,"def":124,"man":149,"sp":114,"refNote":"SRW EX (SNES, 1994)"},"skills":["Newtype (ニュータイプ)","Sword Cut (切り払い)","Shield Defense (シールド防御)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":4},{"name":"Strike","sp":15,"lv":10},{"name":"Spirit","sp":25,"lv":16},{"name":"Valor","sp":35,"lv":23},{"name":"Awaken","sp":55,"lv":33}],"bio":"El legendario piloto Newtype del Nu Gundam presta su experiencia táctica en los conflictos dimensionales de La Gias.","sources":["ogs_perfect_file"]},
      {"id":"koji-srwex","name":"Koji Kabuto","jp":"兜甲児","age":17,"rank":"Piloto Mazinger Z","faction":"Invocados","mainUnitId":"mazinger-z-srwex","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"B"},"stats":{"mel":138,"rng":126,"hit":128,"evd":110,"def":138,"man":119,"sp":104,"refNote":"SRW EX (SNES, 1994)"},"skills":["Prevail (底力)","2x Action (2回行動)"],"spirits":[{"name":"Guts","sp":25,"lv":1},{"name":"Strike","sp":15,"lv":6},{"name":"Guard","sp":25,"lv":11},{"name":"Spirit","sp":25,"lv":16},{"name":"Valor","sp":35,"lv":20}],"bio":"Pilar de la primera línea tanto en el Capítulo de Masaki como en el de Ryune a bordo de Mazinger Z.","sources":["ogs_perfect_file"]},
      {"id":"ryoma-srwex","name":"Ryoma Nagare","jp":"流竜馬","age":17,"rank":"Líder Equipo Getter","faction":"Invocados","mainUnitId":"getter-dragon-srwex","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":144,"rng":122,"hit":130,"evd":116,"def":132,"man":123,"sp":106,"refNote":"SRW EX (SNES, 1994)"},"skills":["Prevail (底力)","2x Action (2回行動)"],"spirits":[{"name":"Strike","sp":15,"lv":1},{"name":"Spirit","sp":25,"lv":7},{"name":"Guts","sp":25,"lv":12},{"name":"Valor","sp":35,"lv":19},{"name":"Awaken","sp":60,"lv":34}],"bio":"Escolta principal de Ryune Zoldark en La Gias al mando del devastador Getter Dragon y su Shine Spark.","sources":["ogs_perfect_file"]}
    ],

    arcs: [
      {
        id: 'masaki-chapter', name: 'Capítulo de Masaki (Fácil / 18 Mapas)',
        scenarios: [
          { id: 'ex-m01', num: 'Masaki 01', name: 'Invocación a La Gias', boss: 'Fuerzas de Shutedonias', bm: 'Asegura Langran con Cybuster y el escuadrón recién invocado.' },
          { id: 'ex-m08', num: 'Masaki 08', name: 'Los Guerreros Aura de Byston Well', boss: 'Todd Guinness / Biaress', bm: 'Recluta a Shou Zama y al Dunbine / Billbine.' },
          { id: 'ex-m14', num: 'Masaki 14', name: 'Los Cuatro Señores Elementales', boss: 'Luozorl', bm: 'Reúne a Cybuster, Granveil, Gaddes y Zamzeed.' },
          { id: 'ex-m18', num: 'Masaki Final', name: 'El Emperador Oscuro Volkruss', boss: 'Duraxyll (Príncipe Feil-Lord)', bm: 'Derrota al Duraxyll en el clímax de la guerra civil de Langran.' }
        ]
      },
      {
        id: 'ryune-chapter', name: 'Capítulo de Ryune (Medio / 15 Mapas)',
        scenarios: [
          { id: 'ex-r01', num: 'Ryune 01', name: 'El Nuevo Valsione R', boss: 'Escuadrón Shutedonias', bm: 'Estrena el rediseñado Valsione R junto a Koji y Ryoma.' },
          { id: 'ex-r09', num: 'Ryune 09', name: 'Duelo con los Generales', boss: 'Rodney / Ellis', bm: 'Cruza las fronteras de La Gias hacia la capital real.' },
          { id: 'ex-r15', num: 'Ryune Final', name: 'Juicio en la Capital', boss: 'Karkus / Duraxyll', bm: 'Cierra la rebelión de Karkus defendiendo la libertad de La Gias.' }
        ]
      },
      {
        id: 'shu-chapter', name: 'Capítulo de Shu (Difícil / 11 Mapas)',
        scenarios: [
          { id: 'ex-s01', num: 'Shu 01', name: 'El Renacer de Shu Shirakawa', boss: 'Ejército de Langran', bm: 'Toma el control directo del Granzon junto a Saphine y Monica.' },
          { id: 'ex-s06', num: 'Shu 06', name: 'El Pacto de Volkruss', boss: 'Sacerdotes de Volkruss', bm: 'Cumple las condiciones secretas para despertar al Neo Granzon jugable.' },
          { id: 'ex-s11', num: 'Shu Final', name: 'Destructor de Dioses', boss: 'Volkruss (Forma Completa)', bm: 'Libera a Shu de la maldición derrotando al dios maligno Volkruss.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Sistema de 3 Campañas y Remakes Históricos',
      intro: 'SRW EX introdujo el formato de múltiples campañas interconectadas en un mismo mundo (La Gias) y la posibilidad de transferir partidas claras para desbloquear extras.',
      checklist: [
        { id: 'ex-ng1', label: 'Completar el Capítulo de Masaki (ruta estándar de La Gias)' },
        { id: 'ex-ng2', label: 'Completar el Capítulo de Ryune con el Valsione R' },
        { id: 'ex-ng3', label: 'Desbloquear y completar el Capítulo de Shu (dificultad alta)' },
        { id: 'ex-ng4', label: 'Despertar al Neo Granzon jugable en la Ruta de Shu' }
      ],
      notes: 'Remakeado en PS1 dentro de SRW Complete Box (1999) con animaciones mejoradas; su trama sirve de base directa para los eventos de Masou Kishin: The Lord of Elemental y OG Gaiden.'
    },

    achievements: [
      { id: 'ex-a1', name: 'Señor del Viento', desc: 'Completa el Capítulo de Masaki en La Gias.', pts: 25 },
      { id: 'ex-a2', name: 'La Hija de Zoldark', desc: 'Completa el Capítulo de Ryune con el Valsione R.', pts: 30 },
      { id: 'ex-a3', name: 'Singularidad Jugable', desc: 'Despierta y controla al Neo Granzon en el Capítulo de Shu.', pts: 50 },
      { id: 'ex-a4', name: 'Guerrero Aura', desc: 'Consigue al Billbine de Shou Zama.', pts: 20 }
    ]
  };

  NS.SECRETS_DB.srwex = [
  {
    "id": "ex-sec-neogranzon",
    "name": "Neo Granzon Jugable (Ruta Shu)",
    "category": "Unidad",
    "route": "Capítulo de Shu",
    "triggerStage": "Capítulo de Shu (Mapas 01–09)",
    "obtainStage": "Capítulo de Shu (Final)",
    "prereqs": "Desplegar a los protagonistas clave en Capítulo de Shu (Mapas 01–09).",
    "conditions": "Juega el Capítulo de Shu cumpliendo la ruta oculta hacia el enfrentamiento total contra Volkruss sin perder aliados clave.",
    "tacticalTips": "Recompensa: Permite transformar al Granzon en el legendario Neo Granzon con Shukutaihou jugable.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "neo-granzon-srwex",
    "status": "Verified",
    "source": "EX (1994)"
  },
  {
    "id": "ex-sec-billbine",
    "name": "Billbine (Mejora de Dunbine)",
    "category": "Unidad",
    "route": "Capítulo de Masaki",
    "triggerStage": "Capítulo de Masaki (Mapa 08)",
    "obtainStage": "Capítulo de Masaki (Mapa 10)",
    "prereqs": "Desplegar a los protagonistas clave en Capítulo de Masaki (Mapa 08).",
    "conditions": "Mantén a Shou Zama vivo y sigue la ruta de Byston Well para recibir al Billbine (unidad más evasiva del juego).",
    "tacticalTips": "Recompensa: Desbloquea al Billbine con Aura Barrier y Hyper Aura Giri.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "billbine-srwex",
    "status": "Verified",
    "source": "EX (1994)"
  },
  {
    "id": "ex-sec-sazabi",
    "name": "Sazabi / Refuerzos de la Superficie",
    "category": "Unidad",
    "route": "Capítulo de Ryune / Shu",
    "triggerStage": "Capítulo de Ryune",
    "obtainStage": "Capítulo de Ryune (Tramo Final)",
    "prereqs": "Desplegar a los protagonistas clave en Capítulo de Ryune.",
    "conditions": "Recluta a los pilotos de Zeon/Neo Zeon perdidos en La Gias mediante Persuasión en los mapas intermedios.",
    "tacticalTips": "Recompensa: Añade Mobile Suits de élite (Sazabi / Qubeley) al ejército de Ryune.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "nu-srwex",
    "status": "Secondary Source",
    "source": "EX (1994)"
  }
];

  NS.LORE_DB.storyActs.srwex = [
    { act: 'ACTO I — CAPÍTULO DE MASAKI', title: 'La Guerra Civil de Langran', summary: 'Al regresar a La Gias tras 3rd SRW, Masaki descubre que el Reino de Langran ha caído en una guerra civil tras el asesinato del rey. Los héroes de la superficie (Amuro, Kamille, Shou Zama) son invocados para detener a Shutedonias y a los cuatro cultistas de Volkruss.' },
    { act: 'ACTO II — CAPÍTULO DE RYUNE', title: 'El Despertar del Valsione R', summary: 'Ryune Zoldark aterriza en otra región de La Gias junto a Koji Kabuto y el Equipo Getter. Con su Valsione remodelado en el ágil Valsione R, lidera su propia resistencia contra el general Karkus.' },
    { act: 'ACTO III — CAPÍTULO DE SHU', title: 'El Pacto con Volkruss', summary: 'Resucitado por el culto de Volkruss, Shu Shirakawa juega su propio tablero de ajedrez: manipula a todos los bandos desde las sombras con el Granzon hasta obtener el poder suficiente para destruir al propio dios Volkruss y reclamar su libertad.' }
  ];

  var exHist = {
    'cybuster-srwex': { debut: '2nd Super Robot Wars (NES, 1991)', summary: 'En SRW EX, Cybuster regresa a su hogar natal de La Gias y lidera por primera vez a los cuatro Masou Kishin completos.', sagaLegacy: 'Consolidó a La Gias como el pilar fantástico-mecha más querido del universo Banpresto.' },
    'granveil-srwex': { debut: 'Super Robot Wars EX (SNES, 1994)', summary: 'Señor Elemental del Fuego pactado con el espíritu Granba y pilotado por Huang Yang Long.', sagaLegacy: 'Junto a Gaddes y Zamzeed, completó el cuarteto elemental que protagonizaría Masou Kishin.' },
    'gaddes-srwex': { debut: 'Super Robot Wars EX (SNES, 1994)', summary: 'Señor Elemental del Agua pilotado por Tytti Noorbuck, especialista en precisión y combate a distancia.', sagaLegacy: 'Icono recurrente en Masou Kishin y SRW OG: The Moon Dwellers.' },
    'zamzeed-srwex': { debut: 'Super Robot Wars EX (SNES, 1994)', summary: 'Señor Elemental de la Tierra, blindado y capaz de regenerarse al pisar terreno sólido; pilotado por Mio Sasuga.', sagaLegacy: 'El pilar defensivo del cuarteto Masou Kishin.' },
    'valsione-r-srwex': { debut: 'Super Robot Wars EX (SNES, 1994)', summary: 'Reconstrucción elegante y ultra-ágil del Valsione original que Ryune estrena como protagonista de su propia campaña.', sagaLegacy: 'Su diseño se volvió el estándar definitivo de Ryune en OG2, OGs y el anime The Inspector.' },
    'neo-granzon-srwex': { debut: '3rd Super Robot Wars (SNES, 1993)', summary: 'En SRW EX pasa de ser el jefe más temido de la historia a convertirse por única vez en una unidad secreta jugable en la ruta de Shu.', sagaLegacy: 'Un hito legendario entre veteranos de la era Super Famicom.' },
    'billbine-srwex': { debut: 'Super Robot Wars EX (SNES, 1994)', summary: 'El Aura Battler definitivo de Shou Zama debuta en la saga revolucionando el meta por su diminuto tamaño S, evasión casi intocable y daño Hyper Aura Giri.', sagaLegacy: 'Aura Battler Dunbine se convirtió en un clásico imprescindible de SRW.' },
    'goshogun-srwex': { debut: 'Super Robot Wars EX (SNES, 1994)', summary: 'Super Robot pilotado por tres pilotos (Shingo, Killy y Remy), otorgando una enorme reserva de Spirit Commands.', sagaLegacy: 'Abrió el camino para el humor y potencia de GoShogun en entregas como F, Impact y X.' }
  };
  Object.keys(exHist).forEach(function (k) { NS.UNIT_HISTORY[k] = exHist[k]; });

  NS.LORE_DB.keyCharacters.srwex = [
  {
    "name": "Masaki Andoh",
    "role": "Protagonista",
    "faction": "Langran / La Gias",
    "pilotId": "masaki-srwex",
    "importance": "Protagonista del Capítulo de Masaki en La Gias y piloto del Cybuster. Lidera la defensa del reino de Langran junto a sus familiares Shiro y Kuro."
  },
  {
    "name": "Huang Yang Long",
    "role": "Protagonista",
    "faction": "Langran / La Gias",
    "pilotId": "yanglong-srwex",
    "importance": "Exprofesor de historia y elegido del Masou Kishin de fuego Granveil. Aporta disciplina táctica y poder ofensivo flameante en La Gias."
  },
  {
    "name": "Tytti Noorbuck",
    "role": "Aliado Clave",
    "faction": "Langran / La Gias",
    "pilotId": "tytti-srwex",
    "importance": "Elegida nórdica del Masou Kishin acuático Gaddes y mentora serena de los jóvenes pilotos de Langran."
  },
  {
    "name": "Mio Sasuga",
    "role": "Aliado Clave",
    "faction": "Langran / La Gias",
    "pilotId": "mio-srwex",
    "importance": "Joven practicante de Aikido que hereda el colosal Masou Kishin terrestre Zamzeed, destacando por su carisma y resistencia."
  }
];
  NS.LORE_DB.factions.srwex = [
  {
    "name": "Reino de Langran (Masou Kishin)",
    "type": "Aliados La Gias",
    "summary": "Custodios de los cuatro Señores Elementales (Cybuster, Granveil, Gaddes y Zamzeed) que defienden La Gias."
  },
  {
    "name": "Shutedonias / Culto de Volkruss",
    "type": "Antagonistas",
    "summary": "Fuerzas invasoras y sectarios oscuros que amenazan el equilibrio del mundo subterráneo."
  }
];
  NS.LORE_DB.chronology.srwex = [
  {
    "era": "25 Mar 1994",
    "title": "Lanzamiento en Super Famicom (SNES)",
    "desc": "Primer SRW dividido en tres campañas independientes (Masaki, Ryune y Shu)."
  },
  {
    "era": "10 Jun 1999",
    "title": "Remake en SRW Complete Box (PS1)",
    "desc": "Reeditado con gráficos 32-bit y mejoras de interfaz."
  }
];
})(window);
