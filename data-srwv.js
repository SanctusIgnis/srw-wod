/* ==========================================================================
   SRW WoD — Base de Datos: Super Robot Wars V (PS4/Vita/Switch/PC, 2017)
   25° Aniversario y primer SRW principal en inglés: VangRay, Yamato 2199,
   Cross Ange, Mazinger ZERO, Laevatein, Might Gaine, Unicorn y Xi Gundam.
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

  NS.GAMES_DB.srwv = {
    id: 'srwv',
    title: 'Super Robot Wars V',
    shortCode: 'SRW V',
    jpTitle: 'スーパーロボット大戦V',
    platform: 'PS4 / Switch / PC',
    year: 2017,
    era: 'Era Moderna HD · Trilogía VXT',
    accent: 'sky',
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
    heroTagline: '25° ANIVERSARIO · YAMATO 2199, MAZINGER ZERO, CROSS ANGE Y UNICORN GUNDAM — 2017',
    heroDesc: 'El inicio de la era moderna HD y primer título principal con traducción oficial al inglés. Con el sistema ExC (Extra Actions), debutan el legendario Acorazado Espacial Yamato 2199, Cross Ange, Brave Express Might Gaine, Mazinger ZERO, ARX-8 Laevatein y Hathaway\'s Flash junto a los protagonistas Soji Murakumo y Chitose Kisaragi (VangRay).',
    featuredUnitIds: ['vangray-v', 'yamato-v', 'mazinger-zero-v', 'villkiss-v'],

    units: [
      {
        id: 'vangray-v', name: 'VangRay / GranVang', jp: 'ヴァングレイ / グランヴァング', romaji: 'Vangurei', code: 'VANG-01',
        type: 'Super/Real Original (Protagonista)', faction: 'Flota Yamato / Soji', pilotId: 'soji-v',
        height: '24.2m', weight: '68.5t', status: 'Verified',
        stats: { hp: 7800, en: 250, armor: 1950, mob: 142, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut Mundial (SRW V, 2017)', 'Evolución GranVang / VangNex', 'Positron Cannon'],
        weapons: [
          { name: 'High-Energy Beam Rifle', atk: 3600, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Positron Rifle / Ignition', atk: 5100, range: '2-8', cost: '40 EN', will: '120', tags: ['R', 'B'] },
          { name: 'Zero-Distance Positron Impact', atk: 6800, range: '1-4', cost: '75 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Prototipo experimental diseñado contra los invasores Garmillas que evoluciona a GranVang (poder bruto) o VangNex (alta velocidad) durante el viaje a Iscandar.',
        sources: ['ogs_perfect_file'], auditNote: 'Estrella original de SRW V con Nine como IA coprotagonista.'
      },
      {
        id: 'vangnex-v', name: 'VangNex', jp: 'ヴァングネクス', romaji: 'Vangunekusu', code: 'VANG-02',
        type: 'Real Robot Alta Velocidad (Protagonista)', faction: 'Flota Yamato / Chitose', pilotId: 'chitose-v',
        height: '21.8m', weight: '54.0t', status: 'Verified',
        stats: { hp: 6100, en: 235, armor: 1580, mob: 162, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Evolución Velocidad VangRay', 'V-System Barrier', 'ExC Synergy'],
        weapons: [
          { name: 'Twin Beam Sabers', atk: 3700, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Full-Speed Positron Charge', atk: 6500, range: '1-5', cost: '70 EN', will: '135', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Versión aerodinámica de máxima movilidad del VangRay asociada a Chitose Kisaragi y su brillante manejo del combate a alta velocidad.',
        sources: ['ogs_perfect_file'], auditNote: 'Complemento directo de GranVang en SRW V.'
      },
      {
        id: 'yamato-v', name: 'Space Battleship Yamato', jp: '宇宙戦艦ヤマト', romaji: 'Uchuu Senkan Yamato', code: 'BBY-01',
        type: 'Acorazado Espacial Legendario', faction: 'Fuerza Espacial / Yamato', pilotId: 'okita-v',
        height: '333.0m', weight: '62000t', status: 'Verified',
        stats: { hp: 22500, en: 380, armor: 2750, mob: 76, move: 6, wSpace: 0, size: '2L' },
        terrain: { air: 'S', gnd: '-', wtr: 'S', spc: 'S' },
        specials: ['Debut Histórico en SRW (2017)', 'Wave Motion Shield', 'Wave Motion Gun (MAP)'],
        weapons: [
          { name: '48cm Shock Cannons', atk: 4400, range: '2-8', cost: '25 EN', will: '-', tags: ['R'] },
          { name: 'Wave Motion Gun (Hadouhou)', atk: 7400, range: '2-10', cost: '100 EN', will: '140', tags: ['MAP', 'B'] }
        ],
        lore: 'El legendario Acorazado Espacial Yamato (2199) es el eje narrativo absoluto de SRW V, cruzando dimensiones en su viaje hacia Iscandar para salvar la Tierra.',
        sources: ['ogs_perfect_file'], auditNote: 'La nave nodriza más poderosa jamás jugable en Super Robot Wars.'
      },
      {
        id: 'villkiss-v', name: 'Villkiss', jp: 'ヴィルキス', romaji: 'Virukisu', code: 'RAGNA-01',
        type: 'Ragna-mail Transformable', faction: 'Arzenal / Flota Yamato', pilotId: 'ange-v',
        height: '12.4m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 5400, en: 245, armor: 1480, mob: 168, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico Cross Ange (2017)', 'Resurrección (Revive 1 vez)', 'Convergent Space-Time Cannon'],
        weapons: [
          { name: 'Freeze Bullet / Slash', atk: 3600, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Dischord Phaser', atk: 6500, range: '1-5', cost: '70 EN', will: '135', tags: ['R', 'P', 'B'] }
        ],
        lore: 'El Ragna-mail blanco y dorado de Ange debuta en SRW V como una de las unidades más letales gracias a su tamaño S, evasión y resurrección automática.',
        sources: ['ogs_perfect_file'], auditNote: 'Con Bonus Ace de Ange (+fondos) es una máquina imparable.'
      },
      {
        id: 'mazinger-zero-v', name: 'Mazinger ZERO', jp: 'マジンガーZERO', romaji: 'Majingaa Zero', code: 'MZ-ZERO',
        type: 'Dios Demonio Original', faction: 'Instituto Fotónico / Yamato', pilotId: 'koji-v',
        height: '25.0m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 11800, en: 320, armor: 2750, mob: 115, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Mundial Jugable (2017)', '7 Cajas Negras (HP/EN Regen + Barrera)', 'Final Breast Nova'],
        weapons: [
          { name: 'Iron Cutter', atk: 4600, range: '1-4', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Koshiryoku Beam', atk: 5800, range: '1-6', cost: '40 EN', will: '120', tags: ['R', 'B'] },
          { name: 'Final Breast Nova', atk: 7800, range: '1-5', cost: '95 EN', will: '140', tags: ['R', 'P', 'B'] }
        ],
        lore: 'El origen de todos los Super Robots despertado desde el manga Shin Mazinger ZERO. Su debut jugable en SRW V rompió todos los récords de poder.',
        sources: ['ogs_perfect_file'], auditNote: 'Indiscutiblemente una de las 3 unidades más fuertes de toda la era HD.'
      },
      {
        id: 'laevatein-v', name: 'ARX-8 Laevatein', jp: 'レーバテイン', romaji: 'Reebatein', code: 'ARX-8',
        type: 'Arm Slave Lambda Driver', faction: 'Mithril / Flota Yamato', pilotId: 'sousuke-v',
        height: '8.7m', weight: '10.3t', status: 'Verified',
        stats: { hp: 5600, en: 230, armor: 1580, mob: 164, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut en Consola HD (2017)', 'Fairy Feather (Cancela Lambda)', 'Demolition Gun'],
        weapons: [
          { name: 'Boxer 2 Scattershot', atk: 3700, range: '1-4', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Demolition Gun (Gun Howitzer)', atk: 6400, range: '2-8', cost: '65 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'La forma definitiva del Arm Slave de Sousuke Sagara junto a la IA Al, concluyendo por primera vez las novelas originales de Full Metal Panic!.',
        sources: ['ogs_perfect_file'], auditNote: 'Incluye el modo Booster XL-3 y el devastador Demolition Gun.'
      },
      {
        id: 'might-gaine-v', name: 'Great Might Gaine', jp: 'グレートマイトガイン', romaji: 'Gureeto Maito Gain', code: 'BRAVE-MG',
        type: 'Super Robot Brave Express', faction: 'Senpuuji Konzern / Yamato', pilotId: 'maito-v',
        height: '30.5m', weight: '240.0t', status: 'Verified',
        stats: { hp: 8600, en: 245, armor: 2100, mob: 112, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico en SRW (2017)', 'Presidente (+TacP por mapa)', 'Double Dourinken'],
        weapons: [
          { name: 'Dourinken', atk: 4300, range: '1', cost: '20 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Perfect Cannon (Mode)', atk: 6500, range: '1-6', cost: '70 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'El tren bala de la justicia debuta en SRW V aportando un enorme carisma heroico y bonos económicos de TacP en cada escenario.',
        sources: ['ogs_perfect_file'], auditNote: 'Su pasiva Presidente genera TacP extra cada vez que completas un mapa.'
      },
      {
        id: 'unicorn-v', name: 'Unicorn Gundam (Destroy Mode)', jp: 'ユニコーンガンダム', romaji: 'Yunikoon Gandamu', code: 'RX-0',
        type: 'Mobile Suit Psycho-Frame', faction: 'Nahel Argama / Yamato', pilotId: 'banagher-v',
        height: '21.7m', weight: '42.7t', status: 'Verified',
        stats: { hp: 6200, en: 255, armor: 1680, mob: 160, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['NT-D System (Moral 130)', 'Full Armor / Awakened Mode', 'Beam Magnum'],
        weapons: [
          { name: 'Beam Magnum', atk: 4400, range: '1-6', cost: '8 Bal', will: '-', tags: ['R', 'P', 'B'] },
          { name: 'Shield Funnel / Awakened Rush', atk: 6300, range: '1-6', cost: '65 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'La Bestia de la Posibilidad brilla en HD con Banagher Links, desbloqueando el Full Armor Unicorn y el modo Despertado verde.',
        sources: ['ogs_perfect_file'], auditNote: 'NT-D otorga un salto masivo en estadísticas y alcance.'
      },
      {
        id: 'xi-gundam-v', name: 'RX-105 Xi Gundam', jp: 'クスィーガンダム', romaji: 'Kusuii Gandamu', code: 'RX-105',
        type: 'Mobile Suit Minovsky Flight', faction: 'Mafty / Flota Yamato', pilotId: 'hathaway-v',
        height: '26.0m', weight: '80.0t', status: 'Verified',
        stats: { hp: 6400, en: 240, armor: 1750, mob: 152, move: 8, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Minovsky Flight', 'Funnel Missiles', 'Tamaño L (Real Robot)'],
        weapons: [
          { name: 'Beam Rifle', atk: 3600, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Funnel Missiles (Full Salvo)', atk: 5900, range: '2-8', cost: '55 EN', will: '125', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Aparición estelar de Hathaway\'s Flash en SRW V, permitiendo a Hathaway Noa luchar junto a Amuro, Kamille y Judau.',
        sources: ['ogs_perfect_file'], auditNote: 'Sus Funnel Missiles en tamaño L hacen un daño formidable.'
      },
      {
        id: 'eva-01-v', name: 'Evangelion Unit-01 (Rebuild)', jp: 'エヴァンゲリオン初号機', romaji: 'Eva Shogouki', code: 'EVA-01',
        type: 'Humanoide Biomecánico', faction: 'NERV / Yamato', pilotId: 'shinji-v',
        height: '80.0m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 7400, en: 260, armor: 1850, mob: 138, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['AT Field', 'Pseudo-Evolved Mode (Despertar)', 'Lanza de Cassius'],
        weapons: [
          { name: 'Progressive Knife', atk: 3600, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Pseudo-Evolution Awakening', atk: 6500, range: '1-5', cost: '75 EN', will: '135', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Versión cinematográfica Rebuild of Evangelion (1.0/2.0/3.0) con animaciones de alta definición.',
        sources: ['ogs_perfect_file'], auditNote: 'El modo Pseudo-Evolved arrasa barreras.'
      },
      {
        id: 'oo-qant-v', name: '00 Qan[T]', jp: 'ダブルオークアンタ', romaji: 'Daburu Oo Kuanta', code: 'GNT-0000',
        type: 'Mobile Suit Cuántico', faction: 'Celestial Being / Yamato', pilotId: 'setsuna-v',
        height: '18.3m', weight: '63.5t', status: 'Verified',
        stats: { hp: 6400, en: 280, armor: 1740, mob: 170, move: 9, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Quantum Teleport', 'Trans-Am', 'Quantum Burst'],
        weapons: [
          { name: 'GN Sword Bits', atk: 4300, range: '1-7', cost: '20 EN', will: '110', tags: ['R', 'P'] },
          { name: 'Quantum Burst', atk: 6800, range: '1-6', cost: '80 EN', will: '140', tags: ['MAP', 'B'] }
        ],
        lore: 'Setsuna F. Seiei regresa en HD listo para tender puentes entre dimensiones a bordo del 00 Qan[T].',
        sources: ['ogs_perfect_file'], auditNote: 'Movilidad 9 y evasión cuántica.'
      },
      {
        id: 'black-sarena-v', name: 'Black Sarena', jp: 'ブラックサレナ', romaji: 'Burakku Sarena', code: 'BS-01',
        type: 'Aestivalis Blindado', faction: 'Nadesico / Yamato', pilotId: 'akito-v',
        height: '7.5m', weight: '14.2t', status: 'Verified',
        stats: { hp: 5600, en: 215, armor: 1680, mob: 160, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Distortion Field', 'Tamaño S', 'Distortion Attack'],
        weapons: [
          { name: 'Hand Cannon', atk: 3400, range: '1-4', cost: '10 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Distortion Attack', atk: 5800, range: '1', cost: '45 EN', will: '125', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Akito Tenkawa estrena animaciones HD soberbias en SRW V mientras busca rescatar a Yurika junto a Ruri.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los mejores contraatacantes tamaño S de SRW V.'
      },
      {
        id: 'strike-freedom-v', name: 'Strike Freedom Gundam', jp: 'ストライクフリーダムガンダム', romaji: 'Sutoraiku Furiidamu', code: 'ZGMF-X20A',
        type: 'Mobile Suit Super DRAGOON', faction: 'Terminal / Yamato', pilotId: 'kira-v',
        height: '18.9m', weight: '80.1t', status: 'Verified',
        stats: { hp: 5800, en: 265, armor: 1580, mob: 160, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['VPS Armor', 'Super DRAGOON', 'DRAGOON Full Burst (MAP)'],
        weapons: [
          { name: 'Super DRAGOON', atk: 5100, range: '2-8', cost: '35 EN', will: '120', tags: ['R', 'P', 'B'] },
          { name: 'DRAGOON Full Burst', atk: 6000, range: '1-6', cost: '60 EN', will: '130', tags: ['MAP', 'B'] }
        ],
        lore: 'Con animaciones completamente redibujadas en 1080p, Kira Yamato domina las batallas espaciales de SRW V.',
        sources: ['ogs_perfect_file'], auditNote: 'Rey del ataque MAP selectivo junto al Yamato.'
      },
      {
        id: 'zz-v', name: 'ZZ Gundam (Enhanced)', jp: '強化型ZZガンダム', romaji: 'Daburu Zeeta', code: 'MSZ-010S',
        type: 'Mobile Suit Pesado Newtype', faction: 'Londo Bell / Yamato', pilotId: 'judau-v',
        height: '22.1m', weight: '68.4t', status: 'Verified',
        stats: { hp: 6200, en: 235, armor: 1720, mob: 146, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Full Armor ZZ Upgrade', 'High Mega Cannon (MAP)'],
        weapons: [
          { name: 'Double Beam Rifle', atk: 3600, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'High Mega Cannon (MAP)', atk: 5800, range: '1-7', cost: '70 EN', will: '130', tags: ['MAP', 'B'] }
        ],
        lore: 'Judau Ashta lidera el farmeo de dinero en SRW V combinando Luck/Fortune con el High Mega Cannon del Full Armor ZZ.',
        sources: ['ogs_perfect_file'], auditNote: 'Esencial para farmear fondos al 100%.'
      }
    ],

    pilots: [
      { id: 'soji-v', name: 'Soji Murakumo', jp: '叢雲総司', age: 21, rank: 'Protagonista (Fuerza Defensa)', faction: 'Flota Yamato', mainUnitId: 'vangray-v', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 184, rng: 182, hit: 204, evd: 202, def: 160, man: 172, sp: 138, refNote: 'SRW V (HD, 2017)' }, skills: ['Prevail (底力 Nv.8)', 'Support Attack (援護攻撃)', 'Hit & Away', 'Attacker'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Protagonista masculino de SRW V que pilota el VangRay / GranVang junto a la entrañable IA Nine.' },
      { id: 'chitose-v', name: 'Chitose Kisaragi', jp: '如月千歳', age: 19, rank: 'Protagonista (Fuerza Defensa)', faction: 'Flota Yamato', mainUnitId: 'vangnex-v', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 172, rng: 188, hit: 208, evd: 210, def: 148, man: 176, sp: 142, refNote: 'SRW V (HD, 2017)' }, skills: ['Prevail (底力)', 'Hit & Away', 'Support Attack (援護攻撃)', 'Dash'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Bless', sp: 35, lv: 19 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Love', sp: 60, lv: 38 }], bio: 'Protagonista femenina de SRW V; su vínculo con Nine humaniza toda la campaña dimensional.' },
      { id: 'okita-v', name: 'Capitán Juzo Okita', jp: '沖田十三', age: 57, rank: 'Capitán del Yamato', faction: 'Flota Yamato', mainUnitId: 'yamato-v', status: 'Verified', terrain: { air: 'S', gnd: '-', wtr: 'S', spc: 'S' }, stats: { mel: 140, rng: 194, hit: 214, evd: 148, def: 192, man: 200, sp: 155, refNote: 'SRW V (HD, 2017)' }, skills: ['Commander (指揮官 Nv.4)', 'Prevail (底力 Nv.9)', 'Hit & Away', 'Guard'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 6 }, { name: 'Spirit', sp: 25, lv: 13 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Drive', sp: 45, lv: 33 }, { name: 'Soul', sp: 55, lv: 40 }], bio: 'Legendario comandante del Yamato cuyo liderazgo une a todas las series de SRW V rumbo a Iscandar.' },
      { id: 'ange-v', name: 'Ange (Angelise Ikaruga)', jp: 'アンジュ', age: 16, rank: 'Piloto Villkiss (Arzenal)', faction: 'Arzenal / Yamato', mainUnitId: 'villkiss-v', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 184, rng: 182, hit: 206, evd: 216, def: 152, man: 174, sp: 140, refNote: 'SRW V (HD, 2017)' }, skills: ['Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Attacker', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Luck', sp: 30, lv: 12 }, { name: 'Strike', sp: 15, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Ex-princesa convertida en guerrera implacable; su Bonus Ace otorga +20% fondos y ataque.' },
      { id: 'koji-v', name: 'Koji Kabuto (ZERO)', jp: '兜甲児', age: 18, rank: 'Piloto Mazinger ZERO', faction: 'Instituto Fotónico', mainUnitId: 'mazinger-zero-v', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 192, rng: 164, hit: 190, evd: 168, def: 188, man: 166, sp: 138, refNote: 'SRW V (HD, 2017)' }, skills: ['Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Guard', 'Attacker'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Domina el poder divino y demoníaco de Mazinger ZERO para proteger la libertad del multiverso.' },
      { id: 'sousuke-v', name: 'Sousuke Sagara', jp: '相良宗介', age: 17, rank: 'Sargento Mithril (Laevatein)', faction: 'Mithril', mainUnitId: 'laevatein-v', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 182, rng: 184, hit: 208, evd: 210, def: 154, man: 172, sp: 136, refNote: 'SRW V (HD, 2017)' }, skills: ['Lambda Driver (ラムダ・ドライバ)', 'Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Hit & Away'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Guts', sp: 20, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Lleva al ARX-8 Laevatein hasta el límite para rescatar a Kaname Chidori.' },
      { id: 'maito-v', name: 'Maito Senpuuji', jp: '旋風寺舞人', age: 15, rank: 'Presidente Senpuuji Konzern', faction: 'Brave Express', mainUnitId: 'might-gaine-v', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 186, rng: 162, hit: 192, evd: 180, def: 168, man: 170, sp: 140, refNote: 'SRW V (HD, 2017)' }, skills: ['President (社長 — +TacP)', 'Prevail (底力 Nv.8)', 'Sword Cut (切り払い)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Luck', sp: 30, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Joven presidente millonario y héroe ferroviario cuya pasiva financia mejoras TacP para todo el ejército.' },
      { id: 'banagher-v', name: 'Banagher Links', jp: 'バナージ・リンクス', age: 16, rank: 'Piloto Unicorn Gundam', faction: 'Nahel Argama', mainUnitId: 'unicorn-v', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 174, rng: 184, hit: 206, evd: 206, def: 154, man: 172, sp: 138, refNote: 'SRW V (HD, 2017)' }, skills: ['Newtype (ニュータイプ Nv.9)', 'Prevail (底力)', 'Shield Defense (シールド防御)', 'Support Defend (援護防御)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Portador de la Caja de Laplace que despierta el brillo verde del Psycho-Frame.' },
      { id: 'hathaway-v', name: 'Hathaway Noa (Mafty)', jp: 'ハサウェイ・ノア', age: 25, rank: 'Líder Mafty (Xi Gundam)', faction: 'Mafty / Yamato', mainUnitId: 'xi-gundam-v', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 168, rng: 182, hit: 204, evd: 202, def: 150, man: 170, sp: 134, refNote: 'SRW V (HD, 2017)' }, skills: ['Newtype (ニュータイプ Nv.8)', 'Hit & Away', 'Shield Defense (シールド防御)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Hijo de Bright Noa que recibe una segunda oportunidad heroica pilotando el Xi Gundam junto a su padre y Amuro.' },
      { id: 'shinji-v', name: 'Shinji Ikari (Rebuild)', jp: '碇シンジ', age: 14, rank: 'Third Boy (EVA-01)', faction: 'NERV / Yamato', mainUnitId: 'eva-01-v', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' }, stats: { mel: 176, rng: 168, hit: 194, evd: 192, def: 162, man: 164, sp: 136, refNote: 'SRW V (HD, 2017)' }, skills: ['Sync Rate (シンクロ率)', 'Prevail (底力 Nv.8)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Guts', sp: 20, lv: 12 }, { name: 'Guard', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Con el respaldo de la tripulación del Yamato, Shinji encuentra valor para evitar el Tercer Impacto.' },
      { id: 'setsuna-v', name: 'Setsuna F. Seiei', jp: '刹那・F・セイエイ', age: 23, rank: 'Innovator Puro (00 Qan[T])', faction: 'Celestial Being', mainUnitId: 'oo-qant-v', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 192, rng: 184, hit: 214, evd: 216, def: 162, man: 180, sp: 142, refNote: 'SRW V (HD, 2017)' }, skills: ['Innovator (イノベイター)', 'Prevail (底力 Nv.8)', 'Sword Cut (切り払い)', 'Shield Defense (シールド防御)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 11 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Guía a los nuevos héroes en la comprensión mutua entre especies.' },
      { id: 'akito-v', name: 'Akito Tenkawa', jp: 'テンカワ・アキト', age: 21, rank: 'Piloto Black Sarena', faction: 'Nadesico / Yamato', mainUnitId: 'black-sarena-v', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 180, rng: 170, hit: 200, evd: 208, def: 156, man: 166, sp: 134, refNote: 'SRW V (HD, 2017)' }, skills: ['IFS', 'Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Attacker'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 36 }], bio: 'En SRW V finalmente logra rescatar a Yurika y recuperar su paz junto a la familia Nadesico.' },
      { id: 'kira-v', name: 'Kira Yamato', jp: 'キラ・ヤマト', age: 18, rank: 'Piloto Strike Freedom', faction: 'Terminal / Yamato', mainUnitId: 'strike-freedom-v', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 168, rng: 188, hit: 210, evd: 212, def: 150, man: 178, sp: 138, refNote: 'SRW V (HD, 2017)' }, skills: ['SEED', 'Prevail (底力)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'As espacial de la flota Yamato.' },
      { id: 'judau-v', name: 'Judau Ashta', jp: 'ジュドー・アーシタ', age: 14, rank: 'As Newtype (ZZ Gundam)', faction: 'Londo Bell', mainUnitId: 'zz-v', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 168, rng: 178, hit: 198, evd: 196, def: 152, man: 166, sp: 134, refNote: 'SRW V (HD, 2017)' }, skills: ['Newtype (ニュータイプ Nv.8)', 'Lucky (強運)', 'Shield Defense (シールド防御)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Luck', sp: 30, lv: 6 }, { name: 'Focus', sp: 15, lv: 12 }, { name: 'Strike', sp: 15, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Motor económico de SRW V con su High Mega Cannon MAP.' }
    ],

    arcs: [
      {
        id: 'v-voyage', label: 'Viaje a Iscandar: Tres Mundos y la Flota Yamato (52 Eps.)',
        scenarios: [
          { id: 'v-01', num: 'Ep. 01', name: 'Un Nuevo Viaje (VangRay y Yamato)', boss: 'Vanguardia Garmillas', bm: 'Aprende el nuevo sistema ExC (Extra Actions & Extra Orders).' },
          { id: 'v-26', num: 'Ep. 26', name: 'El Dios Demonio: Mazinger ZERO', boss: 'Emperador de la Oscuridad / ZERO', bm: 'Despierta y domina a Mazinger ZERO junto a Koji y Tetsuya.' },
          { id: 'v-52', num: 'Ep. 52 (Final)', name: 'El Viaje Continúa (Nebula / Guardians)', boss: 'Guardia de los Tres Mundos', bm: 'Completa la travesía a Iscandar y salva las tres líneas temporales.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Modo Ex-Hard, TacP Carry-Over y Rutas Secretas (HD)',
      intro: 'SRW V ofrece uno de los sistemas más cómodos y rejugables de la era moderna, conservando dinero, TacP y Skill Programs en New Game+.',
      carryOver: [
        'Conserva fondos, TacP, habilidades del Factory y registros de derribos.',
        'Incluye DLC gratuito en Switch y Steam con misiones extra y Huckebein / Grungust invitados.'
      ],
      checklist: [
        { id: 'v-ng1', label: 'Desbloquear y jugar con Mazinger ZERO.' },
        { id: 'v-ng2', label: 'Disparar el Wave Motion Gun del Yamato 2199.' },
        { id: 'v-ng3', label: 'Conseguir el Final Verdadero con los puntos de Nine.' }
      ]
    },

    achievements: [
      { id: 'v-ach1', title: '¡Disparen el Cañón de Ondas!', desc: 'Ejecuta el Wave Motion Gun del Acorazado Espacial Yamato.', pts: 30, tier: 'Oro' },
      { id: 'v-ach2', title: 'Las Siete Cajas Negras', desc: 'Desbloquea al todopoderoso Mazinger ZERO jugable.', pts: 35, tier: 'Oro' },
      { id: 'v-ach3', title: 'Ragna-mail Despertado', desc: 'Activa la resurrección del Villkiss con Ange.', pts: 25, tier: 'Plata' },
      { id: 'v-ach4', title: 'Viajero de Tres Mundos', desc: 'Completa la campaña de Super Robot Wars V.', pts: 50, tier: 'Platino' }
    ]
  };

  NS.SECRETS_DB.srwv = [
    { id: 'v-sec-zero', name: 'Mazinger ZERO Jugable Permanente', category: 'Unidad', route: 'Campaña Principal', triggerStage: 'Ep. 42+', obtainStage: 'Ep. 45', prereqs: 'Alto contador de kills de Koji Kabuto y Tetsuya.', conditions: 'Superar el enfrentamiento contra Mazinger ZERO y desbloquear la ruta secreta de las Cajas Negras.', tacticalTips: 'Despliega a Koji y Tetsuya en todos los mapas del tramo medio.', missConsequence: 'Solo puedes usarlo en la batalla final si no cumples los puntos previos.', unitId: 'mazinger-zero-v', status: 'Verified', source: 'SRW V HD' },
    { id: 'v-sec-nine', name: 'Final Verdadero (Puntos de Nine)', category: 'Escenario', route: 'Final', triggerStage: 'Toda la Campaña', obtainStage: 'Ep. 51–52', prereqs: 'Acumular 25+ puntos de desarrollo de Nine y 30+ Ace Pilots.', conditions: 'Alcanzar los hitos de conversación de Nine en el Factory y completar escenarios clave.', tacticalTips: 'Visita el Factory entre cada capítulo para activar escenas de Nine.', missConsequence: 'Obtienes el final estándar.', unitId: 'vangray-v', status: 'Verified', source: 'SRW V HD' },
    {"id":"v-sec-fullarmor-zz","name":"Full Armor ZZ Gundam + Sabre / Black Might Gaine","category":"Unidad","route":"Campaña Principal","triggerStage":"Eps. 30–40","obtainStage":"Ep. 41","prereqs":"Judau Ashta y Maito Senpuuji como Ace Pilots.","conditions":"Cumplir los puntos secretos de Universal Century y Brave Express en los mapas intermedios.","tacticalTips":"Full Armor ZZ + Luck de Judau multiplica tus ingresos de dinero.","missConsequence":"Pierdes la armadura pesada del ZZ y al rival reclutable Black Might Gaine.","unitId":"zz-v","status":"Verified","source":"SRW V HD"}
  ];

  NS.LORE_DB.storyActs.srwv = [
    { act: 'ACTO I — EL VIAJE DEL YAMATO', title: 'Tres Mundos Unidos por el Cosmo Reverse', chapters: 'Eps. 01–26', summary: 'El Acorazado Espacial Yamato parte hacia Iscandar acompañado por el VangRay, Mithril, Celestial Being, Might Gaine y Arzenal, cruzando portales dimensionales que conectan tres Tierras paralelas.' },
    { act: 'ACTO II — MAZINGER ZERO Y EL FUTURO', title: 'El Triunfo de la Voluntad sobre el Destino', chapters: 'Eps. 27–52', summary: 'Tras superar la amenaza absoluta de Mazinger ZERO, Garmillas y Embryo, la tripulación regresa con el Cosmo Reverse para restaurar el planeta azul.' }
  ];
  NS.LORE_DB.keyCharacters.srwv = [
    { name: 'Soji Murakumo', role: 'Protagonista', faction: 'Yamato', pilotId: 'soji-v', importance: 'Piloto del VangRay / GranVang.' },
    { name: 'Capitán Juzo Okita', role: 'Aliado Clave', faction: 'Yamato', pilotId: 'okita-v', importance: 'Comandante indiscutible del Acorazado Espacial Yamato.' },
    { name: 'Ange', role: 'Aliado Clave', faction: 'Arzenal', pilotId: 'ange-v', importance: 'Protagonista de Cross Ange en su exitoso debut en SRW.' }
  ];
  NS.LORE_DB.factions.srwv = [
    { name: 'Flota Yamato / Nahel Argama', type: 'Coalición Aliada', summary: 'Expedición interdimensional rumbo a Iscandar.' },
    { name: 'Imperio Garmillas / Embryo', type: 'Antagonistas', summary: 'Fuerzas imperiales y manipuladores dimensionales.' }
  ];
  NS.LORE_DB.chronology.srwv = [
    { era: '23 Feb 2017', title: 'Lanzamiento PS4 / PS Vita (Con Inglés Oficial)', desc: 'Primer SRW principal localizado oficialmente al inglés (Sudeste Asiático).' },
    { era: '03 Oct 2019', title: 'Lanzamiento en Nintendo Switch y Steam (PC)', desc: 'Incluye los 20 escenarios DLC integrados.' }
  ];

  NS.GAMES_DB.srwv.units.forEach(function (u) {
    NS.UNIT_HISTORY['srwv:' + u.id] = { debut: 'Super Robot Wars V (HD, 2017)', development: 'Animado en alta definición 1080p para el sistema ExC de la trilogía VXT.', campaignRole: u.lore, sagaLegacy: 'Pilar del renacimiento internacional de Super Robot Wars.' };
  });
  NS.GAMES_DB.srwv.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['srwv:' + p.id] = { debut: 'Super Robot Wars V (HD, 2017)', background: 'Integrante de la expedición del Yamato en Super Robot Wars V.', campaignRole: p.bio, sagaLegacy: 'Presentó la saga a miles de nuevos jugadores occidentales gracias a su edición en inglés.' };
  });

  NS.COMBAT_DB.combinedAttacks.srwv = [
    { name: 'Double Burning Fire (ZERO)', participants: 'Mazinger ZERO + Mazin Emperor G', atk: 7500, range: '1-5', cost: '85 EN', req: 'Adyacentes · Moral 140', effect: 'Descarga apoteósica de Koji Kabuto y Tetsuya Tsurugi.', status: 'Verified' }
  ];
  NS.EXPECTED_COVERAGE.srwv = { units: 14, pilots: 14, scenarios: 3, weapons: 36, parts: 20, secrets: 2, achievements: 4 };
})(window);
