/* =============================================================================
 * SRW WoD — BASE DE DATOS CANÓNICA: SUPER ROBOT WARS DESTINY / D (GBA, 2003)
 * La entrega más oscura y dramática de Game Boy Advance ("La Desaparición de
 * la Tierra"). Debut histórico de Joshua Radcliff (Aile Chevalier / Ganador),
 * Rim Blanc (Blanche Neige), Macross 7 (Basara Nekki con música jugable),
 * The Big O, Getter Robo Armageddon, Victory Gundam, Daltanious y Megazone 23.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {}, glossary: [], evolution: [] };

  NS.GAMES_DB.srwd = {
    id: 'srwd',
    shortCode: 'SRW D',
    title: 'Super Robot Wars Destiny (D)',
    jpTitle: 'スーパーロボット大戦D',
    platform: 'Game Boy Advance',
    year: 2003,
    developer: 'AI / Banpresoft',
    publisher: 'Banpresto',
    accent: 'rose',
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
    heroTagline: 'LA DESAPARICIÓN DE LA TIERRA · MACROSS 7, THE BIG O, GETTER ARMAGEDDON, V2 Y JOSHUA (2003)',
    heroDesc: 'Considerado uno de los guiones más valientes y originales de toda la saga. Cuando la Tierra queda sellada tras una barrera dimensional por los misteriosos Ruin, Joshua Radcliff y Rim Blanc lideran una alianza insólita con Char Aznable aliado desde el inicio, Basara Nekki (Macross 7), The Big O, Getter Robo Armageddon, V2 Gundam, Daltanious y Megazone 23.',
    featuredUnitIds: ['aile-chevalier-srwd', 'fire-valkyrie-srwd', 'big-o-srwd', 'v2-gundam-srwd'],
    featuredPilotIds: ['joshua-srwd', 'rim-srwd', 'basara-srwd', 'roger-srwd'],

    units: [
      {
        id: 'aile-chevalier-srwd', name: 'Aile Chevalier', code: 'AC-01', jp: 'エール・シュヴァリアー', romaji: 'Eeru Shuvariaa', aliases: ['Aile Chevalier', 'Joshua Mech'],
        type: 'Real Robot Original (Debut SRW D)', faction: 'Equipo Joshua / Londo Bell', pilotId: 'joshua-srwd',
        height: '19.4m', weight: '48.2t', status: 'Verified',
        stats: { hp: 4400, en: 205, armor: 1240, mob: 146, move: 8, wSpace: 0, size: 'M', cost: 6600 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW D (2003)', 'Resonancia con Blanche Neige', 'Burst Railgun'],
        weapons: [
          { name: 'Beam Tonfa', atk: 2350, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Burst Railgun', atk: 3450, range: '2-6', cost: '12 Bal', will: '110', tags: ['R'] },
          { name: 'Final Burst', atk: 4750, range: '1-4', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Real Robot insignia de Joshua Radcliff diseñado por su padre Clifford Radcliff para combatir a los Ruin en la Antártida. Su elegante diseño esgrimista y su secuela combinada Forte Gigas lo consagraron posteriormente en 2nd SRW OG (PS3).',
        sources: ['ogs_perfect_file'], auditNote: 'Evoluciona hacia Geant Chevalier / Forte Gigas en el último acto.'
      },
      {
        id: 'ganador-srwd', name: 'Ganador (Forte Gigas)', code: 'RG-01', jp: 'ガナドゥール', romaji: 'Ganaduuru', aliases: ['Forte Gigas'],
        type: 'Super Robot Original (Debut SRW D)', faction: 'Equipo Joshua / Rim', pilotId: 'joshua-srwd',
        height: '26.8m', weight: '105.0t', status: 'Verified',
        stats: { hp: 6400, en: 235, armor: 1850, mob: 108, move: 7, wSpace: 0, size: 'L', cost: 8400 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW D (2003)', 'Fusión Forte Gigas con Strega', 'Riot Buster'],
        weapons: [
          { name: 'Gigas Knuckle', atk: 3100, range: '1-3', cost: '20 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Riot Buster / Final Gigas', atk: 5400, range: '1-5', cost: '65 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'La opción Super Robot de Joshua Radcliff capaz de combinarse con el Strega de Rim para dar vida al colosal Forte Gigas.',
        sources: ['ogs_perfect_file'], auditNote: 'Brutal capacidad de tanqueo contra los generales de Ruin.'
      },
      {
        id: 'blanche-neige-srwd', name: 'Blanche Neige', code: 'BN-02', jp: 'ブランシュネージュ', romaji: 'Buranshu Neeju', aliases: ['Blanche Neige', 'Rim Mech'],
        type: 'Real Robot Original (Debut SRW D)', faction: 'Equipo Rim / Londo Bell', pilotId: 'rim-srwd',
        height: '18.9m', weight: '45.0t', status: 'Verified',
        stats: { hp: 4100, en: 215, armor: 1180, mob: 150, move: 8, wSpace: 0, size: 'M', cost: 6400 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW D (2003)', 'Especialista en Largo Alcance', 'Cristalización'],
        weapons: [
          { name: 'Beam Rapier', atk: 2200, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Freeze Lancer / Shooting Star', atk: 4600, range: '2-7', cost: '55 EN', will: '125', tags: ['R', 'B'] }
        ],
        lore: 'La unidad nívea de Rimuliana Blanc, protagonista femenina de SRW D cuyo lazo con la comandante enemiga Glacies aporta gran carga dramática.',
        sources: ['ogs_perfect_file'], auditNote: 'Gran precisión y evasión desde el primer mapa.'
      },
      {
        id: 'fire-valkyrie-srwd', name: 'VF-19 Kai Fire Valkyrie', code: 'VF-19K', jp: 'VF-19改 ファイヤーバルキリー', romaji: 'Faiyaa Barukirii', aliases: ['Fire Valkyrie', 'Basara'],
        type: 'Variable Fighter Musical (Debut Macross 7)', faction: 'Fire Bomber / Macross 7', pilotId: 'basara-srwd',
        height: '15.4m', weight: '8.8t', status: 'Verified',
        stats: { hp: 4000, en: 255, armor: 1100, mob: 162, move: 9, wSpace: 0, size: 'S', cost: 6500 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['¡DEBUT HISTÓRICO DE MACROSS 7!', 'Sistema de Canciones (Totsugeki Love Heart / Planet Dance)', 'Buff Masivo de Moral/Stats'],
        weapons: [
          { name: 'Planet Dance (Canción)', atk: 0, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Totsugeki Love Heart (MAP)', atk: 0, range: '1-6', cost: '35 EN', will: '110', tags: ['MAP'] },
          { name: 'Try Again (Energía Sonora vs Protodeviln)', atk: 4200, range: '1-6', cost: '45 EN', will: '125', tags: ['R', 'B'] }
        ],
        lore: 'Una de las mecánicas más creativas de la historia de SRW: Basara Nekki NO usa armas letales, sino que canta canciones de Fire Bomber para disparar la Moral y atributos de tus aliados al máximo mientras somete a los Protodeviln con pura Energía Sonora.',
        sources: ['ogs_perfect_file'], auditNote: 'Rompe completamente el equilibrio del juego al potenciar a todo tu ejército a Moral 150.'
      },
      {
        id: 'big-o-srwd', name: 'The Big O', code: 'MEGADEUS-01', jp: 'ビッグオー', romaji: 'Biggu Oo', aliases: ['Big O', 'Megadeus'],
        type: 'Megadeus (Debut Histórico SRW D)', faction: 'Paradigm City / Roger Smith', pilotId: 'roger-srwd',
        height: '30.0m', weight: '280.0t', status: 'Verified',
        stats: { hp: 6800, en: 220, armor: 2250, mob: 78, move: 5, wSpace: 0, size: 'L', cost: 7500 },
        terrain: { air: 'C', gnd: 'S', wtr: 'A', spc: 'B' },
        specials: ['¡DEBUT ABSOLUTO DE THE BIG O!', 'Blindaje Más Alto de GBA', 'Sudden Impact', 'Final Stage'],
        weapons: [
          { name: 'Sudden Impact', atk: 3450, range: '1', cost: '15 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Chrome Buster', atk: 3900, range: '1-5', cost: '35 EN', will: '110', tags: ['R'] },
          { name: 'Final Stage', atk: 5450, range: '1-6', cost: '75 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: '“¡Cast in the name of God, ye not guilty!” The Big O debuta en Super Robot Wars D como el tanque terrestre definitivo, capaz de recibir castigo de jefes sin pestañear y responder con el devastador Final Stage.',
        sources: ['ogs_perfect_file'], auditNote: 'Equípale Booster o Minovsky Craft para compensar su movimiento base de 5.'
      },
      {
        id: 'v2-gundam-srwd', name: 'V2 Assault Buster Gundam', code: 'LM314V23/24', jp: 'V2アサルトバスターガンダム', romaji: 'Bui Tsuu Asaruto Basutaa', aliases: ['V2 Gundam', 'Victory 2'],
        type: 'Mobile Suit Supremo (Victory)', faction: 'Liga Militaire / Londo Bell', pilotId: 'uso-srwd',
        height: '15.5m', weight: '15.9t', status: 'Verified',
        stats: { hp: 4800, en: 235, armor: 1480, mob: 158, move: 9, wSpace: 0, size: 'S', cost: 8200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['I-Field + Beam Shield', 'Wings of Light (MAP)', 'Tamaño S + Armadura Pesada'],
        weapons: [
          { name: 'Mega Beam Rifle', atk: 2950, range: '1-6', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Wings of Light (Hikari no Tsubasa)', atk: 4650, range: '1-5', cost: '50 EN', will: '125', tags: ['M', 'MAP', 'B'] },
          { name: 'All-Out Assault Buster', atk: 5100, range: '2-8', cost: '60 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Posiblemente el Real Robot más fuerte de todo SRW D: reúne el tamaño S de Victory Gundam con I-Field, Mega Beam Cannon y las legendarias Alas de Luz.',
        sources: ['ogs_perfect_file'], auditNote: 'Uso Ewin en el V2 Assault Buster domina por completo las batallas espaciales de SRW D.'
      },
      {
        id: 'shin-getter-arm-srwd', name: 'Shin Getter-1 (Armageddon)', code: 'SGR-ARM', jp: '真ゲッター1 (世界最後の日)', romaji: 'Shin Gettaa Armagedon', aliases: ['Shin Getter Armageddon'],
        type: 'Super Robot (Debut Armageddon)', faction: 'Equipo Getter (Armageddon)', pilotId: 'ryoma-srwd',
        height: '55.0m', weight: '220.0t', status: 'Verified',
        stats: { hp: 6800, en: 250, armor: 1850, mob: 112, move: 7, wSpace: 0, size: 'L', cost: 9200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['¡DEBUT ABSOLUTO DE GETTER ARMAGEDDON!', '3 Pilotos', 'Stoner Sunshine', 'Shin Shine Spark'],
        weapons: [
          { name: 'Getter Beam', atk: 3900, range: '1-5', cost: '40 EN', will: '110', tags: ['R'] },
          { name: 'Stoner Sunshine', atk: 5850, range: '1-4', cost: '70 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Estreno triunfal de Getter Robo Armageddon en la saga, aportando un tono más salvaje y el descomunal Shin Shine Spark.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los debuts más solicitados de la historia de SRW.'
      },
      {
        id: 'black-getter-srwd', name: 'Black Getter', code: 'BG-01', jp: 'ブラックゲッター', romaji: 'Burakku Gettaa', aliases: ['Black Getter'],
        type: 'Super Robot (Armageddon)', faction: 'Ryoma Nagare', pilotId: 'ryoma-srwd',
        height: '38.0m', weight: '220.0t', status: 'Verified',
        stats: { hp: 5600, en: 215, armor: 1620, mob: 124, move: 7, wSpace: 0, size: 'L', cost: 7200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut SRW D (2003)', '1 Piloto (Ryoma Solitario)', 'Getter Spikes', 'Alta Movilidad'],
        weapons: [
          { name: 'Getter Spike / Knuckle', atk: 3150, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Getter Beam (Black)', atk: 4450, range: '1-5', cost: '45 EN', will: '120', tags: ['R', 'B'] }
        ],
        lore: 'El Getter-1 reconstruido y ennegrecido por el fuego de reentrada atmosférica, pilotado en solitario por un Ryoma Nagare implacable.',
        sources: ['ogs_perfect_file'], auditNote: 'Famosísimo entre los fans por su estética salvaje y capa raída.'
      },
      {
        id: 'daltanious-srwd', name: 'Daltanious', code: 'DLT-01', jp: 'ダルタニアス', romaji: 'Darutaniasu', aliases: ['Future Robo Daltanious'],
        type: 'Super Robot Combinado (Debut SRW D)', faction: 'Planeta Helios / Kento', pilotId: 'kento-srwd',
        height: '56.0m', weight: '678.0t', status: 'Verified',
        stats: { hp: 6200, en: 225, armor: 1700, mob: 96, move: 6, wSpace: 0, size: 'LL', cost: 7000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['¡DEBUT ABSOLUTO DE DALTANIOUS!', '3 Pilotos (Atlaus + Beralios + Gumper)', 'Kaenken (Flame Sword)'],
        weapons: [
          { name: 'Cross Boomerang', atk: 2450, range: '1-4', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Kaenken (Kaen Juuji Giri)', atk: 5150, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El primer Super Robot clásico con león en el pecho debuta en SRW D con su espectacular espada flamígera Kaenken.',
        sources: ['ogs_perfect_file'], auditNote: 'Muy querido en España, Italia y Latinoamérica.'
      },
      {
        id: 'garland-srwd', name: 'Garland (GR-2)', code: 'GR-2', jp: 'ガーランド', romaji: 'Gaarando', aliases: ['Megazone 23'],
        type: 'Moto Transformable (Debut Megazone 23)', faction: 'Shogo Yahagi', pilotId: 'shogo-srwd',
        height: '4.1m', weight: '1.4t', status: 'Verified',
        stats: { hp: 3100, en: 165, armor: 920, mob: 164, move: 8, wSpace: 0, size: 'SS', cost: 3800 },
        terrain: { air: 'B', gnd: 'S', wtr: 'C', spc: 'B' },
        specials: ['¡DEBUT ABSOLUTO DE MEGAZONE 23!', 'Tamaño SS (Evasión Extrema)', 'Modo Moto / Maneuver Slave'],
        weapons: [
          { name: 'Laser Orb Gun', atk: 2250, range: '1-4', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Full-Speed Charge', atk: 3400, range: '1', cost: '25 EN', will: '115', tags: ['M', 'P'] }
        ],
        lore: 'La legendaria motocicleta transformable del OVA ochentero Megazone 23 se estrenó de forma memorable en SRW D, prácticamente intocable por su diminuto tamaño SS.',
        sources: ['ogs_perfect_file'], auditNote: 'Solo ha aparecido en SRW D dentro de toda la franquicia principal.'
      },
      {
        id: 'wing-zero-ew-srwd', name: 'Wing Gundam Zero Custom (EW)', code: 'XXXG-00W0', jp: 'ウイングガンダムゼロカスタム', romaji: 'Uingu Zero EW', aliases: ['Wing Zero'],
        type: 'Real Robot', faction: 'Preventers', pilotId: 'heero-srwd',
        height: '16.7m', weight: '8.0t', status: 'Verified',
        stats: { hp: 4600, en: 220, armor: 1340, mob: 150, move: 8, wSpace: 0, size: 'M', cost: 7200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Sistema ZERO', 'Rolling Buster Rifle MAP'],
        weapons: [
          { name: 'Twin Buster Rifle', atk: 4350, range: '2-7', cost: '50 EN', will: '115', tags: ['R', 'B'] },
          { name: 'Rolling Buster Rifle', atk: 3700, range: '1-4', cost: '70 EN', will: '125', tags: ['MAP'] }
        ],
        lore: 'Heero Yuy aporta cobertura espacial constante en la lucha por liberar la Tierra sellada.',
        sources: ['ogs_perfect_file'], auditNote: 'Mantiene su estatus de élite en GBA.'
      },
      {
        id: 'nu-srwd', name: 'Nu Gundam', code: 'RX-93', jp: 'νガンダム', romaji: 'Nyuu Gandamu', aliases: ['Nu Gundam'],
        type: 'Mobile Suit Newtype', faction: 'Londo Bell', pilotId: 'amuro-srwd',
        height: '23.0m', weight: '63.0t', status: 'Verified',
        stats: { hp: 4500, en: 205, armor: 1300, mob: 146, move: 8, wSpace: 0, size: 'M', cost: 6800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Fin Funnels', 'Ataque Combinado con Sazabi (Char Aliado!)'],
        weapons: [
          { name: 'Fin Funnel', atk: 3800, range: '1-7', cost: '30 EN', will: '110', tags: ['R', 'P', 'B'] },
          { name: 'Double Funnel Attack (con Char)', atk: 5200, range: '1-7', cost: '45 EN', will: '130', tags: ['R', 'COMB', 'B'] }
        ],
        lore: 'En SRW D ocurre algo único en la saga: Amuro Ray y Char Aznable luchan hombro con hombro como aliados permanentes desde el comienzo de la crisis.',
        sources: ['ogs_perfect_file'], auditNote: 'Dúo soñado junto al Sazabi.'
      },
      {
        id: 'sazabi-srwd', name: 'Sazabi', code: 'MSN-04', jp: 'サザビー', romaji: 'Sazabii', aliases: ['Char Aliado'],
        type: 'Mobile Suit Newtype (Aliado Permanente)', faction: 'Neo Zeon / Londo Bell', pilotId: 'char-srwd',
        height: '25.6m', weight: '71.2t', status: 'Verified',
        stats: { hp: 5000, en: 215, armor: 1420, mob: 148, move: 8, wSpace: 0, size: 'L', cost: 7400 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['¡Char Aliado de Principio a Fin!', 'Funnels', 'Double Funnel Attack (COMB)'],
        weapons: [
          { name: 'Funnel', atk: 3850, range: '1-7', cost: '30 EN', will: '110', tags: ['R', 'P', 'B'] },
          { name: 'Double Funnel Attack', atk: 5200, range: '1-7', cost: '45 EN', will: '130', tags: ['R', 'COMB', 'B'] }
        ],
        lore: 'Una de las grandes sorpresas narrativas de SRW D: ante la desaparición de la Tierra, Char Aznable abandona el proyecto Axis y aporta toda su fuerza como comandante aliado.',
        sources: ['ogs_perfect_file'], auditNote: '¡No necesitas secretos para tener a Char en el Sazabi en SRW D!'
      },
      {
        id: 'mazinger-z-srwd', name: 'Mazinger Z', code: 'MZ-01', jp: 'マジンガーZ', romaji: 'Majinga Zetto', aliases: ['Mazinger'],
        type: 'Super Robot', faction: 'Instituto Fotónico', pilotId: 'koji-srwd',
        height: '18.0m', weight: '20.0t', status: 'Verified',
        stats: { hp: 5200, en: 205, armor: 1620, mob: 92, move: 6, wSpace: 0, size: 'M', cost: 5200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'B' },
        specials: ['Jet Scrander', 'Breast Fire', 'Final Dynamic Special (COMB)'],
        weapons: [
          { name: 'Breast Fire', atk: 3350, range: '1-3', cost: '40 EN', will: '110', tags: ['R', 'P'] }
        ],
        lore: 'Koji Kabuto lidera la resistencia terrestre atrapada junto a Great Mazinger y Grendizer.',
        sources: ['ogs_perfect_file'], auditNote: 'Excelente sinergia en ataques combinados Dynamic.'
      }
    ],

    pilots: [
      {"id":"joshua-srwd","name":"Joshua Radcliff","jp":"ジョシュア・ラドクリフ","age":18,"rank":"Protagonista (Re-Technologist)","faction":"Equipo Antártida / Protagonista","mainUnitId":"aile-chevalier-srwd","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":154,"rng":150,"hit":152,"evd":152,"def":146,"man":148,"sp":124,"refNote":"SRW D (GBA, 2003)"},"skills":["Prevail (底力)","Counter (カウンター)","Support Attack (援護攻撃)","Support Defend (援護防御)","Combo (コンボ)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":11},{"name":"Guts","sp":20,"lv":17},{"name":"Valor","sp":35,"lv":24},{"name":"Awaken","sp":55,"lv":34}],"bio":"Protagonista masculino de SRW D. Joven serio y decidido que hereda las máquinas de su padre para detener a Perfectio y rescatar a su hermana adoptiva Rim.","sources":["ogs_perfect_file"]},
      {"id":"rim-srwd","name":"Rimuliana \"Rim\" Blanc","jp":"クリアーナ・リムスカヤ","age":17,"rank":"Protagonista (Blanche Neige)","faction":"Equipo Antártida / Protagonista","mainUnitId":"blanche-neige-srwd","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":144,"rng":156,"hit":154,"evd":156,"def":138,"man":148,"sp":128,"refNote":"SRW D (GBA, 2003)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Combo (コンボ)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Trust","sp":20,"lv":12},{"name":"Valor","sp":35,"lv":24},{"name":"Love","sp":60,"lv":35}],"bio":"Protagonista femenina de SRW D, cuya historia oculta y vínculo con los Ruin constituyen uno de los mejores arcos originales de GBA.","sources":["ogs_perfect_file"]},
      {"id":"basara-srwd","name":"Basara Nekki","jp":"熱気バサラ","age":21,"rank":"Vocalista Fire Bomber (Macross 7)","faction":"Fire Bomber (Macross 7)","mainUnitId":"fire-valkyrie-srwd","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":130,"rng":142,"hit":154,"evd":164,"def":134,"man":158,"sp":145,"refNote":"SRW D (GBA, 2003)"},"skills":["Song Energy (歌エネルギー)","Prevail (底力)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Accel","sp":10,"lv":6},{"name":"Guts","sp":20,"lv":12},{"name":"Spirit","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":25},{"name":"Awaken","sp":55,"lv":34}],"bio":"Vocalista y guitarrista de Fire Bomber. Irrumpe en medio de cualquier guerra gritando \"¡Ore no uta wo kike!\" para cambiar corazones y disparar la Moral de todo tu ejército.","sources":["ogs_perfect_file"]},
      {"id":"roger-srwd","name":"Roger Smith","jp":"ロジャー・スミス","age":25,"rank":"Negociador de Paradigm City","faction":"Paradigm City (The Big O)","mainUnitId":"big-o-srwd","status":"Verified","terrain":{"air":"B","gnd":"S","wtr":"B","spc":"B"},"stats":{"mel":154,"rng":146,"hit":148,"evd":132,"def":162,"man":148,"sp":124,"refNote":"SRW D (GBA, 2003)"},"skills":["Negotiator (ネゴシエイター)","Prevail (底力)","Support Defend (援護防御)","Shield Defense (シールド防御)"],"spirits":[{"name":"Strike","sp":15,"lv":1},{"name":"Guard","sp":25,"lv":7},{"name":"Guts","sp":20,"lv":13},{"name":"Spirit","sp":25,"lv":19},{"name":"Valor","sp":35,"lv":25},{"name":"Soul","sp":55,"lv":36}],"bio":"El elegante Negociador de Paradigm City debuta en SRW D pilotando al colosal Megadeus The Big O junto a R. Dorothy Wayneright.","sources":["ogs_perfect_file"]},
      {"id":"uso-srwd","name":"Uso Ewin","jp":"ウッソ・エヴィン","age":13,"rank":"As Newtype Liga Militaire","faction":"Liga Militaire","mainUnitId":"v2-gundam-srwd","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":150,"rng":158,"hit":160,"evd":162,"def":138,"man":156,"sp":126,"refNote":"SRW D (GBA, 2003)"},"skills":["Newtype (ニュータイプ Nv.9)","Prevail (底力)","Support Attack (援護攻撃)","Combo (コンボ)","Shield Defense (シールド防御)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":11},{"name":"Valor","sp":35,"lv":23},{"name":"Awaken","sp":55,"lv":32},{"name":"Soul","sp":55,"lv":37}],"bio":"El piloto Gundam más joven y talentoso de Universal Century brilla al mando del V2 Assault Buster.","sources":["ogs_perfect_file"]},
      {"id":"ryoma-srwd","name":"Ryoma Nagare (Armageddon)","jp":"流竜馬","age":28,"rank":"Piloto Shin Getter (Armageddon)","faction":"Equipo Getter","mainUnitId":"shin-getter-arm-srwd","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":164,"rng":142,"hit":148,"evd":138,"def":156,"man":148,"sp":124,"refNote":"SRW D (GBA, 2003)"},"skills":["Prevail (底力 Nv.9)","Counter (カウンター)","Support Attack (援護攻撃)","Combo (コンボ)"],"spirits":[{"name":"Strike","sp":15,"lv":1},{"name":"Guts","sp":20,"lv":6},{"name":"Spirit","sp":25,"lv":13},{"name":"Valor","sp":35,"lv":21},{"name":"Awaken","sp":55,"lv":33}],"bio":"Versión endurecida y legendaria de Ryoma Nagare en Getter Robo Armageddon.","sources":["ogs_perfect_file"]},
      {"id":"kento-srwd","name":"Kento Tate","jp":"楯剣人","age":16,"rank":"Príncipe de Helios (Daltanious)","faction":"Planeta Helios","mainUnitId":"daltanious-srwd","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":154,"rng":134,"hit":142,"evd":128,"def":148,"man":140,"sp":118,"refNote":"SRW D (GBA, 2003)"},"skills":["Prevail (底力)","Sword Cut (切り払い)","Support Attack (援護攻撃)","Shield Defense (シールド防御)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Guard","sp":25,"lv":13},{"name":"Spirit","sp":25,"lv":19},{"name":"Valor","sp":35,"lv":24}],"bio":"Joven rebelde que descubre ser heredero del imperio Helios al pilotar al legendario Daltanious.","sources":["ogs_perfect_file"]},
      {"id":"shogo-srwd","name":"Shogo Yahagi","jp":"矢作省吾","age":18,"rank":"Piloto del Garland (Megazone 23)","faction":"Megazone 23","mainUnitId":"garland-srwd","status":"Verified","terrain":{"air":"B","gnd":"S","wtr":"C","spc":"B"},"stats":{"mel":146,"rng":146,"hit":148,"evd":160,"def":126,"man":152,"sp":118,"refNote":"SRW D (GBA, 2003)"},"skills":["Prevail (底力)","Counter (カウンター)","Combo (コンボ)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Accel","sp":10,"lv":1},{"name":"Focus","sp":15,"lv":5},{"name":"Alert","sp":10,"lv":10},{"name":"Luck","sp":30,"lv":16},{"name":"Valor","sp":35,"lv":24},{"name":"Soul","sp":55,"lv":35}],"bio":"Protagonista de Megazone 23 que descubre el secreto del Garland y de la nave ciudad.","sources":["ogs_perfect_file"]},
      {"id":"heero-srwd","name":"Heero Yuy","jp":"ヒイロ・ユイ","age":16,"rank":"Agente Preventers","faction":"Preventers","mainUnitId":"wing-zero-ew-srwd","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":146,"rng":158,"hit":156,"evd":154,"def":140,"man":150,"sp":120,"refNote":"SRW D (GBA, 2003)"},"skills":["ZERO System (ゼロシステム)","Prevail (底力)","Support Attack (援護攻撃)","Combo (コンボ)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":12},{"name":"Valor","sp":35,"lv":23},{"name":"Awaken","sp":55,"lv":32},{"name":"Soul","sp":55,"lv":36}],"bio":"As de los Preventers.","sources":["ogs_perfect_file"]},
      {"id":"amuro-srwd","name":"Amuro Ray","jp":"アムロ・レイ","age":29,"rank":"Capitán Londo Bell","faction":"Londo Bell","mainUnitId":"nu-srwd","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":150,"rng":162,"hit":164,"evd":162,"def":144,"man":156,"sp":128,"refNote":"SRW D (GBA, 2003)"},"skills":["Newtype (ニュータイプ Nv.9)","Support Attack (援護攻撃)","Combo (コンボ)","Shield Defense (シールド防御)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":11},{"name":"Valor","sp":35,"lv":23},{"name":"Awaken","sp":55,"lv":32},{"name":"Soul","sp":55,"lv":37}],"bio":"En SRW D lucha junto a Char Aznable en una de las mejores alianzas de la franquicia.","sources":["ogs_perfect_file"]},
      {"id":"char-srwd","name":"Char Aznable (Aliado)","jp":"シャア・アズナブル","age":33,"rank":"Comandante Neo Zeon (Aliado)","faction":"Neo Zeon / Alianza","mainUnitId":"sazabi-srwd","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":154,"rng":160,"hit":160,"evd":160,"def":146,"man":156,"sp":128,"refNote":"SRW D (GBA, 2003)"},"skills":["Newtype (ニュータイプ Nv.9)","Commander (指揮官 Nv.4)","Support Attack (援護攻撃)","Shield Defense (シールド防御)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Accel","sp":10,"lv":11},{"name":"Strike","sp":15,"lv":16},{"name":"Valor","sp":35,"lv":24},{"name":"Soul","sp":55,"lv":36}],"bio":"Por primera y única vez en GBA, Char Aznable se une como comandante aliado permanente desde el inicio en el Sazabi.","sources":["ogs_perfect_file"]},
      {"id":"koji-srwd","name":"Koji Kabuto","jp":"兜甲児","age":17,"rank":"Piloto Mazinger Z / MP Great","faction":"Instituto Fotónico","mainUnitId":"mazinger-z-srwd","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":150,"rng":138,"hit":140,"evd":124,"def":152,"man":136,"sp":118,"refNote":"SRW D (GBA, 2003)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Support Defend (援護防御)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Strike","sp":15,"lv":6},{"name":"Guard","sp":25,"lv":12},{"name":"Spirit","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":23}],"bio":"Defensor de la Tierra sellada a bordo de Mazinger Z.","sources":["ogs_perfect_file"]}
    ],

    arcs: [
      {
        id: 'srwd-act1', label: 'Acto I: La Desaparición de la Tierra y Macross 7 (Eps. 01–18)',
        scenarios: [
          { id: 'srwd-01', num: 'Ep. 01', name: 'Ruina en la Antártida: El Despertar de los Ruin', boss: 'Generales de Ruin (Glacies / Umbra)', bm: 'Elige a Joshua o Rim y escapa mientras la Tierra queda aislada tras una barrera dimensional.' },
          { id: 'srwd-08', num: 'Ep. 08', name: '¡Escucha Mi Canción! Fire Bomber y Macross 7', boss: 'Protodeviln (Sivil / Gigile)', bm: 'Usa las canciones de Basara Nekki para potenciar la moral del escuadrón.' },
          { id: 'srwd-15', num: 'Ep. 15', name: 'Paradigm City: ¡Big O, Showtime!', boss: 'Big Duo / Megadeus', bm: 'Reúne a Roger Smith, Daltanious, V2 Gundam y al dúo Amuro + Char.' }
        ]
      },
      {
        id: 'srwd-act2', label: 'Acto II: Forte Gigas, Getter Armageddon y Perfectio (Eps. 19–37)',
        scenarios: [
          { id: 'srwd-25', num: 'Ep. 25', name: 'El Día Final del Mundo: Shin Getter Armageddon', boss: 'Invaders / Dr. Saotome', bm: 'Despliega a Shin Getter-1 y Black Getter para romper el asedio de los Invaders.' },
          { id: 'srwd-31', num: 'Ep. 31', name: 'Redención de Glacies y el Nacimiento de Forte Gigas', boss: 'Ventos / Ignis (Ruin)', bm: 'Combina las fuerzas de Joshua y Rim para liberar a la Tierra.' },
          { id: 'srwd-37', num: 'Ep. 37 (Final)', name: 'Destrucción de la Desesperación: Perfectio', boss: 'Perfectio (Fabularis)', bm: 'Vence a la encarnación de la desesperación Perfectio con las canciones de Basara y toda la alianza.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Rutas Joshua / Rim y Canonización en 2nd SRW OG (PS3)',
      intro: 'SRW D es famoso por su elevada dificultad táctica en GBA, sus 4 máquinas originales elegibles (Aile Chevalier, Blanche Neige, Ganador y Strega) y la posibilidad de salvar a personajes trágicos de Victory Gundam y Ruin.',
      checklist: [
        { id: 'srwd-ng1', label: 'Completar la campaña tanto con Joshua Radcliff como con Rim Blanc' },
        { id: 'srwd-ng2', label: 'Reclutar a la general enemiga Glacies (Ruin) en la ruta secreta' },
        { id: 'srwd-ng3', label: 'Ejecutar el Double Funnel Attack entre Amuro (Nu) y Char (Sazabi)' }
      ],
      notes: 'Joshua, Rim, Aile Chevalier, Forte Gigas, Glacies y Perfectio se convirtieron posteriormente en uno de los pilares de 2nd Super Robot Wars OG (PS3).'
    },

    achievements: [
      { id: 'srwd-a1', name: '¡Escucha Mi Canción!', desc: 'Eleva la Moral de 5 aliados a 150 usando Totsugeki Love Heart de Basara.', pts: 30 },
      { id: 'srwd-a2', name: 'Big O, Showtime!', desc: 'Derrota a un jefe con el Final Stage de The Big O.', pts: 25 },
      { id: 'srwd-a3', name: 'Alas de Luz', desc: 'Barre a 3 enemigos con Wings of Light del V2 Assault Buster.', pts: 30 },
      { id: 'srwd-a4', name: 'Vencedor de Perfectio', desc: 'Derrota a Perfectio y libera la Tierra en SRW Destiny.', pts: 50 }
    ]
  };

  NS.SECRETS_DB.srwd = [
  {
    "id": "srwd-sec-glacies",
    "name": "Reclutamiento de Glacies (Ruin)",
    "category": "Unidad",
    "route": "Ruta Joshua / Rim",
    "triggerStage": "Ruta Joshua (Eps. 16–30)",
    "obtainStage": "Ep. 32",
    "prereqs": "Desplegar a los protagonistas clave en Ruta Joshua (Eps. 16–30).",
    "conditions": "Juega con Joshua como protagonista, haz que hable con Glacies en todos sus encuentros y evita derribarla con otros pilotos.",
    "tacticalTips": "Recompensa: Glacies abandona a Perfectio y se une permanentemente al escuadrón con su máquina Fabularis.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "aile-chevalier-srwd",
    "status": "Verified",
    "source": "SRW D (2003)"
  },
  {
    "id": "srwd-sec-katejina",
    "name": "Redención de Katejina Loos / Cronicle",
    "category": "Piloto",
    "route": "Arco Victory Gundam",
    "triggerStage": "Ruta Victory Gundam",
    "obtainStage": "Ep. 33",
    "prereqs": "Desplegar a los protagonistas clave en Ruta Victory Gundam.",
    "conditions": "Persuade a Katejina con Uso Ewin en dos escenarios clave cumpliendo el conteo de derribos.",
    "tacticalTips": "Recompensa: Cambia el trágico destino de Victory Gundam y suma refuerzos de élite.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "v2-gundam-srwd",
    "status": "Secondary Source",
    "source": "SRW D (2003)"
  },
  {
    "id": "srwd-sec-sazabi-hws",
    "name": "Full Armor / Nightingale & Partes Élite",
    "category": "Parte/Mejora",
    "route": "Campaña Principal",
    "triggerStage": "Ruta Espacial Neo Zeon",
    "obtainStage": "Ep. 28",
    "prereqs": "Desplegar a los protagonistas clave en Ruta Espacial Neo Zeon.",
    "conditions": "Mantén altos los niveles de Amuro y Char en las misiones de la colonia espacial.",
    "tacticalTips": "Recompensa: Desbloquea mejoras superiores de blindaje y energía para el dúo Newtype.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": null,
    "status": "Secondary Source",
    "source": "SRW D (2003)"
  }
];

  NS.LORE_DB.storyActs.srwd = [
    { act: 'ACTO I — EL DÍA QUE DESAPARECIÓ LA TIERRA', title: 'El Sello de los Ruin y la Alianza Inesperada', summary: 'Desde las ruinas de la Antártida despiertan los Ruin liderados por Perfectio, encerrando el planeta Tierra entero tras una cúpula dimensional. En el espacio exterior, Amuro Ray y Char Aznable dejan atrás sus rencillas para aliarse con Joshua Radcliff, la flota Macross 7 y la Liga Militaire.' },
    { act: 'ACTO II — CANCIÓN CONTRA LA DESESPERACIÓN', title: 'Fire Bomber, The Big O y Getter Armageddon', summary: 'Mientras los Invaders, los Protodeviln y el Imperio Zanscare aprovechan el caos, la música incansable de Basara Nekki, la fuerza inquebrantable de The Big O y el regreso de Shin Getter Armageddon devuelven la esperanza a la humanidad.' },
    { act: 'ACTO III — DESTINO REESCRITO', title: 'Forte Gigas contra Perfectio', summary: 'Al romperse el sello dimensional sobre la Tierra, Joshua y Rim desatan el poder combinado de Forte Gigas frente a Perfectio, demostrando que la voluntad humana puede vencer incluso a la desesperación absoluta.' }
  ];

  var srwdHist = {
    'srwd:aile-chevalier-srwd': {
      debut: 'Super Robot Wars D (GBA, 2003)',
      development: 'Real Robot experimental construido por Clifford Radcliff con armas de alta velocidad y sistema de resonancia.',
      campaignRole: 'Unidad emblema de Joshua Radcliff en la guerra contra los Ruin.',
      sagaLegacy: 'Regresó con animaciones HD espectaculares en 2nd SRW OG (PS3).'
    },
    'srwd:fire-valkyrie-srwd': {
      debut: 'Super Robot Wars D (GBA, 2003)',
      development: 'VF-19 personalizado con sistema de altavoces Sound Booster para proyectar la voz y guitarra de Basara Nekki en el vacío espacial.',
      campaignRole: 'Unidad de soporte más poderosa y original de toda la era GBA.',
      sagaLegacy: 'Debut inolvidable que abrió las puertas de Macross 7 a Alpha 3, Z2 y Z3.'
    },
    'srwd:big-o-srwd': {
      debut: 'Super Robot Wars D (GBA, 2003)',
      development: 'Megadeus ancestral de Paradigm City impulsado por pistones hidráulicos gigantescos y armas ocultas.',
      campaignRole: 'Muralla blindada terrestre capaz de absorber los ataques más duros de SRW D.',
      sagaLegacy: 'Tan popular que regresó como estrella en SRW Z y Z2.'
    }
  };
  Object.keys(srwdHist).forEach(function (k) { NS.UNIT_HISTORY[k] = srwdHist[k]; });

  NS.LORE_DB.keyCharacters.srwd = [
  {
    "name": "Joshua Radcliff",
    "role": "Protagonista",
    "faction": "Equipo Antártida / Protagonista",
    "pilotId": "joshua-srwd",
    "importance": "Protagonista masculino de SRW D. Joven serio y decidido que hereda las máquinas de su padre para detener a Perfectio y rescatar a su hermana adoptiva Rim."
  },
  {
    "name": "Rimuliana \"Rim\" Blanc",
    "role": "Protagonista",
    "faction": "Equipo Antártida / Protagonista",
    "pilotId": "rim-srwd",
    "importance": "Protagonista femenina de SRW D, cuya historia oculta y vínculo con los Ruin constituyen uno de los mejores arcos originales de GBA."
  },
  {
    "name": "Basara Nekki",
    "role": "Aliado Clave",
    "faction": "Fire Bomber (Macross 7)",
    "pilotId": "basara-srwd",
    "importance": "Vocalista y guitarrista de Fire Bomber. Irrumpe en medio de cualquier guerra gritando \"¡Ore no uta wo kike!\" para cambiar corazones y disparar la Moral de todo tu ejército."
  },
  {
    "name": "Roger Smith",
    "role": "Aliado Clave",
    "faction": "Paradigm City (The Big O)",
    "pilotId": "roger-srwd",
    "importance": "El elegante Negociador de Paradigm City debuta en SRW D pilotando al colosal Megadeus The Big O junto a R. Dorothy Wayneright."
  }
];
  NS.LORE_DB.factions.srwd = [
  {
    "name": "Alianza Tierra / Fire Bomber / Neo Zeon (Char)",
    "type": "Coalición Aliada",
    "summary": "Una de las coaliciones más singulares de GBA, con Char Aznable aliado desde el inicio y Basara cantando."
  },
  {
    "name": "Ruina (Perfectio) / Zanscare / Protodeviln",
    "type": "Antagonistas",
    "summary": "Entidades de la Antártida y fuerzas espaciales tras el colapso del cielo terrestre."
  }
];
  NS.LORE_DB.chronology.srwd = [
  {
    "era": "08 Ago 2003",
    "title": "Lanzamiento de SRW D (Game Boy Advance)",
    "desc": "Debut de The Big O, Macross 7, Getter Robo Armageddon y Joshua/Rim."
  }
];
})(window);
