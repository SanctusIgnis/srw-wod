/* ==========================================================================
   SRW WoD — Base de Datos: Super Robot Wars Z (PS2, 2008)
   Obra maestra final de PS2: Tri-Battle System, Setsuko, Rand, Asakim,
   Aquarion, Eureka Seven, King Gainer, Gravion, SEED Destiny y Turn A.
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

  NS.GAMES_DB.srwz = {
    id: 'srwz',
    title: 'Super Robot Wars Z',
    shortCode: 'SRW Z',
    jpTitle: 'スーパーロボット大戦Z',
    platform: 'PlayStation 2',
    year: 2008,
    era: 'Obra Maestra PS2 · Inicio Saga Z',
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
    heroTagline: 'OBRA MAESTRA DE PS2 · TRI-BATTLE SYSTEM, AQUARION, EUREKA SEVEN Y SEED DESTINY — 2008',
    heroDesc: 'El canto de cisne de Super Robot Wars en PlayStation 2 e inicio de la aclamada Saga Z. Introdujo el dinámico Tri-Battle System (escuadrones tácticos de 3 mechas con formaciones Center/Wide/Tri), dos protagonistas memorables (Setsuko Ohara y Rand Travis), al enigmático rival Asakim Dowin y el debut histórico de Aquarion, Eureka Seven, Overman King Gainer, Gravion, Orguss y Gundam SEED Destiny.',
    featuredUnitIds: ['balgora-z', 'gunleon-z', 'solar-aquarion-z', 'nirvash-z'],

    units: [
      {
        id: 'balgora-z', name: 'Balgora Glory', jp: 'バルゴラ・グローリー', romaji: 'Barugora Guroorii', code: 'G-BLG',
        type: 'Real Robot Esfera (Protagonista)', faction: 'ZEUTH / Setsuko', pilotId: 'setsuko-z',
        height: '19.8m', weight: '51.4t', status: 'Verified',
        stats: { hp: 5600, en: 225, armor: 1450, mob: 148, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Mundial (SRW Z, 2008)', 'Esfera: La Virgen Doliente', 'Gunner Mode / Glory Star'],
        weapons: [
          { name: 'The Glory Star (Rifle)', atk: 3500, range: '1-6', cost: '10 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Stray Bird', atk: 4700, range: '2-7', cost: '35 EN', will: '115', tags: ['R', 'B'] },
          { name: 'The Glory Star (Final Burst)', atk: 6100, range: '1-6', cost: '70 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Evolución del Balgora pilotada por Setsuko Ohara tras despertar la Esfera de "La Virgen Doliente". Combina precisión balística quirúrgica con el poder dimensional de las Esferas.',
        sources: ['ogs_perfect_file'], auditNote: 'Protagonista Real Robot de una de las tramas más emotivas jamás escritas en SRW.'
      },
      {
        id: 'gunleon-z', name: 'Gunleon (Magna Mode)', jp: 'ガンレオン', romaji: 'Ganreon', code: 'GL-01',
        type: 'Super Robot Reparación / Asalto', faction: 'Beater Service / Rand', pilotId: 'rand-z',
        height: '34.5m', weight: '138.0t', status: 'Verified',
        stats: { hp: 8600, en: 235, armor: 2150, mob: 96, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Mundial (SRW Z, 2008)', 'Esfera: El León Herido', 'Reparación Aliada', 'Magna Mode'],
        weapons: [
          { name: 'Riot Wrench', atk: 3600, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Geiga Gunner', atk: 4700, range: '1-5', cost: '35 EN', will: '115', tags: ['R', 'P'] },
          { name: 'Pain Shouter (Magna)', atk: 6300, range: '1', cost: '70 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Mecha de mantenimiento pesado transformado en coloso de combate gracias a la Esfera del "León Herido". Pilotado por Rand Travis junto a Mail Beater.',
        sources: ['ogs_perfect_file'], auditNote: 'Único protagonista Super Robot que además puede reparar a sus aliados en el mapa.'
      },
      {
        id: 'shurouga-z', name: 'Shurouga', jp: 'シュロウガ', romaji: 'Shurouga', code: 'BLACK-SPHERE',
        type: 'Máquina Singularidad (Rival)', faction: 'Asakim Dowin (Independiente)', pilotId: 'asakim-z',
        height: '28.0m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 88000, en: 350, armor: 2450, mob: 162, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Mundial (SRW Z, 2008)', 'Cazador de Esferas', 'Ray Buster / Dis Calibur'],
        weapons: [
          { name: 'Dis Calibur', atk: 4600, range: '1-2', cost: '20 EN', will: '-', tags: ['M', 'P', 'B'] },
          { name: 'Ray Buster', atk: 5800, range: '2-8', cost: '50 EN', will: '120', tags: ['R', 'B'] },
          { name: 'Tragic Genocider', atk: 6900, range: '1-5', cost: '80 EN', will: '135', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Oscura máquina alada de origen misterioso que recuerda al Cybuster. Pilotada por el inmortal Asakim Dowin, cazador implacable de los portadores de las 12 Esferas.',
        sources: ['ogs_perfect_file'], auditNote: 'Eje del misterio central de toda la Saga Z (Z, Z2 y Z3).'
      },
      {
        id: 'solar-aquarion-z', name: 'Solar Aquarion', jp: 'ソーラーアクエリオン', romaji: 'Sooraa Akuerion', code: 'AQ-SOLAR',
        type: 'Super Robot Vectorial (3 Pilotos)', faction: 'DEAVA / ZEUTH', pilotId: 'apollo-z',
        height: '48.0m', weight: '88.0t', status: 'Verified',
        stats: { hp: 8400, en: 250, armor: 1880, mob: 108, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico en SRW (2008)', 'Cambio de Forma (Solar/Mars/Luna)', 'Mugen Punch (Rango 1-14)'],
        weapons: [
          { name: 'Mugen Punch (Puño Infinito)', atk: 4400, range: '1-14', cost: '30 EN', will: '115', tags: ['M', 'P'] },
          { name: 'Solar Blade', atk: 5100, range: '1', cost: '40 EN', will: '120', tags: ['M', 'P'] },
          { name: 'Mugen Kousa Punch', atk: 6400, range: '1-14', cost: '70 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Fusión mítica de tres Vectors pilotados por Elementales. Su legendario Mugen Punch alcanza hasta 14 casillas de distancia en SRW Z.',
        sources: ['ogs_perfect_file'], auditNote: 'Su debut en SRW Z con 3 pilotos intercambiables fue aclamado mundialmente.'
      },
      {
        id: 'nirvash-z', name: 'Nirvash typeZERO spec2', jp: 'ニルヴァーシュ typeZERO spec2', romaji: 'Niruvaashu spec2', code: 'LFO-00',
        type: 'LFO (Light Finding Operation)', faction: 'Gekkostate / ZEUTH', pilotId: 'renton-z',
        height: '14.7m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 4900, en: 215, armor: 1320, mob: 162, move: 9, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico en SRW (2008)', '2 Pilotos (Renton & Eureka)', 'Seven Swell (MAP)'],
        weapons: [
          { name: 'Boomerang Knife', atk: 3200, range: '1-4', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Ref Board Rush', atk: 4500, range: '1', cost: '30 EN', will: '115', tags: ['M', 'P'] },
          { name: 'Seven Swell', atk: 5800, range: '1-6', cost: '65 EN', will: '130', tags: ['MAP', 'B'] }
        ],
        lore: 'El LFO original que surfea las ondas Trapar. Pilotado por Renton Thurston y Eureka, alcanza la evasión más alta del juego y desata el luminoso Seven Swell.',
        sources: ['ogs_perfect_file'], auditNote: 'Tamaño S + 2 pilotos + movilidad 9: prácticamente intocable.'
      },
      {
        id: 'king-gainer-z', name: 'Overman King Gainer', jp: 'キングゲイナー', romaji: 'Kingu Geinaa', code: 'OVERMAN',
        type: 'Overman (Photon Mat)', faction: 'Yapan Exodus / ZEUTH', pilotId: 'gainer-z',
        height: '10.5m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 4600, en: 205, armor: 1350, mob: 158, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico en SRW (2008)', 'Over Skill (Aceleración)', 'Photon Mat (Barrera)'],
        weapons: [
          { name: 'Chain Gun', atk: 3200, range: '1-4', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Overfreeze', atk: 4300, range: '1-4', cost: '30 EN', will: '115', tags: ['R', 'P'] },
          { name: 'Overman Dance (Chain Slash)', atk: 5400, range: '1', cost: '50 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Overman ágil y desenfadado dirigido por Yoshiyuki Tomino. Su habilidad Over Skill dispara su velocidad y críticos a niveles absurdos.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los debutantes más divertidos y carismáticos de SRW Z.'
      },
      {
        id: 'sol-gravion-z', name: 'Sol Gravion', jp: 'ソルグラヴィオン', romaji: 'Soru Guravion', code: 'GRV-SOL',
        type: 'Super Robot Combinado (6 Pilotos)', faction: 'Earth Gult / ZEUTH', pilotId: 'touga-z',
        height: '45.0m', weight: '320.0t', status: 'Verified',
        stats: { hp: 9200, en: 255, armor: 2180, mob: 94, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico en SRW (2008)', '6 Pilotos en Cabina (SP Masivo)', 'Choujuuken'],
        weapons: [
          { name: 'Sol Graviton Knuckle', atk: 3600, range: '1-4', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Sol Graviton Nova', atk: 4900, range: '1-5', cost: '40 EN', will: '120', tags: ['R', 'P'] },
          { name: 'Choujuuken (Super Heavy Sword)', atk: 6500, range: '1', cost: '70 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Obra de Masami Obari que debuta en SRW Z con 6 pilotos compartiendo cabina —la mayor reserva de Spirit Commands de todo el juego— y la espada flamígera Choujuuken.',
        sources: ['ogs_perfect_file'], auditNote: 'Con 6 pilotos puede lanzar Valor, Strike, Guard, Bless, Cheer y Accel sin parar.'
      },
      {
        id: 'destiny-gundam-z', name: 'Destiny Gundam', jp: 'デスティニーガンダム', romaji: 'Desutinii Gandamu', code: 'ZGMF-X42S',
        type: 'Mobile Suit Asalto (SEED Destiny)', faction: 'ZAFT / ZEUTH', pilotId: 'shinn-z',
        height: '18.1m', weight: '79.4t', status: 'Verified',
        stats: { hp: 5600, en: 245, armor: 1580, mob: 150, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Consola SEED Destiny (2008)', 'Wings of Light (Bunshin)', 'VPS Armor'],
        weapons: [
          { name: 'Arondight Beam Sword', atk: 4200, range: '1', cost: '20 EN', will: '110', tags: ['M', 'P'] },
          { name: 'Palma Fiocina', atk: 4800, range: '1', cost: '35 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Full Weapon Combination', atk: 5900, range: '1-4', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'En SRW Z, Shinn Asuka recibe la redención narrativa más aclamada por los fans, enfrentando sus dudas junto a Kamille y Amuro a los mandos del Destiny Gundam.',
        sources: ['ogs_perfect_file'], auditNote: 'SRW Z es famoso por reescribir brillantemente el arco de Shinn Asuka.'
      },
      {
        id: 'strike-freedom-z', name: 'Strike Freedom Gundam', jp: 'ストライクフリーダムガンダム', romaji: 'Sutoraiku Furiidamu', code: 'ZGMF-X20A',
        type: 'Mobile Suit Super DRAGOON', faction: 'Terminal / ZEUTH', pilotId: 'kira-z',
        height: '18.9m', weight: '80.1t', status: 'Verified',
        stats: { hp: 5500, en: 260, armor: 1520, mob: 156, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['VPS Armor', 'Super DRAGOON', 'Full Burst (MAP Selectivo)'],
        weapons: [
          { name: 'High-Energy Beam Rifle', atk: 3400, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Super DRAGOON', atk: 4900, range: '2-8', cost: '35 EN', will: '120', tags: ['R', 'P', 'B'] },
          { name: 'DRAGOON Full Burst', atk: 5800, range: '1-6', cost: '60 EN', will: '130', tags: ['MAP', 'B'] }
        ],
        lore: 'La obra cumbre de Kira Yamato debuta en PS2 con un ataque MAP que distingue aliados de enemigos, arrasando escuadrones en el Tri-Battle System.',
        sources: ['ogs_perfect_file'], auditNote: 'Rey indiscutible del control de masas en la recta final de SRW Z.'
      },
      {
        id: 'turn-a-z', name: 'Turn A Gundam', jp: '∀ガンダム', romaji: 'Taan Ee Gandamu', code: 'WD-M01',
        type: 'Mobile Suit Nanomáquinas', faction: 'Militia / ZEUTH', pilotId: 'loran-z',
        height: '20.0m', weight: '28.6t', status: 'Verified',
        stats: { hp: 5800, en: 230, armor: 1620, mob: 144, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Nano Skin (HP Regen)', 'I-Field', 'Moonlight Butterfly (MAP)'],
        weapons: [
          { name: 'Beam Rifle', atk: 3300, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Gundam Hammer', atk: 4300, range: '1-3', cost: '20 EN', will: '110', tags: ['M', 'P'] },
          { name: 'Moonlight Butterfly', atk: 6200, range: '1-7', cost: '80 EN', will: '140', tags: ['MAP', 'B'] }
        ],
        lore: 'Regresa triunfalmente con animaciones de PS2 espectaculares y la temible Moonlight Butterfly capaz de desintegrar ejércitos.',
        sources: ['ogs_perfect_file'], auditNote: 'Fundamental en las interacciones con Gundam X y Eureka Seven.'
      },
      {
        id: 'gundam-dx-z', name: 'Gundam Double X', jp: 'ガンダムDX', romaji: 'Gandamu Daburu Ekkusu', code: 'GX-9901-DX',
        type: 'Mobile Suit Cañón Satelital', faction: 'Freeden / ZEUTH', pilotId: 'garrod-z',
        height: '17.0m', weight: '7.8t', status: 'Verified',
        stats: { hp: 5400, en: 215, armor: 1500, mob: 142, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['2 Pilotos (Garrod & Tiffa)', 'G-Falcon Combinación', 'Twin Satellite Cannon'],
        weapons: [
          { name: 'Buster Rifle', atk: 3300, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Hyper Beam Sword', atk: 4100, range: '1', cost: '15 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Twin Satellite Cannon', atk: 6200, range: '2-9', cost: '70 EN', will: '130', tags: ['R', 'MAP', 'B'] }
        ],
        lore: 'Garrod Ran y Tiffa Adill despliegan el poder lunar del Twin Satellite Cannon, especialmente letal al acoplarse con el G-Falcon.',
        sources: ['ogs_perfect_file'], auditNote: 'Tiffa otorga una segunda reserva completa de Spirit Commands de soporte.'
      },
      {
        id: 'big-o-z', name: 'The Big O', jp: 'ビッグオー', romaji: 'Biggu Oo', code: 'MEGA-DEUS',
        type: 'Megadeus Acorazado', faction: 'Paradigm City / ZEUTH', pilotId: 'roger-z',
        height: '30.0m', weight: '280.0t', status: 'Verified',
        stats: { hp: 9400, en: 230, armor: 2420, mob: 82, move: 5, wSpace: 0, size: 'L' },
        terrain: { air: '-', gnd: 'S', wtr: 'A', spc: 'B' },
        specials: ['Blindaje Supremo', 'Final Stage', 'Showtime!'],
        weapons: [
          { name: 'Sudden Impact', atk: 4100, range: '1', cost: '15 EN', will: '-', tags: ['M', 'P', 'B'] },
          { name: 'Chrome Buster', atk: 4700, range: '1-5', cost: '35 EN', will: '115', tags: ['R'] },
          { name: 'Final Stage', atk: 6400, range: '1-4', cost: '80 EN', will: '135', tags: ['R', 'B'] }
        ],
        lore: 'Roger Smith regresa en PS2 con las animaciones más pesadas y elegantes de la saga, culminando en el apocalíptico Final Stage.',
        sources: ['ogs_perfect_file'], auditNote: 'Con Negotiator de Roger reduce el daño de jefes y abarata reparaciones.'
      },
      {
        id: 'godsigma-z', name: 'Space Emperor Godsigma', jp: '宇宙大帝ゴッドシグマ', romaji: 'Goddo Shiguma', code: 'GS-01',
        type: 'Super Robot Energía Trinidad', faction: 'Base Trinidad / ZEUTH', pilotId: 'toshiya-z',
        height: '66.0m', weight: '1200.0t', status: 'Verified',
        stats: { hp: 9100, en: 250, armor: 2150, mob: 90, move: 6, wSpace: 0, size: 'LL' },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico en SRW (2008)', '3 Pilotos en Cabina', 'Musouken'],
        weapons: [
          { name: 'Big Wing Attack', atk: 3600, range: '1-4', cost: '20 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Trinity Charge', atk: 4800, range: '1', cost: '35 EN', will: '115', tags: ['M', 'P'] },
          { name: 'Musouken: Karatakewari', atk: 6100, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Clásico de Toei de 1980 que debuta por primera vez en SRW Z, aportando 3 pilotos y la legendaria espada gigante Musouken.',
        sources: ['ogs_perfect_file'], auditNote: 'Su tamaño LL y 3 pools de SP lo convierten en un tanque estelar.'
      },
      {
        id: 'orguss-z', name: 'Orguss', jp: 'オーガス', romaji: 'Oogasu', code: 'MBG-24C',
        type: 'Variable Mecha Dimensional', faction: 'Glomar / ZEUTH', pilotId: 'kei-z',
        height: '8.7m', weight: '14.5t', status: 'Verified',
        stats: { hp: 4400, en: 185, armor: 1180, mob: 152, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico en SRW (2008)', '4 Modos de Transformación', 'Eje de la Convergencia Dimensional'],
        weapons: [
          { name: 'Missile Gun', atk: 3100, range: '1-5', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Orguss Full Attack', atk: 4800, range: '1-4', cost: '40 EN', will: '120', tags: ['R', 'P'] }
        ],
        lore: 'La bomba espacio-temporal de Super Dimension Century Orguss es el detonante narrativo de la fusión de mundos que da origen a toda la Saga Z.',
        sources: ['ogs_perfect_file'], auditNote: 'Pieza clave en el lore fundacional de Super Robot Wars Z.'
      },
      {
        id: 'zeta-z', name: 'Zeta Gundam', jp: 'Zガンダム', romaji: 'Zeeta Gandamu', code: 'MSZ-006',
        type: 'Mobile Suit Transformable', faction: 'AEUG / ZEUTH', pilotId: 'kamille-z',
        height: '19.8m', weight: '62.3t', status: 'Verified',
        stats: { hp: 5200, en: 205, armor: 1420, mob: 146, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Waverider Mode', 'Bio-Sensor', 'Waverider Crash'],
        weapons: [
          { name: 'Hyper Mega Launcher', atk: 3900, range: '2-7', cost: '25 EN', will: '110', tags: ['R', 'B'] },
          { name: 'Beam Confuse', atk: 4500, range: '1-3', cost: '30 EN', will: '115', tags: ['M', 'P'] },
          { name: 'Waverider Crash (911)', atk: 5800, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'En SRW Z (adaptando la trilogía de películas A New Translation), Kamille conserva su cordura y se convierte en mentor decisivo para Shinn Asuka.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los mejores papeles narrativos de Kamille Bidan en toda la franquicia.'
      }
    ],

    pilots: [
      { id: 'setsuko-z', name: 'Setsuko Ohara', jp: 'セツコ・オハラ', age: 20, rank: 'Protagonista Real (Glory Stars)', faction: 'ZEUTH', mainUnitId: 'balgora-z', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 156, rng: 184, hit: 204, evd: 202, def: 142, man: 170, sp: 136, refNote: 'SRW Z (PS2, 2008)' }, skills: ['Prevail (底力)', 'Gunfight (ガンファイト)', 'Support Attack (援護攻撃)', 'Hit & Away'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Trust', sp: 20, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Protagonista Real Robot de SRW Z y portadora de la Esfera "La Virgen Doliente". Pese a perder a sus compañeros de Glory Stars, se levanta para salvar el mundo.' },
      { id: 'rand-z', name: 'Rand Travis', jp: 'ランド・トラビス', age: 27, rank: 'Protagonista Super (Beater Service)', faction: 'ZEUTH', mainUnitId: 'gunleon-z', status: 'Verified', terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 188, rng: 148, hit: 184, evd: 168, def: 176, man: 162, sp: 134, refNote: 'SRW Z (PS2, 2008)' }, skills: ['Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Counter (カウンター)', 'Support Defend (援護防御)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Mecánico errante de corazón noble y portador de la Esfera "El León Herido". Protege a Mail y a todo ZEUTH con el Gunleon.' },
      { id: 'asakim-z', name: 'Asakim Dowin', jp: 'アサキム・ドーウィン', age: 0, rank: 'Cazador de Esferas (Rival)', faction: 'Independiente', mainUnitId: 'shurouga-z', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 186, rng: 188, hit: 214, evd: 214, def: 172, man: 186, sp: 150, refNote: 'SRW Z (PS2, 2008)' }, skills: ['Genius (天才)', 'Prevail (底力 Nv.9)', 'Counter (カウンター)', 'SP Regenerate'], spirits: [{ name: 'Focus', sp: 0, lv: 1 }, { name: 'Alert', sp: 0, lv: 1 }, { name: 'Soul', sp: 0, lv: 1 }], bio: 'Enigmático inmortal al mando del Shurouga que persigue las 12 Esferas buscando poner fin a su propia maldición eterna.' },
      { id: 'apollo-z', name: 'Apollo', jp: 'アポロ', age: 16, rank: 'Elemental Solar (DEAVA)', faction: 'DEAVA / ZEUTH', mainUnitId: 'solar-aquarion-z', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'A' }, stats: { mel: 184, rng: 152, hit: 184, evd: 176, def: 166, man: 160, sp: 132, refNote: 'SRW Z (PS2, 2008)' }, skills: ['Element System (エレメント能力)', 'Prevail (底力 Nv.8)', 'In-Fight (インファイト)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Accel', sp: 10, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Reencarnación salvaje de Apollonius; su habilidad Element System comparte los mejores stats de los 3 pilotos de Aquarion en cabina.' },
      { id: 'renton-z', name: 'Renton Thurston', jp: 'レントン・サーストン', age: 14, rank: 'Piloto Nirvash (Gekkostate)', faction: 'Gekkostate / ZEUTH', mainUnitId: 'nirvash-z', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 164, rng: 168, hit: 198, evd: 212, def: 138, man: 168, sp: 134, refNote: 'SRW Z (PS2, 2008)' }, skills: ['Prevail (底力)', 'Counter (カウンター)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Love', sp: 60, lv: 35 }], bio: 'Joven rider de Gekkostate que junto a Eureka convierte al Nirvash en una leyenda de velocidad y esperanza en SRW Z.' },
      { id: 'gainer-z', name: 'Gainer Sanga', jp: 'ゲイナー・サンガ', age: 17, rank: 'Campeón Gamer / Piloto Overman', faction: 'Yapan Exodus / ZEUTH', mainUnitId: 'king-gainer-z', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 170, rng: 162, hit: 200, evd: 208, def: 140, man: 174, sp: 132, refNote: 'SRW Z (PS2, 2008)' }, skills: ['Over Skill (オーバースキル)', 'Prevail (底力)', 'Counter (カウンター)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Luck', sp: 30, lv: 12 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Campeón imbatido de videojuegos cuyo talento natural con el Overman King Gainer brilla desde el primer episodio.' },
      { id: 'touga-z', name: 'Touga Tenkuuji', jp: '天空侍斗牙', age: 17, rank: 'Líder Gran Knights (6 Pilotos)', faction: 'Earth Gult / ZEUTH', mainUnitId: 'sol-gravion-z', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 184, rng: 150, hit: 186, evd: 168, def: 172, man: 162, sp: 132, refNote: 'SRW Z (PS2, 2008)' }, skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Support Defend (援護防御)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Noble comandante de los Gran Knights al mando del Sol Gravion, respaldado por los 5 copilotos que multiplican su arsenal de Seishin.' },
      { id: 'shinn-z', name: 'Shinn Asuka', jp: 'シン・アスカ', age: 16, rank: 'As Élite FAITH / ZEUTH', faction: 'ZAFT / ZEUTH', mainUnitId: 'destiny-gundam-z', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 180, rng: 168, hit: 196, evd: 202, def: 150, man: 166, sp: 134, refNote: 'SRW Z (PS2, 2008)' }, skills: ['SEED', 'Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Sword Cut (切り払い)', 'Shield Defense (シールド防御)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'En la ruta secreta IF de SRW Z, Shinn confronta la manipulación de Durandal y se une con orgullo a ZEUTH junto a Kira y Athrun.' },
      { id: 'kira-z', name: 'Kira Yamato', jp: 'キラ・ヤマト', age: 18, rank: 'Piloto Strike Freedom', faction: 'Terminal / ZEUTH', mainUnitId: 'strike-freedom-z', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 166, rng: 186, hit: 208, evd: 210, def: 148, man: 176, sp: 138, refNote: 'SRW Z (PS2, 2008)' }, skills: ['SEED', 'Prevail (底力)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Piloto invicto del Strike Freedom Gundam; su precisión con los Super DRAGOON domina el Tri-Battle System.' },
      { id: 'loran-z', name: 'Loran Cehack', jp: 'ロラン・セアック', age: 17, rank: 'Piloto Turn A Gundam', faction: 'Militia / ZEUTH', mainUnitId: 'turn-a-z', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 164, rng: 170, hit: 196, evd: 198, def: 152, man: 164, sp: 132, refNote: 'SRW Z (PS2, 2008)' }, skills: ['Prevail (底力)', 'Support Attack (援護攻撃)', 'Support Defend (援護防御)', 'Shield Defense (シールド防御)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Trust', sp: 20, lv: 12 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Love', sp: 60, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Defensor de la paz entre la Tierra y la Luna al mando del Turn A Gundam.' },
      { id: 'garrod-z', name: 'Garrod Ran', jp: 'ガロード・ラン', age: 15, rank: 'As del Freeden (Gundam DX)', faction: 'Freeden / ZEUTH', mainUnitId: 'gundam-dx-z', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 166, rng: 176, hit: 194, evd: 196, def: 146, man: 166, sp: 130, refNote: 'SRW Z (PS2, 2008)' }, skills: ['Prevail (底力)', 'Support Attack (援護攻撃)', 'Shield Defense (シールド防御)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Luck', sp: 30, lv: 12 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Comparte cabina con Tiffa en el Gundam DX, combinando gran espíritu combativo con el fuego devastador del Twin Satellite Cannon.' },
      { id: 'roger-z', name: 'Roger Smith', jp: 'ロジャー・スミス', age: 25, rank: 'Negociador Paradigm City', faction: 'Paradigm City / ZEUTH', mainUnitId: 'big-o-z', status: 'Verified', terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'B' }, stats: { mel: 184, rng: 164, hit: 190, evd: 164, def: 186, man: 168, sp: 134, refNote: 'SRW Z (PS2, 2008)' }, skills: ['Negotiator (ネゴシエイター)', 'Prevail (底力 Nv.9)', 'Support Defend (援護防御)', 'Shield Defense (シールド防御)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 6 }, { name: 'Guts', sp: 20, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Con su habilidad Negotiator y la armadura colosal de The Big O, es el pilar defensivo más estiloso de ZEUTH.' },
      { id: 'toshiya-z', name: 'Toshiya Dan', jp: '壇闘志也', age: 18, rank: 'Piloto Principal Godsigma', faction: 'Base Trinidad / ZEUTH', mainUnitId: 'godsigma-z', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 182, rng: 150, hit: 182, evd: 164, def: 174, man: 156, sp: 130, refNote: 'SRW Z (PS2, 2008)' }, skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Defensor de la Energía Trinidad al mando del gigante espacial Godsigma junto a Jurii y Kira.' },
      { id: 'kei-z', name: 'Kei Katsuragi', jp: '桂木桂', age: 19, rank: 'Singularidad Dimensional (Orguss)', faction: 'Glomar / ZEUTH', mainUnitId: 'orguss-z', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' }, stats: { mel: 160, rng: 174, hit: 196, evd: 204, def: 138, man: 164, sp: 130, refNote: 'SRW Z (PS2, 2008)' }, skills: ['Prevail (底力)', 'Hit & Away', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 11 }, { name: 'Luck', sp: 30, lv: 17 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Piloto carismático atrapado en el centro del cataclismo espacio-temporal que dio origen al mundo unificado de SRW Z.' },
      { id: 'kamille-z', name: 'Kamille Bidan', jp: 'カミーユ・ビダン', age: 17, rank: 'As Newtype AEUG / ZEUTH', faction: 'AEUG / ZEUTH', mainUnitId: 'zeta-z', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 168, rng: 180, hit: 204, evd: 202, def: 146, man: 170, sp: 136, refNote: 'SRW Z (PS2, 2008)' }, skills: ['Newtype (ニュータイプ Nv.9)', 'Prevail (底力)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Con un destino más luminoso en SRW Z, Kamille actúa como guía moral de Shinn Asuka y columna vertebral de ZEUTH.' }
    ],

    arcs: [
      {
        id: 'z-act1', label: 'Acto I: El Quiebre Dimensional y ZEUTH (Eps. 01–30)',
        scenarios: [
          { id: 'z-01', num: 'Ep. 01', name: 'Dos Caminos: Setsuko Ohara / Rand Travis', boss: 'Asakim Dowin (Primer Encuentro)', bm: 'Domina el nuevo Tri-Battle System (Formaciones Center, Wide y Tri).' },
          { id: 'z-16', num: 'Ep. 16', name: 'Génesis de Aquarion y Gekkostate', boss: 'Ángeles Caídos / Federación', bm: 'Reúne a Solar Aquarion, Nirvash, King Gainer y Sol Gravion.' }
        ]
      },
      {
        id: 'z-act2', label: 'Acto II: Las 12 Esferas, Ruta IF y el Clímax de ZEUTH (Eps. 31–60)',
        scenarios: [
          { id: 'z-44', num: 'Ep. 44', name: 'La Redención de Shinn (Ruta IF SEED Destiny)', boss: 'Rey Za Burrel / Gilbert Durandal', bm: 'Cumple los puntos ZEUTH para salvar a Stella y unir a Shinn con Kira.' },
          { id: 'z-55', num: 'Ep. 55', name: 'El Juicio de las Esferas: Shurouga', boss: 'Asakim Dowin (Shurouga)', bm: 'Resuelve el duelo personal de Setsuko y Rand contra Asakim.' },
          { id: 'z-60', num: 'Ep. 60 (Final)', name: 'Más Allá del Caos: El Tiempo Negro', boss: 'Edel Bernal / The Chaos Cosmos', bm: 'Derrota a la entidad detrás del colapso dimensional y sella la victoria de ZEUTH.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Dos Protagonistas, Ruta IF y Expansión Special Disk (PS2)',
      intro: 'Super Robot Wars Z ofrece dos campañas profundamente distintas (Setsuko: drama militar; Rand: aventura heroica), además de la célebre Ruta IF que reescribe SEED Destiny.',
      carryOver: [
        'Conserva fondos, PP y Bazaar Points en New Game+ para completar ambas rutas (Setsuko y Rand).',
        'Contó con el disco complementario SRW Z Special Disk (PS2, 2009) con escenarios extra y modo batalla.'
      ],
      checklist: [
        { id: 'z-ng1', label: 'Completar la ruta de Setsuko Ohara con Balgora Glory.' },
        { id: 'z-ng2', label: 'Completar la ruta de Rand Travis con Gunleon Magna Mode.' },
        { id: 'z-ng3', label: 'Desbloquear la Ruta IF de ZEUTH (redención de Shinn Asuka).' }
      ]
    },

    achievements: [
      { id: 'z-ach1', title: 'La Virgen Doliente', desc: 'Despierta el Balgora Glory con Setsuko Ohara.', pts: 30, tier: 'Oro' },
      { id: 'z-ach2', title: 'El León Herido', desc: 'Activa el Magna Mode del Gunleon con Rand Travis.', pts: 30, tier: 'Oro' },
      { id: 'z-ach3', title: 'Destino Reescrito (Ruta IF)', desc: 'Desbloquea la ruta secreta IF de ZEUTH junto a Shinn y Kira.', pts: 40, tier: 'Oro' },
      { id: 'z-ach4', title: 'Leyenda de ZEUTH', desc: 'Completa Super Robot Wars Z y abre paso a la Saga Z.', pts: 50, tier: 'Platino' }
    ]
  };

  NS.SECRETS_DB.srwz = [
    { id: 'z-sec-if', name: 'Ruta Secreta IF (Redención de Shinn Asuka)', category: 'Escenario', route: 'Campaña ZEUTH', triggerStage: 'Eps. 20–44', obtainStage: 'Ep. 45', prereqs: 'Acumular puntos ZEUTH con Shinn, Kira, Athrun y Kamille.', conditions: 'Seguir las rutas de ZEUTH, hacer que Shinn enfrente y dialogue con Kamille/Kira y salvar a Stella.', tacticalTips: 'Despliega siempre a Shinn y Kamille juntos en los mapas de SEED Destiny.', missConsequence: 'Shinn sigue la trama original de SEED Destiny hasta más tarde.', unitId: 'destiny-gundam-z', status: 'Verified', source: 'SRW Z PS2' },
    { id: 'z-sec-gfalcon', name: 'G-Falcon + Mejora Gundam DX', category: 'Unidad', route: 'Ruta Tierra / Freeden', triggerStage: 'Arco Gundam X', obtainStage: 'Ep. 34+', prereqs: 'Mantener alto nivel de derribos con Garrod Ran.', conditions: 'Elegir la bifurcación de Gundam X y cumplir el evento de Pala Sys.', tacticalTips: 'Acoplar el G-Falcon multiplica la movilidad y el alcance de Gundam DX.', missConsequence: 'Gundam DX opera sin el módulo G-Falcon.', unitId: 'gundam-dx-z', status: 'Verified', source: 'SRW Z PS2' },
    { id: 'z-sec-seven', name: 'Nirvash spec2 Seven Swell (Despertar)', category: 'Unidad', route: 'Campaña Principal', triggerStage: 'Arco Eureka Seven', obtainStage: 'Ep. 40', prereqs: 'Progreso de historia Gekkostate.', conditions: 'Completar el clímax de Renton y Eureka frente a Anemone y Holland.', tacticalTips: 'Coloca a Nirvash en el frente del Tri-Battle para limpiar escuadrones con Seven Swell.', missConsequence: 'Mejora obligatoria de campaña.', unitId: 'nirvash-z', status: 'Verified', source: 'SRW Z PS2' }
  ];

  NS.LORE_DB.storyActs.srwz = [
    { act: 'ACTO I — EL QUIEBRE DIMENSIONAL', title: 'Nace el Mundo Unificado y la Fuerza ZEUTH', chapters: 'Eps. 01–30', summary: 'La detonación de la bomba espacio-temporal de Orguss fusiona múltiples universos en una sola Tierra fracturada. Setsuko Ohara y Rand Travis se cruzan con el cazador de Esferas Asakim Dowin mientras se forma la coalición ZEUTH.' },
    { act: 'ACTO II — LAS 12 ESFERAS Y EL DESTINO DE ZEUTH', title: 'Mugen Punch, Seven Swell y la Ruta IF', chapters: 'Eps. 31–60', summary: 'ZEUTH enfrenta simultáneamente a los Ángeles Caídos de Aquarion, los Zeravire de Gravion, la crisis de SEED Destiny (con la inolvidable Ruta IF) y el secreto detrás de las Esferas dimensionales, abriendo la trilogía de la Saga Z.' }
  ];
  NS.LORE_DB.keyCharacters.srwz = [
    { name: 'Setsuko Ohara', role: 'Protagonista', faction: 'ZEUTH', pilotId: 'setsuko-z', importance: 'Portadora de la Esfera de La Virgen Doliente (Balgora Glory).' },
    { name: 'Rand Travis', role: 'Protagonista', faction: 'ZEUTH', pilotId: 'rand-z', importance: 'Portador de la Esfera del León Herido (Gunleon).' },
    { name: 'Asakim Dowin', role: 'Antagonista', faction: 'Independiente', pilotId: 'asakim-z', importance: 'Enigmático piloto del Shurouga y cazador de las 12 Esferas.' },
    { name: 'Shinn Asuka', role: 'Aliado Clave', faction: 'ZEUTH', pilotId: 'shinn-z', importance: 'Protagonista de la aclamada Ruta IF junto a Kamille y Kira.' }
  ];
  NS.LORE_DB.factions.srwz = [
    { name: 'ZEUTH', type: 'Coalición Aliada', summary: 'Fuerza multidisciplinaria que reúne a Gekkostate, DEAVA, Freeden, AEUG, Paradigm City y los protagonistas originales.' },
    { name: 'Chimeras / Asakim / Chaos Cosmos', type: 'Antagonistas', summary: 'Facciones y entidades dimensionales que manipulan las 12 Esferas tras el Quiebre Dimensional.' }
  ];
  NS.LORE_DB.chronology.srwz = [
    { era: '25 Sep 2008', title: 'Lanzamiento de SRW Z en PlayStation 2', desc: 'Cierre maestro de la era PS2 y punto de partida de la Saga Z.' },
    { era: '05 Mar 2009', title: 'SRW Z Special Disk (PS2)', desc: 'Disco de expansión oficial con historias adicionales y enciclopedia.' }
  ];

  NS.GAMES_DB.srwz.units.forEach(function (u) {
    NS.UNIT_HISTORY['srwz:' + u.id] = {
      debut: 'Super Robot Wars Z (PS2, 2008)',
      development: 'Construido para el motor de animación cumbre de PlayStation 2 y las formaciones tácticas del Tri-Battle System.',
      campaignRole: u.lore,
      sagaLegacy: 'Fundamento de la trilogía Saga Z (Z, Z2 Hakai/Saisei y Z3 Jigoku/Tengoku).'
    };
  });
  NS.GAMES_DB.srwz.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['srwz:' + p.id] = {
      debut: 'Super Robot Wars Z (PS2, 2008)',
      background: 'Figura clave de la coalición ZEUTH tras el Quiebre Dimensional de Super Robot Wars Z.',
      campaignRole: p.bio,
      sagaLegacy: 'Consolidó a SRW Z como uno de los títulos más rejugables y queridos de toda la franquicia.'
    };
  });

  NS.COMBAT_DB.combinedAttacks.srwz = [
    { name: 'Double Mugen Punch / Elemental Assault', participants: 'Solar Aquarion + Squad ZEUTH', atk: 6500, range: '1-14', cost: '70 EN', req: 'Moral 135', effect: 'Golpe dimensional de alcance extremo canalizando la energía de los tres Elementales.', status: 'Verified' },
    { name: 'Combination Assault (SEED Destiny)', participants: 'Strike Freedom + Infinite Justice + Destiny', atk: 6400, range: '1-5', cost: '65 EN', req: 'Ruta IF · Moral 130', effect: 'Ofensiva definitiva de Kira, Athrun y Shinn luchando en el mismo bando.', status: 'Verified' }
  ];
  NS.EXPECTED_COVERAGE.srwz = { units: 15, pilots: 15, scenarios: 5, weapons: 44, parts: 20, secrets: 3, achievements: 4 };
})(window);
