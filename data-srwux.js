/* ==========================================================================
   SRW WoD — Base de Datos: Super Robot Wars UX (Nintendo 3DS, 2013)
   Obra maestra narrativa de 3DS con voces completas: Orphes, Fafner Mark Sein,
   Demonbane, Linebarrel, Mazinkaiser SKL, 00 Qan[T], Heroman y Fei-Yen HD.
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

  NS.GAMES_DB.srwux = {
    id: 'srwux',
    title: 'Super Robot Wars UX',
    shortCode: 'SRW UX',
    jpTitle: 'スーパーロボット大戦UX',
    platform: 'Nintendo 3DS',
    year: 2013,
    era: 'Era Nintendo 3DS · Crossover de Culto',
    accent: 'emerald',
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
    heroTagline: 'PRIMER SRW CON VOCES EN PORTÁTIL NINTENDO · FAFNER, DEMONBANE, SKL Y 00 QAN[T] — 2013',
    heroDesc: 'El estreno de Super Robot Wars en Nintendo 3DS y uno de los guiones más originales y aclamados de la franquicia. Incorporó por primera vez actuaciones de voz completas en portátil de Nintendo, el sistema Partner Unit y debuts inolvidables: Fafner in the Azure, Demonbane, Linebarrels of Iron, Mazinkaiser SKL, Heroman, Gundam 00 Qan[T], Wings of Rean y Fei-Yen HD (Hatsune Miku).',
    featuredUnitIds: ['orphes-ux', 'mark-sein-ux', 'demonbane-ux', 'oo-qant-ux'],

    units: [
      {
        id: 'orphes-ux', name: 'Orphes (Riot B)', jp: 'オルフェス', romaji: 'Orufesu', code: 'UX-01',
        type: 'Real/Super Original (Protagonista)', faction: 'Unknown Xtrikers / Agnes', pilotId: 'agnes-ux',
        height: '21.5m', weight: '58.0t', status: 'Verified',
        stats: { hp: 6200, en: 240, armor: 1580, mob: 156, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Mundial (SRW UX, 2013)', 'Partner: Lyras', 'Hell Stringer / Blaze'],
        weapons: [
          { name: 'Riot Buster', atk: 3500, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Hell Stringer', atk: 4900, range: '1-3', cost: '35 EN', will: '120', tags: ['M', 'P'] },
          { name: 'Final Blaze (con Lyras)', atk: 6500, range: '1-3', cost: '75 EN', will: '135', tags: ['M', 'P', 'C', 'B'] }
        ],
        lore: 'Máquina negra y escarlata pilotada por Agnes Berge (y su mentor Richard Kruger) dentro de la unidad secreta Unknown Xtrikers.',
        sources: ['ogs_perfect_file'], auditNote: 'Su evolución de Riot B a Orphes es uno de los ejes dramáticos de SRW UX.'
      },
      {
        id: 'mark-sein-ux', name: 'Fafner Mark Sein', jp: 'ファフナー・マークザイン', romaji: 'Maaku Zain', code: 'FAFNER-00',
        type: 'Fafner Salvator Model', faction: 'Alvis / Tatsumiya Island', pilotId: 'kazuki-ux',
        height: '40.0m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 7800, en: 265, armor: 1920, mob: 146, move: 8, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut en 3DS (Fafner Movie)', 'Asimilación (Cura HP/EN)', 'Luger Lance'],
        weapons: [
          { name: 'Luger Lance (Shot)', atk: 3800, range: '1-6', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Asimilación de Cristal', atk: 5100, range: '1-3', cost: '35 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Twin Luger Lance (Heaven & Earth)', atk: 6500, range: '1-4', cost: '70 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El modelo Salvator definitivo de Fafner in the Azure: Heaven and Earth. En SRW UX su capacidad de asimilación y el vínculo con Soushi protagonizan el corazón emocional del juego.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los mechas más fuertes y mejor escritos de todo SRW UX.'
      },
      {
        id: 'demonbane-ux', name: 'Deus Machina Demonbane', jp: 'デモンベイン', romaji: 'Demonbein', code: 'DEUS-01',
        type: 'Super Robot Mágico (Necronomicon)', faction: 'Agencia Hadou / UX', pilotId: 'kurou-ux',
        height: '55.5m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 9400, en: 290, armor: 2250, mob: 108, move: 6, wSpace: 0, size: 'LL' },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico en SRW (2013)', '2 Pilotos (Kurou & Al Azif)', 'Lemuria Impact'],
        weapons: [
          { name: 'Cthugha & Ithaqua', atk: 3700, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Shining Trapezohedron / Scimitar', atk: 5400, range: '1', cost: '45 EN', will: '125', tags: ['M', 'P', 'B'] },
          { name: 'Lemuria Impact', atk: 7100, range: '1', cost: '85 EN', will: '140', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Coloso arcano basado en los mitos de Lovecraft que debuta por primera y única vez en SRW UX. Pilotado por Kurou Daijuuji y el grimorio viviente Al Azif.',
        sources: ['ogs_perfect_file'], auditNote: 'Única aparición de Demonbane en toda la saga Super Robot Wars.'
      },
      {
        id: 'linebarrel-ux', name: 'Linebarrel (Overdrive)', jp: 'ラインバレル', romaji: 'Rainbareru', code: 'MACHINA-01',
        type: 'Machina Factor (Nanomáquinas)', faction: 'JUDA / UX', pilotId: 'kouichi-ux',
        height: '21.2m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 6100, en: 230, armor: 1620, mob: 152, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Mode-B / Overdrive', 'D-S.O.I.L. (HP Regen)', 'Executor'],
        weapons: [
          { name: 'Tachi (Katana)', atk: 3600, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Executor', atk: 5400, range: '1-6', cost: '50 EN', will: '125', tags: ['R', 'B'] },
          { name: 'Overdrive Assault', atk: 6300, range: '1', cost: '70 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'En SRW UX debuta la versión del manga de Linebarrels of Iron, con Kouichi Hayase madurando desde un joven arrogante hasta un verdadero aliado de la justicia.',
        sources: ['ogs_perfect_file'], auditNote: 'Comparte grandes interacciones con Mazinkaiser SKL y Fafner.'
      },
      {
        id: 'mazinkaiser-skl-ux', name: 'Mazinkaiser SKL', jp: 'マジンカイザーSKL', romaji: 'Majinkaizaa SKL', code: 'MZ-SKL',
        type: 'Super Robot Berserker (2 Pilotos)', faction: 'Death Caprice Squad', pilotId: 'kaidou-ux',
        height: '25.0m', weight: '50.0t', status: 'Verified',
        stats: { hp: 9600, en: 265, armor: 2450, mob: 112, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico en SRW (2013)', '2 Pilotos (Kaidou & Magami)', 'Ganzanto & Breast Trigger'],
        weapons: [
          { name: 'Breast Trigger (Pistolas)', atk: 3800, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Ganzanto (Espada Colosal)', atk: 5400, range: '1', cost: '40 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Inferno Blaster / Thor Hammer', atk: 6900, range: '1-3', cost: '80 EN', will: '140', tags: ['M', 'P', 'B'] }
        ],
        lore: 'La versión heavy-metal y salvaje de Mazinkaiser pilotada por el dúo imparable Ken Kaidou y Ryo Magami.',
        sources: ['ogs_perfect_file'], auditNote: 'Doble pool de SP en un Mazinkaiser con espada gigante y pistolas gemelas.'
      },
      {
        id: 'oo-qant-ux', name: '00 Qan[T]', jp: 'ダブルオークアンタ', romaji: 'Daburu Oo Kuanta', code: 'GNT-0000',
        type: 'Mobile Suit Cuántico (Innovator)', faction: 'Celestial Being / UX', pilotId: 'setsuna-ux',
        height: '18.3m', weight: '63.5t', status: 'Verified',
        stats: { hp: 6200, en: 280, armor: 1720, mob: 170, move: 9, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico 00 Movie (2013)', 'Quantum Teleport (Evasión)', 'GN Sword V / Quantum Burst'],
        weapons: [
          { name: 'GN Sword Bits', atk: 4200, range: '1-7', cost: '20 EN', will: '110', tags: ['R', 'P'] },
          { name: 'GN Buster Sword', atk: 5500, range: '1-3', cost: '45 EN', will: '125', tags: ['M', 'P', 'B'] },
          { name: 'Quantum Burst (Raiser)', atk: 6800, range: '1-6', cost: '80 EN', will: '140', tags: ['MAP', 'B'] }
        ],
        lore: 'Estreno absoluto de Gundam 00: Awakening of the Trailblazer en SRW, permitiendo a Setsuna dialogar con los ELS mediante Quantum Burst.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los Real Robots más rápidos y completos de 3DS.'
      },
      {
        id: 'feiyen-hd-ux', name: 'Fei-Yen HD (Hatsune Miku)', jp: 'フェイ・イェンHD', romaji: 'Fei Ien HD', code: 'VR-MIKU',
        type: 'Virtuaroid Vocaloid (Crossover)', faction: 'Virtual-On / UX', pilotId: 'feiyen-ux',
        height: '13.8m', weight: '15.2t', status: 'Verified',
        stats: { hp: 4600, en: 235, armor: 1220, mob: 168, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico Hatsune Miku en SRW (2013)', 'Hyper Mode', 'Canciones Buff + Curación'],
        weapons: [
          { name: 'Emotional Heart', atk: 3400, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Miracle Singing / V-Concert', atk: 5400, range: '1-6', cost: '50 EN', will: '125', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Uno de los crossovers más audaces y celebrados de Banpresto: Fei-Yen fusionada con Hatsune Miku entra en combate cantando y potenciando a toda la flota.',
        sources: ['ogs_perfect_file'], auditNote: 'Soporte musical sobresaliente y protagonista de escenas inolvidables.'
      },
      {
        id: 'heroman-ux', name: 'Heroman', jp: 'ヒーローマン', romaji: 'Hiirooman', code: 'HEROMAN',
        type: 'Super Robot Eléctrico (Stan Lee)', faction: 'Center City / UX', pilotId: 'joey-ux',
        height: '2.2m', weight: '0.3t', status: 'Verified',
        stats: { hp: 5800, en: 225, armor: 1620, mob: 158, move: 7, wSpace: 0, size: 'S' },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico en SRW (2013)', 'Tamaño S (Super Robot)', 'O-Blast'],
        weapons: [
          { name: 'Hero Punch', atk: 3600, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'O-Blast', atk: 5600, range: '1-5', cost: '50 EN', will: '125', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Creación conjunta de Stan Lee y Studio Bones que debuta en SRW UX como un ágil héroe de tamaño S con pegada de Super Robot.',
        sources: ['ogs_perfect_file'], auditNote: 'Única aparición de Heroman en Super Robot Wars.'
      },
      {
        id: 'nanajin-ux', name: 'Nanajin (Wings of Rean)', jp: 'ナナジン', romaji: 'Nanajin', code: 'AURA-07',
        type: 'Aura Battler (Byston Well)', faction: 'Wings of Rean / UX', pilotId: 'asap-ux',
        height: '9.5m', weight: '7.2t', status: 'Verified',
        stats: { hp: 4800, en: 215, armor: 1380, mob: 166, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico Wings of Rean (2013)', 'Aura Barrier', 'Hyper Aura Cut'],
        weapons: [
          { name: 'Aura Sword', atk: 3500, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Wings of Rean Assault', atk: 5900, range: '1-3', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Sucesor espiritual de Dunbine dirigido por Yoshiyuki Tomino que debuta en SRW UX junto al clásico Billbine de Shou Zama.',
        sources: ['ogs_perfect_file'], auditNote: 'Evasión y daño Aura descomunales.'
      },
      {
        id: 'billbine-ux', name: 'Billbine', jp: 'ビルバイン', romaji: 'Birubain', code: 'AB-BILL',
        type: 'Aura Battler Transformable', faction: 'Byston Well / UX', pilotId: 'shou-ux',
        height: '8.8m', weight: '7.4t', status: 'Verified',
        stats: { hp: 4900, en: 210, armor: 1420, mob: 168, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Aura Barrier', 'Bunshin', 'Hyper Aura Cut'],
        weapons: [
          { name: 'Aura Sword', atk: 3600, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Hyper Aura Cut', atk: 6000, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Shou Zama regresa triunfalmente en 3DS formando un dúo inolvidable con Asap Suzuki de Wings of Rean.',
        sources: ['ogs_perfect_file'], auditNote: 'Clásico rey de la evasión.'
      },
      {
        id: 'strike-freedom-ux', name: 'Strike Freedom Gundam', jp: 'ストライクフリーダムガンダム', romaji: 'Sutoraiku Furiidamu', code: 'ZGMF-X20A',
        type: 'Mobile Suit Super DRAGOON', faction: 'Terminal / UX', pilotId: 'kira-ux',
        height: '18.9m', weight: '80.1t', status: 'Verified',
        stats: { hp: 5600, en: 260, armor: 1540, mob: 158, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['VPS Armor', 'Super DRAGOON', 'Full Burst (MAP)'],
        weapons: [
          { name: 'Super DRAGOON', atk: 5000, range: '2-8', cost: '35 EN', will: '120', tags: ['R', 'P', 'B'] },
          { name: 'DRAGOON Full Burst', atk: 5900, range: '1-6', cost: '60 EN', will: '130', tags: ['MAP', 'B'] }
        ],
        lore: 'Kira Yamato se une a Celestial Being y al equipo UX en su cruzada por la comprensión mutua.',
        sources: ['ogs_perfect_file'], auditNote: 'Control de masas infalible en 3DS.'
      },
      {
        id: 'destiny-ux', name: 'Destiny Gundam', jp: 'デスティニーガンダム', romaji: 'Desutinii Gandamu', code: 'ZGMF-X42S',
        type: 'Mobile Suit Asalto', faction: 'ZAFT / UX', pilotId: 'shinn-ux',
        height: '18.1m', weight: '79.4t', status: 'Verified',
        stats: { hp: 5700, en: 250, armor: 1600, mob: 154, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Wings of Light (Bunshin)', 'VPS Armor', 'Palma Fiocina'],
        weapons: [
          { name: 'Arondight Beam Sword', atk: 4300, range: '1', cost: '20 EN', will: '110', tags: ['M', 'P'] },
          { name: 'Full Weapon Combination', atk: 6000, range: '1-4', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'En SRW UX, Shinn Asuka ejerce de hermano mayor protector para los jóvenes pilotos de Fafner y Heroman.',
        sources: ['ogs_perfect_file'], auditNote: 'Otro papel estelar y muy querido para Shinn.'
      },
      {
        id: 'vf25f-ux', name: 'VF-25F Messiah (Tornado)', jp: 'VF-25F トルネードメサイア', romaji: 'Mesaia', code: 'VF-25F-T',
        type: 'Variable Fighter (Movie)', faction: 'S.M.S. / UX', pilotId: 'alto-ux',
        height: '14.5m', weight: '8.45t', status: 'Verified',
        stats: { hp: 5000, en: 220, armor: 1380, mob: 166, move: 9, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Pinpoint Barrier', 'YF-29 Durandal Upgrade'],
        weapons: [
          { name: 'Heavy Quantum Beam', atk: 4200, range: '1-6', cost: '25 EN', will: '110', tags: ['R', 'P'] },
          { name: 'Wings of Goodbye Assault', atk: 5800, range: '1-5', cost: '55 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Adapta las películas de Macross Frontier (The False Songstress & The Wings of Goodbye) culminando con el YF-29 Durandal.',
        sources: ['ogs_perfect_file'], auditNote: 'Brilla en el tramo espacial junto a 00 Qan[T].'
      },
      {
        id: 'dancouga-ux', name: 'Dancouga (Final)', jp: 'ファイナルダンクーガ', romaji: 'Fainaru Dankuuga', code: 'DC-FINAL',
        type: 'Super Robot Bestial (5 Pilotos)', faction: 'Cyber Beast Force', pilotId: 'shinobu-ux',
        height: '38.0m', weight: '135.0t', status: 'Verified',
        stats: { hp: 8600, en: 245, armor: 2050, mob: 108, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['5 Pilotos en Cabina', 'Dankou Kougaken'],
        weapons: [
          { name: 'Dankouken', atk: 4900, range: '1', cost: '35 EN', will: '120', tags: ['M', 'P'] },
          { name: 'Final Dankou Kougaken', atk: 6600, range: '1', cost: '75 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Regresa junto a Ninja Robots (Tobikage) y los clásicos de los 80 en el elenco ecléctico de SRW UX.',
        sources: ['ogs_perfect_file'], auditNote: 'Potencia clásica con 5 reservas de Spirit Commands.'
      }
    ],

    pilots: [
      { id: 'agnes-ux', name: 'Agnes Berge', jp: 'アニエス・ベルジュ', age: 18, rank: 'Protagonista (Unknown Xtrikers)', faction: 'Unknown Xtrikers', mainUnitId: 'orphes-ux', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 176, rng: 174, hit: 198, evd: 202, def: 150, man: 168, sp: 136, refNote: 'SRW UX (3DS, 2013)' }, skills: ['Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Support Attack (援護攻撃)', 'Hit & Away'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Joven protagonista de SRW UX que hereda el Orphes y la voluntad de su mentor Richard Kruger.' },
      { id: 'kazuki-ux', name: 'Kazuki Makabe', jp: '真壁一騎', age: 16, rank: 'Piloto Fafner Mark Sein', faction: 'Alvis (Tatsumiya)', mainUnitId: 'mark-sein-ux', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 184, rng: 174, hit: 202, evd: 204, def: 162, man: 170, sp: 138, refNote: 'SRW UX (3DS, 2013)' }, skills: ['Synergetic Code (シナジェティック・コード)', 'Prevail (底力 Nv.9)', 'Counter (カウンター)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Guts', sp: 20, lv: 11 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Eje narrativo de la isla Tatsumiya; lucha para proteger su hogar y traer de vuelta a Soushi Minashiro.' },
      { id: 'kurou-ux', name: 'Kurou Daijuuji', jp: '大十字九郎', age: 20, rank: 'Magus / Piloto Demonbane', faction: 'Agencia Hadou', mainUnitId: 'demonbane-ux', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 186, rng: 168, hit: 192, evd: 180, def: 172, man: 168, sp: 140, refNote: 'SRW UX (3DS, 2013)' }, skills: ['Magius Style (マギウススタイル)', 'Prevail (底力 Nv.8)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Detective pobre convertido en piloto del dios mecánico Demonbane junto al grimorio Al Azif.' },
      { id: 'kouichi-ux', name: 'Kouichi Hayase', jp: '早瀬浩一', age: 15, rank: 'Factor de Linebarrel', faction: 'JUDA', mainUnitId: 'linebarrel-ux', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'S' }, stats: { mel: 184, rng: 160, hit: 194, evd: 198, def: 158, man: 166, sp: 134, refNote: 'SRW UX (3DS, 2013)' }, skills: ['Factor (ファクター)', 'Prevail (底力 Nv.8)', 'Sword Cut (切り払い)', 'Counter (カウンター)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Factor del Linebarrel que madura de forma ejemplar a lo largo de los eventos de SRW UX.' },
      { id: 'kaidou-ux', name: 'Ken Kaidou & Ryo Magami', jp: '海動剣 & 真上遼', age: 22, rank: 'Death Caprice Squad (SKL)', faction: 'Death Caprice', mainUnitId: 'mazinkaiser-skl-ux', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 194, rng: 178, hit: 192, evd: 176, def: 182, man: 168, sp: 140, refNote: 'SRW UX (3DS, 2013)' }, skills: ['Prevail (底力 Nv.9)', 'Counter (カウンター)', 'Sword Cut (切り払い)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: '¡Nosotros somos el Infierno! Dúo implacable al mando de Mazinkaiser SKL que combina espada colosal y tiroteo acrobático.' },
      { id: 'setsuna-ux', name: 'Setsuna F. Seiei (Trailblazer)', jp: '刹那・F・セイエイ', age: 23, rank: 'Innovator Puro (00 Qan[T])', faction: 'Celestial Being', mainUnitId: 'oo-qant-ux', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 190, rng: 182, hit: 212, evd: 216, def: 160, man: 180, sp: 142, refNote: 'SRW UX (3DS, 2013)' }, skills: ['Innovator (イノベイター)', 'Prevail (底力 Nv.8)', 'Sword Cut (切り払い)', 'Shield Defense (シールド防御)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 11 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Piloto del 00 Qan[T], puente entre la humanidad y los extraterrestres ELS.' },
      { id: 'feiyen-ux', name: 'Fei-Yen HD', jp: 'フェイ・イェンHD', age: 0, rank: 'Virtuaroid Vocaloid', faction: 'Virtual-On / UX', mainUnitId: 'feiyen-hd-ux', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 158, rng: 176, hit: 204, evd: 212, def: 138, man: 176, sp: 148, refNote: 'SRW UX (3DS, 2013)' }, skills: ['Hyper Mode (ハイパー化)', 'Support Attack (援護攻撃)', 'Support Defend (援護防御)'], spirits: [{ name: 'Trust', sp: 20, lv: 1 }, { name: 'Cheer', sp: 25, lv: 6 }, { name: 'Focus', sp: 15, lv: 11 }, { name: 'Bless', sp: 35, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Love', sp: 60, lv: 36 }], bio: 'Virtuaroid con el aspecto y la voz de Hatsune Miku que alegra y potencia a todo el escuadrón UX.' },
      { id: 'joey-ux', name: 'Joey Jones', jp: 'ジョーイ・ジョーンズ', age: 14, rank: 'Operador de Heroman', faction: 'Center City / UX', mainUnitId: 'heroman-ux', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 176, rng: 162, hit: 192, evd: 200, def: 154, man: 164, sp: 134, refNote: 'SRW UX (3DS, 2013)' }, skills: ['Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Support Defend (援護防御)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Accel', sp: 10, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Joven bondadoso de Center City que comanda a Heroman para defender la Tierra frente a los Skrugg.' },
      { id: 'asap-ux', name: 'Asap Suzuki', jp: 'エイサップ・鈴木', age: 17, rank: 'Guerrero Santo (Wings of Rean)', faction: 'Byston Well / UX', mainUnitId: 'nanajin-ux', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' }, stats: { mel: 180, rng: 154, hit: 196, evd: 210, def: 146, man: 168, sp: 134, refNote: 'SRW UX (3DS, 2013)' }, skills: ['Holy Warrior (聖戦士 Nv.9)', 'Sword Cut (切り払い)', 'Counter (カウンター)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Elegido del Aura Battler Nanajin, sucesor moderno de Shou Zama.' },
      { id: 'shou-ux', name: 'Shou Zama', jp: 'ショウ・ザマ', age: 18, rank: 'Guerrero Santo (Billbine)', faction: 'Byston Well / UX', mainUnitId: 'billbine-ux', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' }, stats: { mel: 184, rng: 150, hit: 198, evd: 214, def: 148, man: 170, sp: 134, refNote: 'SRW UX (3DS, 2013)' }, skills: ['Holy Warrior (聖戦士 Nv.9)', 'Sword Cut (切り払い)', 'Shield Defense (シールド防御)', 'Counter (カウンター)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Accel', sp: 10, lv: 10 }, { name: 'Spirit', sp: 25, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Veterano de Byston Well que guía a Asap Suzuki en la defensa de ambos mundos.' },
      { id: 'kira-ux', name: 'Kira Yamato', jp: 'キラ・ヤマト', age: 18, rank: 'Piloto Strike Freedom', faction: 'Terminal / UX', mainUnitId: 'strike-freedom-ux', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 166, rng: 186, hit: 208, evd: 210, def: 148, man: 176, sp: 138, refNote: 'SRW UX (3DS, 2013)' }, skills: ['SEED', 'Prevail (底力)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'As indiscutible del Strike Freedom en el equipo UX.' },
      { id: 'shinn-ux', name: 'Shinn Asuka', jp: 'シン・アスカ', age: 16, rank: 'As Destiny Gundam', faction: 'ZAFT / UX', mainUnitId: 'destiny-ux', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 182, rng: 168, hit: 196, evd: 204, def: 152, man: 166, sp: 134, refNote: 'SRW UX (3DS, 2013)' }, skills: ['SEED', 'Prevail (底力 Nv.8)', 'Sword Cut (切り払い)', 'Shield Defense (シールド防御)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Figura admirada y protectora dentro del elenco de SRW UX.' },
      { id: 'alto-ux', name: 'Alto Saotome', jp: '早乙女アルト', age: 17, rank: 'Piloto S.M.S. (Movie)', faction: 'S.M.S.', mainUnitId: 'vf25f-ux', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 166, rng: 180, hit: 204, evd: 210, def: 144, man: 170, sp: 134, refNote: 'SRW UX (3DS, 2013)' }, skills: ['Prevail (底力)', 'Shoot Down (撃ち落とし)', 'Hit & Away'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Comanda el Tornado Messiah y el YF-29 Durandal frente a los Vajra.' },
      { id: 'shinobu-ux', name: 'Shinobu Fujiwara', jp: '藤原忍', age: 18, rank: 'Líder Cyber Beast Force', faction: 'Cyber Beast Force', mainUnitId: 'dancouga-ux', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 186, rng: 150, hit: 184, evd: 166, def: 172, man: 160, sp: 132, refNote: 'SRW UX (3DS, 2013)' }, skills: ['Wild Instinct (野生化)', 'Prevail (底力 Nv.8)', 'Counter (カウンター)'], spirits: [{ name: 'Spirit', sp: 25, lv: 1 }, { name: 'Guts', sp: 20, lv: 7 }, { name: 'Strike', sp: 15, lv: 13 }, { name: 'Valor', sp: 35, lv: 21 }, { name: 'Courage', sp: 55, lv: 35 }], bio: 'Veterano clásico que lidera al Final Dancouga con 5 pilotos en cabina.' }
    ],

    arcs: [
      {
        id: 'ux-act1', label: 'Acto I: Unknown Xtrikers, Tatsumiya y Arkham City (Eps. 01–26)',
        scenarios: [
          { id: 'ux-01', num: 'Ep. 01', name: 'Unknown Xtrikers: Orphes y Heroman', boss: 'Skrugg / Festum', bm: 'Debut de Agnes, Richard, Heroman y Mazinkaiser SKL.' },
          { id: 'ux-16', num: 'Ep. 16', name: 'La Isla Tatsumiya y el Necronomicon', boss: 'Festum / Black Lodge', bm: 'Une a Fafner Mark Sein, Demonbane y Linebarrel.' }
        ]
      },
      {
        id: 'ux-act2', label: 'Acto II: Quantum Burst, Heaven and Earth y Kali Yuga (Eps. 27–52)',
        scenarios: [
          { id: 'ux-40', num: 'Ep. 40', name: 'Diálogo con los ELS: 00 Qan[T]', boss: 'ELS / Master Therion', bm: 'Despliega a Setsuna con el 00 Qan[T] y el poder musical de Fei-Yen HD.' },
          { id: 'ux-52', num: 'Ep. 52 (Final)', name: 'El Destino de la Vida: Kali Yuga', boss: 'Kali Yuga (Ciclo de la Existencia)', bm: 'Rompe el ciclo eterno de destrucción con toda la fuerza UX reunida.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Sistema Partner Unit, Skill Parts y Campaña DLC (Nintendo 3DS)',
      intro: 'SRW UX introdujo mejoras permanentes por Partner Unit y un sistema de Skill Parts heredables en New Game+ que permite personalizar libremente a cualquier piloto.',
      carryOver: [
        'Conserva dinero, kills, partes tácticas y registros de secretos al iniciar nuevas vueltas.',
        'Incluye múltiples secretos de supervivencia (Master Therion, Soushi, Shouko, etc.).'
      ],
      checklist: [
        { id: 'ux-ng1', label: 'Desbloquear el modo completo de Orphes + Lyras.' },
        { id: 'ux-ng2', label: 'Reclutar a los personajes secretos de Fafner y Demonbane.' },
        { id: 'ux-ng3', label: 'Derrotar a Kali Yuga en el Episodio 52.' }
      ]
    },

    achievements: [
      { id: 'ux-ach1', title: '¡Lemuria Impact!', desc: 'Ejecuta el golpe arcano definitivo de Demonbane.', pts: 30, tier: 'Oro' },
      { id: 'ux-ach2', title: 'Nosotros Somos el Infierno', desc: 'Desata el Ganzanto de Mazinkaiser SKL.', pts: 25, tier: 'Plata' },
      { id: 'ux-ach3', title: 'Diálogo Cuántico', desc: 'Activa el Quantum Burst de 00 Qan[T] junto a Fei-Yen HD.', pts: 30, tier: 'Oro' },
      { id: 'ux-ach4', title: 'Guardián de la Existencia', desc: 'Vence a Kali Yuga y completa Super Robot Wars UX.', pts: 50, tier: 'Platino' }
    ]
  };

  NS.SECRETS_DB.srwux = [
    { id: 'ux-sec-therion', name: 'Reclutar a Master Therion (Liber Legis)', category: 'Unidad', route: 'Arco Demonbane', triggerStage: 'Eps. 25–46', obtainStage: 'Ep. 47', prereqs: 'Usar a Kurou Daijuuji (Demonbane) contra Master Therion.', conditions: 'Cumplir todos los enfrentamientos y diálogos de Demonbane frente a Black Lodge.', tacticalTips: 'Mantén a Demonbane en el frente en los mapas de Arkham City.', missConsequence: 'Master Therion no se une en la batalla final.', unitId: 'demonbane-ux', status: 'Verified', source: 'SRW UX 3DS' },
    { id: 'ux-sec-fafner', name: 'Supervivencia de Pilotos de Fafner (Tatsumiya)', category: 'Piloto', route: 'Arco Fafner', triggerStage: 'Eps. 16–44', obtainStage: 'Campaña', prereqs: 'Alto nivel de kills con Kazuki Makabe.', conditions: 'Cumplir las condiciones de rescate en las defensas de la isla Tatsumiya.', tacticalTips: 'Usa la asimilación de Mark Sein para curar y tanquear.', missConsequence: 'Se pierden unidades aliadas de Alvis.', unitId: 'mark-sein-ux', status: 'Verified', source: 'SRW UX 3DS' },
    {"id":"ux-sec-durandal","name":"YF-29 Durandal (Alto Saotome)","category":"Unidad","route":"Arco Macross Frontier Movie","triggerStage":"Eps. 34–42","obtainStage":"Ep. 43","prereqs":"Alto Saotome con alto contador de derribos y completar eventos de Sheryl y Ranka.","conditions":"Cumplir los puntos secretos de la ruta Macross Frontier antes del asalto final contra los Vajra.","tacticalTips":"El YF-29 combina ataques ALL de alto alcance con la máxima evasión de 3DS.","missConsequence":"Alto permanece con el VF-25F Tornado Messiah.","unitId":"vf25f-ux","status":"Verified","source":"SRW UX 3DS"}
  ];

  NS.LORE_DB.storyActs.srwux = [
    { act: 'ACTO I — UNKNOWN XTRIKERS', title: 'Un Mundo de Mitos, Voces y Nuevos Héroes', chapters: 'Eps. 01–26', summary: 'Agnes Berge se une al escuadrón secreto UX mientras los Festum asedian Tatsumiya, Black Lodge desata horrores arcanos en Arkham City, los Skrugg invaden Center City y Mazinkaiser SKL siembra el caos heroico.' },
    { act: 'ACTO II — MÁS ALLÁ DEL CICLO DE KALI YUGA', title: 'El Valor de la Vida contra el Fin de Todo', chapters: 'Eps. 27–52', summary: 'Con 00 Qan[T], Fafner Mark Sein, Demonbane, Linebarrel y Fei-Yen HD cantando por la esperanza, UX confronta a la entidad Kali Yuga demostrando que toda vida merece un mañana.' }
  ];
  NS.LORE_DB.keyCharacters.srwux = [
    { name: 'Agnes Berge', role: 'Protagonista', faction: 'UX', pilotId: 'agnes-ux', importance: 'Protagonista original de SRW UX y piloto del Orphes.' },
    { name: 'Kazuki Makabe', role: 'Aliado Clave', faction: 'Alvis', pilotId: 'kazuki-ux', importance: 'Corazón dramático de la alianza Fafner en SRW UX.' },
    { name: 'Kurou Daijuuji', role: 'Aliado Clave', faction: 'Hadou', pilotId: 'kurou-ux', importance: 'Piloto de Demonbane en su única aparición en la saga.' }
  ];
  NS.LORE_DB.factions.srwux = [
    { name: 'Unknown Xtrikers (UX)', type: 'Coalición Aliada', summary: 'Alianza de Alvis, Celestial Being, JUDA, Agencia Hadou, S.M.S. y Death Caprice.' },
    { name: 'Festum / Black Lodge / Kali Yuga', type: 'Antagonistas', summary: 'Amenazas cósmicas y metafísicas que buscan absorber toda existencia en la nada.' }
  ];
  NS.LORE_DB.chronology.srwux = [
    { era: '14 Mar 2013', title: 'Lanzamiento en Nintendo 3DS', desc: 'Primer SRW con voces completas en una consola portátil de Nintendo.' }
  ];

  NS.GAMES_DB.srwux.units.forEach(function (u) {
    NS.UNIT_HISTORY['srwux:' + u.id] = {
      debut: 'Super Robot Wars UX (Nintendo 3DS, 2013)',
      development: 'Diseñado para el salto a Nintendo 3DS con actuaciones de voz completas y sistema Partner Unit.',
      campaignRole: u.lore,
      sagaLegacy: 'Celebrado por los fans como uno de los guiones crossover mejor integrados de la historia de SRW.'
    };
  });
  NS.GAMES_DB.srwux.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['srwux:' + p.id] = {
      debut: 'Super Robot Wars UX (Nintendo 3DS, 2013)',
      background: 'Protagonista o aliado clave en la emotiva campaña de Super Robot Wars UX.',
      campaignRole: p.bio,
      sagaLegacy: 'Parte del histórico debut con voces de Super Robot Wars en Nintendo 3DS.'
    };
  });

  NS.COMBAT_DB.combinedAttacks.srwux = [
    { name: 'Final Blaze (Orphes + Lyras)', participants: 'Orphes + Lyras', atk: 6500, range: '1-3', cost: '75 EN', req: 'Adyacentes · Moral 135', effect: 'Asalto combinado definitivo de Agnes y Saya.', status: 'Verified' },
    { name: 'Aura Twin Slash', participants: 'Nanajin + Billbine', atk: 6200, range: '1', cost: '60 EN', req: 'Adyacentes · Moral 130', effect: 'Doble corte Aura de Asap Suzuki y Shou Zama.', status: 'Verified' }
  ];
  NS.EXPECTED_COVERAGE.srwux = { units: 14, pilots: 14, scenarios: 4, weapons: 36, parts: 20, secrets: 2, achievements: 4 };
})(window);
