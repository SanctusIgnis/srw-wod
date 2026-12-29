/* ==========================================================================
   SRW WoD — Base de Datos: Super Robot Wars X (PS4/Vita/Switch/PC, 2018)
   Fantasía Isekai en Al-Warth: Xelguard, Wataru (Ryujinmaru), Gundam G-Self,
   Nadia (New Nautilus), Buddy Complex, Mazin Emperor G y Cybuster invitado.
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

  NS.GAMES_DB.srwx = {
    id: 'srwx',
    title: 'Super Robot Wars X',
    shortCode: 'SRW X',
    jpTitle: 'スーパーロボット大戦X',
    platform: 'PS4 / Switch / PC',
    year: 2018,
    era: 'Era Moderna HD · Trilogía VXT',
    accent: 'violet',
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
    heroTagline: 'MUNDO MÁGICO AL-WARTH · XELGUARD, WATARU, G-SELF, NADIA Y CYBUSTER — 2018',
    heroDesc: 'La entrega más mágica y aventurera de la Trilogía VXT, ambientada en el mundo fantástico de Al-Warth. Debuta el Dogma mágico del Xelguard (Iori & Amari), Mashin Hero Wataru, Gundam Reconguista in G (G-Self), Buddy Complex, Nadia: The Secret of Blue Water (New Nautilus) y el regreso estelar de Masaki Andoh con el Cybuster como invitado especial.',
    featuredUnitIds: ['xelguard-x', 'ryujinmaru-x', 'g-self-x', 'mazin-emperor-g-x'],

    units: [
      {
        id: 'xelguard-x', name: 'Xelguard', jp: 'ゼルガード', romaji: 'Zerugaado', code: 'X-MAGIC',
        type: 'Super Robot Mágico (Protagonista)', faction: 'X-Cross / Iori & Amari', pilotId: 'iori-x',
        height: '22.4m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 7200, en: 265, armor: 1850, mob: 152, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut Mundial (SRW X, 2018)', 'Sistema Dogma (Hechizos Tácticos)', '2 Pilotos (con Hopes)'],
        weapons: [
          { name: 'Magic Bullet / Arcana', atk: 3600, range: '1-6', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Celestial Spell (Dogma)', atk: 5200, range: '1-5', cost: '40 EN', will: '120', tags: ['R', 'P', 'B'] },
          { name: 'Final Dogma: Xelguard', atk: 6800, range: '1-5', cost: '75 EN', will: '135', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Gólem mágico antiguo impulsado por el sistema Dogma, pilotado por Iori Iolite o Amari Aquamarine junto a la criatura parlante Hopes.',
        sources: ['ogs_perfect_file'], auditNote: 'El comando Dogma otorga buffs gratuitos de ataque, movimiento y defensa en cada turno.'
      },
      {
        id: 'ryujinmaru-x', name: 'Ryujinmaru (Ryuoumaru)', jp: '龍神丸 / 龍王丸', romaji: 'Ryuujinmaru', code: 'MASHIN-01',
        type: 'Mashin Sagrado (Protagonista Eje)', faction: 'Monte Soukai / X-Cross', pilotId: 'wataru-x',
        height: '3.9m', weight: '8.5t', status: 'Verified',
        stats: { hp: 6400, en: 250, armor: 1750, mob: 162, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico en SRW (2018)', 'Tamaño S (Super Robot)', 'Hissatsu Touryuuken / Houou Touryuuken'],
        weapons: [
          { name: 'Touryuuken', atk: 3700, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Houou Touryuuken (Ryuoumaru)', atk: 6500, range: '1-3', cost: '70 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Eje narrativo absoluto de SRW X: el clásico Mashin Hero Wataru vertebra todo el viaje a través de los reinos de Al-Warth.',
        sources: ['ogs_perfect_file'], auditNote: 'Animaciones fieles al clásico de 1988 con tamaño S invencible.'
      },
      {
        id: 'g-self-x', name: 'Gundam G-Self (Perfect Pack)', jp: 'G-セルフ (パーフェクトパック)', romaji: 'Jii Serufu', code: 'YG-111',
        type: 'Mobile Suit Fotónico (Regild Century)', faction: 'Megafauna / X-Cross', pilotId: 'bellri-x',
        height: '18.0m', weight: '31.1t', status: 'Verified',
        stats: { hp: 6100, en: 270, armor: 1720, mob: 164, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico G-Reco (2018)', 'Reflector / Assault / Perfect Pack', 'Photon Torpedo (MAP)'],
        weapons: [
          { name: 'Beam Rifle (Copy-Paste)', atk: 3600, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Photon Torpedo', atk: 6400, range: '1-7', cost: '75 EN', will: '135', tags: ['MAP', 'B'] }
        ],
        lore: 'Estreno mundial de Gundam Reconguista in G en SRW. Su Perfect Pack reúne todas las mochilas tácticas y el demoledor Photon Torpedo.',
        sources: ['ogs_perfect_file'], auditNote: 'Su Photon Torpedo MAP es una de las armas más limpias y potentes de SRW X.'
      },
      {
        id: 'luxon-x', name: 'Luxon Next', jp: 'ルクシオンネクスト', romaji: 'Rukushion', code: 'VAL-01',
        type: 'Valiancer (Coupling System)', faction: 'Cygnus / X-Cross', pilotId: 'aoba-x',
        height: '19.5m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 5600, en: 240, armor: 1520, mob: 162, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico Buddy Complex (2018)', 'Coupling System (Con Bradyon)', 'Connective Attack'],
        weapons: [
          { name: 'Beam Rifle', atk: 3500, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Coupling Strike (con Dio)', atk: 6200, range: '1-4', cost: '60 EN', will: '130', tags: ['M', 'P', 'C', 'B'] }
        ],
        lore: 'Al sincronizarse con Dio Weinberg (Bradyon), el Coupling System multiplica sus estadísticas y desbloquea combos devastadores.',
        sources: ['ogs_perfect_file'], auditNote: 'Imprescindible desplegarlo junto a Dio.'
      },
      {
        id: 'nautilus-x', name: 'New Nautilus (N-Nautilus)', jp: 'N-ノーチラス号', romaji: 'Nyuu Noochirasu', code: 'N-NAUTILUS',
        type: 'Acorazado Atlante Espacial', faction: 'Capitán Nemo / X-Cross', pilotId: 'nemo-x',
        height: '333.3m', weight: '50000t', status: 'Verified',
        stats: { hp: 21000, en: 360, armor: 2600, mob: 78, move: 6, wSpace: 0, size: '2L' },
        terrain: { air: 'S', gnd: '-', wtr: 'S', spc: 'S' },
        specials: ['Debut Histórico Nadia (2018)', 'Buster Cannon (MAP)', 'Escudo Atlante'],
        weapons: [
          { name: 'Homing Lasers', atk: 4200, range: '2-8', cost: '25 EN', will: '-', tags: ['R'] },
          { name: 'Electron Beam Cannon (MAP)', atk: 6900, range: '2-9', cost: '90 EN', will: '135', tags: ['MAP', 'B'] }
        ],
        lore: 'La legendaria nave de Hideaki Anno (Nadia: The Secret of Blue Water) sirve como buque insignia de X-Cross en Al-Warth.',
        sources: ['ogs_perfect_file'], auditNote: 'Hereda el trono de nave nodriza imparable dejado por el Yamato en SRW V.'
      },
      {
        id: 'mazin-emperor-g-x', name: 'Mazin Emperor G', jp: 'マジンエンペラーG', romaji: 'Majin Enperaa Jii', code: 'MZ-EMP-G',
        type: 'Super Robot Emperador Relámpago', faction: 'Fortaleza Científica / X-Cross', pilotId: 'tetsuya-x',
        height: '25.0m', weight: '52.0t', status: 'Verified',
        stats: { hp: 9800, en: 280, armor: 2500, mob: 108, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Emperor Aureole', 'Great Smasher Punch', 'Emperor Sword'],
        weapons: [
          { name: 'Thunder Volt', atk: 4500, range: '1-5', cost: '25 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Emperor Sword (Full Power)', atk: 7000, range: '1', cost: '80 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Contraparte definitiva de Mazinkaiser diseñada originalmente para Tetsuya Tsurugi en SRW V y elevada a coprotagonista en SRW X.',
        sources: ['ogs_perfect_file'], auditNote: 'Junto al Mazinkaiser de Koji forma el dúo más destructivo de Al-Warth.'
      },
      {
        id: 'mazinkaiser-x', name: 'Mazinkaiser (Original)', jp: 'マジンカイザー', romaji: 'Majinkaizaa', code: 'MZ-K',
        type: 'Super Robot Emperador', faction: 'Instituto Fotónico / X-Cross', pilotId: 'koji-x',
        height: '23.0m', weight: '45.0t', status: 'Verified',
        stats: { hp: 9800, en: 280, armor: 2520, mob: 106, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Super Alloy New Z Alpha', 'Kaiser Nova', 'Mazinger Twin Attack'],
        weapons: [
          { name: 'Fire Blaster', atk: 5200, range: '1-5', cost: '40 EN', will: '120', tags: ['R', 'P'] },
          { name: 'Kaiser Nova', atk: 7200, range: '1', cost: '85 EN', will: '140', tags: ['M', 'P', 'B'] }
        ],
        lore: 'En SRW X debuta en HD el Mazinkaiser clásico original (de SRW F Final / Alpha) con nuevas animaciones deslumbrantes.',
        sources: ['ogs_perfect_file'], auditNote: 'Comparte ataque combinado definitivo con Mazin Emperor G.'
      },
      {
        id: 'cybuster-x', name: 'Cybuster (Invitado Al-Warth)', jp: 'サイバスター', romaji: 'Saibasutaa', code: 'AGX-05',
        type: 'Masou Kishin del Viento', faction: 'La Gias / Invitado Especial', pilotId: 'masaki-x',
        height: '28.4m', weight: '38.4t', status: 'Verified',
        stats: { hp: 6600, en: 255, armor: 1620, mob: 168, move: 9, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Invitado Especial OG', 'Cyflash (MAP Selectivo)', 'Cosmo Nova'],
        weapons: [
          { name: 'Cyflash', atk: 4600, range: '1-5', cost: '50 EN', will: '110', tags: ['MAP', 'P'] },
          { name: 'Cosmo Nova', atk: 6600, range: '1-4', cost: '80 EN', will: '135', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Masaki Andoh se pierde camino a La Gias y aterriza en Al-Warth desde el Episodio 2, convirtiéndose en la estrella invitada de SRW X.',
        sources: ['ogs_perfect_file'], auditNote: 'Cyflash + ExC Multi-Action permite limpiar mapas enteros en un solo turno.'
      },
      {
        id: 'gurren-lagann-x', name: 'Gurren Lagann (Tengen Toppa)', jp: 'グレンラガン', romaji: 'Guren Ragan', code: 'SPIRAL-01',
        type: 'Super Robot Poder Espiral', faction: 'Brigada Dai-Gurren / X-Cross', pilotId: 'simon-x',
        height: '15.0m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 9600, en: 290, armor: 2250, mob: 126, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Poder Espiral', 'Tengen Toppa (Final)', 'Giga Drill Break'],
        weapons: [
          { name: 'Full Drillize', atk: 5200, range: '1-3', cost: '40 EN', will: '120', tags: ['M', 'P'] },
          { name: 'Giga Drill Break', atk: 7400, range: '1-3', cost: '85 EN', will: '140', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Simon regresa en HD liderando el clímax espacial contra el Anti-Spiral junto a X-Cross.',
        sources: ['ogs_perfect_file'], auditNote: 'Animaciones de PS4/Switch memorables.'
      },
      {
        id: 'shinkiro-x', name: 'Shinkiro', jp: '蜃気楼', romaji: 'Shinkirou', code: 'IFX-V301',
        type: 'Knightmare Frame Táctico', faction: 'Caballeros Negros / X-Cross', pilotId: 'lelouch-x',
        height: '4.67m', weight: '8.06t', status: 'Verified',
        stats: { hp: 4800, en: 240, armor: 1420, mob: 154, move: 7, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Absolute Defense Territory', 'Tactical Command', 'Zero Beam (MAP)'],
        weapons: [
          { name: 'Hadron Shot', atk: 3500, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Diffusion Structure Phase Cannon', atk: 5600, range: '1-6', cost: '55 EN', will: '125', tags: ['MAP', 'B'] }
        ],
        lore: 'Lelouch regresa en Al-Warth con su brillante Tactical Command y alianzas inesperadas con el Capitán Nemo y Wataru.',
        sources: ['ogs_perfect_file'], auditNote: 'Soporte táctico de primer nivel.'
      },
      {
        id: 'villkiss-x', name: 'Villkiss', jp: 'ヴィルキス', romaji: 'Virukisu', code: 'RAGNA-01',
        type: 'Ragna-mail Transformable', faction: 'Arzenal / X-Cross', pilotId: 'ange-x',
        height: '12.4m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 5600, en: 250, armor: 1520, mob: 170, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Resurrección (Revive)', 'Dischord Phaser'],
        weapons: [
          { name: 'Freeze Bullet / Slash', atk: 3700, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Dischord Phaser', atk: 6600, range: '1-5', cost: '70 EN', will: '135', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Ange regresa desde SRW V para conquistar los cielos de Al-Warth.',
        sources: ['ogs_perfect_file'], auditNote: 'Mantiene su estatus de unidad de élite tamaño S.'
      },
      {
        id: 'hi-nu-x', name: 'Hi-Nu Gundam', jp: 'Hi-νガンダム', romaji: 'Hai Nyuu Gandamu', code: 'RX-93-ν2',
        type: 'Mobile Suit Newtype Definitivo', faction: 'Londo Bell / X-Cross', pilotId: 'amuro-x',
        height: '20.0m', weight: '27.9t', status: 'Verified',
        stats: { hp: 6200, en: 250, armor: 1620, mob: 162, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Fin Funnel Barrier', 'Hyper Mega Bazooka Launcher (MAP)'],
        weapons: [
          { name: 'Fin Funnel', atk: 5200, range: '2-8', cost: '25 EN', will: '115', tags: ['R', 'P', 'B'] },
          { name: 'Hyper Mega Bazooka Launcher', atk: 6300, range: '2-9', cost: '60 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Amuro Ray estrena al Hi-Nu Gundam en gloriosa alta definición en SRW X junto a Char en el Nightingale.',
        sources: ['ogs_perfect_file'], auditNote: 'Secreto clásico de Beltorchika\'s Children.'
      },
      {
        id: 'wing-zero-ew-x', name: 'Wing Gundam Zero Custom', jp: 'ウイングガンダムゼロ(EW)', romaji: 'Uingu Zero EW', code: 'XXXG-00W0',
        type: 'Mobile Suit ZERO System', faction: 'Preventers / X-Cross', pilotId: 'heero-x',
        height: '16.7m', weight: '8.0t', status: 'Verified',
        stats: { hp: 5500, en: 230, armor: 1540, mob: 158, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['ZERO System', 'Rolling Buster Rifle (MAP)'],
        weapons: [
          { name: 'Rolling Buster Rifle', atk: 5200, range: '1-4', cost: '60 EN', will: '125', tags: ['MAP', 'B'] },
          { name: 'Twin Buster Rifle (Max)', atk: 6100, range: '2-8', cost: '55 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Heero Yuy despliega al ángel de acero de Endless Waltz en Al-Warth.',
        sources: ['ogs_perfect_file'], auditNote: 'Excelente limpiador de grupos con ExC.'
      },
      {
        id: 'billbine-x', name: 'Billbine (Camo / Sirbine)', jp: 'ビルバイン', romaji: 'Birubain', code: 'AB-BILL',
        type: 'Aura Battler Transformable', faction: 'Byston Well / X-Cross', pilotId: 'shou-x',
        height: '8.8m', weight: '7.4t', status: 'Verified',
        stats: { hp: 5400, en: 225, armor: 1520, mob: 172, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Aura Barrier', 'Bunshin', 'Hyper Aura Cut'],
        weapons: [
          { name: 'Aura Sword', atk: 3800, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Hyper Aura Cut', atk: 6400, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Shou Zama se siente como en casa en el mundo de fantasía de Al-Warth, pudiendo desbloquear también al legendario Sirbine.',
        sources: ['ogs_perfect_file'], auditNote: 'Evasión prácticamente intocable.'
      }
    ],

    pilots: [
      { id: 'iori-x', name: 'Iori Iolite / Amari Aquamarine', jp: 'イオリ・アイオライト / アマリ', age: 18, rank: 'Protagonista (Magos de Al-Warth)', faction: 'X-Cross', mainUnitId: 'xelguard-x', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 176, rng: 188, hit: 208, evd: 208, def: 154, man: 176, sp: 145, refNote: 'SRW X (HD, 2018)' }, skills: ['Dogma Mastery', 'Prevail (底力)', 'Hit & Away', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Bless', sp: 35, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Jóvenes magos de la Orden de Al-Warth que guían a X-Cross y a Hopes en el Xelguard.' },
      { id: 'wataru-x', name: 'Wataru Ikusabe', jp: '戦部ワタル', age: 9, rank: 'Héroe del Monte Soukai', faction: 'X-Cross', mainUnitId: 'ryujinmaru-x', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 186, rng: 158, hit: 196, evd: 204, def: 162, man: 174, sp: 142, refNote: 'SRW X (HD, 2018)' }, skills: ['Savior (救世主)', 'Prevail (底力 Nv.8)', 'Sword Cut (切り払い)', 'Lucky (強運)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Accel', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'El niño salvador de Mashin Hero Wataru cuyo coraje contagia a todos los adultos de X-Cross.' },
      { id: 'bellri-x', name: 'Bellri Zenam', jp: 'ベルリ・ゼナム', age: 17, rank: 'Piloto Gundam G-Self', faction: 'Megafauna', mainUnitId: 'g-self-x', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 176, rng: 186, hit: 208, evd: 210, def: 154, man: 174, sp: 138, refNote: 'SRW X (HD, 2018)' }, skills: ['Newtype (ニュータイプ Nv.8)', 'Prevail (底力)', 'Shield Defense (シールド防御)', 'Hit & Away'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Protagonista de Gundam Reconguista in G, brillante estratega con el G-Self Perfect Pack.' },
      { id: 'aoba-x', name: 'Aoba Watase', jp: '渡瀬青葉', age: 16, rank: 'Piloto Valiancer (Luxon)', faction: 'Cygnus / X-Cross', mainUnitId: 'luxon-x', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 174, rng: 180, hit: 202, evd: 208, def: 150, man: 170, sp: 136, refNote: 'SRW X (HD, 2018)' }, skills: ['Coupling (カップリング)', 'Prevail (底力)', 'Support Attack (援護攻撃)', 'Counter (カウンター)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Viajero temporal cuya sincronización con Dio en el Coupling System hace imparable al Luxon.' },
      { id: 'nemo-x', name: 'Capitán Nemo', jp: 'ネモ船長', age: 46, rank: 'Capitán del New Nautilus', faction: 'X-Cross', mainUnitId: 'nautilus-x', status: 'Verified', terrain: { air: 'S', gnd: '-', wtr: 'S', spc: 'S' }, stats: { mel: 140, rng: 192, hit: 212, evd: 152, def: 188, man: 196, sp: 152, refNote: 'SRW X (HD, 2018)' }, skills: ['Commander (指揮官 Nv.4)', 'Prevail (底力 Nv.9)', 'Hit & Away', 'Guard'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 6 }, { name: 'Spirit', sp: 25, lv: 13 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Drive', sp: 45, lv: 33 }, { name: 'Soul', sp: 55, lv: 40 }], bio: 'Comandante sabio del New Nautilus que guía a Nadia y a toda la fuerza X-Cross.' },
      { id: 'tetsuya-x', name: 'Tetsuya Tsurugi', jp: '剣鉄也', age: 19, rank: 'Piloto Mazin Emperor G', faction: 'X-Cross', mainUnitId: 'mazin-emperor-g-x', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 190, rng: 162, hit: 192, evd: 172, def: 184, man: 166, sp: 136, refNote: 'SRW X (HD, 2018)' }, skills: ['Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Sword Cut (切り払い)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guts', sp: 20, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Empuña la Emperor Sword como igual de Koji Kabuto en Al-Warth.' },
      { id: 'koji-x', name: 'Koji Kabuto', jp: '兜甲児', age: 18, rank: 'Piloto Mazinkaiser', faction: 'X-Cross', mainUnitId: 'mazinkaiser-x', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 190, rng: 160, hit: 188, evd: 168, def: 186, man: 164, sp: 136, refNote: 'SRW X (HD, 2018)' }, skills: ['Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Guard'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Comanda al Mazinkaiser clásico en HD.' },
      { id: 'masaki-x', name: 'Masaki Andoh (Invitado)', jp: 'マサキ・アンドー', age: 17, rank: 'Señor Elemental del Viento', faction: 'La Gias / X-Cross', mainUnitId: 'cybuster-x', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 184, rng: 172, hit: 202, evd: 214, def: 150, man: 172, sp: 138, refNote: 'SRW X (HD, 2018)' }, skills: ['Prana (プラーナ)', 'Prevail (底力)', 'Sword Cut (切り払い)', 'Counter (カウンター)'], spirits: [{ name: 'Focus', sp: 10, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Accel', sp: 10, lv: 10 }, { name: 'Luck', sp: 30, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Zeal', sp: 55, lv: 36 }], bio: 'Estrella invitada de Original Generation cuya falta de sentido de orientación lo lleva a salvar Al-Warth.' },
      { id: 'simon-x', name: 'Simon', jp: 'シモン', age: 21, rank: 'Líder Brigada Dai-Gurren', faction: 'X-Cross', mainUnitId: 'gurren-lagann-x', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 194, rng: 154, hit: 190, evd: 180, def: 178, man: 174, sp: 142, refNote: 'SRW X (HD, 2018)' }, skills: ['Spiral Power (螺旋力)', 'Prevail (底力 Nv.9)', 'In-Fight (インファイト)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Accel', sp: 10, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Regresa con todo el poder espiral de Gurren Lagann en HD.' },
      { id: 'lelouch-x', name: 'Zero (Lelouch vi Britannia)', jp: 'ゼロ (ルルーシュ)', age: 18, rank: 'Estratega X-Cross', faction: 'Caballeros Negros', mainUnitId: 'shinkiro-x', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 140, rng: 180, hit: 206, evd: 198, def: 144, man: 194, sp: 152, refNote: 'SRW X (HD, 2018)' }, skills: ['Commander (指揮官 Nv.4)', 'Tactical Command (戦術指揮)', 'Hit & Away'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Disrupt', sp: 40, lv: 19 }, { name: 'Enable', sp: 65, lv: 32 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Cerebro táctico de X-Cross en la campaña de Al-Warth.' },
      { id: 'ange-x', name: 'Ange', jp: 'アンジュ', age: 16, rank: 'Piloto Villkiss', faction: 'Arzenal / X-Cross', mainUnitId: 'villkiss-x', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 184, rng: 182, hit: 206, evd: 216, def: 152, man: 174, sp: 140, refNote: 'SRW X (HD, 2018)' }, skills: ['Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Attacker'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Luck', sp: 30, lv: 12 }, { name: 'Strike', sp: 15, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Vuelve a brillar con el Villkiss.' },
      { id: 'amuro-x', name: 'Amuro Ray', jp: 'アムロ・レイ', age: 29, rank: 'Capitán Londo Bell', faction: 'X-Cross', mainUnitId: 'hi-nu-x', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 170, rng: 192, hit: 218, evd: 218, def: 154, man: 186, sp: 142, refNote: 'SRW X (HD, 2018)' }, skills: ['Newtype (ニュータイプ Nv.9)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Pilota el Hi-Nu Gundam en HD.' },
      { id: 'heero-x', name: 'Heero Yuy', jp: 'ヒイロ・ユイ', age: 16, rank: 'Agente Preventers', faction: 'X-Cross', mainUnitId: 'wing-zero-ew-x', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 164, rng: 182, hit: 204, evd: 202, def: 152, man: 172, sp: 134, refNote: 'SRW X (HD, 2018)' }, skills: ['ZERO System (ゼロシステム)', 'Prevail (底力)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Despliega el Wing Zero Custom junto a X-Cross.' },
      { id: 'shou-x', name: 'Shou Zama', jp: 'ショウ・ザマ', age: 18, rank: 'Guerrero Santo', faction: 'Byston Well / X-Cross', mainUnitId: 'billbine-x', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' }, stats: { mel: 186, rng: 154, hit: 200, evd: 216, def: 150, man: 172, sp: 136, refNote: 'SRW X (HD, 2018)' }, skills: ['Holy Warrior (聖戦士 Nv.9)', 'Sword Cut (切り払い)', 'Shield Defense (シールド防御)', 'Counter (カウンター)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Accel', sp: 10, lv: 10 }, { name: 'Spirit', sp: 25, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Guerrero Aura invencible en Al-Warth.' }
    ],

    arcs: [
      {
        id: 'x-alwarth', label: 'Crónicas de Al-Warth: Magia, Wataru y X-Cross (52 Eps.)',
        scenarios: [
          { id: 'x-01', num: 'Ep. 01', name: 'La Orden de la Magia (Xelguard y Cybuster)', boss: 'Magos Rebeldes', bm: 'Debut de Iori/Amari, Hopes y la llegada temprana de Masaki Andoh.' },
          { id: 'x-25', num: 'Ep. 25', name: 'Monte Soukai y el New Nautilus', boss: 'Doakdar / Gargoyle', bm: 'Unifica a Wataru, Nadia, G-Self y los Caballeros Negros.' },
          { id: 'x-52', num: 'Ep. 52 (Final)', name: 'El Fin de la Magia (Ende)', boss: 'Ende (Entidad de Al-Warth)', bm: 'Derrota a Ende para abrir el camino a casa de todos los héroes.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Modo Ex-Hard, Rutas Iori/Amari y Secretos de Al-Warth (HD)',
      intro: 'SRW X hereda y refina las mejoras de calidad de vida de SRW V con el Magic Customize y secretos como Todd Guinness, Char Nightingale y Master Asia.',
      carryOver: [
        'Conserva dinero, TacP, Magic Customize y derribos en New Game+.',
        'Permite desbloquear el Hi-Nu Gundam, Nightingale y el Sirbine.'
      ],
      checklist: [
        { id: 'x-ng1', label: 'Desbloquear el Hi-Nu Gundam y el Sirbine.' },
        { id: 'x-ng2', label: 'Completar el arco de Mashin Hero Wataru y Nadia.' },
        { id: 'x-ng3', label: 'Derrotar a Ende y ver el Final Verdadero.' }
      ]
    },

    achievements: [
      { id: 'x-ach1', title: '¡Hissatsu Touryuuken!', desc: 'Desbloquea a Ryuoumaru con Wataru Ikusabe.', pts: 30, tier: 'Oro' },
      { id: 'x-ach2', title: 'Viento en Al-Warth', desc: 'Limpia un mapa con Cyflash del Cybuster invitado.', pts: 25, tier: 'Plata' },
      { id: 'x-ach3', title: 'Photon Torpedo', desc: 'Equipa el Perfect Pack en el Gundam G-Self.', pts: 25, tier: 'Plata' },
      { id: 'x-ach4', title: 'Mago Supremo', desc: 'Derrota a Ende y completa Super Robot Wars X.', pts: 50, tier: 'Platino' }
    ]
  };

  NS.SECRETS_DB.srwx = [
    { id: 'x-sec-hinu', name: 'Hi-Nu Gundam + Nightingale', category: 'Unidad', route: 'Campaña Principal', triggerStage: 'Ep. 38+', obtainStage: 'Ep. 42', prereqs: 'Alto nivel de derribos con Amuro Ray.', conditions: 'Elegir las rutas espaciales de Universal Century y cumplir los puntos secretos de Amuro/Char.', tacticalTips: 'Mantén a Amuro como Ace antes del Ep. 38.', missConsequence: 'Solo obtienes el Nu Gundam.', unitId: 'hi-nu-x', status: 'Verified', source: 'SRW X HD' },
    { id: 'x-sec-sirbine', name: 'Sirbine (Shou Zama)', category: 'Unidad', route: 'Arco Byston Well', triggerStage: 'Ep. 30+', obtainStage: 'Ep. 36', prereqs: 'Alto nivel de kills con Shou Zama y persuadir a Todd.', conditions: 'Cumplir los duelos de Shou contra Bern y Todd en Al-Warth.', tacticalTips: 'Usa Valor con Shou en los mapas de Aura Battler.', missConsequence: 'No desbloqueas al legendario Sirbine.', unitId: 'billbine-x', status: 'Verified', source: 'SRW X HD' },
    {"id":"x-sec-masterasia","name":"Master Asia (Master Gundam) / Todd Guinness","category":"Unidad","route":"Arco Al-Warth","triggerStage":"Eps. 28–42","obtainStage":"Ep. 43","prereqs":"Cumplir los duelos secretos de Shou Zama y Wataru en Al-Warth.","conditions":"Persuadir a Todd Guinness con Shou Zama y completar el escenario oculto de refuerzos.","tacticalTips":"Guarda SP de Alert y Focus para acercar a Shou sin destruir a Todd antes de hablar.","missConsequence":"Todd no se une a X-Cross.","unitId":"billbine-x","status":"Verified","source":"SRW X HD"}
  ];

  NS.LORE_DB.storyActs.srwx = [
    { act: 'ACTO I — INVOCADOS A AL-WARTH', title: 'X-Cross, Wataru y la Guerra de la Magia', chapters: 'Eps. 01–26', summary: 'Héroes de múltiples universos (G-Reco, Code Geass, Gurren Lagann, Nadia, Cross Ange, Buddy Complex y Cybuster) son invocados al mundo mágico de Al-Warth para ayudar a Wataru y los magos de Xelguard.' },
    { act: 'ACTO II — EL DESPERTAR DE ENDE', title: 'Magia, Ciencia y Coraje Unido', chapters: 'Eps. 27–52', summary: 'X-Cross descubre el secreto detrás de la creación de Al-Warth y desafía a la entidad Ende para devolver a cada héroe a su universo.' }
  ];
  NS.LORE_DB.keyCharacters.srwx = [
    { name: 'Iori & Amari', role: 'Protagonista', faction: 'X-Cross', pilotId: 'iori-x', importance: 'Magos protagonistas del Xelguard.' },
    { name: 'Wataru Ikusabe', role: 'Aliado Clave', faction: 'Monte Soukai', pilotId: 'wataru-x', importance: 'Eje narrativo de la aventura en Al-Warth.' },
    { name: 'Masaki Andoh', role: 'Aliado Clave', faction: 'La Gias', pilotId: 'masaki-x', importance: 'Invitado especial estrella de Original Generation.' }
  ];
  NS.LORE_DB.factions.srwx = [
    { name: 'X-Cross', type: 'Coalición Aliada', summary: 'Alianza mágica y tecnológica nacida en Al-Warth.' },
    { name: 'Doakdar / Neo-Atlantis / Ende', type: 'Antagonistas', summary: 'Conspiración de fuerzas oscuras que oprimen Al-Warth.' }
  ];
  NS.LORE_DB.chronology.srwx = [
    { era: '29 Mar 2018', title: 'Lanzamiento PS4 / PS Vita (Con Inglés Oficial)', desc: 'Segunda entrega de la Trilogía Internacional HD.' },
    { era: '10 Ene 2020', title: 'Lanzamiento en Nintendo Switch y Steam (PC)', desc: 'Edición completa con todos los escenarios extra.' }
  ];

  NS.GAMES_DB.srwx.units.forEach(function (u) {
    NS.UNIT_HISTORY['srwx:' + u.id] = { debut: 'Super Robot Wars X (HD, 2018)', development: 'Animado en 1080p con efectos mágicos y el sistema ExC + Dogma.', campaignRole: u.lore, sagaLegacy: 'El crossover más fantástico y aventurero de la era HD.' };
  });
  NS.GAMES_DB.srwx.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['srwx:' + p.id] = { debut: 'Super Robot Wars X (HD, 2018)', background: 'Miembro de X-Cross durante la campaña de Al-Warth.', campaignRole: p.bio, sagaLegacy: 'Parte esencial de la Trilogía Internacional VXT.' };
  });

  NS.COMBAT_DB.combinedAttacks.srwx = [
    { name: 'Mazinger Twin Emperor', participants: 'Mazinkaiser + Mazin Emperor G', atk: 7400, range: '1-4', cost: '80 EN', req: 'Adyacentes · Moral 135', effect: 'Doble ataque definitivo de Koji y Tetsuya.', status: 'Verified' }
  ];
  NS.EXPECTED_COVERAGE.srwx = { units: 14, pilots: 14, scenarios: 3, weapons: 32, parts: 20, secrets: 2, achievements: 4 };
})(window);
