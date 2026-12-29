/* =============================================================================
 * SRW WoD — BASE DE DATOS CANÓNICA: SUPER ROBOT WARS JUDGEMENT / J (GBA, 2005)
 * La obra maestra gráfica y sonora de Game Boy Advance. Debut histórico de
 * Touya Shiun (Granteed / Coustwell), Calvina Coulange (Bellzelute), Al-Van
 * (Raftclans), Gundam SEED (Freedom/Justice), Full Metal Panic! (Arbalest),
 * Hades Project Zeorymer (Great Zeorymer), Tekkaman Blade y Mazinkaiser OVA.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {}, glossary: [], evolution: [] };

  NS.GAMES_DB.srwj = {
    id: 'srwj',
    shortCode: 'SRW J',
    title: 'Super Robot Wars Judgement (J)',
    jpTitle: 'スーパーロボット大戦J',
    platform: 'Game Boy Advance',
    year: 2005,
    developer: 'AI / Banpresoft',
    publisher: 'Banpresto',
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
    heroTagline: 'CUMBRE VISUAL DE GAME BOY ADVANCE · GRANTEED, FREEDOM GUNDAM, ZEORYMER, ARBALEST Y TEKKAMAN BLADE (2005)',
    heroDesc: 'El canto del cisne licenciado de Game Boy Advance y una de las joyas gráficas más admiradas de la historia portátil. Estrenó a Touya Shiun y Calvina Coulange contra el imperio alienígena Fury (Granteed, Bellzelute, Coustwell y el secreto Raftclans), junto al debut portátil de Gundam SEED, Full Metal Panic!, Tekkaman Blade, Zeorymer y Mazinkaiser OVA.',
    featuredUnitIds: ['granteed-srwj', 'freedom-srwj', 'zeorymer-srwj', 'arbalest-srwj'],
    featuredPilotIds: ['touya-srwj', 'calvina-srwj', 'kira-srwj', 'sousuke-srwj'],

    units: [
      {
        id: 'granteed-srwj', name: 'Granteed', code: 'FURY-GR', jp: 'グランティード', romaji: 'Gurantiido', aliases: ['Granteed Dracodeus'],
        type: 'Super Robot Original (Debut SRW J)', faction: 'Protagonista / Tecnología Fury', pilotId: 'touya-srwj',
        height: '29.2m', weight: '108.4t', status: 'Verified',
        stats: { hp: 6600, en: 240, armor: 1880, mob: 106, move: 7, wSpace: 0, size: 'L', cost: 8500 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico SRW J (2005)', 'Orgone Cloud (Barrera + Bunshin)', '2 Pilotos (Sub-Piloto Elegible)', 'Evolución a Granteed Dracodeus'],
        weapons: [
          { name: 'Finger Crusher', atk: 2950, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Tempest Lancer', atk: 3850, range: '1-4', cost: '30 EN', will: '110', tags: ['M', 'P'] },
          { name: 'Infinity Calibur', atk: 5600, range: '1', cost: '65 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Super Robot misterioso entregado al estudiante Touya Shiun por su padre en los instantes previos al ataque de los Fury. Su energía Orgone, su escudo dimensional Orgone Cloud y su posterior salto como protagonista de SRW OG: The Moon Dwellers (PS4) lo convirtieron en leyenda.',
        sources: ['ogs_perfect_file'], auditNote: 'Puedes elegir como copiloto a Katia, Festenia o Melua, cambiando diálogos y ataques.'
      },
      {
        id: 'bellzelute-srwj', name: 'Bellzelute', code: 'BZ-01', jp: 'ベルゼルート', romaji: 'Beruzeruuto', aliases: ['Bellzelute Brigandy'],
        type: 'Real Robot Francotirador (Debut SRW J)', faction: 'Ashアリー / Protagonista', pilotId: 'calvina-srwj',
        height: '20.4m', weight: '46.5t', status: 'Verified',
        stats: { hp: 4300, en: 215, armor: 1220, mob: 152, move: 8, wSpace: 0, size: 'M', cost: 7200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW J (2005)', 'Orgone Cloud', 'Orgone Rifle (Rango Extremo)', '2 Pilotos'],
        weapons: [
          { name: 'Orgone Rifle', atk: 3100, range: '2-7', cost: '15 EN', will: '-', tags: ['R'] },
          { name: 'Orgone Buster Cannon', atk: 5150, range: '2-9', cost: '60 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Unidad insignia de la ex-militar Calvina Coulange. Destaca por su precisión quirúrgica, altísima evasión y animaciones estilizadas de largo alcance.',
        sources: ['ogs_perfect_file'], auditNote: 'Se mejora a Bellzelute Brigandy en la recta final.'
      },
      {
        id: 'coustwell-srwj', name: 'Coustwell', code: 'CW-01', jp: 'クストウェル', romaji: 'Kusutoweru', aliases: ['Coustwell Brachium'],
        type: 'Super Robot Marcial (Debut SRW J)', faction: 'Protagonista / Tecnología Fury', pilotId: 'touya-srwj',
        height: '22.8m', weight: '68.0t', status: 'Verified',
        stats: { hp: 5600, en: 225, armor: 1540, mob: 136, move: 8, wSpace: 0, size: 'M', cost: 7600 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW J (2005)', 'Orgone Cloud', 'Combate Cuerpo a Cuerpo Supersónico'],
        weapons: [
          { name: 'Orgone Fist', atk: 2900, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Brachium Finish', atk: 5450, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Un híbrido vertiginoso entre Super y Real Robot centrado en combos de puños de energía Orgone, adorado por los fans del estilo marcial.',
        sources: ['ogs_perfect_file'], auditNote: 'Evoluciona a Coustwell Brachium.'
      },
      {
        id: 'raftclans-srwj', name: 'Raftclans', code: 'FURY-KNIGHT', jp: 'ラフトクランズ', romaji: 'Rafutokuranzu', aliases: ['Vorlent', 'Secreto 3 Partidas'],
        type: 'Caballero Fury (Rival / Secreto Supremo)', faction: 'Fury → Protagonista (NG+3)', pilotId: 'alvan-srwj',
        height: '27.4m', weight: '96.5t', status: 'Verified',
        stats: { hp: 7400, en: 255, armor: 2050, mob: 146, move: 8, wSpace: 0, size: 'L', cost: 12000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['¡SECRETO DEFINITIVO (Tras 3 Partidas)!', 'Orgone Cloud + HP/EN Regen', 'Orgone Sword & Orgone Claw'],
        weapons: [
          { name: 'Orgone Sword', atk: 3600, range: '1', cost: '15 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Orgone Cannon', atk: 4400, range: '2-7', cost: '35 EN', will: '115', tags: ['R', 'B'] },
          { name: 'Orgone Sword (Final Slash)', atk: 6100, range: '1-2', cost: '65 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'La máquina de los Caballeros de Élite de los Fury (Al-Van Lanks). En SRW J es la recompensa más legendaria del juego: si completas el título 3 veces con los 3 originales, desbloqueas el Raftclans como tu mecha protagonista desde el Episodio 1.',
        sources: ['ogs_perfect_file'], auditNote: 'Considerado uno de los diseños originales más majestuosos de Banpresto.'
      },
      {
        id: 'freedom-srwj', name: 'Freedom Gundam', code: 'ZGMF-X10A', jp: 'フリーダムガンダム', romaji: 'Furiidamu Gandamu', aliases: ['Freedom'],
        type: 'Mobile Suit Nuclear (Debut SEED GBA)', faction: 'Archangel / Alianza Tres Naves', pilotId: 'kira-srwj',
        height: '18.0m', weight: '71.5t', status: 'Verified',
        stats: { hp: 4800, en: 255, armor: 1420, mob: 154, move: 8, wSpace: 0, size: 'M', cost: 8200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['¡DEBUT DE GUNDAM SEED EN GBA!', 'Phase Shift Armor', 'SEED Mode', 'HiMAT Full Burst (MAP sin fuego amigo)'],
        weapons: [
          { name: 'Lupus Beam Rifle', atk: 2700, range: '1-5', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'HiMAT Full Burst (MAP)', atk: 3950, range: '1-6', cost: '55 EN', will: '120', tags: ['MAP'] },
          { name: 'Combination Assault (con Justice)', atk: 5450, range: '1-5', cost: '55 EN', will: '130', tags: ['R', 'COMB', 'B'] }
        ],
        lore: 'Kira Yamato y el Freedom Gundam arrasan en SRW J con animaciones deslumbrantes, armadura Phase Shift que reduce daños físicos y un ataque HiMAT Full Burst MAP que limpia mapas enteros sin herir aliados.',
        sources: ['ogs_perfect_file'], auditNote: 'Junto a Justice Gundam forma el dúo más eficiente de la recta espacial.'
      },
      {
        id: 'justice-srwj', name: 'Justice Gundam', code: 'ZGMF-X09A', jp: 'ジャスティスガンダム', romaji: 'Jasutisu Gandamu', aliases: ['Justice'],
        type: 'Mobile Suit Nuclear (Gundam SEED)', faction: 'Alianza Tres Naves', pilotId: 'athrun-srwj',
        height: '18.5m', weight: '75.4t', status: 'Verified',
        stats: { hp: 4700, en: 245, armor: 1400, mob: 152, move: 8, wSpace: 0, size: 'M', cost: 8000 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Phase Shift Armor', 'SEED Mode', 'Fatum-00', 'Combination Assault (con Freedom)'],
        weapons: [
          { name: 'Lacerta Beam Saber', atk: 2750, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Fatum-00 Full Attack', atk: 4450, range: '1-5', cost: '40 EN', will: '120', tags: ['R', 'P'] },
          { name: 'Combination Assault', atk: 5450, range: '1-5', cost: '55 EN', will: '130', tags: ['R', 'COMB', 'B'] }
        ],
        lore: 'El Mobile Suit gemelo del Freedom pilotado por Athrun Zala, impecable en duelos cuerpo a cuerpo y ataques combinados con Kira.',
        sources: ['ogs_perfect_file'], auditNote: 'Su sinergia con Freedom permite despachar jefes en un solo turno.'
      },
      {
        id: 'arbalest-srwj', name: 'ARX-7 Arbalest', code: 'ARX-7', jp: 'ARX-7 アーバレスト', romaji: 'Aabaresuto', aliases: ['Arbalest', 'Full Metal Panic'],
        type: 'Arm Slave (Debut Full Metal Panic!)', faction: 'Mithril / Tuatha de Danaan', pilotId: 'sousuke-srwj',
        height: '8.5m', weight: '9.8t', status: 'Verified',
        stats: { hp: 3900, en: 195, armor: 1180, mob: 154, move: 7, wSpace: 0, size: 'S', cost: 5800 },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'B' },
        specials: ['¡DEBUT ABSOLUTO DE FULL METAL PANIC!', 'Lambda Driver (Barrera + Daño Mental)', 'ECS (Sigilo)', 'Tamaño S'],
        weapons: [
          { name: 'Boxer 57mm Shotgun', atk: 2650, range: '1-3', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Lambda Driver Assault', atk: 4750, range: '1', cost: '45 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Estreno triunfal de Full Metal Panic! (y Fumoffu / The Second Raid) en Super Robot Wars. Cuando Sousuke activa el Lambda Driver, un Arm Slave de 8.5 metros golpea con la fuerza de un Super Robot de 50 metros.',
        sources: ['ogs_perfect_file'], auditNote: 'Su humor escolar con Bonta-kun (unidad secreta!) es inolvidable.'
      },
      {
        id: 'zeorymer-srwj', name: 'Zeorymer of the Heavens', code: 'HADES-01', jp: '天のゼオライマー', romaji: 'Ten no Zeoraimaa', aliases: ['Great Zeorymer', 'Zeorymer'],
        type: 'Super Robot Dimensional (Leyenda Rota)', faction: 'Hau Dragon → Masato', pilotId: 'masato-srwj',
        height: '50.0m', weight: '250.0t', status: 'Verified',
        stats: { hp: 8200, en: 255, armor: 2150, mob: 122, move: 7, wSpace: 0, size: 'L', cost: 15000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        specials: ['¡EL MECHA MÁS ROTO DE GBA!', 'Dimensional Coupler (Barrera + Teletransporte)', 'HP/EN Regen (L)', 'Meiou Attack (MAP)', 'Secreto: Great Zeorymer'],
        weapons: [
          { name: 'Dimension Wave', atk: 3450, range: '1-5', cost: '20 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Meiou Attack (MAP)', atk: 5400, range: '1-4', cost: '60 EN', will: '120', tags: ['MAP', 'B'] },
          { name: 'Meiou Attack (Directo)', atk: 6200, range: '1-3', cost: '65 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Famosísimo en toda la comunidad SRW como el "ejército de un solo hombre": gracias al Dimensional Coupler, teletransporte, regeneración masiva y el Meiou Attack MAP, Zeorymer (y su forma secreta Great Zeorymer) puede pasarse mapas enteros en solitario.',
        sources: ['ogs_perfect_file'], auditNote: 'Desbloquear el Great Zeorymer es el desafío secreto más célebre de SRW J.'
      },
      {
        id: 'tekkaman-blade-srwj', name: 'Tekkaman Blade', code: 'TEKKAMAN', jp: 'テッカマンブレード', romaji: 'Tekkaman Bureedo', aliases: ['Blaster Tekkaman Blade'],
        type: 'Armadura Bio-Cristalina (Debut SRW J)', faction: 'Space Knights', pilotId: 'dboy-srwj',
        height: '2.2m', weight: '0.2t', status: 'Verified',
        stats: { hp: 3800, en: 205, armor: 1120, mob: 168, move: 8, wSpace: 0, size: 'SS', cost: 5400 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['¡DEBUT ABSOLUTO DE TEKKAMAN BLADE!', 'Tamaño SS (Intocable)', 'Voltekka', 'Evolución Blaster Blade'],
        weapons: [
          { name: 'Tek Lancer', atk: 2700, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Voltekka', atk: 4450, range: '1-6', cost: '45 EN', will: '120', tags: ['R', 'B'] },
          { name: 'Blaster Voltekka', atk: 5600, range: '1-7', cost: '65 EN', will: '135', tags: ['R', 'B'] }
        ],
        lore: 'Con apenas 2.2 metros de estatura (tamaño SS), D-Boy esquiva prácticamente cualquier disparo del juego y aniquila enemigos Radam y Fury con el icónico rayo Voltekka.',
        sources: ['ogs_perfect_file'], auditNote: 'Posteriormente regresó en SRW W (DS).'
      },
      {
        id: 'mazinkaiser-srwj', name: 'Mazinkaiser (OVA)', code: 'MZ-K-OVA', jp: 'マジンカイザー (OVA)', romaji: 'Majinkaizaa OVA', aliases: ['Mazinkaiser OVA'],
        type: 'Super Robot Supremo (Debut OVA)', faction: 'Instituto Fotónico', pilotId: 'koji-srwj',
        height: '23.0m', weight: '32.0t', status: 'Verified',
        stats: { hp: 7800, en: 250, armor: 2350, mob: 102, move: 7, wSpace: 0, size: 'L', cost: 10500 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['¡DEBUT DE LA VERSIÓN OVA!', 'Kaiser Scrander', 'Final Kaiser Blade', 'HP Regen (S)'],
        weapons: [
          { name: 'Fire Blaster', atk: 5100, range: '1-5', cost: '55 EN', will: '120', tags: ['R', 'B'] },
          { name: 'Final Kaiser Blade', atk: 5950, range: '1', cost: '65 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Primera vez que la versión animada de los OVAs de Mazinkaiser (2001) llega a Super Robot Wars, luciéndose con sprites colosales y el Final Kaiser Blade.',
        sources: ['ogs_perfect_file'], auditNote: 'Sus animaciones en GBA son consideradas obra de arte pixel-art.'
      },
      {
        id: 'god-gundam-srwj', name: 'God Gundam', code: 'GF13-017NJII', jp: 'ゴッドガンダム', romaji: 'Goddo Gandamu', aliases: ['Burning Gundam'],
        type: 'Mobile Fighter', faction: 'Shuffle Alliance', pilotId: 'domon-srwj',
        height: '16.6m', weight: '20.6t', status: 'Verified',
        stats: { hp: 5100, en: 220, armor: 1380, mob: 146, move: 8, wSpace: 0, size: 'M', cost: 6800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Hyper Mode', 'Bunshin', 'Sekiha Love-Love Tenkyoken (COMB)'],
        weapons: [
          { name: 'Bakunetsu God Finger', atk: 4250, range: '1', cost: '35 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Sekiha Tenkyoken', atk: 5100, range: '1-4', cost: '60 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'En SRW J el God Gundam alcanza su versión visual más impresionante de la era GBA, con cut-ins dinámicos en cada técnica.',
        sources: ['ogs_perfect_file'], auditNote: 'Domon sigue siendo indispensable contra jefes de alta evasión.'
      },
      {
        id: 'combattler-v-srwj', name: 'Combattler V', code: 'CB-V', jp: 'コン・バトラーV', romaji: 'Kon Batoraa Bui', aliases: ['Combattler'],
        type: 'Super Robot Combinado (5 Pilotos)', faction: 'Nambara Connection', pilotId: 'hyouma-srwj',
        height: '57.0m', weight: '550.0t', status: 'Verified',
        stats: { hp: 6200, en: 235, armor: 1640, mob: 94, move: 6, wSpace: 0, size: 'LL', cost: 6800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['5 Pilotos', 'Grand Dasher', 'Choudenji Spin V-no-Ji Giri (COMB)'],
        weapons: [
          { name: 'Choudenji Spin', atk: 4600, range: '1', cost: '50 EN', will: '125', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Clásico incansable de GBA, renovado con sprites de alta fluidez y combo electromagnético con Voltes V.',
        sources: ['ogs_perfect_file'], auditNote: '5 reservas de Spirit Commands para apoyar al escuadrón.'
      },
      {
        id: 'voltes-v-srwj', name: 'Voltes V', code: 'VV-01', jp: 'ボルテスV', romaji: 'Borutesu Faibu', aliases: ['Voltes'],
        type: 'Super Robot Combinado (5 Pilotos)', faction: 'Fuerza Voltes', pilotId: 'kenichi-srwj',
        height: '58.0m', weight: '600.0t', status: 'Verified',
        stats: { hp: 6300, en: 235, armor: 1660, mob: 96, move: 6, wSpace: 0, size: 'LL', cost: 7000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['5 Pilotos', 'Tenkuuken V-no-Ji Giri', 'Combo con Combattler V'],
        weapons: [
          { name: 'Tenkuuken V-no-Ji Giri', atk: 4700, range: '1', cost: '55 EN', will: '125', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Vuelve junto a Combattler V para protagonizar una de las secuencias combinadas más queridas de GBA.',
        sources: ['ogs_perfect_file'], auditNote: 'Gran pareja de combate con Combattler V.'
      },
      {
        id: 'dancouga-srwj', name: 'Dancouga (Final Dancouga)', code: 'JBS-01F', jp: 'ファイナルダンクーガ', romaji: 'Fainaru Dankuuga', aliases: ['Final Dancouga'],
        type: 'Super Robot Combinado (4 Pilotos)', faction: 'Cyber Beast Force', pilotId: 'shinobu-srwj',
        height: '34.6m', weight: '113.0t', status: 'Verified',
        stats: { hp: 6500, en: 235, armor: 1750, mob: 102, move: 7, wSpace: 0, size: 'L', cost: 7600 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['4 Pilotos', 'Final Dancouga (con Black Wing)', 'Final Dankuukouga Ken'],
        weapons: [
          { name: 'Dancouken', atk: 3650, range: '1', cost: '25 EN', will: '115', tags: ['M', 'P'] },
          { name: 'Final Dankuukouga Ken', atk: 5450, range: '1', cost: '65 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'La Fuerza Bestia Cibernética alcanza su fusión definitiva Final Dancouga al combinarse con el Black Wing de Alan Igor.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los mejores Super Robots de SRW J.'
      },
      {
        id: 'nadesico-srwj', name: 'Nadesico (Y-Unit)', code: 'ND-001Y', jp: 'ナデシコ', romaji: 'Nadeshiko', aliases: ['Nadesico'],
        type: 'Acorazado Espacial', faction: 'Nergal / Nadesico', pilotId: 'yurika-srwj',
        height: '150.0m', weight: '9800.0t', status: 'Verified',
        stats: { hp: 12600, en: 250, armor: 1680, mob: 80, move: 6, wSpace: 0, size: 'LL', cost: 10000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Distortion Field', 'Phase Transition Cannon (Y-Unit)', 'Soporte Aestivalis'],
        weapons: [
          { name: 'Gravity Blast', atk: 3750, range: '2-8', cost: '45 EN', will: '115', tags: ['R'] },
          { name: 'Phase Transition Cannon', atk: 4550, range: '1-9', cost: '85 EN', will: '130', tags: ['MAP', 'B'] }
        ],
        lore: 'Regresa junto a la tripulación original de Yurika, Ruri y Akito en una adaptación muy completa de la serie TV.',
        sources: ['ogs_perfect_file'], auditNote: 'Forma trío de naves nodrizas junto a Archangel y Tuatha de Danaan.'
      }
    ],

    pilots: [
      {"id":"touya-srwj","name":"Touya Shiun","jp":"トーヤ・シウン","age":17,"rank":"Protagonista (Granteed)","faction":"Protagonista (SRW J)","mainUnitId":"granteed-srwj","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":154,"rng":146,"hit":150,"evd":148,"def":146,"man":146,"sp":126,"refNote":"SRW J (GBA, 2005)"},"skills":["Prevail (底力)","Orgone Extractor","Support Attack (援護攻撃)","Support Defend (援護防御)","Counter (カウンター)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Guts","sp":20,"lv":11},{"name":"Strike","sp":15,"lv":17},{"name":"Valor","sp":35,"lv":24},{"name":"Awaken","sp":55,"lv":35}],"bio":"Estudiante de secundaria arrastrado de golpe al conflicto contra los Fury al recibir el Granteed. Posteriormente protagonizó SRW OG: The Moon Dwellers (PS4).","sources":["ogs_perfect_file"]},
      {"id":"calvina-srwj","name":"Calvina Coulange","jp":"カルヴィナ・クーランジュ","age":21,"rank":"Protagonista (Ex-Ashura Temple)","faction":"Protagonista (SRW J)","mainUnitId":"bellzelute-srwj","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":144,"rng":158,"hit":156,"evd":156,"def":138,"man":150,"sp":124,"refNote":"SRW J (GBA, 2005)"},"skills":["Prevail (底力)","Hit & Away","Support Attack (援護攻撃)","Combo (コンボ)","Counter (カウンター)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":4},{"name":"Strike","sp":15,"lv":10},{"name":"Valor","sp":35,"lv":23},{"name":"Soul","sp":55,"lv":33},{"name":"Love","sp":60,"lv":38}],"bio":"Antigua piloto de pruebas que perdió a sus compañeros en el ataque de Al-Van Lanks y busca justicia al mando del Bellzelute.","sources":["ogs_perfect_file"]},
      {"id":"alvan-srwj","name":"Al-Van Lanks","jp":"アル＝ヴァン・ランクス","age":25,"rank":"Caballero Real de los Fury","faction":"Caballeros Fury","mainUnitId":"raftclans-srwj","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"S"},"stats":{"mel":162,"rng":158,"hit":160,"evd":158,"def":156,"man":156,"sp":138,"refNote":"SRW J (GBA, 2005)"},"skills":["Commander (指揮官 Nv.3)","Prevail (底力 Nv.8)","Counter (カウンター)","Sword Cut (切り払い)","Support Defend (援護防御)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Guard","sp":25,"lv":14},{"name":"Valor","sp":35,"lv":24},{"name":"Soul","sp":55,"lv":36}],"bio":"Comandante noble de la Guardia Real de los Fury y rival emblemático de Calvina y Touya a bordo del Raftclans.","sources":["ogs_perfect_file"]},
      {"id":"kira-srwj","name":"Kira Yamato","jp":"キラ・ヤマト","age":16,"rank":"Piloto Freedom Gundam (Archangel)","faction":"Alianza Tres Naves (SEED)","mainUnitId":"freedom-srwj","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":146,"rng":160,"hit":162,"evd":160,"def":138,"man":156,"sp":126,"refNote":"SRW J (GBA, 2005)"},"skills":["SEED","Coordinator (コーディネイター)","Prevail (底力)","Support Attack (援護攻撃)","Shield Defense (シールド防御)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":12},{"name":"Valor","sp":35,"lv":24},{"name":"Awaken","sp":55,"lv":33},{"name":"Soul","sp":55,"lv":38}],"bio":"El Coordinador Definitivo debuta en GBA piloteando el Strike y el Freedom Gundam con una eficacia devastadora.","sources":["ogs_perfect_file"]},
      {"id":"athrun-srwj","name":"Athrun Zala","jp":"アスラン・ザラ","age":16,"rank":"As Élite ZAFT / Justice Gundam","faction":"Alianza Tres Naves (SEED)","mainUnitId":"justice-srwj","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":156,"rng":152,"hit":156,"evd":156,"def":142,"man":152,"sp":124,"refNote":"SRW J (GBA, 2005)"},"skills":["SEED","Coordinator (コーディネイター)","Prevail (底力)","Counter (カウンター)","Support Attack (援護攻撃)","Shield Defense (シールド防御)"],"spirits":[{"name":"Accel","sp":10,"lv":1},{"name":"Focus","sp":15,"lv":5},{"name":"Alert","sp":10,"lv":11},{"name":"Strike","sp":15,"lv":17},{"name":"Valor","sp":35,"lv":24},{"name":"Soul","sp":55,"lv":37}],"bio":"Rival y hermano de armas de Kira Yamato al mando del Justice Gundam.","sources":["ogs_perfect_file"]},
      {"id":"sousuke-srwj","name":"Sousuke Sagara","jp":"相良宗介","age":17,"rank":"Sargento Mithril (Urzu-7)","faction":"Mithril (Full Metal Panic!)","mainUnitId":"arbalest-srwj","status":"Verified","terrain":{"air":"B","gnd":"S","wtr":"B","spc":"B"},"stats":{"mel":152,"rng":154,"hit":154,"evd":154,"def":142,"man":150,"sp":120,"refNote":"SRW J (GBA, 2005)"},"skills":["Lambda Driver (ラムダ・ドライバ)","Prevail (底力 Nv.7)","Counter (カウンター)","Support Attack (援護攻撃)","Combo (コンボ)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":11},{"name":"Guts","sp":20,"lv":18},{"name":"Valor","sp":35,"lv":24},{"name":"Soul","sp":55,"lv":35}],"bio":"Sargento de Mithril sin sentido común en la vida escolar pero letal en combate dentro del ARX-7 Arbalest.","sources":["ogs_perfect_file"]},
      {"id":"masato-srwj","name":"Masato Akitsu","jp":"秋津マサト","age":15,"rank":"Piloto de Zeorymer de los Cielos","faction":"Zeorymer","mainUnitId":"zeorymer-srwj","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"A","spc":"S"},"stats":{"mel":158,"rng":162,"hit":160,"evd":148,"def":158,"man":152,"sp":134,"refNote":"SRW J (GBA, 2005)"},"skills":["Prevail (底力 Nv.8)","Counter (カウンター)","Support Defend (援護防御)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":7},{"name":"Guard","sp":25,"lv":14},{"name":"Valor","sp":35,"lv":24},{"name":"Awaken","sp":55,"lv":35}],"bio":"Joven atrapado en el destino del Dr. Kihara que desata el poder casi divino del Zeorymer de los Cielos.","sources":["ogs_perfect_file"]},
      {"id":"dboy-srwj","name":"D-Boy (Takaya Aiba)","jp":"Dボウイ / 相羽タカヤ","age":19,"rank":"Tekkaman Blade (Space Knights)","faction":"Space Knights","mainUnitId":"tekkaman-blade-srwj","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"A","spc":"S"},"stats":{"mel":160,"rng":152,"hit":156,"evd":164,"def":138,"man":156,"sp":124,"refNote":"SRW J (GBA, 2005)"},"skills":["Tekkaman (テッカマン)","Prevail (底力 Nv.8)","Counter (カウンター)","Combo (コンボ)","Sword Cut (切り払い)"],"spirits":[{"name":"Accel","sp":10,"lv":1},{"name":"Focus","sp":15,"lv":5},{"name":"Guts","sp":20,"lv":11},{"name":"Valor","sp":35,"lv":23},{"name":"Awaken","sp":55,"lv":32},{"name":"Soul","sp":55,"lv":37}],"bio":"Guerrero solitario que lucha contra su propia familia convertida por los Radam como Tekkaman Blade.","sources":["ogs_perfect_file"]},
      {"id":"koji-srwj","name":"Koji Kabuto (OVA)","jp":"兜甲児","age":17,"rank":"Piloto Mazinkaiser (OVA)","faction":"Instituto Fotónico","mainUnitId":"mazinkaiser-srwj","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":158,"rng":146,"hit":144,"evd":128,"def":160,"man":140,"sp":122,"refNote":"SRW J (GBA, 2005)"},"skills":["Prevail (底力 Nv.8)","Support Attack (援護攻撃)","Support Defend (援護防御)","Counter (カウンター)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Strike","sp":15,"lv":6},{"name":"Guard","sp":25,"lv":12},{"name":"Spirit","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":24},{"name":"Courage","sp":55,"lv":35}],"bio":"Koji empuña la Final Kaiser Blade en su debut de Mazinkaiser OVA.","sources":["ogs_perfect_file"]},
      {"id":"domon-srwj","name":"Domon Kasshu","jp":"ドモン・カッシュ","age":20,"rank":"King of Hearts (Shuffle Alliance)","faction":"Shuffle Alliance","mainUnitId":"god-gundam-srwj","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":164,"rng":126,"hit":150,"evd":154,"def":146,"man":152,"sp":120,"refNote":"SRW J (GBA, 2005)"},"skills":["Meikyou Shisui (明鏡止水)","Prevail (底力)","Counter (カウンター)","Combo (コンボ)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Guts","sp":20,"lv":6},{"name":"Strike","sp":15,"lv":12},{"name":"Valor","sp":35,"lv":23},{"name":"Soul","sp":55,"lv":34},{"name":"Love","sp":60,"lv":38}],"bio":"El Rey de Corazones brilla en la cumbre visual de GBA.","sources":["ogs_perfect_file"]},
      {"id":"hyouma-srwj","name":"Hyouma Aoi","jp":"葵豹馬","age":16,"rank":"Líder Equipo Combattler V","faction":"Nambara Connection","mainUnitId":"combattler-v-srwj","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":150,"rng":134,"hit":140,"evd":124,"def":144,"man":136,"sp":116,"refNote":"SRW J (GBA, 2005)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Combo (コンボ)","Sword Cut (切り払い)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Spirit","sp":25,"lv":15},{"name":"Valor","sp":35,"lv":22}],"bio":"Piloto principal de Combattler V.","sources":["ogs_perfect_file"]},
      {"id":"kenichi-srwj","name":"Kenichi Gou","jp":"剛健一","age":16,"rank":"Líder Equipo Voltes V","faction":"Fuerza Voltes","mainUnitId":"voltes-v-srwj","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":152,"rng":134,"hit":142,"evd":126,"def":144,"man":138,"sp":116,"refNote":"SRW J (GBA, 2005)"},"skills":["Commander (指揮官)","Prevail (底力)","Support Defend (援護防御)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Guts","sp":20,"lv":6},{"name":"Strike","sp":15,"lv":12},{"name":"Guard","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":23}],"bio":"Capitán de Voltes V.","sources":["ogs_perfect_file"]},
      {"id":"shinobu-srwj","name":"Shinobu Fujiwara","jp":"藤原忍","age":17,"rank":"Líder Cyber Beast Force (Final Dancouga)","faction":"Cyber Beast Force","mainUnitId":"dancouga-srwj","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":156,"rng":138,"hit":142,"evd":134,"def":150,"man":140,"sp":120,"refNote":"SRW J (GBA, 2005)"},"skills":["Yatte Yaruze! (野性化)","Prevail (底力)","Counter (カウンター)","Combo (コンボ)"],"spirits":[{"name":"Spirit","sp":25,"lv":1},{"name":"Guts","sp":20,"lv":7},{"name":"Strike","sp":15,"lv":13},{"name":"Valor","sp":35,"lv":21},{"name":"Awaken","sp":55,"lv":34}],"bio":"Líder indomable de Final Dancouga.","sources":["ogs_perfect_file"]},
      {"id":"yurika-srwj","name":"Yurika Misumaru","jp":"ミスマル・ユリカ","age":20,"rank":"Capitana del Nadesico","faction":"Nadesico","mainUnitId":"nadesico-srwj","status":"Verified","terrain":{"air":"A","gnd":"-","wtr":"B","spc":"S"},"stats":{"mel":112,"rng":138,"hit":140,"evd":120,"def":132,"man":138,"sp":134,"refNote":"SRW J (GBA, 2005)"},"skills":["Commander (指揮官 Nv.4)","IFS","Support Defend (援護防御)"],"spirits":[{"name":"Trust","sp":20,"lv":1},{"name":"Cheer","sp":25,"lv":7},{"name":"Strike","sp":15,"lv":13},{"name":"Bless","sp":35,"lv":19},{"name":"Love","sp":60,"lv":33}],"bio":"Capitana optimista del acorazado Nadesico.","sources":["ogs_perfect_file"]}
    ],

    arcs: [
      {
        id: 'srwj-act1', label: 'Acto I: Invasión Fury, Gundam SEED y Full Metal Panic! (Eps. 01–26)',
        scenarios: [
          { id: 'srwj-01', num: 'Ep. 01', name: 'Encuentro con el Destino: Granteed / Bellzelute', boss: 'Caballeros Fury', bm: 'Elige a Touya o Calvina, tu mecha inicial y tu sub-piloto (Katia, Festenia o Melua).' },
          { id: 'srwj-12', num: 'Ep. 12', name: 'Mithril y Zeorymer: Despierta el Rey de los Cielos', boss: 'Hau Dragon / Gauron', bm: 'Cumple las condiciones de derrota de los Hakkeshuu si buscas el secreto Great Zeorymer.' },
          { id: 'srwj-22', num: 'Ep. 22', name: 'Descenso del Ángel: Freedom Gundam y Tekkaman Blade', boss: 'ZAFT / Radam', bm: 'Kira Yamato despliega el Freedom Gundam y D-Boy desata el Voltekka.' }
        ]
      },
      {
        id: 'srwj-act2', label: 'Acto II: La Fortaleza Lunar de los Fury y Gu-Landon (Eps. 27–52)',
        scenarios: [
          { id: 'srwj-36', num: 'Ep. 36', name: 'Juicio del Emperador: Mazinkaiser OVA y Blaster Blade', boss: 'General Oscuro / Tekkaman Evil', bm: 'Desbloquea la Final Kaiser Blade y la forma Blaster de Tekkaman Blade.' },
          { id: 'srwj-45', num: 'Ep. 45', name: 'Duelo de Honor: Al-Van Lanks y el Raftclans', boss: 'Al-Van Lanks (Raftclans)', bm: 'Resuelve el conflicto personal entre Calvina, Touya y el caballero Fury.' },
          { id: 'srwj-52', num: 'Ep. 52 (Gran Final)', name: 'Juicio Final sobre la Luna: Gu-Landon Goetz', boss: 'Gu-Landon Goetz (Zui Gadin)', bm: 'Derrota al líder supremo de los Fury y cierra con broche de oro la era GBA.' }
        ]
      }
    ],

    ngPlus: {
      title: 'El Mito de las 3 Partidas (Raftclans) y Traducción Fan Completa',
      intro: 'SRW J premia como pocos títulos la rejugabilidad: completar el juego 3 veces (o cumplir las rutas de Granteed, Bellzelute y Coustwell) desbloquea al mítico Raftclans como mecha protagonista. Además cuenta con una de las mejores fan-translations completas al inglés de todo GBA.',
      checklist: [
        { id: 'srwj-ng1', label: 'Desbloquear el secreto supremo: Great Zeorymer (derrotando a los Hakkeshuu con Zeorymer)' },
        { id: 'srwj-ng2', label: 'Conseguir a Bonta-kun (Full Metal Panic! Fumoffu) como unidad secreta' },
        { id: 'srwj-ng3', label: 'Completar 3 partidas para desbloquear al legendario Raftclans desde el Episodio 1' }
      ],
      notes: 'Todo el arco de los Fury, Touya, Calvina, Granteed, Bellzelute y Raftclans fue adaptado en alta definición como trama central de SRW OG: The Moon Dwellers (PS4, 2016).'
    },

    achievements: [
      { id: 'srwj-a1', name: 'El Dios de GBA', desc: 'Desbloquea al imparable Great Zeorymer.', pts: 50 },
      { id: 'srwj-a2', name: 'Fumo-Fumo Táctico', desc: 'Recluta al secreto Bonta-kun de Full Metal Panic! Fumoffu.', pts: 30 },
      { id: 'srwj-a3', name: 'Caballero Fury', desc: 'Desbloquea el Raftclans tras completar las rutas originales.', pts: 50 },
      { id: 'srwj-a4', name: 'Juicio Cumplido', desc: 'Derrota a Gu-Landon Goetz y completa Super Robot Wars J.', pts: 50 }
    ]
  };

  NS.SECRETS_DB.srwj = [
  {
    "id": "srwj-sec-greatzeo",
    "name": "Great Zeorymer (El Secreto Más Roto de GBA)",
    "category": "Unidad",
    "route": "Arco Zeorymer (Secreto)",
    "triggerStage": "Eps. 12–42 (Todos los Jefes Hakkeshuu)",
    "obtainStage": "Ep. 44",
    "prereqs": "Desplegar a los protagonistas clave en Eps. 12–42 (Todos los Jefes Hakkeshuu).",
    "conditions": "Asegúrate de que Zeorymer dé el golpe de gracia a todos los robots Hakkeshuu enemigos durante la campaña sin omitir ninguno.",
    "tacticalTips": "Recompensa: Zeorymer absorbe los poderes de los 8 mechas y evoluciona al legendario Great Zeorymer (J-Meiou).",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "zeorymer-srwj",
    "status": "Verified",
    "source": "SRW J (2005)"
  },
  {
    "id": "srwj-sec-bontakun",
    "name": "Bonta-kun (Full Metal Panic! Fumoffu)",
    "category": "Unidad",
    "route": "Misiones FMP! Fumoffu",
    "triggerStage": "Escenarios Secretos de Ruta FMP!",
    "obtainStage": "Ep. 28",
    "prereqs": "Desplegar a los protagonistas clave en Escenarios Secretos de Ruta FMP!.",
    "conditions": "Sigue la ruta de Full Metal Panic! y completa los eventos cómicos de Sousuke en el parque de atracciones.",
    "tacticalTips": "Recompensa: Desbloquea a Bonta-kun: tamaño SS, armadura absurda y frases \"Fumo!\" invencibles.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "arbalest-srwj",
    "status": "Verified",
    "source": "SRW J (2005)"
  },
  {
    "id": "srwj-sec-raftclans",
    "name": "Raftclans Jugable (Mecha Original #4)",
    "category": "Unidad",
    "route": "Campaña Principal",
    "triggerStage": "New Game+ (4ª Partida)",
    "obtainStage": "Ep. 01 (NG+3)",
    "prereqs": "Desplegar a los protagonistas clave en New Game+ (4ª Partida).",
    "conditions": "Completa SRW J tres veces habiendo seleccionado en cada partida una máquina original diferente (Granteed, Bellzelute y Coustwell).",
    "tacticalTips": "Recompensa: Desbloquea el Raftclans de los Caballeros Fury como tu mecha protagonista desde el inicio.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": null,
    "status": "Verified",
    "source": "SRW J (2005)"
  }
];

  NS.LORE_DB.storyActs.srwj = [
    { act: 'ACTO I — LOS GUARDIANES OCULTOS DE LA LUNA', title: 'El Despertar de los Fury y la Guerra SEED', summary: 'Mientras la Tierra lidia con el conflicto entre la Alianza Terrestre y ZAFT (Gundam SEED), Mithril (Full Metal Panic!) y los Radam (Tekkaman Blade), una civilización ancestral oculta bajo la Luna —los Fury— despierta para reclamar el planeta.' },
    { act: 'ACTO II — PODER ORGONE Y REYES DEL CIELO', title: 'Touya, Calvina, Freedom y Zeorymer', summary: 'Con ayuda de tecnología Orgone robada a los Fury, Touya Shiun y Calvina Coulange unen a las tres grandes naves nodrizas (Archangel, Nadesico y Tuatha de Danaan) mientras Masato desata el temible poder del Zeorymer.' },
    { act: 'ACTO III — JUICIO FINAL', title: 'Al-Van Lanks y Gu-Landon Goetz', summary: 'Tras el duelo honorable con Al-Van Lanks y el Raftclans, la alianza asalta la fortaleza lunar de los Fury para derrotar a Gu-Landon Goetz y sellar la etapa más brillante de Super Robot Wars en Game Boy Advance.' }
  ];

  var srwjHist = {
    'srwj:granteed-srwj': {
      debut: 'Super Robot Wars J (GBA, 2005)',
      development: 'Super Robot impulsado por motor Orgone creado con tecnología Fury y escudo espacial Orgone Cloud.',
      campaignRole: 'Unidad insignia de Touya Shiun y pieza central de la historia contra los Fury.',
      sagaLegacy: 'Posteriormente protagonizó SRW OG: The Moon Dwellers (PS4, 2016) con animaciones HD de primer nivel.'
    },
    'srwj:zeorymer-srwj': {
      debut: 'SRW MX (2004) / Leyenda en SRW J (GBA, 2005)',
      development: 'El más poderoso de los ocho mechas Hakkeshuu, equipado con el Dimensional Coupler que anula leyes físicas.',
      campaignRole: 'Unidad legendaria capaz de barrer cualquier mapa con Meiou Attack y evolucionar al exclusivo Great Zeorymer.',
      sagaLegacy: 'El Great Zeorymer diseñado originalmente para SRW J es uno de los secretos más famosos de la historia del RPG táctico.'
    },
    'srwj:freedom-srwj': {
      debut: 'SRW Alpha 3 (2005) / Debut Portátil en SRW J (GBA, 2005)',
      development: 'Mobile Suit nuclear de ZAFT robado por Kira Yamato para detener la guerra con superioridad tecnológica.',
      campaignRole: 'Rey indiscutible del ataque MAP sin fuego amigo en Game Boy Advance.',
      sagaLegacy: 'Pilar del fandom moderno de Gundam dentro de Super Robot Wars.'
    }
  };
  Object.keys(srwjHist).forEach(function (k) { NS.UNIT_HISTORY[k] = srwjHist[k]; });

  NS.LORE_DB.keyCharacters.srwj = [
  {
    "name": "Touya Shiun",
    "role": "Protagonista",
    "faction": "Protagonista (SRW J)",
    "pilotId": "touya-srwj",
    "importance": "Estudiante de secundaria arrastrado de golpe al conflicto contra los Fury al recibir el Granteed. Posteriormente protagonizó SRW OG: The Moon Dwellers (PS4)."
  },
  {
    "name": "Calvina Coulange",
    "role": "Protagonista",
    "faction": "Protagonista (SRW J)",
    "pilotId": "calvina-srwj",
    "importance": "Antigua piloto de pruebas que perdió a sus compañeros en el ataque de Al-Van Lanks y busca justicia al mando del Bellzelute."
  },
  {
    "name": "Al-Van Lanks",
    "role": "Aliado Clave",
    "faction": "Caballeros Fury",
    "pilotId": "alvan-srwj",
    "importance": "Comandante noble de la Guardia Real de los Fury y rival emblemático de Calvina y Touya a bordo del Raftclans."
  },
  {
    "name": "Kira Yamato",
    "role": "Aliado Clave",
    "faction": "Alianza Tres Naves (SEED)",
    "pilotId": "kira-srwj",
    "importance": "El Coordinador Definitivo debuta en GBA piloteando el Strike y el Freedom Gundam con una eficacia devastadora."
  }
];
  NS.LORE_DB.factions.srwj = [
  {
    "name": "Alianza Tres Naves / Mithril / Space Knights",
    "type": "Coalición Aliada",
    "summary": "Última gran coalición de GBA liderada por Touya/Calvina, Kira, Sousuke y D-Boy."
  },
  {
    "name": "Fury (Gu-Landon & Al-Van) / Hau Dragon",
    "type": "Antagonistas",
    "summary": "Antigua civilización oculta en la Luna con tecnología Orgone."
  }
];
  NS.LORE_DB.chronology.srwj = [
  {
    "era": "15 Sep 2005",
    "title": "Lanzamiento de SRW J (Game Boy Advance)",
    "desc": "Cúspide gráfica de GBA con el debut de Gundam SEED, Full Metal Panic!, Tekkaman Blade y Zeorymer."
  }
];
})(window);
