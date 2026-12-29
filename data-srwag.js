/* =============================================================================
 * SRW WoD — BASE DE DATOS CANÓNICA: SUPER ROBOT WARS ALPHA GAIDEN (PS1, 2001)
 * Una de las joyas más veneradas de toda la saga (y el primer SRW clásico con
 * parche fan-translation completo al inglés). Viaje al futuro post-apocalíptico
 * con debut histórico de Turn A Gundam, Gundam X, Xabungle, Braiger y el
 * nacimiento de SANGER ZONVOLT (Grungust Type-3 / Thrudgelmir y la Zankantou).
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {}, glossary: [], evolution: [] };

  NS.GAMES_DB.srwag = {
    id: 'srwag',
    shortCode: 'α GAID',
    title: 'Super Robot Wars Alpha Gaiden',
    jpTitle: 'スーパーロボット大戦α外伝',
    platform: 'PlayStation 1 (PS1)',
    year: 2001,
    developer: 'Banpresoft',
    publisher: 'Banpresto',
    accent: 'emerald',
    maxUpgradeBars: 10,
    hasSpecialMode: false,
    features: {
      wGauge: false,
      parts: true,
      pp: false,
      bm: true,
      combos: true,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: 'OBRA MAESTRA POST-APOCALÍPTICA DE PS1 · DEBUT DE SANGER ZONVOLT, TURN A GUNDAM, GUNDAM X Y XABUNGLE (2001)',
    heroDesc: 'Secuela directa de SRW Alpha donde los héroes son arrastrados a una Tierra futura devastada. Introdujo el sistema de Apoyo Ofensivo/Defensivo moderno, el Bazar, el debut histórico de Turn A Gundam, After War Gundam X, Xabungle y Braiger, y dio nacimiento al legendario Sanger Zonvolt y su espada Zankantou.',
    featuredUnitIds: ['turn-a-srwag', 'gundam-dx-srwag', 'grungust-type3-srwag', 'thrude-srwag'],
    featuredPilotIds: ['loran-srwag', 'garrod-srwag', 'sanger-srwag', 'jiron-srwag'],

    units: [
      {
        id: 'turn-a-srwag', name: 'Turn A Gundam (∀ Gundam)', code: 'WD-M01', jp: '∀ガンダム', romaji: 'Taan Ee Gandamu', aliases: ['White Doll', 'Turn A'],
        type: 'Mobile Suit Legendario (Debut α Gaiden)', faction: 'Militia / Preventers', pilotId: 'loran-srwag',
        height: '20.0m', weight: '28.6t', status: 'Verified',
        stats: { hp: 5200, en: 230, armor: 1580, mob: 142, move: 8, wSpace: 0, size: 'M', cost: 8500 },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico de Turn A (2001)', 'Nano Skin (HP Regen M)', 'I-Field', 'Moonlight Butterfly (MAP)'],
        weapons: [
          { name: 'Gundam Hammer', atk: 2750, range: '1-2', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Beam Rifle (Max Output)', atk: 3450, range: '1-6', cost: '20 EN', will: '105', tags: ['R'] },
          { name: 'Moonlight Butterfly', atk: 5400, range: '1-6', cost: '90 EN', will: '140', tags: ['MAP', 'B'] }
        ],
        lore: 'Estreno triunfal de Turn A Gundam en Super Robot Wars. Desenterrado en la Tierra post-apocalíptica del futuro, el "Muñeco Blanco" regenera su blindaje mediante Nano Skin y desata el temible Moonlight Butterfly capaz de desintegrar civilizaciones.',
        sources: ['ogs_perfect_file'], auditNote: 'Pilar argumental de toda la aventura en la era futura de Alpha Gaiden.'
      },
      {
        id: 'gundam-dx-srwag', name: 'Gundam Double X', code: 'GX-9901-DX', jp: 'ガンダムダブルエックス', romaji: 'Gandamu Daburu Ekkusu', aliases: ['Gundam DX'],
        type: 'Mobile Suit (Debut Gundam X)', faction: 'Freeden / Preventers', pilotId: 'garrod-srwag',
        height: '17.0m', weight: '7.8t', status: 'Verified',
        stats: { hp: 4800, en: 225, armor: 1420, mob: 144, move: 8, wSpace: 0, size: 'M', cost: 8000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico de Gundam X (2001)', 'Twin Satellite Cannon (MAP)', 'Acoplamiento G-Falcon'],
        weapons: [
          { name: 'Hyper Beam Sword', atk: 2450, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Buster Rifle', atk: 2950, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Twin Satellite Cannon', atk: 5600, range: '1-10', cost: 'Carga Lunar', will: '120', tags: ['R', 'MAP', 'B'] }
        ],
        lore: 'Debut absoluto de After War Gundam X. El Twin Satellite Cannon de Garrod Ran y Tiffa Adill destroza flotas enteras de los Ancestors y Frost Brothers cuando la Luna brilla en el mapa.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los ataques MAP en línea más poderosos de toda la generación PS1.'
      },
      {
        id: 'xabungle-srwag', name: 'Xabungle', code: 'WM-XAB', jp: 'ザブングル', romaji: 'Zabunguru', aliases: ['Blue Gale'],
        type: 'Walker Machine (Debut α Gaiden)', faction: 'Iron Gear / Preventers', pilotId: 'jiron-srwag',
        height: '18.2m', weight: '169.0t', status: 'Verified',
        stats: { hp: 4400, en: 175, armor: 1280, mob: 132, move: 7, wSpace: 0, size: 'M', cost: 4200 },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'C' },
        specials: ['Debut Histórico de Xabungle (2001)', '2 Pilotos (Jiron + Rag)', 'Lanzamiento de ICBM'],
        weapons: [
          { name: '30mm Rifle', atk: 2150, range: '1-5', cost: '10 Bal', will: '-', tags: ['R', 'P'] },
          { name: '4-Tube Bazooka', atk: 2850, range: '2-6', cost: '6 Bal', will: '-', tags: ['R'] },
          { name: 'Full-Power Attack', atk: 3700, range: '1-3', cost: '30 EN', will: '115', tags: ['M', 'P'] }
        ],
        lore: 'El carismático Walker Machine de Jiron Amos aporta humor, rebeldía y una sinergia perfecta con el tono desértico post-apocalíptico de Alpha Gaiden.',
        sources: ['ogs_perfect_file'], auditNote: 'Imprescindible durante la primera mitad antes de recibir al Walker Gallia.'
      },
      {
        id: 'turn-x-srwag', name: 'Turn X', code: 'CONCEPT-X 6-1-2', jp: 'ターンX', romaji: 'Taan Ekkusu', aliases: ['Concept-X', 'Gym Ghingham'],
        type: 'Mobile Suit Rival (Debut α Gaiden)', faction: 'Flota Ghingham / Moonrace', pilotId: 'gym-srwag',
        height: '20.5m', weight: '33.0t', status: 'Verified',
        stats: { hp: 56000, en: 255, armor: 2150, mob: 154, move: 8, wSpace: 0, size: 'M', cost: 16000 },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico SRW α Gaiden (2001)', 'Nano Skin (HP Regen)', 'Shining Finger', 'Moonlight Butterfly'],
        weapons: [
          { name: 'Shining Finger', atk: 4200, range: '1', cost: '25 EN', will: '110', tags: ['M', 'P'] },
          { name: 'Bloody Siege (All-Range)', atk: 4850, range: '1-7', cost: '45 EN', will: '120', tags: ['R', 'B'] },
          { name: 'Moonlight Butterfly', atk: 5800, range: '1-6', cost: '85 EN', will: '135', tags: ['MAP', 'B'] }
        ],
        lore: 'El hermano mayor oscuro del Turn A Gundam, pilotado por el fanático guerrero Gym Ghingham. En Alpha Gaiden desata su ataque Bloody Siege y obliga a Loran a despertar el Moonlight Butterfly en un duelo histórico.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los rivales más memorables de la ruta futura de Alpha Gaiden.'
      },
      {
        id: 'braiger-srwag', name: 'Galaxy Cyclone Braiger', code: 'J9-BR', jp: '銀河旋風ブライガー', romaji: 'Ginga Senpuu Buraigaa', aliases: ['Braiger', 'J9'],
        type: 'Super Robot Transformable (Debut)', faction: 'Cosmo Rangers J9', pilotId: 'kid-srwag',
        height: '32.4m', weight: '304.0t', status: 'Verified',
        stats: { hp: 5800, en: 220, armor: 1580, mob: 112, move: 7, wSpace: 0, size: 'L', cost: 6400 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico de Braiger (2001)', '4 Pilotos (Equipo J9)', 'Brai-Cannon'],
        weapons: [
          { name: 'Brai-Spear', atk: 2700, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Brai-Cannon', atk: 4650, range: '1-5', cost: '55 EN', will: '125', tags: ['R', 'B'] }
        ],
        lore: 'Los legendarios mercenarios J9 debutan en Alpha Gaiden con 4 pilotos en cabina, música inolvidable y el demoledor Brai-Cannon.',
        sources: ['ogs_perfect_file'], auditNote: 'Sus 4 barras de Spirit Commands (Luck, Bless, Cheer, Valor) lo vuelven oro puro para el Bazar.'
      },
      {
        id: 'grungust-type3-srwag', name: 'Grungust Type-3 (Sanger Custom)', code: 'SRG-03', jp: 'グルンガスト参式', romaji: 'Gurungasuto Sanshiki', aliases: ['Grungust Sanshiki'],
        type: 'Super Robot Original (Debut Sanger)', faction: 'Federación / Preventers', pilotId: 'sanger-srwag',
        height: '51.6m', weight: '320.0t', status: 'Verified',
        stats: { hp: 7800, en: 235, armor: 2200, mob: 96, move: 6, wSpace: 0, size: 'LL', cost: 9200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['¡DEBUT HISTÓRICO DE SANGER ZONVOLT!', 'Sanshiki Zankantou', 'Drill Boost Knuckle'],
        weapons: [
          { name: 'Drill Boost Knuckle', atk: 3200, range: '1-4', cost: '20 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Sanshiki Zankantou', atk: 5400, range: '1', cost: '55 EN', will: '125', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Hito fundacional de Banpresto Originals: aquí nació Sanger Zonvolt (Zengar) y el grito inmortal "¡Soy la Espada que Corta el Mal!" empuñando por primera vez la colosal Zankantou.',
        sources: ['ogs_perfect_file'], auditNote: 'Sanger comienza como aliado en el presente antes del salto temporal de Alpha Gaiden.'
      },
      {
        id: 'thrude-srwag', name: 'Thrudgelmir', code: 'AGX-08', jp: 'スレードゲルミル', romaji: 'Sureedogerumiru', aliases: ['Thrudgelmir (Ancestors)'],
        type: 'Jefe Legendario (Debut α Gaiden)', faction: 'Ancestors / Magus', pilotId: 'sanger-srwag',
        height: '55.4m', weight: '380.0t', status: 'Verified',
        stats: { hp: 72000, en: 255, armor: 2450, mob: 118, move: 6, wSpace: 0, size: 'LL', cost: 18000 },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico SRW α Gaiden (2001)', 'Machine Cell (HP Regen)', 'Zankantou Hoshinagi'],
        weapons: [
          { name: 'Drill Boost Knuckle', atk: 3800, range: '1-5', cost: '20 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Zankantou Hoshinagi', atk: 6500, range: '1-2', cost: '65 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El Grungust Type-3 mutado por Machine Cells en el futuro apocalíptico bajo el servicio de Sophia Nate (Magus). Su duelo honorable contra los Preventers y su redención final son uno de los momentos cumbre de todo Super Robot Wars.',
        sources: ['ogs_perfect_file'], auditNote: 'Posteriormente adaptado en OG2 GBA como montura de Wodan Ymir.'
      },
      {
        id: 'cybuster-srwag', name: 'Cybuster', code: 'AGX-05', jp: 'サイバスター', romaji: 'Saibasutaa', aliases: ['Lord of Elemental'],
        type: 'Masou Kishin (Señor del Viento)', faction: 'La Gias / Preventers', pilotId: 'masaki-srwag',
        height: '28.4m', weight: '38.4t', status: 'Verified',
        stats: { hp: 4800, en: 220, armor: 1320, mob: 152, move: 9, wSpace: 0, size: 'M', cost: 6800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Cyflash MAP', 'Akashic Buster', 'Cosmo Nova'],
        weapons: [
          { name: 'Cyflash', atk: 2550, range: '1-5', cost: '50 EN', will: '110', tags: ['MAP'] },
          { name: 'Akashic Buster', atk: 3900, range: '1-4', cost: '45 EN', will: '120', tags: ['M', 'P'] },
          { name: 'Cosmo Nova', atk: 4900, range: '1-5', cost: '2 Bal', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Masaki y los Señores Elementales de La Gias son arrastrados al futuro junto a Londo Bell, volviendo a cruzar espadas con Shu Shirakawa.',
        sources: ['ogs_perfect_file'], auditNote: 'Clave para limpiar las densas oleadas de enemigos en la recta final.'
      },
      {
        id: 'valsione-r-srwag', name: 'Valsione R', code: 'VAL-02R', jp: 'ヴァルシオーネR', romaji: 'Varushioone Aaru', aliases: ['Valsione R'],
        type: 'Armored Module / Masouki', faction: 'La Gias / Preventers', pilotId: 'lune-srwag',
        height: '24.6m', weight: '39.7t', status: 'Verified',
        stats: { hp: 4200, en: 205, armor: 1200, mob: 146, move: 8, wSpace: 0, size: 'M', cost: 5800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Psy-Blaster MAP', 'Cross Smasher', 'Engetsu Sappou'],
        weapons: [
          { name: 'Cross Smasher', atk: 3450, range: '2-6', cost: '30 EN', will: '110', tags: ['R'] },
          { name: 'Engetsu Sappou', atk: 4350, range: '1', cost: '45 EN', will: '125', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Lune Zoldark aporta agilidad y fuego MAP de apoyo junto a Masaki durante toda la travesía por la Tierra del futuro.',
        sources: ['ogs_perfect_file'], auditNote: 'Excelente sinergia con Support Attack.'
      },
      {
        id: 'granzon-srwag', name: 'Granzon', code: 'AGX-01', jp: 'グランゾン', romaji: 'Guranzon', aliases: ['Dark Prison'],
        type: 'Super Robot Gravitatorio', faction: 'Shu Shirakawa (Neutral)', pilotId: 'shu-srwag',
        height: '29.2m', weight: '115.4t', status: 'Verified',
        stats: { hp: 48000, en: 255, armor: 2400, mob: 138, move: 6, wSpace: 0, size: 'L', cost: 16000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Wai-Field (Barrera Gravitatoria)', 'Black Hole Cluster', 'Clave Temporal'],
        weapons: [
          { name: 'Gravitron Cannon', atk: 3800, range: '1-6', cost: '60 EN', will: '115', tags: ['MAP'] },
          { name: 'Black Hole Cluster', atk: 5900, range: '2-8', cost: '75 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Como siempre, Shu Shirakawa mueve los hilos en las sombras: su intervención gravitatoria resulta decisiva para que los héroes puedan abrir la brecha de regreso a su época original.',
        sources: ['ogs_perfect_file'], auditNote: 'Aparición estelar en la línea temporal de Alpha Gaiden.'
      },
      {
        id: 'wing-zero-ew-srwag', name: 'Wing Gundam Zero Custom (EW)', code: 'XXXG-00W0', jp: 'ウイングガンダムゼロカスタム', romaji: 'Uingu Zero Kasutamu', aliases: ['Wing Zero'],
        type: 'Real Robot (Sistema ZERO)', faction: 'Preventers', pilotId: 'heero-srwag',
        height: '16.7m', weight: '8.0t', status: 'Verified',
        stats: { hp: 4700, en: 225, armor: 1350, mob: 150, move: 8, wSpace: 0, size: 'M', cost: 7400 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Sistema ZERO', 'Twin Buster Rifle', 'Rolling Buster Rifle MAP'],
        weapons: [
          { name: 'Twin Buster Rifle', atk: 4450, range: '2-7', cost: '50 EN', will: '115', tags: ['R', 'B'] },
          { name: 'Rolling Buster Rifle', atk: 3750, range: '1-4', cost: '70 EN', will: '125', tags: ['MAP'] }
        ],
        lore: 'Heero Yuy y los Preventers son la columna vertebral del equipo desplazado en el tiempo desde el principio de Alpha Gaiden.',
        sources: ['ogs_perfect_file'], auditNote: 'Brilla en ataques de apoyo combinados con Gundam DX.'
      },
      {
        id: 'mazinkaiser-srwag', name: 'Mazinkaiser', code: 'MZ-KAISER', jp: 'マジンカイザー', romaji: 'Majinkaizaa', aliases: ['Kaiser'],
        type: 'Super Robot Supremo', faction: 'Instituto Fotónico / Preventers', pilotId: 'koji-srwag',
        height: '23.0m', weight: '32.0t', status: 'Verified',
        stats: { hp: 7900, en: 250, armor: 2350, mob: 102, move: 7, wSpace: 0, size: 'L', cost: 10800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['HP Regen (S)', 'Fire Blaster', 'Kaiser Nova', 'Final Dynamic Special (COMB)'],
        weapons: [
          { name: 'Fire Blaster', atk: 5450, range: '1-5', cost: '60 EN', will: '125', tags: ['R', 'B'] },
          { name: 'Kaiser Nova', atk: 6250, range: '1', cost: '75 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Despertado en el futuro para frenar a los ejércitos de Mycenae y a Magus, Mazinkaiser encabeza el arsenal pesado de Alpha Gaiden.',
        sources: ['ogs_perfect_file'], auditNote: 'Crucial contra la brutal regeneración de HP de los jefes finales en Ruta Hard.'
      },
      {
        id: 'shin-getter-srwag', name: 'Shin Getter-1', code: 'SGR-01', jp: '真ゲッター1', romaji: 'Shin Gettaa Wan', aliases: ['Shin Getter'],
        type: 'Super Robot (3 Pilotos)', faction: 'Instituto Saotome / Preventers', pilotId: 'ryoma-srwag',
        height: '55.0m', weight: '220.0t', status: 'Verified',
        stats: { hp: 6800, en: 245, armor: 1820, mob: 112, move: 7, wSpace: 0, size: 'L', cost: 9000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['3 Pilotos', 'Open Get', 'Stoner Sunshine', 'Final Dynamic Special (COMB)'],
        weapons: [
          { name: 'Getter Beam', atk: 3950, range: '1-5', cost: '40 EN', will: '110', tags: ['R'] },
          { name: 'Stoner Sunshine', atk: 5900, range: '1-4', cost: '70 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'En la ruta difícil de Alpha Gaiden, el Stoner Sunshine combinado con Support Attack es el arma definitiva para perforar la armadura de Magus y Thrudgelmir.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los mejores matadores de jefes de todo PS1.'
      },
      {
        id: 'yf19-srwag', name: 'YF-19 Excalibur', code: 'YF-19', jp: 'YF-19 エクスカリバー', romaji: 'Ekusukaribaa', aliases: ['Macross Plus'],
        type: 'Variable Fighter Avanzado', faction: 'UN Spacy / Preventers', pilotId: 'isamu-srwag',
        height: '15.4m', weight: '8.5t', status: 'Verified',
        stats: { hp: 4200, en: 200, armor: 1140, mob: 164, move: 10, wSpace: 0, size: 'S', cost: 6000 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Movilidad Extrema', 'Pinpoint Barrier Punch', 'Transformación'],
        weapons: [
          { name: 'GU-15 Gun Pod', atk: 2300, range: '1-5', cost: '14 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Pinpoint Barrier Punch', atk: 4250, range: '1', cost: '30 EN', will: '115', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Isamu Dyson vuelve a surcar los cielos —ahora sobre las ruinas del futuro— ofreciendo exploración y ataques quirúrgicos a máxima velocidad.',
        sources: ['ogs_perfect_file'], auditNote: 'Ideal para activar objetivos de Skill Points contrarreloj.'
      },
      {
        id: 'nu-srwag', name: 'Nu Gundam (HWS)', code: 'RX-93', jp: 'νガンダム', romaji: 'Nyuu Gandamu', aliases: ['Nu Gundam'],
        type: 'Mobile Suit Newtype', faction: 'Londo Bell / Preventers', pilotId: 'amuro-srwag',
        height: '23.0m', weight: '63.0t', status: 'Verified',
        stats: { hp: 4600, en: 210, armor: 1380, mob: 146, move: 8, wSpace: 0, size: 'M', cost: 7200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Fin Funnels', 'Heavy Weapon System (Secreto)', 'Support Attack'],
        weapons: [
          { name: 'Hyper Mega Rifle', atk: 2750, range: '1-6', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Fin Funnel', atk: 3900, range: '1-7', cost: '30 EN', will: '110', tags: ['R', 'P', 'B'] }
        ],
        lore: 'El legendario Mobile Suit de Amuro Ray puede mejorarse en el Bazar/Secretos con el paquete Heavy Weapon System (HWS) en Alpha Gaiden.',
        sources: ['ogs_perfect_file'], auditNote: 'Pilar de Support Attack para los Gundam del futuro.'
      }
    ],

    pilots: [
      {"id":"loran-srwag","name":"Loran Cehack","jp":"ロラン・セアック","age":17,"rank":"Piloto de Militia (Turn A)","faction":"Militia / Moonrace","mainUnitId":"turn-a-srwag","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"A","spc":"A"},"stats":{"mel":142,"rng":148,"hit":152,"evd":150,"def":144,"man":146,"sp":124,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Support Defend (援護防御)","Shield Defense (シールド防御)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":6},{"name":"Trust","sp":25,"lv":13},{"name":"Valor","sp":35,"lv":24},{"name":"Love","sp":60,"lv":33},{"name":"Soul","sp":55,"lv":38}],"bio":"Joven Moonrace de corazón noble que descubre el Turn A Gundam y sirve de puente entre la Tierra futura y los viajeros temporales de Preventers.","sources":["ogs_perfect_file"]},
      {"id":"garrod-srwag","name":"Garrod Ran","jp":"ガロード・ラン","age":15,"rank":"As del Freeden (Gundam DX)","faction":"Freeden / Preventers","mainUnitId":"gundam-dx-srwag","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":146,"rng":154,"hit":150,"evd":150,"def":138,"man":148,"sp":122,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Shield Defense (シールド防御)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Accel","sp":10,"lv":1},{"name":"Focus","sp":15,"lv":5},{"name":"Luck","sp":30,"lv":12},{"name":"Strike","sp":15,"lv":18},{"name":"Valor","sp":35,"lv":25},{"name":"Soul","sp":55,"lv":36}],"bio":"Piloto carismático y optimista del Gundam Double X; su química con Jiron Amos y Loran es el alma de Alpha Gaiden.","sources":["ogs_perfect_file"]},
      {"id":"jiron-srwag","name":"Jiron Amos","jp":"ジロン・アモス","age":16,"rank":"Líder Walker Machine (Iron Gear)","faction":"Iron Gear","mainUnitId":"xabungle-srwag","status":"Verified","terrain":{"air":"B","gnd":"S","wtr":"B","spc":"C"},"stats":{"mel":150,"rng":146,"hit":144,"evd":142,"def":146,"man":144,"sp":120,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["Prevail (底力 Nv.8)","Support Attack (援護攻撃)","Support Defend (援護防御)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Guts","sp":15,"lv":1},{"name":"Accel","sp":10,"lv":6},{"name":"Luck","sp":30,"lv":13},{"name":"Spirit","sp":25,"lv":19},{"name":"Valor","sp":35,"lv":24},{"name":"Super Guts","sp":40,"lv":32}],"bio":"El intrépido piloto de Xabungle (y posteriormente Walker Gallia) cuya energía contagiosa levanta la moral de todo el escuadrón en la Tierra devastada.","sources":["ogs_perfect_file"]},
      {"id":"gym-srwag","name":"Gym Ghingham","jp":"ギム・ギンガナム","age":30,"rank":"General Flota Ghingham","faction":"Flota Ghingham (Rival)","mainUnitId":"turn-x-srwag","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":162,"rng":156,"hit":158,"evd":156,"def":152,"man":158,"sp":135,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["Prevail (底力)","Sword Cut (切り払い)","Counter (カウンター)"],"spirits":[{"name":"Strike","sp":0,"lv":1},{"name":"Guard","sp":0,"lv":1},{"name":"Valor","sp":0,"lv":1}],"bio":"Comandante belicista de la Flota Ghingham que pilota el temible Turn X buscando una guerra digna de la Historia Oscura.","sources":["ogs_perfect_file"]},
      {"id":"kid-srwag","name":"Jotaro \"Kid\" Kid (Equipo J9)","jp":"ブラスター・キッド","age":21,"rank":"Tirador Élite Cosmo Rangers J9","faction":"Cosmo Rangers J9","mainUnitId":"braiger-srwag","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":144,"rng":154,"hit":152,"evd":142,"def":140,"man":146,"sp":122,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Luck","sp":30,"lv":14},{"name":"Valor","sp":35,"lv":23},{"name":"Snipe","sp":20,"lv":29},{"name":"Soul","sp":55,"lv":37}],"bio":"Tirador estrella del equipo J9 a bordo del Galaxy Cyclone Braiger.","sources":["ogs_perfect_file"]},
      {"id":"sanger-srwag","name":"Sanger Zonvolt (Zengar)","jp":"ゼンガー・ゾンボルト","age":29,"rank":"Comandante Earth Cradle (Debut)","faction":"Federación / Ancestors","mainUnitId":"grungust-type3-srwag","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":168,"rng":136,"hit":158,"evd":144,"def":164,"man":156,"sp":136,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["Prevail (底力 Nv.9)","Sword Cut (切り払い Nv.9)","Counter (カウンター)","Support Defend (援護防御)"],"spirits":[{"name":"Strike","sp":15,"lv":1},{"name":"Guard","sp":25,"lv":8},{"name":"Guts","sp":20,"lv":14},{"name":"Spirit","sp":25,"lv":20},{"name":"Valor","sp":35,"lv":26},{"name":"Awaken","sp":55,"lv":36}],"bio":"Aquí nació una leyenda eterna de Super Robot Wars. Comandante del Grungust Type-3 y guerrero del Thrudgelmir, su código de honor y su Zankantou lo convirtieron en el favorito absoluto de millones de fans.","sources":["ogs_perfect_file"]},
      {"id":"masaki-srwag","name":"Masaki Andoh","jp":"マサキ・アンドー","age":17,"rank":"Señor Elemental del Viento","faction":"La Gias / Preventers","mainUnitId":"cybuster-srwag","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":148,"rng":146,"hit":150,"evd":156,"def":134,"man":146,"sp":124,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["Prevail (底力)","Sword Cut (切り払い)","Counter (カウンター)"],"spirits":[{"name":"Focus","sp":10,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Accel","sp":10,"lv":10},{"name":"Luck","sp":35,"lv":16},{"name":"Valor","sp":35,"lv":24},{"name":"Awaken","sp":55,"lv":35}],"bio":"Protagonista en la travesía interdimensional de Alpha Gaiden.","sources":["ogs_perfect_file"]},
      {"id":"lune-srwag","name":"Lune Zoldark","jp":"リューネ・ゾルダーク","age":16,"rank":"Agente Preventers / La Gias","faction":"La Gias / Preventers","mainUnitId":"valsione-r-srwag","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":146,"rng":144,"hit":148,"evd":152,"def":132,"man":144,"sp":122,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":6},{"name":"Strike","sp":15,"lv":13},{"name":"Valor","sp":35,"lv":23},{"name":"Love","sp":60,"lv":34}],"bio":"Acompaña a Masaki en el futuro con el Valsione R.","sources":["ogs_perfect_file"]},
      {"id":"shu-srwag","name":"Shu Shirakawa","jp":"シュウ・シラカワ","age":25,"rank":"Observador Independiente (Granzon)","faction":"Neutral / Granzon","mainUnitId":"granzon-srwag","status":"Verified","terrain":{"air":"S","gnd":"S","wtr":"A","spc":"S"},"stats":{"mel":150,"rng":164,"hit":164,"evd":158,"def":162,"man":158,"sp":142,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["Genius (天才)","Prevail (底力)","Support Attack (援護攻撃)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Strike","sp":15,"lv":8},{"name":"Guard","sp":25,"lv":16},{"name":"Valor","sp":35,"lv":25},{"name":"Awaken","sp":55,"lv":35}],"bio":"Figura enigmática que observa el destino de la Tierra del futuro desde el Granzon.","sources":["ogs_perfect_file"]},
      {"id":"heero-srwag","name":"Heero Yuy","jp":"ヒイロ・ユイ","age":16,"rank":"Agente Preventers","faction":"Preventers","mainUnitId":"wing-zero-ew-srwag","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":146,"rng":158,"hit":156,"evd":154,"def":140,"man":150,"sp":120,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["ZERO System (ゼロシステム)","Prevail (底力)","Support Attack (援護攻撃)","Shield Defense (シールド防御)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":6},{"name":"Strike","sp":15,"lv":12},{"name":"Valor","sp":35,"lv":24},{"name":"Awaken","sp":55,"lv":33},{"name":"Soul","sp":55,"lv":39}],"bio":"Líder táctico de los Preventers desplazados al futuro.","sources":["ogs_perfect_file"]},
      {"id":"koji-srwag","name":"Koji Kabuto","jp":"兜甲児","age":17,"rank":"Piloto Mazinkaiser","faction":"Instituto Fotónico","mainUnitId":"mazinkaiser-srwag","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":156,"rng":144,"hit":144,"evd":128,"def":160,"man":140,"sp":122,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["Prevail (底力)","Support Defend (援護防御)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Guard","sp":25,"lv":13},{"name":"Spirit","sp":25,"lv":19},{"name":"Valor","sp":35,"lv":24},{"name":"Courage","sp":55,"lv":35}],"bio":"Pilar Super Robot de la expedición al futuro.","sources":["ogs_perfect_file"]},
      {"id":"ryoma-srwag","name":"Ryoma Nagare","jp":"流竜馬","age":17,"rank":"Líder Shin Getter Robo","faction":"Instituto Saotome","mainUnitId":"shin-getter-srwag","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":158,"rng":138,"hit":144,"evd":130,"def":150,"man":142,"sp":122,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["Prevail (底力)","Support Attack (援護攻撃)"],"spirits":[{"name":"Strike","sp":15,"lv":1},{"name":"Spirit","sp":25,"lv":8},{"name":"Guts","sp":25,"lv":14},{"name":"Valor","sp":35,"lv":22},{"name":"Fury","sp":35,"lv":30},{"name":"Awaken","sp":55,"lv":38}],"bio":"Comandante de Shin Getter Robo en la batalla contra los Ancestors.","sources":["ogs_perfect_file"]},
      {"id":"isamu-srwag","name":"Isamu Dyson","jp":"イサム・ダイソン","age":24,"rank":"As de Pruebas UN Spacy","faction":"UN Spacy / Preventers","mainUnitId":"yf19-srwag","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":146,"rng":158,"hit":156,"evd":164,"def":132,"man":156,"sp":118,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["Genius (天才)","Prevail (底力)","Support Attack (援護攻撃)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Accel","sp":10,"lv":1},{"name":"Focus","sp":15,"lv":6},{"name":"Strike","sp":15,"lv":13},{"name":"Valor","sp":35,"lv":23},{"name":"Awaken","sp":55,"lv":32},{"name":"Soul","sp":55,"lv":38}],"bio":"As aéreo del escuadrón Macross Plus en el futuro apocalíptico.","sources":["ogs_perfect_file"]},
      {"id":"amuro-srwag","name":"Amuro Ray","jp":"アムロ・レイ","age":29,"rank":"Capitán Preventers / Londo Bell","faction":"Preventers","mainUnitId":"nu-srwag","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":150,"rng":162,"hit":164,"evd":162,"def":144,"man":156,"sp":128,"refNote":"SRW Alpha Gaiden (PS1, 2001)"},"skills":["Newtype (ニュータイプ Nv.9)","Support Attack (援護攻撃)","Shield Defense (シールド防御)","Sword Cut (切り払い)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":11},{"name":"Valor","sp":35,"lv":23},{"name":"Awaken","sp":55,"lv":32},{"name":"Soul","sp":55,"lv":38}],"bio":"Mentor indiscutible de Loran Cehack y Garrod Ran durante el viaje temporal.","sources":["ogs_perfect_file"]}
    ],

    arcs: [
      {
        id: 'ag-present', label: 'Acto I: Plan Aegis y Salto al Futuro (Eps. 01–15)',
        scenarios: [
          { id: 'ag-01', num: 'Ep. 01', name: 'La Espada de la Federación: Sanger Zonvolt', boss: 'Fuerzas Rebeldes', bm: 'Skill Point: Debut jugable de Sanger Zonvolt en el Grungust Type-3.' },
          { id: 'ag-08', num: 'Ep. 08', name: 'El Plan Aegis y la Onda de Choque Estelar', boss: 'Comandantes de La Gias / Ancestors', bm: 'Skill Point: Protege el escudo Aegis antes de que la distorsión envíe a Preventers al futuro.' },
          { id: 'ag-15', num: 'Ep. 15', name: 'Tierra Devastada: Encuentro con Turn A, Gundam X y Xabungle', boss: 'Ejército de Dianna / Frost Brothers', bm: 'Skill Point: Une a Loran, Garrod y Jiron Amos y desbloquea el sistema de Bazar.' }
        ]
      },
      {
        id: 'ag-future', label: 'Acto II: Los Ancestors, Thrudgelmir y Magus (Eps. 16–39)',
        scenarios: [
          { id: 'ag-24', num: 'Ep. 24', name: 'El Regreso del Coloso: Walker Gallia y Gundam DX', boss: 'Frost Brothers / Virsago', bm: 'Skill Point: Dispara el Twin Satellite Cannon bajo luz lunar.' },
          { id: 'ag-31', num: 'Ep. 31', name: 'La Espada que Corta el Mal: Thrudgelmir', boss: 'Sanger Zonvolt (Thrudgelmir)', bm: 'Skill Point: Resiste la Zankantou Hoshinagi y vence a Sanger en duelo honorable.' },
          { id: 'ag-36', num: 'Ep. 36', name: 'Moonlight Butterfly y el Despertar de Mazinkaiser', boss: 'Gym Ghingham (Turn X)', bm: 'Skill Point: Derrota al Turn X antes de que active su regeneración completa.' },
          { id: 'ag-39', num: 'Ep. 39 (Gran Final)', name: 'El Fin de Magus y el Regreso al Presente', boss: 'Sophia Nate (Magus / Ain Soph Aur)', bm: 'Derrota a Magus en la cuna de los Ancestors y restaura la línea temporal.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Sistema de Bazar, Dificultad Hard y Fan-Translation Histórica',
      intro: 'Alpha Gaiden es uno de los juegos más rejugables de PS1 gracias a su Bazar (compra/venta de partes y unidades secretas), la brutal Ruta Hard (Skill Points altos) y el primer parche completo al inglés hecho por fans (Aeon Genesis).',
      checklist: [
        { id: 'ag-ng1', label: 'Completar la legendaria Ruta Hard (altos Skill Points) enfrentando a Magus a máximo poder' },
        { id: 'ag-ng2', label: 'Desbloquear el paquete HWS del Nu Gundam y el G-Falcon para Gundam Double X' },
        { id: 'ag-ng3', label: 'Activar el Moonlight Butterfly MAP del Turn A Gundam' },
        { id: 'ag-ng4', label: 'Ver la redención de Sanger Zonvolt (Thrudgelmir) en el clímax de los Ancestors' }
      ],
      notes: 'Fue el primer SRW clásico en introducir el sistema de Support Attack / Support Defend moderno que luego heredaron SRW A, OG1 y OG2.'
    },

    achievements: [
      { id: 'ag-a1', name: 'La Espada que Corta el Mal', desc: 'Supera el duelo contra Sanger Zonvolt y el Thrudgelmir.', pts: 50 },
      { id: 'ag-a2', name: 'Mariposa de Luz Lunar', desc: 'Desata el Moonlight Butterfly MAP con el Turn A Gundam.', pts: 30 },
      { id: 'ag-a3', name: '¿Está la Luna Afuera?', desc: 'Destruye 3 o más enemigos con un solo Twin Satellite Cannon del Gundam DX.', pts: 30 },
      { id: 'ag-a4', name: 'Viajero del Tiempo', desc: 'Derrota a Magus y regresa a la línea temporal principal de Alpha.', pts: 50 }
    ]
  };

  NS.SECRETS_DB.srwag = [
  {
    "id": "ag-sec-gfalcon",
    "name": "G-Falcon (Acoplamiento para Gundam DX)",
    "category": "Unidad",
    "route": "Ruta Tierra / Freeden",
    "triggerStage": "Bazar + Ruta Gundam X (Eps. 18–26)",
    "obtainStage": "Ep. 27",
    "prereqs": "Desplegar a los protagonistas clave en Bazar + Ruta Gundam X (Eps. 18–26).",
    "conditions": "Mantén una buena relación con Pala Sys en los escenarios de la Freeden y compra el módulo clave en el Bazar.",
    "tacticalTips": "Recompensa: Permite acoplar el G-Falcon al Gundam Double X, añadiendo vuelo S, un segundo piloto y mayor energía.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "gundam-dx-srwag",
    "status": "Verified",
    "source": "α GAID (2001)"
  },
  {
    "id": "ag-sec-hws",
    "name": "Paquete HWS (Heavy Weapon System) para Nu Gundam",
    "category": "Parte/Mejora",
    "route": "Ruta Preventers",
    "triggerStage": "Ruta Hard / Bazar Especial",
    "obtainStage": "Ep. 29",
    "prereqs": "Desplegar a los protagonistas clave en Ruta Hard / Bazar Especial.",
    "conditions": "Conserva altos Skill Points y adquiere las piezas HWS en el Bazar de la Tierra futura.",
    "tacticalTips": "Recompensa: Mejora blindaje, I-Field y potencia de fuego del Nu Gundam de Amuro Ray.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "nu-srwag",
    "status": "Verified",
    "source": "α GAID (2001)"
  },
  {
    "id": "ag-sec-turna-mb",
    "name": "Despertar del Moonlight Butterfly (Turn A)",
    "category": "Arma Secreta",
    "route": "Campaña Principal",
    "triggerStage": "Ep. 35–36 (Duelo Turn A vs Turn X)",
    "obtainStage": "Ep. 36",
    "prereqs": "Desplegar a los protagonistas clave en Ep. 35–36 (Duelo Turn A vs Turn X).",
    "conditions": "Haz que Loran Cehack enfrente directamente a Gym Ghingham (Turn X) con Moral superior a 130.",
    "tacticalTips": "Recompensa: Desbloquea permanentemente el devastador ataque MAP Moonlight Butterfly.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": null,
    "status": "Verified",
    "source": "α GAID (2001)"
  }
];

  NS.LORE_DB.storyActs.srwag = [
    { act: 'ACTO I — EL PLAN AEGIS', title: 'Sanger Zonvolt y el Salto al Futuro', summary: 'Tras los eventos de SRW Alpha, una onda de choque solar amenaza con destruir la Tierra. El Plan Aegis protege el planeta pero provoca una falla dimensional que arroja a los Preventers y a los Señores Elementales de La Gias hacia un futuro post-apocalíptico.' },
    { act: 'ACTO II — LA TIERRA OLVIDADA', title: 'Turn A Gundam, Gundam X, Xabungle y Braiger', summary: 'En este mundo árido donde la civilización se reconstruye lentamente, los viajeros unen fuerzas con Loran Cehack (Turn A), Garrod Ran (Gundam DX), Jiron Amos (Xabungle) y los Cosmo Rangers J9 (Braiger) para sobrevivir y hallar el camino de regreso.' },
    { act: 'ACTO III — LOS ANCESTORS Y LA REDENCIÓN', title: 'Thrudgelmir, Magus y el Regreso a la Historia', summary: 'Descubren que el sistema ancestral Magus (Sophia Nate) y su guardián Sanger Zonvolt —transformado en el formidable Thrudgelmir— pretenden purgar la humanidad. Tras una batalla legendaria de honor y redención, Sanger ayuda a abrir el portal de regreso hacia 2nd SRW Alpha.' }
  ];

  var agHist = {
    'srwag:turn-a-srwag': {
      debut: 'Super Robot Wars Alpha Gaiden (PS1, 2001)',
      development: 'Mobile Suit ancestral diseñado por Syd Mead con tecnología Nano Skin y Moonlight Butterfly.',
      campaignRole: 'Símbolo de esperanza en el mundo futuro de Alpha Gaiden y rival directo del Turn X.',
      sagaLegacy: 'Debut memorable que consolidó a Turn A como uno de los mechas más queridos de SRW.'
    },
    'srwag:gundam-dx-srwag': {
      debut: 'Super Robot Wars Alpha Gaiden (PS1, 2001)',
      development: 'Evolución del Gundam X equipada con paneles reflectores dobles para el Twin Satellite Cannon.',
      campaignRole: 'Artillería pesada de largo alcance y corazón cómico/heroico junto a Garrod Ran.',
      sagaLegacy: 'Su grito "¿La Luna está afuera?" es uno de los momentos más recordados de la franquicia.'
    },
    'srwag:grungust-type3-srwag': {
      debut: 'Super Robot Wars Alpha Gaiden (PS1, 2001)',
      development: 'Tercer modelo de la serie Grungust equipado con la colosal espada Zankantou de Sanger Zonvolt.',
      campaignRole: 'Marca el estreno absoluto de Sanger Zonvolt como aliado antes del salto temporal.',
      sagaLegacy: 'Dio origen al personaje original más popular de toda la historia de Super Robot Wars.'
    },
    'srwag:thrude-srwag': {
      debut: 'Super Robot Wars Alpha Gaiden (PS1, 2001)',
      development: 'Grungust Type-3 fusionado con Machine Cells orgánicas de los Ancestors.',
      campaignRole: 'El gran rival honorable del futuro apocalíptico cuya redención sella el final de Alpha Gaiden.',
      sagaLegacy: 'Reinterpretado en OG2 GBA como la montura del clon Wodan Ymir.'
    }
  };
  Object.keys(agHist).forEach(function (k) { NS.UNIT_HISTORY[k] = agHist[k]; });

  NS.LORE_DB.keyCharacters.srwag = [
  {
    "name": "Loran Cehack",
    "role": "Protagonista",
    "faction": "Militia / Moonrace",
    "pilotId": "loran-srwag",
    "importance": "Joven Moonrace de corazón noble que descubre el Turn A Gundam y sirve de puente entre la Tierra futura y los viajeros temporales de Preventers."
  },
  {
    "name": "Garrod Ran",
    "role": "Protagonista",
    "faction": "Freeden / Preventers",
    "pilotId": "garrod-srwag",
    "importance": "Piloto carismático y optimista del Gundam Double X; su química con Jiron Amos y Loran es el alma de Alpha Gaiden."
  },
  {
    "name": "Jiron Amos",
    "role": "Aliado Clave",
    "faction": "Iron Gear",
    "pilotId": "jiron-srwag",
    "importance": "El intrépido piloto de Xabungle (y posteriormente Walker Gallia) cuya energía contagiosa levanta la moral de todo el escuadrón en la Tierra devastada."
  },
  {
    "name": "Gym Ghingham",
    "role": "Aliado Clave",
    "faction": "Flota Ghingham (Rival)",
    "pilotId": "gym-srwag",
    "importance": "Comandante belicista de la Flota Ghingham que pilota el temible Turn X buscando una guerra digna de la Historia Oscura."
  }
];
  NS.LORE_DB.factions.srwag = [
  {
    "name": "Preventers / Militia / Freeden / Iron Gear",
    "type": "Coalición Aliada",
    "summary": "Héroes desplazados al futuro post-apocalíptico donde debutan Turn A Gundam, Gundam X y Xabungle."
  },
  {
    "name": "Ancestors (Magus) / Flota Ghingham",
    "type": "Antagonistas",
    "summary": "Fuerzas del futuro y el debut absoluto de Sanger Zonvolt antes de su paso a los aliados."
  }
];
  NS.LORE_DB.chronology.srwag = [
  {
    "era": "29 Mar 2001",
    "title": "Lanzamiento de SRW Alpha Gaiden (PS1)",
    "desc": "Introdujo el sistema Support Attack/Defend y el debut de Sanger Zonvolt."
  }
];
})(window);
