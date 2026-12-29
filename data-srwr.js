/* =============================================================================
 * SRW WoD — BASE DE DATOS CANÓNICA: SUPER ROBOT WARS REVERSAL / R (GBA, 2002)
 * Segunda entrega de Game Boy Advance. Introduce el viaje en el tiempo con el
 * Time Flow Engine, a los hermanos Raul y Fiona Gureden con el versátil
 * Excellence (6 frames intercambiables), el debut histórico de GEAR Fighter
 * Dendoh y la película Nadesico: Prince of Darkness (Black Sarena).
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {}, glossary: [], evolution: [] };

  NS.GAMES_DB.srwr = {
    id: 'srwr',
    shortCode: 'SRW R',
    title: 'Super Robot Wars Reversal (R)',
    jpTitle: 'スーパーロボット大戦R',
    platform: 'Game Boy Advance',
    year: 2002,
    developer: 'AI / Banpresoft',
    publisher: 'Banpresto',
    accent: 'sky',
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
    heroTagline: 'VIAJE TEMPORAL EN GBA · EXCELLENCE (6 FRAMES), GEAR FIGHTER DENDOH Y BLACK SARENA (2002)',
    heroDesc: 'Lanzado en agosto de 2002 para Game Boy Advance, SRW R (“Reversal”) sumerge a Raul y Fiona Gureden en un salto de 5 años hacia el pasado para cambiar tragedias históricas usando el Excellence y sus 6 armaduras intercambiables. Estrenó a GEAR Fighter Dendoh y al aclamado Black Sarena de Nadesico: The Prince of Darkness.',
    featuredUnitIds: ['excellence-srwr', 'dendoh-srwr', 'black-sarena-srwr', 'gundam-dx-srwr'],
    featuredPilotIds: ['raul-srwr', 'fiona-srwr', 'hokuto-srwr', 'akito-srwr'],

    units: [
      {
        id: 'excellence-srwr', name: 'Excellence (Striker / Eternal)', code: 'EXL-01', jp: 'エクサランス', romaji: 'Ekusaransu', aliases: ['Excellence Striker', 'Excellence Eternal'],
        type: 'Personal Trooper Modular (Debut SRW R)', faction: 'Mizuho / Londo Bell', pilotId: 'raul-srwr',
        height: '19.8m', weight: '51.2t', status: 'Verified',
        stats: { hp: 4800, en: 215, armor: 1320, mob: 138, move: 7, wSpace: 0, size: 'M', cost: 6800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico SRW R (2002)', '6 Frames (Striker/Flyer/Diver/Cosmo/Lightning/Eternal)', 'Time Flow Engine'],
        weapons: [
          { name: 'Plasma Sword', atk: 2350, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Fairy Raid', atk: 3400, range: '1-4', cost: '25 EN', will: '110', tags: ['R', 'P'] },
          { name: 'Grand Plasma Cutter (Eternal)', atk: 4950, range: '1-4', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Máquina insignia de Raul Gureden equipada con el motor temporal Time Flow Engine. Su concepto único permite cambiar de chasis antes de cada misión (aéreo, submarino, espacial, artillería o el supremo Frame Eternal), marcando un hito en la personalización de originales.',
        sources: ['ogs_perfect_file'], auditNote: 'Posteriormente canonizado en el universo Original Generation (SRW OG Gaiden).'
      },
      {
        id: 'excellence-fiona-srwr', name: 'Excellence Lightning / Rescue', code: 'EXL-02', jp: 'エクサランス・ライトニング', romaji: 'Ekusaransu Raitoningu', aliases: ['Excellence Fiona'],
        type: 'Personal Trooper Modular (Debut SRW R)', faction: 'Mizuho / Londo Bell', pilotId: 'fiona-srwr',
        height: '19.8m', weight: '50.8t', status: 'Verified',
        stats: { hp: 4600, en: 220, armor: 1260, mob: 142, move: 7, wSpace: 0, size: 'M', cost: 6600 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico SRW R (2002)', 'Frame Rescue (Repara/Reabastece)', 'Frame Lightning (Energía)', 'Time Flow Engine'],
        weapons: [
          { name: 'Reactor Smasher', atk: 2800, range: '1-5', cost: '20 EN', will: '105', tags: ['R'] },
          { name: 'Eternal Burst', atk: 4850, range: '1-5', cost: '60 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Configuración alternativa de Fiona Gureden especializada en ataque energético a media/larga distancia o soporte táctico completo mediante el Frame Rescue.',
        sources: ['ogs_perfect_file'], auditNote: 'Elegible desde el inicio al escoger a Fiona como protagonista.'
      },
      {
        id: 'dendoh-srwr', name: 'GEAR Fighter Dendoh', code: 'GEAR-01', jp: 'GEAR戦士電童', romaji: 'Gia Senshi Dendou', aliases: ['Dendoh'],
        type: 'Super Robot (Debut Histórico SRW R)', faction: 'GEAR / Londo Bell', pilotId: 'hokuto-srwr',
        height: '20.0m', weight: '75.0t', status: 'Verified',
        stats: { hp: 5100, en: 255, armor: 1380, mob: 132, move: 7, wSpace: 0, size: 'M', cost: 7200 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Absoluto de Dendoh en SRW (2002)', '6 Data Weapons Intercambiables', '2 Pilotos (Hokuto + Ginga)', 'Batería EN'],
        weapons: [
          { name: 'Shippuu Gekiryuu Kyaku', atk: 2650, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Unicorn Drill / Dragon Flare', atk: 3900, range: '1-4', cost: '40 EN', will: '115', tags: ['M', 'P', 'B'] },
          { name: 'Akatsuki no Oodachi (Final Attack)', atk: 5400, range: '1', cost: '80 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'La gran estrella debutante de Super Robot Wars R. Pilotado por los niños Hokuto y Ginga, Dendoh equipa armas bestiales vivientes (Data Weapons) y desata el espectacular Akatsuki no Oodachi.',
        sources: ['ogs_perfect_file'], auditNote: 'Sus animaciones de patadas turbo y Data Weapons fueron un referente técnico en GBA.'
      },
      {
        id: 'master-gundam-srwr', name: 'Master Gundam', code: 'GF13-001NHII', jp: 'マスターガンダム', romaji: 'Masuta Gandamu', aliases: ['Master Asia'],
        type: 'Mobile Fighter Secreto', faction: 'Escuela del Este Invencible', pilotId: 'master-asia-srwr',
        height: '16.7m', weight: '21.1t', status: 'Verified',
        stats: { hp: 5300, en: 225, armor: 1420, mob: 148, move: 8, wSpace: 0, size: 'M', cost: 7600 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Unidad Secreta de Paradoja Temporal', 'Darkness Finger', 'Sekiha Tenkyoken', 'Combo con God Gundam'],
        weapons: [
          { name: 'Master Cloth', atk: 2600, range: '1-3', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Darkness Finger', atk: 4300, range: '1', cost: '35 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Choukyuu Haou Deneidan (con Domon)', atk: 5750, range: '1-4', cost: '60 EN', will: '135', tags: ['M', 'P', 'COMB', 'B'] }
        ],
        lore: 'Gracias al salto temporal de 5 años en SRW R, Domon Kasshu tiene la oportunidad de salvar a su maestro Touhou Fuhai y combatir hombro con hombro con el legendario Master Gundam.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los reclutamientos más celebrados de SRW R.'
      },
      {
        id: 'black-sarena-srwr', name: 'Black Sarena', code: 'AEV-00B', jp: 'ブラックサレナ', romaji: 'Burakku Sarena', aliases: ['Prince of Darkness'],
        type: 'Real Robot Pesado (Debut SRW R)', faction: 'Akito Tenkawa (Solitario)', pilotId: 'akito-srwr',
        height: '7.5m', weight: '16.8t', status: 'Verified',
        stats: { hp: 4600, en: 205, armor: 1540, mob: 146, move: 8, wSpace: 0, size: 'S', cost: 7000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico Prince of Darkness', 'Distortion Field', 'Armadura Purgable (2ª Vida en Aestivalis Custom)'],
        weapons: [
          { name: 'Hand Cannon', atk: 2450, range: '1-4', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Distortion Attack', atk: 4450, range: '1', cost: '45 EN', will: '120', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El legendario "Fantasma Negro" pilotado por un Akito Tenkawa endurecido. En SRW R combina tamaño S, altísima armadura, Distortion Field y la capacidad de purgar su coraza si cae destruido para seguir luchando en su Aestivalis Custom.',
        sources: ['ogs_perfect_file'], auditNote: 'Universalmente considerado uno de los mejores mechas de todo SRW R.'
      },
      {
        id: 'nadesico-b-srwr', name: 'Nadesico B / C', code: 'ND-001B', jp: 'ナデシコB', romaji: 'Nadeshiko Bii', aliases: ['Nadesico C'],
        type: 'Acorazado Espacial (Debut PoD)', faction: 'Nergal / Londo Bell', pilotId: 'ruri-srwr',
        height: '215.0m', weight: '12000.0t', status: 'Verified',
        stats: { hp: 13200, en: 255, armor: 1720, mob: 82, move: 6, wSpace: 0, size: 'LL', cost: 11000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Distortion Field', 'Phase Transition Cannon (MAP)', 'Boson Jump', 'Soporte Aestivalis'],
        weapons: [
          { name: 'Gravity Blast', atk: 3600, range: '2-8', cost: '45 EN', will: '115', tags: ['R'] },
          { name: 'Phase Transition Cannon', atk: 4400, range: '1-10', cost: '85 EN', will: '130', tags: ['MAP', 'B'] }
        ],
        lore: 'Bajo el mando de la joven capitana Ruri Hoshino, la renovada Nadesico B despliega el temible Phase Transition Cannon para abrir paso en la lucha contra los Sucesores Marcianos.',
        sources: ['ogs_perfect_file'], auditNote: 'La mejor nave nodriza ofensiva de Game Boy Advance.'
      },
      {
        id: 'god-gundam-srwr', name: 'God Gundam', code: 'GF13-017NJII', jp: 'ゴッドガンダム', romaji: 'Goddo Gandamu', aliases: ['Burning Gundam'],
        type: 'Mobile Fighter', faction: 'Shuffle Alliance', pilotId: 'domon-srwr',
        height: '16.6m', weight: '20.6t', status: 'Verified',
        stats: { hp: 5000, en: 215, armor: 1360, mob: 142, move: 7, wSpace: 0, size: 'M', cost: 6500 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Hyper Mode (Moral 120+)', 'Bunshin', 'Sekiha Love-Love Tenkyoken (COMB)'],
        weapons: [
          { name: 'Bakunetsu God Finger', atk: 4100, range: '1', cost: '35 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Sekiha Love-Love Tenkyoken', atk: 5500, range: '1-4', cost: '65 EN', will: '135', tags: ['R', 'COMB', 'B'] }
        ],
        lore: 'Domon Kasshu regresa en SRW R con animaciones renovadas y la oportunidad histórica de cambiar el destino de la Shuffle Alliance gracias al salto temporal.',
        sources: ['ogs_perfect_file'], auditNote: 'Excelente matador de jefes junto a Rising Gundam (Rain).'
      },
      {
        id: 'gundam-dx-srwr', name: 'Gundam Double X', code: 'GX-9901-DX', jp: 'ガンダムダブルエックス', romaji: 'Gandamu Daburu Ekkusu', aliases: ['Gundam DX'],
        type: 'Mobile Suit (After War)', faction: 'Freeden / Londo Bell', pilotId: 'garrod-srwr',
        height: '17.0m', weight: '7.8t', status: 'Verified',
        stats: { hp: 4600, en: 215, armor: 1380, mob: 142, move: 8, wSpace: 0, size: 'M', cost: 7200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Twin Satellite Cannon (MAP)', 'Acoplamiento G-Falcon', 'Tiffa Co-Piloto'],
        weapons: [
          { name: 'Buster Rifle', atk: 2700, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Twin Satellite Cannon', atk: 5400, range: '1-10', cost: 'Carga Lunar', will: '120', tags: ['R', 'MAP', 'B'] }
        ],
        lore: 'Garrod Ran y la tripulación de la Freeden debutan en Game Boy Advance con todo el esplendor del Twin Satellite Cannon.',
        sources: ['ogs_perfect_file'], auditNote: 'Recuerda desplegarlo siempre que haya Luna visible en el escenario.'
      },
      {
        id: 'wing-zero-ew-srwr', name: 'Wing Gundam Zero Custom (EW)', code: 'XXXG-00W0', jp: 'ウイングガンダムゼロカスタム', romaji: 'Uingu Zero EW', aliases: ['Wing Zero EW'],
        type: 'Real Robot (Sistema ZERO)', faction: 'Preventers', pilotId: 'heero-srwr',
        height: '16.7m', weight: '8.0t', status: 'Verified',
        stats: { hp: 4500, en: 220, armor: 1320, mob: 148, move: 8, wSpace: 0, size: 'M', cost: 7200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Sistema ZERO', 'Rolling Buster Rifle MAP', 'Zero System +20 stats'],
        weapons: [
          { name: 'Twin Buster Rifle', atk: 4300, range: '2-7', cost: '50 EN', will: '115', tags: ['R', 'B'] },
          { name: 'Rolling Buster Rifle', atk: 3650, range: '1-4', cost: '70 EN', will: '125', tags: ['MAP'] }
        ],
        lore: 'Heero Yuy aporta la elegancia letal de Endless Waltz por primera vez en Game Boy Advance.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los mejores limpiadores de escuadrones con Rolling Buster Rifle.'
      },
      {
        id: 'daitarn-3-srwr', name: 'Daitarn 3', code: 'DT-03', jp: 'ダイターン3', romaji: 'Daitaan Surii', aliases: ['Daitarn'],
        type: 'Super Robot Colosal', faction: 'Fundación Haran', pilotId: 'banjo-srwr',
        height: '120.0m', weight: '800.0t', status: 'Verified',
        stats: { hp: 6200, en: 215, armor: 1620, mob: 92, move: 6, wSpace: 0, size: 'LL', cost: 6800 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['120m (Bono Daño Tamaño)', 'Sun Attack (Reduce Armadura)', 'Combo con Zambot 3'],
        weapons: [
          { name: 'Daitarn Fan', atk: 2600, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Sun Attack', atk: 4650, range: '1-5', cost: '50 EN', will: '125', tags: ['R', 'B'] }
        ],
        lore: 'Banjo Haran vuelve a brillar en GBA ejecutando el ataque combinado solar junto a Zambot 3.',
        sources: ['ogs_perfect_file'], auditNote: 'Su Sun Attack sigue siendo excelente abridor contra jefes con alto blindaje.'
      },
      {
        id: 'zambot-3-srwr', name: 'Zambot 3', code: 'ZB-03', jp: 'ザンボット3', romaji: 'Zanbotto Surii', aliases: ['Zambot'],
        type: 'Super Robot Combinado (3 Pilotos)', faction: 'Familia Jin', pilotId: 'kappei-srwr',
        height: '60.0m', weight: '700.0t', status: 'Verified',
        stats: { hp: 5600, en: 210, armor: 1520, mob: 96, move: 6, wSpace: 0, size: 'L', cost: 6000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['3 Pilotos', 'Zambot Moon Attack', 'Combo con Daitarn 3'],
        weapons: [
          { name: 'Zambot Cutter', atk: 2450, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Zambot Moon Attack', atk: 4550, range: '1-5', cost: '55 EN', will: '125', tags: ['R', 'B'] }
        ],
        lore: 'La familia Jin forma pareja destructiva con Daitarn 3 en la lucha contra el Imperio Gaizok y Duminas.',
        sources: ['ogs_perfect_file'], auditNote: '3 barras de Spirit Commands en un solo chasis Super Robot.'
      },
      {
        id: 'combattler-v-srwr', name: 'Combattler V', code: 'CB-V', jp: 'コン・バトラーV', romaji: 'Kon Batoraa Bui', aliases: ['Combattler'],
        type: 'Super Robot Combinado (5 Pilotos)', faction: 'Nambara Connection', pilotId: 'hyouma-srwr',
        height: '57.0m', weight: '550.0t', status: 'Verified',
        stats: { hp: 6000, en: 230, armor: 1600, mob: 94, move: 6, wSpace: 0, size: 'LL', cost: 6600 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['5 Pilotos', 'Choudenji Spin', 'Combo con Voltes V'],
        weapons: [
          { name: 'Choudenji Spin', atk: 4450, range: '1', cost: '50 EN', will: '125', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Veterano infaltable en GBA que mantiene su ataque combinado electromagnético con Voltes V.',
        sources: ['ogs_perfect_file'], auditNote: 'Gran soporte táctico gracias a sus 5 pilotos.'
      },
      {
        id: 'voltes-v-srwr', name: 'Voltes V', code: 'VV-01', jp: 'ボルテスV', romaji: 'Borutesu Faibu', aliases: ['Voltes'],
        type: 'Super Robot Combinado (5 Pilotos)', faction: 'Fuerza Voltes', pilotId: 'kenichi-srwr',
        height: '58.0m', weight: '600.0t', status: 'Verified',
        stats: { hp: 6100, en: 230, armor: 1620, mob: 94, move: 6, wSpace: 0, size: 'LL', cost: 6800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['5 Pilotos', 'Tenkuuken V-no-Ji Giri', 'Combo con Combattler V'],
        weapons: [
          { name: 'Tenkuuken V-no-Ji Giri', atk: 4550, range: '1', cost: '55 EN', will: '125', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Regresa desde SRW A para unir fuerzas con Combattler V y salvar a su padre en la línea temporal alterada de SRW R.',
        sources: ['ogs_perfect_file'], auditNote: 'Reserva enorme de SP en misiones largas.'
      },
      {
        id: 'shin-getter-srwr', name: 'Shin Getter-1', code: 'SGR-01', jp: '真ゲッター1', romaji: 'Shin Gettaa Wan', aliases: ['Shin Getter'],
        type: 'Super Robot (3 Pilotos)', faction: 'Instituto Saotome', pilotId: 'ryoma-srwr',
        height: '55.0m', weight: '220.0t', status: 'Verified',
        stats: { hp: 6400, en: 240, armor: 1750, mob: 108, move: 7, wSpace: 0, size: 'L', cost: 8500 },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['3 Pilotos', 'Open Get', 'Stoner Sunshine'],
        weapons: [
          { name: 'Stoner Sunshine', atk: 5600, range: '1-4', cost: '70 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'El Shin Getter Robo debuta en portátil dentro de SRW R, ofreciendo una potencia descomunal para el cierre contra Duminas.',
        sources: ['ogs_perfect_file'], auditNote: 'Indispensable para destruir a los jefes de Duminas en pocos turnos.'
      }
    ],

    pilots: [
      {"id":"raul-srwr","name":"Raul Gureden","jp":"ラウル・グレーデン","age":19,"rank":"Protagonista (Equipo Excellence)","faction":"Mizuho / Protagonista","mainUnitId":"excellence-srwr","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"A","spc":"A"},"stats":{"mel":150,"rng":146,"hit":148,"evd":148,"def":140,"man":146,"sp":122,"refNote":"SRW R (GBA, 2002)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Support Defend (援護防御)","Combo (コンボ)"],"spirits":[{"name":"Accel","sp":10,"lv":1},{"name":"Focus","sp":15,"lv":5},{"name":"Strike","sp":15,"lv":11},{"name":"Guts","sp":20,"lv":17},{"name":"Valor","sp":35,"lv":24},{"name":"Awaken","sp":55,"lv":34}],"bio":"Hermano mayor de los gemelos Gureden. Tras el ataque de Duminas al laboratorio Mizuho, viaja 5 años al pasado con el Excellence para reescribir la historia.","sources":["ogs_perfect_file"]},
      {"id":"fiona-srwr","name":"Fiona Gureden","jp":"フィオナ・グレーデン","age":19,"rank":"Protagonista (Equipo Excellence)","faction":"Mizuho / Protagonista","mainUnitId":"excellence-fiona-srwr","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"A","spc":"A"},"stats":{"mel":142,"rng":152,"hit":150,"evd":152,"def":136,"man":146,"sp":126,"refNote":"SRW R (GBA, 2002)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Support Defend (援護防御)","Combo (コンボ)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":12},{"name":"Bless","sp":35,"lv":18},{"name":"Valor","sp":35,"lv":25},{"name":"Love","sp":60,"lv":35}],"bio":"Hermana gemela de Raul, especialista en disparo táctico y gestión del motor Time Flow Engine.","sources":["ogs_perfect_file"]},
      {"id":"hokuto-srwr","name":"Hokuto Kusanagi & Ginga","jp":"草薙北斗＆出雲銀河","age":11,"rank":"Pilotos GEAR Fighter Dendoh","faction":"GEAR","mainUnitId":"dendoh-srwr","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":154,"rng":136,"hit":146,"evd":148,"def":138,"man":146,"sp":124,"refNote":"SRW R (GBA, 2002)"},"skills":["Prevail (底力)","Counter (カウンター)","Combo (コンボ)","Sword Cut (切り払い)"],"spirits":[{"name":"Accel","sp":10,"lv":1},{"name":"Focus","sp":15,"lv":5},{"name":"Strike","sp":15,"lv":11},{"name":"Guts","sp":20,"lv":17},{"name":"Valor","sp":35,"lv":23},{"name":"Spirit","sp":25,"lv":29}],"bio":"Dúo inseparable de escolares elegidos por el GEAR Fighter Dendoh para defender la Tierra del Imperio Mecánico Garufa.","sources":["ogs_perfect_file"]},
      {"id":"master-asia-srwr","name":"Master Asia","jp":"マスター・アジア","age":49,"rank":"El Invencible del Este (Secreto)","faction":"Este Invencible (Secreto)","mainUnitId":"master-gundam-srwr","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"A","spc":"A"},"stats":{"mel":168,"rng":134,"hit":158,"evd":160,"def":152,"man":156,"sp":126,"refNote":"SRW R (GBA, 2002)"},"skills":["Meikyou Shisui (明鏡止水)","Prevail (底力 Nv.8)","Counter (カウンター)","Combo (コンボ)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":6},{"name":"Spirit","sp":25,"lv":14},{"name":"Valor","sp":35,"lv":23},{"name":"Awaken","sp":55,"lv":32},{"name":"Soul","sp":55,"lv":37}],"bio":"El legendario maestro de Domon Kasshu puede sobrevivir gracias a la línea temporal alterada de SRW R y unirse con el Master Gundam.","sources":["ogs_perfect_file"]},
      {"id":"akito-srwr","name":"Akito Tenkawa","jp":"テンカワ・アキト","age":21,"rank":"Vengador Solitario (Black Sarena)","faction":"Solitario / Nadesico","mainUnitId":"black-sarena-srwr","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":156,"rng":148,"hit":154,"evd":158,"def":144,"man":152,"sp":122,"refNote":"SRW R (GBA, 2002)"},"skills":["IFS","Prevail (底力 Nv.8)","Counter (カウンター)","Support Attack (援護攻撃)","Combo (コンボ)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":11},{"name":"Spirit","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":24},{"name":"Soul","sp":55,"lv":35}],"bio":"Marcado por las pruebas de los Sucesores Marcianos, pilota el Black Sarena como un vengador silencioso hasta reencontrarse con Ruri y Yurika.","sources":["ogs_perfect_file"]},
      {"id":"ruri-srwr","name":"Ruri Hoshino","jp":"ホシノ・ルリ","age":16,"rank":"Capitana Nadesico B","faction":"Nadesico B","mainUnitId":"nadesico-b-srwr","status":"Verified","terrain":{"air":"A","gnd":"-","wtr":"B","spc":"S"},"stats":{"mel":112,"rng":146,"hit":150,"evd":128,"def":138,"man":144,"sp":138,"refNote":"SRW R (GBA, 2002)"},"skills":["Commander (指揮官 Nv.4)","IFS","Support Defend (援護防御)"],"spirits":[{"name":"Scan","sp":5,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Cheer","sp":25,"lv":13},{"name":"Bless","sp":35,"lv":19},{"name":"Enable","sp":60,"lv":33}],"bio":"La \"Hada Electrónica\" ahora al mando absoluto de la Nadesico B en su célebre debut de Prince of Darkness.","sources":["ogs_perfect_file"]},
      {"id":"domon-srwr","name":"Domon Kasshu","jp":"ドモン・カッシュ","age":20,"rank":"King of Hearts (Shuffle Alliance)","faction":"Shuffle Alliance","mainUnitId":"god-gundam-srwr","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":164,"rng":126,"hit":150,"evd":152,"def":146,"man":152,"sp":120,"refNote":"SRW R (GBA, 2002)"},"skills":["Meikyou Shisui (明鏡止水)","Prevail (底力)","Counter (カウンター)","Combo (コンボ)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Guts","sp":20,"lv":6},{"name":"Strike","sp":15,"lv":12},{"name":"Valor","sp":35,"lv":23},{"name":"Soul","sp":55,"lv":33},{"name":"Love","sp":60,"lv":37}],"bio":"Maestro del God Gundam en la batalla contra Devil Gundam y Duminas.","sources":["ogs_perfect_file"]},
      {"id":"garrod-srwr","name":"Garrod Ran","jp":"ガロード・ラン","age":15,"rank":"As del Freeden (Gundam DX)","faction":"Freeden","mainUnitId":"gundam-dx-srwr","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":146,"rng":154,"hit":150,"evd":150,"def":138,"man":148,"sp":122,"refNote":"SRW R (GBA, 2002)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Combo (コンボ)","Shield Defense (シールド防御)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Accel","sp":10,"lv":1},{"name":"Focus","sp":15,"lv":5},{"name":"Luck","sp":30,"lv":12},{"name":"Strike","sp":15,"lv":17},{"name":"Valor","sp":35,"lv":24},{"name":"Love","sp":60,"lv":34}],"bio":"Piloto del Gundam Double X que debuta en GBA dentro de SRW R.","sources":["ogs_perfect_file"]},
      {"id":"heero-srwr","name":"Heero Yuy","jp":"ヒイロ・ユイ","age":16,"rank":"Agente Preventers","faction":"Preventers","mainUnitId":"wing-zero-ew-srwr","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":146,"rng":158,"hit":156,"evd":154,"def":140,"man":150,"sp":120,"refNote":"SRW R (GBA, 2002)"},"skills":["ZERO System (ゼロシステム)","Prevail (底力)","Support Attack (援護攻撃)","Combo (コンボ)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":12},{"name":"Valor","sp":35,"lv":23},{"name":"Awaken","sp":55,"lv":32},{"name":"Soul","sp":55,"lv":36}],"bio":"Líder táctico de Endless Waltz en SRW R.","sources":["ogs_perfect_file"]},
      {"id":"banjo-srwr","name":"Banjo Haran","jp":"破嵐万丈","age":18,"rank":"Comandante Daitarn 3","faction":"Fundación Haran","mainUnitId":"daitarn-3-srwr","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":152,"rng":142,"hit":144,"evd":136,"def":148,"man":144,"sp":122,"refNote":"SRW R (GBA, 2002)"},"skills":["Commander (指揮官)","Prevail (底力)","Support Attack (援護攻撃)","Shield Defense (シールド防御)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Luck","sp":30,"lv":13},{"name":"Spirit","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":23},{"name":"Soul","sp":55,"lv":35}],"bio":"El caballero millonario al mando del colosal Daitarn 3.","sources":["ogs_perfect_file"]},
      {"id":"kappei-srwr","name":"Kappei Jin","jp":"神勝平","age":12,"rank":"Líder Familia Jin (Zambot 3)","faction":"Familia Jin","mainUnitId":"zambot-3-srwr","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":148,"rng":136,"hit":140,"evd":130,"def":142,"man":136,"sp":118,"refNote":"SRW R (GBA, 2002)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Sword Cut (切り払い)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Spirit","sp":25,"lv":14},{"name":"Valor","sp":35,"lv":22},{"name":"Courage","sp":55,"lv":33}],"bio":"Joven piloto de Zambot 3 que en SRW R puede salvar a sus seres queridos gracias a la paradoja temporal.","sources":["ogs_perfect_file"]},
      {"id":"hyouma-srwr","name":"Hyouma Aoi","jp":"葵豹馬","age":16,"rank":"Líder Equipo Combattler V","faction":"Nambara Connection","mainUnitId":"combattler-v-srwr","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":150,"rng":134,"hit":140,"evd":124,"def":144,"man":136,"sp":116,"refNote":"SRW R (GBA, 2002)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Sword Cut (切り払い)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Spirit","sp":25,"lv":15},{"name":"Valor","sp":35,"lv":22}],"bio":"Piloto principal de Combattler V.","sources":["ogs_perfect_file"]},
      {"id":"kenichi-srwr","name":"Kenichi Gou","jp":"剛健一","age":16,"rank":"Líder Equipo Voltes V","faction":"Fuerza Voltes","mainUnitId":"voltes-v-srwr","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":152,"rng":134,"hit":142,"evd":126,"def":144,"man":138,"sp":116,"refNote":"SRW R (GBA, 2002)"},"skills":["Commander (指揮官)","Prevail (底力)","Support Defend (援護防御)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Guts","sp":20,"lv":6},{"name":"Strike","sp":15,"lv":12},{"name":"Guard","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":23}],"bio":"Capitán de Voltes V.","sources":["ogs_perfect_file"]},
      {"id":"ryoma-srwr","name":"Ryoma Nagare","jp":"流竜馬","age":17,"rank":"Líder Shin Getter Robo","faction":"Instituto Saotome","mainUnitId":"shin-getter-srwr","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":158,"rng":138,"hit":144,"evd":130,"def":150,"man":142,"sp":122,"refNote":"SRW R (GBA, 2002)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Counter (カウンター)"],"spirits":[{"name":"Strike","sp":15,"lv":1},{"name":"Guts","sp":25,"lv":7},{"name":"Spirit","sp":25,"lv":14},{"name":"Valor","sp":35,"lv":21},{"name":"Awaken","sp":55,"lv":34}],"bio":"Comandante del temible Shin Getter-1 en Game Boy Advance.","sources":["ogs_perfect_file"]}
    ],

    arcs: [
      {
        id: 'srwr-act1', label: 'Acto I: Salto 5 Años al Pasado y Debut de Dendoh (Eps. 01–18)',
        scenarios: [
          { id: 'srwr-01', num: 'Ep. 01', name: 'El Asalto de Duminas y el Time Flow Engine', boss: 'Laria / Tys (Duminas)', bm: 'Elige a Raul o Fiona Gureden y activa el salto temporal del Excellence.' },
          { id: 'srwr-07', num: 'Ep. 07', name: 'GEAR Fighter Dendoh: Despertar de las Data Weapons', boss: 'Imperio Garufa / Knight Ogre', bm: 'Protege a Hokuto y Ginga y aprende a gestionar la batería EN de Dendoh.' },
          { id: 'srwr-15', num: 'Ep. 15', name: 'El Fantasma Negro: Llegada del Black Sarena', boss: 'Sucesores Marcianos', bm: 'Une a Akito Tenkawa y la Nadesico B de Ruri Hoshino.' }
        ]
      },
      {
        id: 'srwr-act2', label: 'Acto II: Reescribiendo la Historia y Duminas (Eps. 19–37)',
        scenarios: [
          { id: 'srwr-24', num: 'Ep. 24', name: 'Alianza de la Luna y el Sol: Gundam DX, Daitarn y Zambot', boss: 'Frost Brothers / Gaizok', bm: 'Evita las tragedias originales usando el conocimiento del futuro.' },
          { id: 'srwr-31', num: 'Ep. 31', name: 'Frame Eternal: El Verdadero Poder del Excellence', boss: 'Despinis / Duminas', bm: 'Desbloquea el Frame Eternal definitivo para el Excellence.' },
          { id: 'srwr-37', num: 'Ep. 37 (Final)', name: 'El Fin de la Paradoja: Duminas', boss: 'Duminas (Forma Final)', bm: 'Derrota a Duminas y consolida la línea temporal salvada.' }
        ]
      }
    ],

    ngPlus: {
      title: '6 Frames del Excellence y Rutas de Raul / Fiona',
      intro: 'SRW R fue el primer título portátil que permitió reconfigurar por completo al mecha protagonista entre misiones y heredar mejoras en partidas sucesivas.',
      checklist: [
        { id: 'srwr-ng1', label: 'Probar los 6 Frames del Excellence (Striker, Flyer, Diver, Cosmo, Lightning y Eternal)' },
        { id: 'srwr-ng2', label: 'Desbloquear el ataque definitivo Akatsuki no Oodachi de Dendoh' },
        { id: 'srwr-ng3', label: 'Reclutar a Master Asia y completar la ruta de Black Sarena' }
      ],
      notes: 'La historia de Raul, Fiona, Excellence y Duminas fue rescatada posteriormente en el universo Original Generation dentro de SRW OG Gaiden (PS2).'
    },

    achievements: [
      { id: 'srwr-a1', name: 'Viajero del Time Flow', desc: 'Desbloquea el Frame Eternal del Excellence.', pts: 30 },
      { id: 'srwr-a2', name: 'Espada del Alba', desc: 'Ejecuta Akatsuki no Oodachi con GEAR Fighter Dendoh.', pts: 30 },
      { id: 'srwr-a3', name: 'Príncipe de las Tinieblas', desc: 'Derrota a un jefe con Distortion Attack del Black Sarena.', pts: 25 },
      { id: 'srwr-a4', name: 'Reversión Completa', desc: 'Derrota a Duminas y completa Super Robot Wars R.', pts: 50 }
    ]
  };

  NS.SECRETS_DB.srwr = [
  {
    "id": "srwr-sec-fullarmor",
    "name": "G-Falcon + Mejora de Gundam DX",
    "category": "Unidad",
    "route": "Ruta Espacial",
    "triggerStage": "Ruta Gundam X (Eps. 16–22)",
    "obtainStage": "Ep. 23",
    "prereqs": "Desplegar a los protagonistas clave en Ruta Gundam X (Eps. 16–22).",
    "conditions": "Mantén altos los derribos de Garrod Ran y cumple las conversaciones de la Freeden.",
    "tacticalTips": "Recompensa: Desbloquea el módulo G-Falcon para volar en rango A y potenciar el Twin Satellite Cannon.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "gundam-dx-srwr",
    "status": "Verified",
    "source": "SRW R (2002)"
  },
  {
    "id": "srwr-sec-ogre",
    "name": "Reclutamiento Temprano de Knight GEAR Ogre",
    "category": "Unidad",
    "route": "Ruta G Gundam",
    "triggerStage": "Ruta Dendoh (Eps. 14–21)",
    "obtainStage": "Ep. 22",
    "prereqs": "Desplegar a los protagonistas clave en Ruta Dendoh (Eps. 14–21).",
    "conditions": "Haz que Hokuto persuada a Subaru/Altea en sus enfrentamientos clave antes de la invasión Garufa.",
    "tacticalTips": "Recompensa: Knight GEAR Ogre se une con todas sus técnicas y ataque combinado con Dendoh.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "master-gundam-srwr",
    "status": "Verified",
    "source": "SRW R (2002)"
  },
  {
    "id": "srwr-sec-masterasia",
    "name": "Supervivencia de Master Asia (Master Gundam)",
    "category": "Unidad",
    "route": "Campaña Principal",
    "triggerStage": "Ruta G Gundam",
    "obtainStage": "Ep. 30",
    "prereqs": "Desplegar a los protagonistas clave en Ruta G Gundam.",
    "conditions": "Sigue la ruta de G Gundam y vence a Master Asia con Domon cumpliendo las banderas de diálogo.",
    "tacticalTips": "Recompensa: Master Asia sobrevive y se une al escuadrón final.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": null,
    "status": "Secondary Source",
    "source": "SRW R (2002)"
  }
];

  NS.LORE_DB.storyActs.srwr = [
    { act: 'ACTO I — SALTO DE 5 AÑOS AL PASADO', title: 'El Ataque de Duminas y el Time Flow Engine', summary: 'El misterioso homúnculo Duminas ataca el laboratorio Mizuho para robar el motor temporal Time Flow Engine. Al activarlo de emergencia, Raul y Fiona Gureden retroceden 5 años en el tiempo junto a la nave Nadesico y GEAR Fighter Dendoh.' },
    { act: 'ACTO II — CAMBIAR EL DESTINO', title: 'Black Sarena, Dendoh y las Segundas Oportunidades', summary: 'Gracias a la alteración temporal, el grupo interviene en los conflictos de Garufa, los Sucesores Marcianos, Devil Gundam y los Frost Brothers, evitando tragedias que en la línea original parecían inevitables.' },
    { act: 'ACTO III — FRAME ETERNAL', title: 'Batalla Final contra Duminas', summary: 'Tras unificar el conocimiento científico de Mizuho en el Frame Eternal del Excellence, los héroes derrotan a Duminas y a sus creaciones Laria, Tys y Despinis para proteger la nueva línea temporal.' }
  ];

  var srwrHist = {
    'srwr:excellence-srwr': {
      debut: 'Super Robot Wars R (GBA, 2002)',
      development: 'Personal Trooper modular equipado con el Time Flow Engine capaz de intercambiar 6 armaduras tácticas distintas.',
      campaignRole: 'Unidad camaleónica del protagonista capaz de cubrir cualquier hueco estratégico del escuadrón.',
      sagaLegacy: 'Canonizado en SRW OG Gaiden (PS2) y muy querido por su versatilidad.'
    },
    'srwr:dendoh-srwr': {
      debut: 'Super Robot Wars R (GBA, 2002)',
      development: 'Super Robot de combate marcial de la organización GEAR capaz de invocar 6 bestias cibernéticas Data Weapons.',
      campaignRole: 'Uno de los debuts más divertidos y explosivos de GBA gracias a sus 2 pilotos y Final Attacks.',
      sagaLegacy: 'Posteriormente regresó como protagonista estelar en SRW MX (PS2/PSP).'
    },
    'srwr:black-sarena-srwr': {
      debut: 'Super Robot Wars R (GBA, 2002)',
      development: 'Aestivalis Custom de Akito Tenkawa revestido con una pesada coraza negra de combate de alta velocidad.',
      campaignRole: 'Asesino imparable con Distortion Field y doble barra de vida al purgar la armadura.',
      sagaLegacy: 'Uno de los mechas más queridos cada vez que aparece en la saga (R, MX, W, V, T).'
    }
  };
  Object.keys(srwrHist).forEach(function (k) { NS.UNIT_HISTORY[k] = srwrHist[k]; });

  NS.LORE_DB.keyCharacters.srwr = [
  {
    "name": "Raul Gureden",
    "role": "Protagonista",
    "faction": "Mizuho / Protagonista",
    "pilotId": "raul-srwr",
    "importance": "Hermano mayor de los gemelos Gureden. Tras el ataque de Duminas al laboratorio Mizuho, viaja 5 años al pasado con el Excellence para reescribir la historia."
  },
  {
    "name": "Fiona Gureden",
    "role": "Protagonista",
    "faction": "Mizuho / Protagonista",
    "pilotId": "fiona-srwr",
    "importance": "Hermana gemela de Raul, especialista en disparo táctico y gestión del motor Time Flow Engine."
  },
  {
    "name": "Hokuto Kusanagi & Ginga",
    "role": "Aliado Clave",
    "faction": "GEAR",
    "pilotId": "hokuto-srwr",
    "importance": "Dúo inseparable de escolares elegidos por el GEAR Fighter Dendoh para defender la Tierra del Imperio Mecánico Garufa."
  },
  {
    "name": "Master Asia",
    "role": "Aliado Clave",
    "faction": "Este Invencible (Secreto)",
    "pilotId": "master-asia-srwr",
    "importance": "El legendario maestro de Domon Kasshu puede sobrevivir gracias a la línea temporal alterada de SRW R y unirse con el Master Gundam."
  }
];
  NS.LORE_DB.factions.srwr = [
  {
    "name": "Equipo Excellence / GEAR / Nadesico B",
    "type": "Coalición Aliada",
    "summary": "Viajeros temporales que regresan cinco años al pasado para evitar la destrucción de la Tierra."
  },
  {
    "name": "Duminas / Garfa Empire",
    "type": "Antagonistas",
    "summary": "Homúnculos manipuladores del tiempo y máquinas invasoras."
  }
];
  NS.LORE_DB.chronology.srwr = [
  {
    "era": "02 Ago 2002",
    "title": "Lanzamiento de SRW R (Game Boy Advance)",
    "desc": "Introdujo la habilidad Combo, GEAR Fighter Dendoh y Nadesico Prince of Darkness."
  }
];
})(window);
