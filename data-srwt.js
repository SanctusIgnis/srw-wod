/* ==========================================================================
   SRW WoD — Base de Datos: Super Robot Wars T (PS4 / Switch, 2019)
   Cierre de la Trilogía VXT: Tyranado Rex, Cowboy Bebop, Magic Knight Rayearth,
   Captain Harlock (Arcadia), Gun x Sword, Mazinger Z: Infinity y Gunbuster.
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

  NS.GAMES_DB.srwt = {
    id: 'srwt',
    title: 'Super Robot Wars T',
    shortCode: 'SRW T',
    jpTitle: 'スーパーロボット大戦T',
    platform: 'PS4 / Nintendo Switch',
    year: 2019,
    era: 'Era Moderna HD · Cierre Trilogía VXT',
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
    heroTagline: 'CIERRE DE LA TRILOGÍA VXT · COWBOY BEBOP, RAYEARTH, HARLOCK Y MAZINGER INFINITY — 2019',
    heroDesc: 'El broche de oro de la Trilogía Internacional VXT. Introdujo el sistema Supporter Commands y algunos de los debuts más legendarios y sorprendentes de toda la franquicia: Cowboy Bebop (Spike Spiegel), Magic Knight Rayearth, Captain Harlock (Arcadia), Expelled from Paradise y Mazinger Z: Infinity junto a los empleados de VTX Union (Tyranado Rex).',
    featuredUnitIds: ['tyranado-t', 'swordfish-t', 'rayearth-t', 'arcadia-t'],

    units: [
      {
        id: 'tyranado-t', name: 'Tyranado Rex', jp: 'ティラネード・レックス', romaji: 'Tiraneedo Rekkusu', code: 'VTX-001X',
        type: 'Super/Real Corporativo (Protagonista)', faction: 'VTX Union / T3', pilotId: 'saizo-t',
        height: '23.5m', weight: '66.0t', status: 'Verified',
        stats: { hp: 7800, en: 260, armor: 1920, mob: 152, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut Mundial (SRW T, 2019)', '2 Pilotos (con Rami)', 'Rex Buster / Final Strike'],
        weapons: [
          { name: 'Twin Beam Rifles', atk: 3700, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Rex Cannon (Carrier)', atk: 5400, range: '2-8', cost: '45 EN', will: '120', tags: ['R', 'B'] },
          { name: 'Rex Final Strike', atk: 6900, range: '1-5', cost: '80 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Evolución definitiva del prototipo corporativo de VTX Union pilotado por los asalariados Saizo Tokito o Sagiri Sakurai junto a Rami Amasaki.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los elencos originales más maduros y carismáticos de la era moderna.'
      },
      {
        id: 'swordfish-t', name: 'Swordfish II', jp: 'ソードフィッシュII', romaji: 'Soodofisshu II', code: 'MONORACER',
        type: 'Caza Espacial Cazarrecompensas', faction: 'Bebop / T3', pilotId: 'spike-t',
        height: '13.8m', weight: '8.2t', status: 'Verified',
        stats: { hp: 4600, en: 215, armor: 1180, mob: 174, move: 9, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico Cowboy Bebop (2019)', 'Tamaño S (Evasión Extrema)', 'Jazz Combos con Jet y Faye'],
        weapons: [
          { name: 'Machineguns / Plasma Cannon', atk: 3700, range: '1-6', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Cowboy Bebop Full Assault', atk: 6100, range: '1-5', cost: '55 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'El histórico estreno de Cowboy Bebop en Super Robot Wars. Spike Spiegel vuela su monoracer rojo al ritmo de "Tank!" esquivando disparos imposibles.',
        sources: ['ogs_perfect_file'], auditNote: 'Ver a Spike Spiegel interactuando con Captain Harlock y Van es oro puro.'
      },
      {
        id: 'rayearth-t', name: 'Flame God Rayearth (Combined)', jp: '炎神レイアース', romaji: 'Enjin Reiaasu', code: 'MASHIN-FIRE',
        type: 'Genio Mágico Combinado (3 Pilotos)', faction: 'Cefiro / T3', pilotId: 'hikaru-t',
        height: '28.0m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 8200, en: 270, armor: 1950, mob: 148, move: 8, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico CLAMP / Rayearth (2019)', 'Fusión 3 Guerreras Mágicas', 'Senkou no Tsurugi'],
        weapons: [
          { name: 'Honoo no Ya (Flecha de Fuego)', atk: 3800, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Senkou no Tsurugi (Rayearth Combined)', atk: 6800, range: '1-3', cost: '75 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Las Guerreras Mágicas (Hikaru, Umi y Fuu) debutan con un papel protagónico en SRW T, combinando sus tres Genios en el resplandeciente Rayearth.',
        sources: ['ogs_perfect_file'], auditNote: 'Una de las adaptaciones más queridas de toda la era HD.'
      },
      {
        id: 'arcadia-t', name: 'Arcadia', jp: 'アルカディア号', romaji: 'Arukadia Gou', code: 'PIRATE-01',
        type: 'Acorazado Pirata Espacial', faction: 'Capitán Harlock / T3', pilotId: 'harlock-t',
        height: '400.0m', weight: '80000t', status: 'Verified',
        stats: { hp: 23500, en: 375, armor: 2800, mob: 82, move: 7, wSpace: 0, size: '2L' },
        terrain: { air: 'S', gnd: '-', wtr: 'S', spc: 'S' },
        specials: ['Debut Histórico Leiji Matsumoto (2019)', 'Cuchilla de Proa (Ramming)', 'Pulsar Cannon (MAP)'],
        weapons: [
          { name: 'Space Buster / Pulsar Cannons', atk: 4600, range: '2-8', cost: '25 EN', will: '-', tags: ['R'] },
          { name: 'Arcadia Ramming (Full Charge)', atk: 7200, range: '1-3', cost: '85 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'La mítica nave pirata con bandera negra comandada por el Capitán Harlock se convierte en el alma rebelde de Super Robot Wars T.',
        sources: ['ogs_perfect_file'], auditNote: 'Acorazado imparable tanto a distancia como embistiendo jefes de frente.'
      },
      {
        id: 'new-arhan-t', name: 'New Arhan', jp: 'ニューアーハン', romaji: 'Nyuu Aahan', code: 'ARHAN-02',
        type: 'Exoesqueleto Orbital (DEVA)', faction: 'DEVA / T3', pilotId: 'angela-t',
        height: '11.2m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 5200, en: 225, armor: 1450, mob: 168, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico Expelled from Paradise (2019)', 'Tamaño S', 'Full Burst Barrage'],
        weapons: [
          { name: 'Long-Barrel Rifle', atk: 3600, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'All-Out Attack (Arhan)', atk: 6000, range: '1-5', cost: '55 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Angela Balzac debuta en SRW T con el veloz New Arhan, aportando una potencia de fuego asombrosa en formato compacto.',
        sources: ['ogs_perfect_file'], auditNote: 'Excelente sinergia con Spike Spiegel y Dingo.'
      },
      {
        id: 'dann-t', name: 'Dann of Thursday', jp: 'ダン・オブ・サーズデイ', romaji: 'Dan Obu Saazudei', code: 'ARMOR-07',
        type: 'Original Seven Armor', faction: 'Planeta Endless Illusion / T3', pilotId: 'van-t',
        height: '28.5m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 8400, en: 260, armor: 2150, mob: 136, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Regreso HD Gun x Sword (2019)', 'G-ER Fluid (HP Regen)', 'Overflow (x1.2 Daño)'],
        weapons: [
          { name: 'Big Sword', atk: 4200, range: '1', cost: '15 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Dann Counter / Full Slash', atk: 6800, range: '1', cost: '75 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Van del amanecer regresa con animaciones de infarto y el contraataque más brutal de todo SRW T.',
        sources: ['ogs_perfect_file'], auditNote: 'Con Bonus Ace de Van, sus contraataques duplican el terror contra jefes.'
      },
      {
        id: 'mazinger-infinity-t', name: 'Mazinger Z (Infinity)', jp: 'マジンガーZ (INFINITY)', romaji: 'Majingaa Zetto Infinitii', code: 'MZ-INF',
        type: 'Super Robot Cinemático (2018)', faction: 'Instituto Fotónico / T3', pilotId: 'koji-t',
        height: '18.0m', weight: '20.0t', status: 'Verified',
        stats: { hp: 9400, en: 270, armor: 2480, mob: 108, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico Mazinger Z Infinity (2019)', 'Super Alloy Z', 'Rocket Punch 100 / Breast Fire'],
        weapons: [
          { name: 'Rocket Punch (Infinity)', atk: 4100, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Breast Fire (Full Output)', atk: 5400, range: '1-5', cost: '45 EN', will: '120', tags: ['R', 'P'] },
          { name: 'Photon Power Full Burst', atk: 7000, range: '1-4', cost: '80 EN', will: '140', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Estreno mundial de la película Mazinger Z: Infinity, con un Koji Kabuto adulto y científico que vuelve a subirse al coloso de hierro.',
        sources: ['ogs_perfect_file'], auditNote: 'Comparte el combo legendario con Great Mazinger Infinity.'
      },
      {
        id: 'star-gaogaigar-t', name: 'Star GaoGaiGar', jp: 'スターガオガイガー', romaji: 'Sutaa GaoGaiGaa', code: 'GGG-01S',
        type: 'Super Robot Brave', faction: 'GGG / T3', pilotId: 'guy-t',
        height: '31.5m', weight: '630.0t', status: 'Verified',
        stats: { hp: 9200, en: 265, armor: 2300, mob: 108, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Protect Wall', 'Goldion Hammer', 'Hell and Heaven'],
        weapons: [
          { name: 'Hell and Heaven', atk: 5500, range: '1', cost: '50 EN', will: '125', tags: ['M', 'P', 'B'] },
          { name: 'Goldion Hammer', atk: 6800, range: '1', cost: '75 EN', will: '140', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El Rey de los Valientes brilla en alta definición liderando el espíritu Super Robot de SRW T.',
        sources: ['ogs_perfect_file'], auditNote: 'Aprobación del Martillo en 1080p.'
      },
      {
        id: 'gunbuster-t', name: 'Gunbuster', jp: 'ガンバスター', romaji: 'Ganbasutaa', code: 'RX-7-GB',
        type: 'Super Robot Cósmico (240m)', faction: 'Fuerza Espacial / T3', pilotId: 'noriko-t',
        height: '240.0m', weight: '9800.0t', status: 'Verified',
        stats: { hp: 13500, en: 320, armor: 2700, mob: 96, move: 6, wSpace: 0, size: '2L' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Tamaño 2L', '2 Pilotos (Noriko & Kazumi)', 'Super Inazuma Kick'],
        weapons: [
          { name: 'Double Buster Collider', atk: 5600, range: '1', cost: '45 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Super Inazuma Kick', atk: 7200, range: '1-2', cost: '75 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Regreso estelar de Gunbuster en HD con una de las mejores secuencias de Super Inazuma Kick jamás animadas.',
        sources: ['ogs_perfect_file'], auditNote: 'Devastador contra jefes gracias a su tamaño 2L.'
      },
      {
        id: 'god-gundam-t', name: 'God Gundam', jp: 'ゴッドガンダム', romaji: 'Goddo Gandamu', code: 'GF13-017NJII',
        type: 'Mobile Fighter Artes Marciales', faction: 'Shuffle Alliance / T3', pilotId: 'domon-t',
        height: '16.6m', weight: '20.6t', status: 'Verified',
        stats: { hp: 6400, en: 255, armor: 1750, mob: 162, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Hyper Mode (Meikyou Shisui)', 'Sekiha Love Love Tenkyouken', 'Master Asia Secreto'],
        weapons: [
          { name: 'Bakunetsu God Finger', atk: 5100, range: '1', cost: '35 EN', will: '120', tags: ['M', 'P'] },
          { name: 'Sekiha Love Love Tenkyouken', atk: 7000, range: '1-5', cost: '80 EN', will: '140', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Domon Kasshu regresa en HD como el maestro de artes marciales definitivo de SRW T.',
        sources: ['ogs_perfect_file'], auditNote: 'Puede desbloquear a Master Asia en la campaña.'
      },
      {
        id: 'nu-t', name: 'Nu Gundam', jp: 'νガンダム', romaji: 'Nyuu Gandamu', code: 'RX-93',
        type: 'Mobile Suit Newtype', faction: 'Londo Bell / T3', pilotId: 'amuro-t',
        height: '23.0m', weight: '63.0t', status: 'Verified',
        stats: { hp: 6100, en: 245, armor: 1620, mob: 162, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Fin Funnel Barrier', 'All-Range Attack'],
        weapons: [
          { name: 'Beam Rifle', atk: 3600, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Fin Funnel (All-Range)', atk: 6100, range: '2-8', cost: '55 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Amuro Ray cierra la Trilogía VXT liderando a los veteranos de Universal Century en SRW T.',
        sources: ['ogs_perfect_file'], auditNote: 'Precisión y evasión de referencia.'
      },
      {
        id: 'scopedog-t', name: 'ATM-09-ST Scopedog', jp: 'スコープドッグ', romaji: 'Sukoopudoggu', code: 'ATM-09-ST',
        type: 'Armored Trooper (Tamaño SS)', faction: 'Astragius / T3', pilotId: 'chirico-t',
        height: '3.8m', weight: '6.38t', status: 'Verified',
        stats: { hp: 4100, en: 185, armor: 1240, mob: 176, move: 7, wSpace: 0, size: 'S' },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Abnormal Survivor', 'Tamaño S Extremo', 'Assault Combat'],
        weapons: [
          { name: 'Heavy Machinegun', atk: 3400, range: '1-4', cost: '15 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Assault Combat', atk: 5600, range: '1-3', cost: '40 EN', will: '125', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Chirico Cuvie regresa en alta definición demostrando de nuevo por qué es el soldado más temible del multiverso.',
        sources: ['ogs_perfect_file'], auditNote: 'Mantiene su letal pasiva Abnormal Survivor.'
      },
      {
        id: 'billbine-t', name: 'Billbine', jp: 'ビルバイン', romaji: 'Birubain', code: 'AB-BILL',
        type: 'Aura Battler Transformable', faction: 'Byston Well / T3', pilotId: 'shou-t',
        height: '8.8m', weight: '7.4t', status: 'Verified',
        stats: { hp: 5400, en: 225, armor: 1520, mob: 172, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Aura Barrier', 'Bunshin', 'Hyper Aura Cut'],
        weapons: [
          { name: 'Aura Sword', atk: 3800, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Hyper Aura Cut', atk: 6400, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Shou Zama enlaza Byston Well con Cefiro (Magic Knight Rayearth) en un cruce natural inolvidable.',
        sources: ['ogs_perfect_file'], auditNote: 'Evasión suprema.'
      },
      {
        id: 'might-gaine-t', name: 'Great Might Gaine', jp: 'グレートマイトガイン', romaji: 'Gureeto Maito Gain', code: 'BRAVE-MG',
        type: 'Super Robot Brave Express', faction: 'Senpuuji Konzern / T3', pilotId: 'maito-t',
        height: '30.5m', weight: '240.0t', status: 'Verified',
        stats: { hp: 8800, en: 250, armor: 2150, mob: 114, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Presidente (+TacP)', 'Perfect Cannon'],
        weapons: [
          { name: 'Dourinken', atk: 4400, range: '1', cost: '20 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Perfect Cannon', atk: 6600, range: '1-6', cost: '70 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Maito Senpuuji completa su trilogía perfecta en V, X y T aportando energía Brave y recursos TacP.',
        sources: ['ogs_perfect_file'], auditNote: 'Presente en los tres títulos de la Trilogía VXT.'
      }
    ],

    pilots: [
      { id: 'saizo-t', name: 'Saizo Tokito / Sagiri Sakurai', jp: 'サイゾウ・トキトウ / サギリ', age: 28, rank: 'Protagonista (VTX Union)', faction: 'VTX Union / T3', mainUnitId: 'tyranado-t', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 184, rng: 186, hit: 208, evd: 208, def: 158, man: 176, sp: 140, refNote: 'SRW T (HD, 2019)' }, skills: ['Prevail (底力 Nv.8)', 'Support Attack (援護攻撃)', 'Hit & Away', 'Attacker'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Veteranos trabajadores de VTX Union que lideran la defensa corporativa y galáctica en el Tyranado Rex.' },
      { id: 'spike-t', name: 'Spike Spiegel', jp: 'スパイク・スピーゲル', age: 27, rank: 'Cazarrecompensas (Bebop)', faction: 'Bebop / T3', mainUnitId: 'swordfish-t', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 178, rng: 190, hit: 214, evd: 220, def: 144, man: 182, sp: 138, refNote: 'SRW T (HD, 2019)' }, skills: ['Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Hit & Away', 'Lucky (強運)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Luck', sp: 30, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'El cazarrecompensas más icónico del anime debuta en SRW T con evasión legendaria y diálogo inolvidable.' },
      { id: 'hikaru-t', name: 'Hikaru Shidou', jp: '獅堂光', age: 14, rank: 'Guerrera Mágica de Cefiro', faction: 'Cefiro / T3', mainUnitId: 'rayearth-t', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 186, rng: 168, hit: 198, evd: 202, def: 162, man: 176, sp: 144, refNote: 'SRW T (HD, 2019)' }, skills: ['Magic Knight (魔法騎士)', 'Prevail (底力 Nv.8)', 'Sword Cut (切り払い)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Love', sp: 60, lv: 36 }], bio: 'Corazón luminoso de Magic Knight Rayearth; al combinar los tres Genios comparte cabina con Umi y Fuu.' },
      { id: 'harlock-t', name: 'Capitán Harlock', jp: 'キャプテン・ハーロック', age: 29, rank: 'Capitán Pirata del Arcadia', faction: 'Arcadia / T3', mainUnitId: 'arcadia-t', status: 'Verified', terrain: { air: 'S', gnd: '-', wtr: 'S', spc: 'S' }, stats: { mel: 174, rng: 196, hit: 216, evd: 168, def: 192, man: 202, sp: 156, refNote: 'SRW T (HD, 2019)' }, skills: ['Commander (指揮官 Nv.4)', 'Space Pirate (宇宙海賊)', 'Prevail (底力 Nv.9)', 'Hit & Away'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 6 }, { name: 'Spirit', sp: 25, lv: 13 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Drive', sp: 45, lv: 33 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Símbolo eterno de libertad que navega bajo la bandera de la calavera protegiendo a la Tierra.' },
      { id: 'angela-t', name: 'Angela Balzac', jp: 'アンジェラ・バルザック', age: 16, rank: 'Agente DEVA (New Arhan)', faction: 'DEVA / T3', mainUnitId: 'new-arhan-t', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'S' }, stats: { mel: 170, rng: 186, hit: 208, evd: 214, def: 146, man: 174, sp: 138, refNote: 'SRW T (HD, 2019)' }, skills: ['Prevail (底力)', 'Hit & Away', 'Support Attack (援護攻撃)', 'Counter (カウンター)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Agente de élite de DEVA que descubre el valor de la vida real junto a T3.' },
      { id: 'van-t', name: 'Van (Van of the Dawn)', jp: 'ヴァン', age: 20, rank: 'Piloto Dann of Thursday', faction: 'T3', mainUnitId: 'dann-t', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 194, rng: 148, hit: 196, evd: 186, def: 178, man: 170, sp: 136, refNote: 'SRW T (HD, 2019)' }, skills: ['Prevail (底力 Nv.9)', 'Counter (カウンター Nv.9)', 'In-Fight (インファイト)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Spirit', sp: 25, lv: 12 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Soul', sp: 55, lv: 35 }], bio: 'Espadachín implacable de Gun x Sword cuyo Bonus Ace convierte cada contraataque en sentencia definitiva.' },
      { id: 'koji-t', name: 'Koji Kabuto (Infinity)', jp: '兜甲児', age: 28, rank: 'Científico / Piloto Mazinger Z', faction: 'Instituto Fotónico', mainUnitId: 'mazinger-infinity-t', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 192, rng: 164, hit: 192, evd: 170, def: 188, man: 170, sp: 138, refNote: 'SRW T (HD, 2019)' }, skills: ['Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Guard', 'Attacker'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Versión madura de Koji Kabuto diez años después de la guerra clásica.' },
      { id: 'guy-t', name: 'Guy Shishioh', jp: '獅子王凱', age: 20, rank: 'Cyborg GGG', faction: 'GGG / T3', mainUnitId: 'star-gaogaigar-t', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 192, rng: 150, hit: 188, evd: 170, def: 182, man: 170, sp: 138, refNote: 'SRW T (HD, 2019)' }, skills: ['Courage / Yuusha (勇者)', 'Prevail (底力 Nv.9)', 'In-Fight (インファイト)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'El Rey de los Valientes en su retorno estelar en HD.' },
      { id: 'noriko-t', name: 'Noriko Takaya', jp: 'タカヤノリコ', age: 17, rank: 'Piloto Gunbuster', faction: 'Fuerza Espacial / T3', mainUnitId: 'gunbuster-t', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 190, rng: 166, hit: 192, evd: 180, def: 182, man: 172, sp: 142, refNote: 'SRW T (HD, 2019)' }, skills: ['Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Shield Defense (シールド防御)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Effort', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 14 }, { name: 'Spirit', sp: 25, lv: 20 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Miracle', sp: 75, lv: 44 }], bio: 'Con Kazumi a su lado, Noriko desata el Super Inazuma Kick en 1080p.' },
      { id: 'domon-t', name: 'Domon Kasshu', jp: 'ドモン・カッシュ', age: 20, rank: 'King of Hearts (G Gundam)', faction: 'Shuffle Alliance', mainUnitId: 'god-gundam-t', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' }, stats: { mel: 196, rng: 156, hit: 202, evd: 204, def: 168, man: 176, sp: 138, refNote: 'SRW T (HD, 2019)' }, skills: ['Meikyou Shisui (明鏡止水)', 'Prevail (底力 Nv.8)', 'Counter (カウンター)', 'In-Fight (インファイト)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Guts', sp: 20, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Valor', sp: 35, lv: 23 }, { name: 'Soul', sp: 55, lv: 34 }, { name: 'Love', sp: 60, lv: 38 }], bio: 'Maestro de artes marciales que alcanza su cima visual en HD.' },
      { id: 'amuro-t', name: 'Amuro Ray', jp: 'アムロ・レイ', age: 29, rank: 'Capitán Londo Bell', faction: 'T3', mainUnitId: 'nu-t', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 170, rng: 192, hit: 218, evd: 218, def: 154, man: 186, sp: 142, refNote: 'SRW T (HD, 2019)' }, skills: ['Newtype (ニュータイプ Nv.9)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Referente invicto de los Mobile Suits.' },
      { id: 'chirico-t', name: 'Chirico Cuvie', jp: 'キリコ・キュービィー', age: 18, rank: 'Sobreviviente Anormal', faction: 'T3', mainUnitId: 'scopedog-t', status: 'Verified', terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 184, rng: 194, hit: 220, evd: 220, def: 162, man: 186, sp: 136, refNote: 'SRW T (HD, 2019)' }, skills: ['Abnormal Survivor (異能生存体)', 'Prevail (底力 Nv.9)', 'Counter (カウンター)', 'Shoot Down (撃ち落とし)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Incombustible leyenda de VOTOMS en alta definición.' },
      { id: 'shou-t', name: 'Shou Zama', jp: 'ショウ・ザマ', age: 18, rank: 'Guerrero Santo', faction: 'Byston Well / T3', mainUnitId: 'billbine-t', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' }, stats: { mel: 186, rng: 154, hit: 200, evd: 216, def: 150, man: 172, sp: 136, refNote: 'SRW T (HD, 2019)' }, skills: ['Holy Warrior (聖戦士 Nv.9)', 'Sword Cut (切り払い)', 'Shield Defense (シールド防御)', 'Counter (カウンター)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Accel', sp: 10, lv: 10 }, { name: 'Spirit', sp: 25, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Protector de Byston Well y aliado de las Guerreras Mágicas.' },
      { id: 'maito-t', name: 'Maito Senpuuji', jp: '旋風寺舞人', age: 15, rank: 'Presidente Senpuuji Konzern', faction: 'Brave Express', mainUnitId: 'might-gaine-t', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 188, rng: 164, hit: 194, evd: 182, def: 170, man: 172, sp: 140, refNote: 'SRW T (HD, 2019)' }, skills: ['President (社長 — +TacP)', 'Prevail (底力 Nv.8)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Luck', sp: 30, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Cierra su presencia perfecta en toda la Trilogía VXT.' }
    ],

    arcs: [
      {
        id: 't-terra', label: 'Batalla por la Tierra: VTX Union, Bebop, Rayearth y Harlock (52 Eps.)',
        scenarios: [
          { id: 't-01', num: 'Ep. 01', name: 'Proyecto T3 (Tyranado y VTX Union)', boss: 'Piratas / UND', bm: 'Aprende el sistema Supporter Commands junto a Saizo o Sagiri.' },
          { id: 't-24', num: 'Ep. 24', name: 'La Bandera de la Libertad (Arcadia y Cowboy Bebop)', boss: 'Mazone / Vicious', bm: 'Une a Harlock, Spike, Rayearth, Van y Mazinger Infinity.' },
          { id: 't-52', num: 'Ep. 52 (Final)', name: 'El Mañana de la Tierra (Terra)', boss: 'Líder UND / Dinámica Final', bm: 'Asegura el futuro de la humanidad y abre el epílogo DLC Expansion.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Expansion Pack (Epílogo VXT) y Super Expert Mode',
      intro: 'SRW T contó con una expansión DLC oficial de 14 episodios que reúne por primera vez a los protagonistas de SRW V, SRW X y SRW T en un mismo mapa.',
      carryOver: [
        'Conserva fondos, TacP, habilidades y derribos en New Game+.',
        'La expansión oficial reúne a VangRay, Xelguard y Tyranado Rex.'
      ],
      checklist: [
        { id: 't-ng1', label: 'Desbloquear el modo combinado de Rayearth.' },
        { id: 't-ng2', label: 'Reclutar a Master Asia (Master Gundam) en SRW T.' },
        { id: 't-ng3', label: 'Completar la campaña de T3 y el epílogo VXT.' }
      ]
    },

    achievements: [
      { id: 't-ach1', title: 'See You Space Cowboy...', desc: 'Derrota a un jefe con Spike Spiegel y el Swordfish II.', pts: 30, tier: 'Oro' },
      { id: 't-ach2', title: 'Guerreras Mágicas Unidas', desc: 'Combina a Rayearth, Ceres y Windam en el Genio Rayearth.', pts: 30, tier: 'Oro' },
      { id: 't-ach3', title: 'Bajo la Bandera Negra', desc: 'Embiste a un acorazado enemigo con el Arcadia de Harlock.', pts: 25, tier: 'Plata' },
      { id: 't-ach4', title: 'Defensor de Terra', desc: 'Completa la campaña de Super Robot Wars T.', pts: 50, tier: 'Platino' }
    ]
  };

  NS.SECRETS_DB.srwt = [
    { id: 't-sec-master', name: 'Master Asia (Master Gundam)', category: 'Unidad', route: 'Arco G Gundam', triggerStage: 'Ep. 32+', obtainStage: 'Ep. 40', prereqs: 'Alto nivel de kills de Domon Kasshu.', conditions: 'Cumplir todos los duelos y diálogos entre Domon y Master Asia en la ruta terrestre.', tacticalTips: 'Despliega siempre a Domon en mapas de G Gundam.', missConsequence: 'Master Asia muere siguiendo el anime original.', unitId: 'god-gundam-t', status: 'Verified', source: 'SRW T HD' },
    { id: 't-sec-true', name: 'Final Secreto de la Tierra (Ruta IF)', category: 'Escenario', route: 'Final', triggerStage: 'Ep. 48', obtainStage: 'Ep. 51–52', prereqs: 'Acumular puntos secretos de T3 y 25+ Ace Pilots.', conditions: 'Elegir la respuesta definitiva de VTX Union frente al juicio galáctico.', tacticalTips: 'Aprovecha los Supporter Commands en cada turno.', missConsequence: 'Accedes al final estándar.', unitId: 'tyranado-t', status: 'Verified', source: 'SRW T HD' },
    {"id":"t-sec-gespenst","name":"Gespenst (Invitado VTX / Gilliam)","category":"Unidad","route":"Escenario Extra Temprano","triggerStage":"Inicio / Bonus","obtainStage":"Ep. 02+","prereqs":"Completar el escenario especial de apoyo de VTX Union.","conditions":"Activar el despliegue especial del clásico Personal Trooper Gespenst para reforzar a T3 desde el inicio.","tacticalTips":"Úsalo con Support Attack junto a Saizo/Sagiri en los primeros 15 episodios.","missConsequence":"Pierdes un refuerzo OG clásico muy útil al principio.","unitId":"tyranado-t","status":"Verified","source":"SRW T HD"}
  ];

  NS.LORE_DB.storyActs.srwt = [
    { act: 'ACTO I — PROYECTO T3', title: 'Una Tierra en Declive y Nuevas Alianzas', chapters: 'Eps. 01–26', summary: 'En una Tierra acosada por la crisis económica y amenazas alienígenas, el equipo corporativo T3 de VTX Union reúne a Cowboy Bebop, Magic Knight Rayearth, Captain Harlock, Gun x Sword y Mazinger Z: Infinity.' },
    { act: 'ACTO II — EL JUICIO DE TERRA', title: 'Uniendo la Trilogía VXT', chapters: 'Eps. 27–52', summary: 'T3 derrota a los invasores UND y defiende el derecho de la humanidad a forjar su propio futuro, cerrando con broche de oro la Trilogía Internacional.' }
  ];
  NS.LORE_DB.keyCharacters.srwt = [
    { name: 'Saizo & Sagiri', role: 'Protagonista', faction: 'VTX Union', pilotId: 'saizo-t', importance: 'Protagonistas asalariados del Tyranado Rex.' },
    { name: 'Spike Spiegel', role: 'Aliado Clave', faction: 'Bebop', pilotId: 'spike-t', importance: 'Debut histórico de Cowboy Bebop en SRW.' },
    { name: 'Capitán Harlock', role: 'Aliado Clave', faction: 'Arcadia', pilotId: 'harlock-t', importance: 'Líder pirata espacial que guía moralmente a T3.' }
  ];
  NS.LORE_DB.factions.srwt = [
    { name: 'T3 (VTX Union / Arcadia)', type: 'Coalición Aliada', summary: 'Fuerza diversa de piratas espaciales, cazarrecompensas, guerreras mágicas y veteranos.' },
    { name: 'UND / Mazone / Claw', type: 'Antagonistas', summary: 'Coalición de imperios espaciales y enemigos de la Tierra.' }
  ];
  NS.LORE_DB.chronology.srwt = [
    { era: '20 Mar 2019', title: 'Lanzamiento PS4 / Nintendo Switch', desc: 'Cierre de la Trilogía Internacional VXT.' }
  ];

  NS.GAMES_DB.srwt.units.forEach(function (u) {
    NS.UNIT_HISTORY['srwt:' + u.id] = { debut: 'Super Robot Wars T (HD, 2019)', development: 'Pulido final del motor HD de la Trilogía VXT con Supporter Commands.', campaignRole: u.lore, sagaLegacy: 'Celebrado por los crossovers más icónicos de la década (Cowboy Bebop, Harlock, Rayearth).' };
  });
  NS.GAMES_DB.srwt.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['srwt:' + p.id] = { debut: 'Super Robot Wars T (HD, 2019)', background: 'Miembro de T3 en la defensa de la Tierra en Super Robot Wars T.', campaignRole: p.bio, sagaLegacy: 'Selló la consolidación mundial de la franquicia.' };
  });

  NS.COMBAT_DB.combinedAttacks.srwt = [
    { name: 'Mazinger Infinity Twin', participants: 'Mazinger Z Infinity + Great Mazinger Infinity', atk: 7300, range: '1-4', cost: '80 EN', req: 'Adyacentes · Moral 135', effect: 'Doble descarga fotónica de la película de 2018.', status: 'Verified' }
  ];
  NS.EXPECTED_COVERAGE.srwt = { units: 14, pilots: 14, scenarios: 3, weapons: 30, parts: 20, secrets: 2, achievements: 4 };
})(window);
