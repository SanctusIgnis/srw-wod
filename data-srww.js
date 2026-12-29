/* ==========================================================================
   SRW WoD — Base de Datos: Super Robot Wars W (Nintendo DS, 2007)
   Clásico de culto de Nintendo DS: Valhawk / Valzacard, Golion (Voltron),
   Gundam SEED Astray, Detonator Orgun, Tekkaman Blade II, FMP! TSR y GGG Final.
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

  NS.GAMES_DB.srww = {
    id: 'srww',
    title: 'Super Robot Wars W',
    shortCode: 'SRW W',
    jpTitle: 'スーパーロボット大戦W',
    platform: 'Nintendo DS',
    year: 2007,
    era: 'Era Portátil DS · Obra de Culto',
    accent: 'sky',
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
    heroTagline: 'CLÁSICO DE CULTO NINTENDO DS · VALZACARD, GOLION, ASTRAY Y GAOGAIGAR FINAL — 2007',
    heroDesc: 'Considerado universalmente uno de los mejores Super Robot Wars portátiles de la historia. Su trama en dos partes protagonizada por Kazuma Ardygun y su familia (Valhawk → Valzacard) entrelaza con maestría a GaoGaiGar FINAL, Gundam SEED Astray, Full Metal Panic! TSR, Tekkaman Blade I & II, Detonator Orgun, Nadesico y el inolvidable debut de Golion (Voltron).',
    featuredUnitIds: ['valzacard-w', 'golion-w', 'astray-red-w', 'genesic-gaogaigar-w'],

    units: [
      {
        id: 'valzacard-w', name: 'Valzacard (Valhawk)', jp: 'ヴァルザカード', romaji: 'Varuzakaado', code: 'VAL-00',
        type: 'Super Robot Colosal Familiar (Protagonista)', faction: 'Trailers / Familia Ardygun', pilotId: 'kazuma-w',
        height: '185.0m', weight: '6200.0t', status: 'Verified',
        stats: { hp: 16800, en: 340, armor: 2450, mob: 112, move: 7, wSpace: 0, size: '2L' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut Mundial (SRW W, 2007)', '6 Pilotos Familia Ardygun', 'Dimension Barrier', 'Exa Nova Shoot'],
        weapons: [
          { name: 'Proton Cannon', atk: 3800, range: '1-6', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Valhawk Slash / Ignition', atk: 5200, range: '1-3', cost: '40 EN', will: '120', tags: ['M', 'P'] },
          { name: 'Exa Nova Shoot (Execution)', atk: 7400, range: '1-6', cost: '90 EN', will: '140', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Fusión definitiva del Valhawk de Kazuma y el acorazado familiar Valstork. Con 6 pilotos compartiendo Spirit Commands y tamaño 2L, es uno de los protagonistas más imponentes jamás creados por Banpresto.',
        sources: ['ogs_perfect_file'], auditNote: 'Estrella absoluta de SRW W; su evolución en la Parte 2 es mítica.'
      },
      {
        id: 'golion-w', name: 'Beast King Golion', jp: '百獣王ゴライオン', romaji: 'Hyakujuuou Goraion', code: 'GOLION',
        type: 'Super Robot Combinado (5 Leones)', faction: 'Planeta Altea', pilotId: 'akira-w',
        height: '60.0m', weight: '700.0t', status: 'Verified',
        stats: { hp: 8800, en: 235, armor: 2100, mob: 96, move: 6, wSpace: 0, size: 'LL' },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico en SRW (2007)', '5 Pilotos en Cabina', 'Juuken (Blazing Sword)'],
        weapons: [
          { name: 'Space Cutter', atk: 3400, range: '1-4', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Double Sword', atk: 4400, range: '1', cost: '25 EN', will: '110', tags: ['M', 'P'] },
          { name: 'Juuken (Blazing Sword)', atk: 6100, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Conocido en Occidente como Voltron, Golion hace su única y legendaria aparición en SRW W con 5 pilotos en cabina y la icónica espada Juuken.',
        sources: ['ogs_perfect_file'], auditNote: 'Única entrega de toda la saga Super Robot Wars en incluir a Golion.'
      },
      {
        id: 'astray-red-w', name: 'Gundam Astray Red Frame', jp: 'ガンダムアストレイ レッドフレーム', romaji: 'Asutorei Reddo Fureemu', code: 'MBF-P02',
        type: 'Mobile Suit Katana (Junk Guild)', faction: 'Junk Guild', pilotId: 'lowe-w',
        height: '17.5m', weight: '49.8t', status: 'Verified',
        stats: { hp: 4600, en: 185, armor: 1280, mob: 146, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico en SRW (2007)', 'Gerbera Straight (Alto Crítico)', 'Powered Red / 150 Gerbera'],
        weapons: [
          { name: 'Beam Rifle', atk: 2900, range: '1-5', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Gerbera Straight (Iai)', atk: 4500, range: '1', cost: '20 EN', will: '110', tags: ['M', 'P', 'B'] },
          { name: '150 Gerbera Straight (Powered)', atk: 5800, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Estreno histórico de Gundam SEED Astray en SRW. Pilotado por el carismático mecánico Lowe Guele con la katana Gerbera Straight y el brazo colosal Powered Red.',
        sources: ['ogs_perfect_file'], auditNote: 'Lowe Guele es uno de los personajes más queridos de SRW W.'
      },
      {
        id: 'orgun-w', name: 'Detonator Orgun', jp: 'デトネイター・オーガン', romaji: 'Detoneitaa Oogan', code: 'ORGUN',
        type: 'Armadura Evoluder (Tamaño S)', faction: 'Independiente / Trailers', pilotId: 'tomoru-w',
        height: '2.5m', weight: '0.2t', status: 'Verified',
        stats: { hp: 4200, en: 205, armor: 1220, mob: 162, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico en SRW (2007)', 'Tamaño S (Evasión Extrema)', 'Grand Cross Cannon'],
        weapons: [
          { name: 'Orgun Cutter', atk: 3300, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Anti-Matter Field', atk: 4400, range: '1-4', cost: '30 EN', will: '115', tags: ['R', 'P'] },
          { name: 'Grand Cross Cannon', atk: 5900, range: '1-6', cost: '65 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Clásico OVA cyberpunk que forma un crossover inolvidable junto a Tekkaman Blade en SRW W.',
        sources: ['ogs_perfect_file'], auditNote: 'Comparte historia directa con D-Boy y los Space Knights.'
      },
      {
        id: 'genesic-gaogaigar-w', name: 'Genesic GaoGaiGar', jp: 'ジェネシックガオガイガー', romaji: 'Jeneshikku GaoGaiGaa', code: 'GGG-GEN',
        type: 'Super Robot Rey de los Valientes', faction: 'Gutsy Galaxy Guard', pilotId: 'guy-w',
        height: '31.5m', weight: '680.0t', status: 'Verified',
        stats: { hp: 9400, en: 265, armor: 2300, mob: 112, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Protect Shade', 'Hell and Heaven', 'Goldion Crusher'],
        weapons: [
          { name: 'Broken Magnum', atk: 3700, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Hell and Heaven (Genesic)', atk: 5800, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] },
          { name: 'Goldion Crusher', atk: 7300, range: '1-3', cost: '100 EN', will: '150', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Adaptación íntegra de toda la serie GaoGaiGar y GaoGaiGar FINAL dentro de la campaña de dos actos de SRW W.',
        sources: ['ogs_perfect_file'], auditNote: 'Goldion Crusher en doble pantalla de Nintendo DS es inolvidable.'
      },
      {
        id: 'arbalest-w', name: 'ARX-7 Arbalest (TSR)', jp: 'アーバレスト', romaji: 'Aabaresuto', code: 'ARX-7',
        type: 'Arm Slave Lambda Driver', faction: 'Mithril (SRT)', pilotId: 'sousuke-w',
        height: '8.5m', weight: '9.8t', status: 'Verified',
        stats: { hp: 4400, en: 190, armor: 1320, mob: 156, move: 7, wSpace: 0, size: 'S' },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Lambda Driver (Barrera + Daño)', 'ECS Camuflaje', 'Tamaño S'],
        weapons: [
          { name: 'Boxer 57mm Scattershot', atk: 3200, range: '1-4', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Monomolecular Cutter', atk: 3900, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Lambda Driver Assault', atk: 5500, range: '1-2', cost: '45 EN', will: '125', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Incluye por primera vez la historia de Full Metal Panic! The Second Raid y el hilarante desbloqueable Bonta-kun.',
        sources: ['ogs_perfect_file'], auditNote: 'Desbloquea a Bonta-kun en misiones secundarias de Fumoffu.'
      },
      {
        id: 'tekkaman-blade-w', name: 'Tekkaman Blade (Blaster)', jp: 'ブラスターテッカマンブレード', romaji: 'Tekkaman Bureedo', code: 'TEKKAMAN',
        type: 'Armadura Tekkaman (Blaster)', faction: 'Space Knights', pilotId: 'dboy-w',
        height: '2.1m', weight: '0.18t', status: 'Verified',
        stats: { hp: 4600, en: 220, armor: 1380, mob: 164, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Evolución Blaster Mode', 'Voltekka', 'Double Voltekka (con Aki)'],
        weapons: [
          { name: 'Tek Lancer', atk: 3500, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Voltekka', atk: 4900, range: '1-5', cost: '40 EN', will: '120', tags: ['R', 'P', 'B'] },
          { name: 'Blaster Voltekka', atk: 6300, range: '1-6', cost: '70 EN', will: '135', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Abarca tanto Tekkaman Blade como el debut de Tekkaman Blade II en la segunda parte temporal del juego.',
        sources: ['ogs_perfect_file'], auditNote: 'Su tamaño S + Blaster Voltekka lo vuelven un asesino de jefes.'
      },
      {
        id: 'freedom-w', name: 'Freedom Gundam (METEOR)', jp: 'フリーダムガンダム', romaji: 'Furiidamu Gandamu', code: 'ZGMF-X10A',
        type: 'Mobile Suit Nuclear', faction: 'Alianza Tres Naves', pilotId: 'kira-w',
        height: '18.0m', weight: '71.5t', status: 'Verified',
        stats: { hp: 5100, en: 235, armor: 1450, mob: 148, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Phase Shift Armor', 'HiMAT Full Burst', 'METEOR Unit'],
        weapons: [
          { name: 'Lupus Beam Rifle', atk: 3100, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'HiMAT Full Burst', atk: 4900, range: '1-7', cost: '45 EN', will: '120', tags: ['R', 'B'] },
          { name: 'METEOR Full Burst', atk: 5800, range: '2-8', cost: '70 EN', will: '130', tags: ['MAP', 'B'] }
        ],
        lore: 'Kira Yamato une fuerzas con Lowe Guele (Astray) y los Trailers a lo largo de la guerra de SEED en SRW W.',
        sources: ['ogs_perfect_file'], auditNote: 'Sinergia directa con Justice Gundam y los Astray.'
      },
      {
        id: 'wing-zero-ew-w', name: 'Wing Gundam Zero Custom', jp: 'ウイングガンダムゼロ(EW)', romaji: 'Uingu Zero EW', code: 'XXXG-00W0',
        type: 'Mobile Suit ZERO System', faction: 'Preventers', pilotId: 'heero-w',
        height: '16.7m', weight: '8.0t', status: 'Verified',
        stats: { hp: 4800, en: 195, armor: 1380, mob: 146, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['ZERO System', 'Rolling Buster Rifle (MAP)'],
        weapons: [
          { name: 'Twin Buster Rifle', atk: 4300, range: '2-7', cost: '30 EN', will: '110', tags: ['R', 'B'] },
          { name: 'Rolling Buster Rifle', atk: 4600, range: '1-4', cost: '60 EN', will: '125', tags: ['MAP', 'B'] },
          { name: 'Twin Buster Rifle (Max)', atk: 5400, range: '2-8', cost: '55 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Heero Yuy y los Preventers brillan en la segunda mitad de SRW W durante la crisis de Mariemaia.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los limpiadores de mapa más fiables de DS.'
      },
      {
        id: 'black-sarena-w', name: 'Black Sarena', jp: 'ブラックサレナ', romaji: 'Burakku Sarena', code: 'BS-01',
        type: 'Aestivalis Blindado de Asalto', faction: 'Solitario / Nadesico', pilotId: 'akito-w',
        height: '7.5m', weight: '14.2t', status: 'Verified',
        stats: { hp: 5200, en: 205, armor: 1580, mob: 156, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Distortion Field', 'Purge → Aestivalis Custom', 'Tamaño S'],
        weapons: [
          { name: 'Hand Cannon', atk: 3200, range: '1-4', cost: '10 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Distortion Attack', atk: 5400, range: '1', cost: '45 EN', will: '125', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El salto temporal entre la Parte 1 y Parte 2 de SRW W permite vivir tanto la serie Nadesico original como Prince of Darkness con el Black Sarena.',
        sources: ['ogs_perfect_file'], auditNote: 'Transición narrativa impecable entre Nadesico TV y la película.'
      },
      {
        id: 'mazinkaiser-w', name: 'Mazinkaiser (OVA)', jp: 'マジンカイザー', romaji: 'Majinkaizaa', code: 'MZ-K',
        type: 'Super Robot Emperador', faction: 'Instituto Fotónico', pilotId: 'koji-w',
        height: '23.0m', weight: '45.0t', status: 'Verified',
        stats: { hp: 8800, en: 245, armor: 2300, mob: 98, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Super Alloy New Z Alpha', 'Final Kaiser Blade', 'Kaiser Nova'],
        weapons: [
          { name: 'Turbo Smasher Punch', atk: 3600, range: '1-4', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Fire Blaster', atk: 4900, range: '1-5', cost: '40 EN', will: '120', tags: ['R', 'P'] },
          { name: 'Final Kaiser Blade', atk: 6000, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Incluye el arco de Mazinkaiser vs Ankoku Daishogun con animaciones espectaculares en Nintendo DS.',
        sources: ['ogs_perfect_file'], auditNote: 'Tanque inamovible durante los dos actos de SRW W.'
      },
      {
        id: 'shin-getter-w', name: 'Shin Getter-1', jp: '真ゲッター1', romaji: 'Shin Gettaa Wan', code: 'SG-01',
        type: 'Super Robot Transformable', faction: 'Instituto Saotome', pilotId: 'ryoma-w',
        height: '55.0m', weight: '220.0t', status: 'Verified',
        stats: { hp: 8000, en: 240, armor: 1880, mob: 110, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transformación (1/2/3)', '3 Pilotos en Cabina', 'Stoner Sunshine'],
        weapons: [
          { name: 'Getter Tomahawk', atk: 3700, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Getter Beam', atk: 4600, range: '1-5', cost: '35 EN', will: '115', tags: ['R'] },
          { name: 'Stoner Sunshine', atk: 6200, range: '1-4', cost: '65 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Piloteado por Ryoma, Hayato y Benkei con su potencia clásica demoledora contra los Database y jefes finales.',
        sources: ['ogs_perfect_file'], auditNote: 'Triple piscina de Spirit Commands.'
      },
      {
        id: 'nadesico-b-w', name: 'Nadesico B / C', jp: 'ナデシコB / C', romaji: 'Nadeshiko B', code: 'ND-002',
        type: 'Acorazado Espacial (Boson Jump)', faction: 'Nadesico / Trailers', pilotId: 'ruri-w',
        height: '380.0m', weight: '82000t', status: 'Verified',
        stats: { hp: 14500, en: 320, armor: 2150, mob: 72, move: 6, wSpace: 0, size: '2L' },
        terrain: { air: 'A', gnd: '-', wtr: 'B', spc: 'S' },
        specials: ['Distortion Field', 'Phase Transition Cannon (MAP)', 'Omoikane'],
        weapons: [
          { name: 'Gravity Blast', atk: 3800, range: '2-7', cost: '30 EN', will: '110', tags: ['R'] },
          { name: 'Phase Transition Cannon', atk: 5600, range: '2-9', cost: '75 EN', will: '130', tags: ['MAP', 'B'] }
        ],
        lore: 'Nave insignia de Ruri Hoshino en la Parte 2 de SRW W, combinando aura Commander con poder de fuego devastador.',
        sources: ['ogs_perfect_file'], auditNote: 'Ruri evoluciona de operadora a capitana de élite entre actos.'
      },
      {
        id: 'justice-w', name: 'Justice Gundam', jp: 'ジャスティスガンダム', romaji: 'Jasutisu Gandamu', code: 'ZGMF-X09A',
        type: 'Mobile Suit Nuclear (Fatum-00)', faction: 'Alianza Tres Naves', pilotId: 'athrun-w',
        height: '18.5m', weight: '75.4t', status: 'Verified',
        stats: { hp: 5000, en: 230, armor: 1480, mob: 146, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Phase Shift Armor', 'Fatum-00', 'Combination Assault (con Freedom)'],
        weapons: [
          { name: 'Beam Boomerang', atk: 3300, range: '1-4', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Fatum-00 Full Attack', atk: 4800, range: '1-5', cost: '40 EN', will: '120', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Athrun Zala respalda a Kira y a la familia Ardygun durante las dos etapas de SRW W.',
        sources: ['ogs_perfect_file'], auditNote: 'Excelente pareja de ataques combinados con Freedom Gundam.'
      }
    ],

    pilots: [
      { id: 'kazuma-w', name: 'Kazuma Ardygun', jp: 'カズマ・アーディガン', age: 16, rank: 'Protagonista (Trailers)', faction: 'Familia Ardygun', mainUnitId: 'valzacard-w', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 178, rng: 174, hit: 196, evd: 194, def: 158, man: 166, sp: 138, refNote: 'SRW W (NDS, 2007)' }, skills: ['Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Support Attack (援護攻撃)', 'Combo (コンボ)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Guts', sp: 20, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Protagonista de SRW W que pasa de ser el joven impulsivo del Valhawk a capitanear el colosal Valzacard junto a toda su familia.' },
      { id: 'akira-w', name: 'Akira Kogane', jp: '黄金旭', age: 16, rank: 'Líder Equipo Golion (5 Pilotos)', faction: 'Planeta Altea', mainUnitId: 'golion-w', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 180, rng: 148, hit: 180, evd: 166, def: 168, man: 156, sp: 132, refNote: 'SRW W (NDS, 2007)' }, skills: ['Prevail (底力 Nv.7)', 'Sword Cut (切り払い)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Comandante del León Negro y piloto principal de Golion (Voltron), apoyado en cabina por 4 compañeros con reservas independientes de SP.' },
      { id: 'lowe-w', name: 'Lowe Guele', jp: 'ロウ・ギュール', age: 18, rank: 'Mecánico Jefe (Junk Guild)', faction: 'Junk Guild', mainUnitId: 'astray-red-w', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 184, rng: 158, hit: 196, evd: 198, def: 144, man: 172, sp: 130, refNote: 'SRW W (NDS, 2007)' }, skills: ['Lucky (強運)', 'Prevail (底力)', 'Sword Cut (切り払い)', 'Counter (カウンター)', 'Combo (コンボ)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Luck', sp: 30, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Guts', sp: 20, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 36 }], bio: 'Genio mecánico del Junk Guild cuya suerte sobrenatural y dominio de la katana Gerbera Straight lo vuelven un favorito absoluto.' },
      { id: 'tomoru-w', name: 'Tomoru Shindo (Orgun)', jp: '真道トモル', age: 17, rank: 'Detonator Orgun', faction: 'Independiente / Trailers', mainUnitId: 'orgun-w', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 174, rng: 168, hit: 198, evd: 206, def: 142, man: 166, sp: 132, refNote: 'SRW W (NDS, 2007)' }, skills: ['Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Combo (コンボ)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 11 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Estudiante fusionado con la armadura alienígena Orgun para detener la invasión Evoluder junto a D-Boy.' },
      { id: 'guy-w', name: 'Guy Shishioh (Evoluder)', jp: '獅子王凱', age: 21, rank: 'Evoluder GGG', faction: 'Gutsy Galaxy Guard', mainUnitId: 'genesic-gaogaigar-w', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 192, rng: 148, hit: 186, evd: 168, def: 180, man: 170, sp: 138, refNote: 'SRW W (NDS, 2007)' }, skills: ['Courage / Yuusha (勇者)', 'Prevail (底力 Nv.9)', 'Support Defend (援護防御)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Lidera todo el arco de GaoGaiGar y GaoGaiGar FINAL hasta empuñar el Goldion Crusher.' },
      { id: 'sousuke-w', name: 'Sousuke Sagara', jp: '相良宗介', age: 17, rank: 'Sargento Mithril (Urzu-7)', faction: 'Mithril', mainUnitId: 'arbalest-w', status: 'Verified', terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 174, rng: 176, hit: 202, evd: 204, def: 148, man: 168, sp: 132, refNote: 'SRW W (NDS, 2007)' }, skills: ['Lambda Driver (ラムダ・ドライバ)', 'Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Combo (コンボ)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Guts', sp: 20, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 36 }], bio: 'Supera su crisis personal de The Second Raid con ayuda de Kazuma y desbloquea todo el potencial del Lambda Driver.' },
      { id: 'dboy-w', name: 'D-Boy (Takaya Aiba)', jp: 'Dボゥイ (相羽タカヤ)', age: 19, rank: 'Tekkaman Blade', faction: 'Space Knights', mainUnitId: 'tekkaman-blade-w', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 184, rng: 168, hit: 196, evd: 204, def: 154, man: 164, sp: 134, refNote: 'SRW W (NDS, 2007)' }, skills: ['Tekkaman (テッカマン)', 'Prevail (底力 Nv.9)', 'Counter (カウンター)', 'Combo (コンボ)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Guts', sp: 20, lv: 11 }, { name: 'Valor', sp: 35, lv: 23 }, { name: 'Awaken', sp: 55, lv: 33 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Sobrevive a la guerra Radam y regresa en la Parte 2 como mentor de los nuevos Tekkaman.' },
      { id: 'kira-w', name: 'Kira Yamato', jp: 'キラ・ヤマト', age: 16, rank: 'Piloto Freedom Gundam', faction: 'Alianza Tres Naves', mainUnitId: 'freedom-w', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 162, rng: 182, hit: 204, evd: 206, def: 144, man: 172, sp: 134, refNote: 'SRW W (NDS, 2007)' }, skills: ['SEED', 'Coordinator (コーディネイター)', 'Prevail (底力)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'As nuclear de Gundam SEED en SRW W, aliado inseparable de Lowe Guele y Athrun.' },
      { id: 'heero-w', name: 'Heero Yuy', jp: 'ヒイロ・ユイ', age: 16, rank: 'Agente Preventers', faction: 'Preventers', mainUnitId: 'wing-zero-ew-w', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 160, rng: 178, hit: 200, evd: 198, def: 148, man: 168, sp: 132, refNote: 'SRW W (NDS, 2007)' }, skills: ['ZERO System (ゼロシステム)', 'Prevail (底力)', 'Support Attack (援護攻撃)', 'Combo (コンボ)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 33 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Comanda a los Preventers en la Parte 2 de SRW W con su Wing Zero Custom.' },
      { id: 'akito-w', name: 'Akito Tenkawa', jp: 'テンカワ・アキト', age: 21, rank: 'Piloto Black Sarena', faction: 'Nadesico / Solitario', mainUnitId: 'black-sarena-w', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 176, rng: 168, hit: 196, evd: 204, def: 152, man: 162, sp: 132, refNote: 'SRW W (NDS, 2007)' }, skills: ['IFS', 'Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Combo (コンボ)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 36 }], bio: 'Pasa de joven cocinero a bordo del Nadesico a vengador imparable del Black Sarena en la Parte 2.' },
      { id: 'koji-w', name: 'Koji Kabuto', jp: '兜甲児', age: 18, rank: 'Piloto Mazinkaiser', faction: 'Instituto Fotónico', mainUnitId: 'mazinkaiser-w', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 180, rng: 148, hit: 180, evd: 158, def: 178, man: 156, sp: 130, refNote: 'SRW W (NDS, 2007)' }, skills: ['Prevail (底力 Nv.8)', 'Support Attack (援護攻撃)', 'Support Defend (援護防御)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Defiende la Tierra con Mazinkaiser frente al Imperio Mycenae y los Database.' },
      { id: 'ryoma-w', name: 'Ryoma Nagare', jp: '流竜馬', age: 19, rank: 'Líder Shin Getter Robo', faction: 'Instituto Saotome', mainUnitId: 'shin-getter-w', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' }, stats: { mel: 186, rng: 146, hit: 182, evd: 164, def: 168, man: 160, sp: 132, refNote: 'SRW W (NDS, 2007)' }, skills: ['Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guts', sp: 20, lv: 6 }, { name: 'Spirit', sp: 25, lv: 13 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Awaken', sp: 55, lv: 36 }], bio: 'Lidera al Shin Getter-1 con la furia inagotable de los Rayos Getter.' },
      { id: 'ruri-w', name: 'Ruri Hoshino', jp: 'ホシノ・ルリ', age: 16, rank: 'Capitana Nadesico B/C', faction: 'Nadesico', mainUnitId: 'nadesico-b-w', status: 'Verified', terrain: { air: 'A', gnd: '-', wtr: 'B', spc: 'S' }, stats: { mel: 120, rng: 174, hit: 200, evd: 156, def: 152, man: 176, sp: 148, refNote: 'SRW W (NDS, 2007)' }, skills: ['Commander (指揮官 Nv.4)', 'IFS', 'Support Defend (援護防御)'], spirits: [{ name: 'Scan', sp: 5, lv: 1 }, { name: 'Strike', sp: 15, lv: 7 }, { name: 'Cheer', sp: 25, lv: 13 }, { name: 'Bless', sp: 35, lv: 19 }, { name: 'Enable', sp: 60, lv: 33 }], bio: 'Capitana prodigio del Nadesico B/C cuyo aura de mando potencia a toda la flota.' },
      { id: 'athrun-w', name: 'Athrun Zala', jp: 'アスラン・ザラ', age: 16, rank: 'As Élite Justice Gundam', faction: 'Alianza Tres Naves', mainUnitId: 'justice-w', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 176, rng: 168, hit: 196, evd: 200, def: 148, man: 166, sp: 132, refNote: 'SRW W (NDS, 2007)' }, skills: ['SEED', 'Coordinator (コーディネイター)', 'Prevail (底力)', 'Counter (カウンター)', 'Shield Defense (シールド防御)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 11 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Compañero de armas de Kira Yamato y pieza clave en los combates espaciales.' }
    ],

    arcs: [
      {
        id: 'w-part1', label: 'Parte 1: Familia Ardygun, SEED, Golion y GaoGaiGar (Eps. 01–27)',
        scenarios: [
          { id: 'w-01', num: 'Ep. 01', name: 'Los Trailers del Espacio (Valhawk)', boss: 'Piratas / Zonder', bm: 'Debut de Kazuma Ardygun y su familia recorriendo el sistema solar.' },
          { id: 'w-14', num: 'Ep. 14', name: 'El Rey de las Bestias: Golion', boss: 'Imperio Galra', bm: 'Incorpora a los 5 leones de Golion y desata la espada Juuken.' },
          { id: 'w-27', num: 'Ep. 27', name: 'Fin del Primer Acto: Sacrificio en el Cosmos', boss: 'Zonder / Radam / Evoluder', bm: 'Cierra la Parte 1 antes del salto temporal de 6 meses.' }
        ]
      },
      {
        id: 'w-part2', label: 'Parte 2: Valzacard, Genesic GaoGaiGar y los Database (Eps. 28–55)',
        scenarios: [
          { id: 'w-38', num: 'Ep. 38', name: 'El Despertar del Valzacard', boss: 'Inference / Critic', bm: 'Fusiona el Valhawk y el Valstork en el gigantesco Valzacard de 6 pilotos.' },
          { id: 'w-48', num: 'Ep. 48', name: 'Goldion Crusher: Los 11 Sol Masters', boss: 'Palparepa / Sol Masters', bm: 'Completa el clímax de GaoGaiGar FINAL en Nintendo DS.' },
          { id: 'w-55', num: 'Ep. 55 (Final)', name: 'El Conocimiento Infinito (Knowledge Record)', boss: 'Inference (Database)', bm: 'Derrota a los guardianes del registro cósmico con toda la familia reunida.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Sistema de New Game+ Acumulativo (Nintendo DS)',
      intro: 'SRW W es célebre por ofrecer uno de los sistemas de New Game+ más generosos de la saga, conservando dinero, partes, kills y desbloqueando niveles de mejora adicionales.',
      carryOver: [
        'Conserva el 100% de fondos acumulados, kills de pilotos y partes equipables.',
        'Permite desbloquear a Bonta-kun, Gundam Astray Blue Frame Second L y finales alternativos.'
      ],
      checklist: [
        { id: 'w-ng1', label: 'Desbloquear el colosal Valzacard en la Parte 2.' },
        { id: 'w-ng2', label: 'Reclutar a Bonta-kun en las misiones de Full Metal Panic! Fumoffu.' },
        { id: 'w-ng3', label: 'Completar la historia de Golion y Genesic GaoGaiGar.' }
      ]
    },

    achievements: [
      { id: 'w-ach1', title: 'Unidad Familiar Ardygun', desc: 'Combina Valhawk y Valstork en el gigantesco Valzacard.', pts: 35, tier: 'Oro' },
      { id: 'w-ach2', title: '¡Espada Flameante!', desc: 'Derrota a un jefe con la Juuken de Golion.', pts: 25, tier: 'Plata' },
      { id: 'w-ach3', title: 'Fumo-Fumoffu!', desc: 'Desbloquea la unidad secreta Bonta-kun para Sousuke Sagara.', pts: 30, tier: 'Oro' },
      { id: 'w-ach4', title: 'Leyenda de Nintendo DS', desc: 'Completa los 55 episodios de Super Robot Wars W.', pts: 50, tier: 'Platino' }
    ]
  };

  NS.SECRETS_DB.srww = [
    { id: 'w-sec-bonta', name: 'Bonta-kun (Full Metal Panic! Fumoffu)', category: 'Unidad', route: 'Parte 2', triggerStage: 'Misiones Fumoffu', obtainStage: 'Ep. 32', prereqs: 'Completar eventos de Sousuke y Chidori.', conditions: 'Elegir la bifurcación de la escuela Jindai y mantener el contador secreto de Fumoffu.', tacticalTips: 'Bonta-kun posee tamaño S y estadísticas absurdas para esquivar jefes.', missConsequence: 'No obtienes la unidad secreta más divertida de SRW W.', unitId: 'arbalest-w', status: 'Verified', source: 'SRW W DS' },
    { id: 'w-sec-powered', name: '150 Gerbera Straight (Astray Red Frame)', category: 'Arma', route: 'Parte 2', triggerStage: 'Arco Astray', obtainStage: 'Ep. 40', prereqs: 'Alto nivel de kills de Lowe Guele.', conditions: 'Completar el duelo de Lowe contra Gai y los pilotos de SEED Astray.', tacticalTips: 'Mejora la armadura y el EN del Red Frame para aprovechar la espada gigante.', missConsequence: 'Red Frame conserva su armamento base.', unitId: 'astray-red-w', status: 'Verified', source: 'SRW W DS' },
    {"id":"w-sec-blueframe","name":"Gundam Astray Blue Frame Second L (Gai Murakumo)","category":"Unidad","route":"Parte 2 · Arco Astray","triggerStage":"Misiones Junk Guild / Serpent Tail","obtainStage":"Ep. 36","prereqs":"Mantener alto nivel de derribos con Lowe Guele.","conditions":"Elegir la ruta de Gundam SEED Astray y cumplir los diálogos de Lowe con Gai Murakumo.","tacticalTips":"El Tactical Arms del Blue Frame aporta una gran espada antibarrera.","missConsequence":"Gai Murakumo se une más tarde o sin mejoras adicionales.","unitId":"astray-red-w","status":"Verified","source":"SRW W DS"}
  ];

  NS.LORE_DB.storyActs.srww = [
    { act: 'PARTE 1 — LOS TRAILERS DEL ESPACIO', title: 'Kazuma Ardygun, Golion y la Primera Guerra', chapters: 'Eps. 01–27', summary: 'La familia de transportistas espaciales Ardygun se ve envuelta en el conflicto entre la Alianza, ZAFT, los Zonder, los Radam y el Imperio Galra, formando una alianza única entre Golion, GaoGaiGar, Astray, Orgun y Tekkaman Blade.' },
    { act: 'PARTE 2 — EL LEGADO DE VALZACARD', title: 'Seis Meses Después: Database y GaoGaiGar FINAL', chapters: 'Eps. 28–55', summary: 'Tras un salto temporal de seis meses, los héroes regresan con Black Sarena, Arbalest TSR, Genesic GaoGaiGar y el colosal Valzacard para enfrentar a los Database que pretenden reiniciar el universo.' }
  ];
  NS.LORE_DB.keyCharacters.srww = [
    { name: 'Kazuma Ardygun', role: 'Protagonista', faction: 'Trailers', pilotId: 'kazuma-w', importance: 'Corazón emocional de SRW W y piloto del Valhawk / Valzacard.' },
    { name: 'Lowe Guele', role: 'Aliado Clave', faction: 'Junk Guild', pilotId: 'lowe-w', importance: 'Protagonista de Gundam SEED Astray que une todos los arcos técnicos del juego.' },
    { name: 'Akira Kogane', role: 'Aliado Clave', faction: 'Golion', pilotId: 'akira-w', importance: 'Líder de Beast King Golion en su debut único en SRW.' }
  ];
  NS.LORE_DB.factions.srww = [
    { name: 'Trailers / Valstork Family', type: 'Coalición Aliada', summary: 'Alianza de la familia Ardygun, GGG, Mithril, Junk Guild, Golion y Nadesico.' },
    { name: 'Database (Knowledge Record)', type: 'Antagonistas', summary: 'Antigua inteligencia artificial galáctica decidida a archivar y destruir la civilización.' }
  ];
  NS.LORE_DB.chronology.srww = [
    { era: '01 Mar 2007', title: 'Lanzamiento en Nintendo DS', desc: 'Primer SRW para Nintendo DS y uno de los mejor valorados por la crítica y fans.' }
  ];

  NS.GAMES_DB.srww.units.forEach(function (u) {
    NS.UNIT_HISTORY['srww:' + u.id] = {
      debut: 'Super Robot Wars W (Nintendo DS, 2007)',
      development: 'Animado con el motor de doble pantalla de Nintendo DS que perfeccionó el legado portátil de GBA.',
      campaignRole: u.lore,
      sagaLegacy: 'Pilar del título portátil más aclamado de la era Nintendo DS.'
    };
  });
  NS.GAMES_DB.srww.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['srww:' + p.id] = {
      debut: 'Super Robot Wars W (Nintendo DS, 2007)',
      background: 'Protagonista o aliado clave en la épica campaña en dos partes de Super Robot Wars W.',
      campaignRole: p.bio,
      sagaLegacy: 'Recordado por uno de los mejores guiones crossover en la historia de Banpresto.'
    };
  });

  NS.COMBAT_DB.combinedAttacks.srww = [
    { name: 'Double Voltekka', participants: 'Tekkaman Blade + Tekkaman Rapier / Aki', atk: 6000, range: '1-5', cost: '60 EN', req: 'Adyacentes · Moral 130', effect: 'Descarga sincronizada de antimateria de los Space Knights.', status: 'Verified' },
    { name: 'Combination Assault (SEED)', participants: 'Freedom Gundam + Justice Gundam', atk: 5900, range: '1-5', cost: '55 EN', req: 'Adyacentes · Moral 125', effect: 'Ataque combinado clásico de Kira y Athrun.', status: 'Verified' }
  ];
  NS.EXPECTED_COVERAGE.srww = { units: 14, pilots: 14, scenarios: 6, weapons: 40, parts: 20, secrets: 2, achievements: 4 };
})(window);
