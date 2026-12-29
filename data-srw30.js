/* ==========================================================================
   SRW WoD — Base de Datos: Super Robot Wars 30 (PS4 / Switch / PC, 2021)
   Edición 30° Aniversario: Huckebein 30th, Dreisträger, SSSS.GRIDMAN,
   Knight's & Magic, Majestic Prince, J-Decker, Final GaoGaiGar y Gundam NT.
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

  NS.GAMES_DB.srw30 = {
    id: 'srw30',
    title: 'Super Robot Wars 30',
    shortCode: 'SRW 30',
    jpTitle: 'スーパーロボット大戦30',
    platform: 'PS4 / Switch / PC (Steam)',
    year: 2021,
    era: 'Era Moderna · 30° Aniversario',
    accent: 'sky',
    raGameId: 0,
    features: {
      wGauge: false,
      parts: true,
      pp: true,
      bm: false,
      combos: true,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: '30° ANIVERSARIO GLOBAL · HUCKEBEIN 30TH, SSSS.GRIDMAN, IKARUGA Y FINAL GAOGAIGAR — 2021',
    heroDesc: 'La edición conmemorativa del 30° aniversario de la saga y primer lanzamiento mundial simultáneo en Steam. Introdujo el Tactical Area Select (mapa libre de misiones), la nave Dreisträger, el Huckebein 30th y debuts aclamados como SSSS.GRIDMAN, Knight\'s & Magic (Ikaruga), Majestic Prince, J-Decker, Gundam Narrative y GaoGaiGar vs Betterman.',
    featuredUnitIds: ['huckebein-30-30', 'gridman-30', 'ikaruga-30', 'red-five-30'],

    units: [
      {
        id: 'huckebein-30-30', name: 'Huckebein 30th', jp: 'ヒュッケバイン30th', romaji: 'Hyukkebain 30th', code: 'RTX-030',
        type: 'Personal Trooper 30° Aniversario', faction: 'Dreikreuz / Edge & Az', pilotId: 'edge-30',
        height: '20.4m', weight: '58.6t', status: 'Verified',
        stats: { hp: 7400, en: 270, armor: 1850, mob: 162, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut Mundial (SRW 30, 2021)', 'Black Hole Cannon', 'Leap Slasher / Graviton Rifle'],
        weapons: [
          { name: 'Leap Slasher', atk: 3700, range: '1-5', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Graviton Rifle', atk: 5200, range: '2-7', cost: '35 EN', will: '120', tags: ['R', 'B'] },
          { name: 'Black Hole Cannon (30th)', atk: 7100, range: '2-8', cost: '85 EN', will: '135', tags: ['R', 'B'] }
        ],
        lore: 'Homenaje supremo al 30° aniversario de Super Robot Wars. Evolución del misterioso Huckebein 30 con visor XXX, pilotado por Edge o Az Sainklaus.',
        sources: ['ogs_perfect_file'], auditNote: 'Heredero directo de la legendaria línea Huckebein inaugurada en 4th SRW.'
      },
      {
        id: 'dreistrager-30', name: 'Dreisträger', jp: 'ドライストレーガー', romaji: 'Doraisutoreegaa', code: 'DREI-01',
        type: 'Acorazado Espacial Original', faction: 'Dreikreuz / Mitsuba', pilotId: 'mitsuba-30',
        height: '2000.0m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 28000, en: 420, armor: 2950, mob: 80, move: 7, wSpace: 0, size: '2L' },
        terrain: { air: 'S', gnd: '-', wtr: 'S', spc: 'S' },
        specials: ['Debut Mundial (SRW 30, 2021)', '3 Pilotos de Puente', 'AOS Update Hub', 'Dreikreuz Cannon'],
        weapons: [
          { name: 'Main Batteries', atk: 4600, range: '2-8', cost: '25 EN', will: '-', tags: ['R'] },
          { name: 'Dreikreuz Cannon (Full Output)', atk: 7500, range: '2-9', cost: '95 EN', will: '135', tags: ['R', 'MAP', 'B'] }
        ],
        lore: 'Colosal acorazado de 2 kilómetros comandado por la Capitana Mitsuba Greyvalley que sirve de base móvil y centro de mejoras AOS para todo el ejército Dreikreuz.',
        sources: ['ogs_perfect_file'], auditNote: 'Con las mejoras AOS al máximo, es la unidad más destructiva de SRW 30.'
      },
      {
        id: 'gridman-30', name: 'Full Powered Gridman', jp: 'フルパワーグリッドマン', romaji: 'Furu Pawaa Guriddoman', code: 'GRIDMAN',
        type: 'Hyper Agent Tokusatsu', faction: 'Gridman Alliance / Dreikreuz', pilotId: 'yuta-30',
        height: '70.0m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 9200, en: 280, armor: 2200, mob: 128, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico SSSS.GRIDMAN (2021)', '5 Pilotos (Neon Genesis Junior High)', 'Grid Full Power Finish'],
        weapons: [
          { name: 'Gridman Calibur', atk: 4400, range: '1', cost: '20 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Grid Beam', atk: 5400, range: '1-6', cost: '45 EN', will: '120', tags: ['R', 'P'] },
          { name: 'Grid Full Power Finish', atk: 7300, range: '1-5', cost: '85 EN', will: '140', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Estreno histórico de SSSS.GRIDMAN en Super Robot Wars, reuniendo a Yuta Hibiki y a los cuatro Assist Weapons en un gigante con 5 reservas de Spirit Commands.',
        sources: ['ogs_perfect_file'], auditNote: 'Su debut en SRW 30 abrió las puertas para SSSS.DYNAZENON en SRW Y.'
      },
      {
        id: 'ikaruga-30', name: 'Ikaruga', jp: 'イカルガ', romaji: 'Ikaruga', code: 'SILHOUETTE',
        type: 'Silhouette Knight Mágico', faction: 'Orden del Fénix Plateado', pilotId: 'ernesti-30',
        height: '12.5m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 5800, en: 290, armor: 1620, mob: 174, move: 9, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico Knight\'s & Magic (2021)', 'Doble Reactor (EN Regen Masivo)', 'Magius Jet / Gunblade'],
        weapons: [
          { name: 'Swords-Cannon (Soudouhou)', atk: 4200, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Full Silhouette Rush (Ikaruga)', atk: 6800, range: '1-4', cost: '70 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Obra maestra construida por el otaku reencarnado Ernesti Echevarria. Con tamaño S, movilidad 9 y 4 brazos con cañones-espada, es un huracán imparable.',
        sources: ['ogs_perfect_file'], auditNote: 'Una de las unidades más divertidas y veloces de todo SRW 30.'
      },
      {
        id: 'red-five-30', name: 'AHSMB-005 Red Five', jp: 'レッドファイブ', romaji: 'Reddo Faibu', code: 'AHSMB-005',
        type: 'ASHMB (JURIA-System)', faction: 'Team Rabbits / Dreikreuz', pilotId: 'izuru-30',
        height: '15.2m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 5600, en: 255, armor: 1520, mob: 170, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico Majestic Prince (2021)', 'Full Burst Mode (Moral 130)', 'Formation Attack Team Rabbits'],
        weapons: [
          { name: 'HEPC Cannon / Beam Blade', atk: 3800, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Full Burst Mode Assault', atk: 6700, range: '1-4', cost: '75 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Izuru Hitachi lidera al entrañable Team Rabbits en el debut de Majestic Prince, despertando el modo Full Burst al llegar a 130 de Moral.',
        sources: ['ogs_perfect_file'], auditNote: 'Su ataque combinado de los 5 Team Rabbits es espectacular.'
      },
      {
        id: 'final-gaogaigar-30', name: 'Final GaoGaiGar', jp: 'ファイナルガオガイガー', romaji: 'Fainaru GaoGaiGaa', code: 'GGG-FINAL',
        type: 'Super Robot Definitivo (7 Pilotos)', faction: 'Gutsy Galaxy Guard', pilotId: 'guy-30',
        height: '33.0m', weight: '750.0t', status: 'Verified',
        stats: { hp: 11200, en: 320, armor: 2600, mob: 118, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Mundial (GGG vs Betterman, 2021)', '7 Pilotos en Cabina (SP Infinito)', 'Goldion Armor'],
        weapons: [
          { name: 'Hell and Heaven (Final)', atk: 6000, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] },
          { name: 'Goldion Finger', atk: 7900, range: '1-3', cost: '110 EN', will: '150', tags: ['M', 'P', 'B'] }
        ],
        lore: 'La forma definitiva jamás vista en anime de GaoGaiGar (procedente de la novela GaoGaiGar vs Betterman) se estrena en exclusiva mundial en SRW 30 con 7 pilotos.',
        sources: ['ogs_perfect_file'], auditNote: 'Posee 7 reservas de Spirit Commands simultáneas: récord absoluto en SRW 30.'
      },
      {
        id: 'narrative-30', name: 'Narrative Gundam (C-Packs)', jp: 'ナラティブガンダム', romaji: 'Naratibu Gandamu', code: 'RX-9/C',
        type: 'Mobile Suit Psycho-Frame', faction: 'Luio & Co. / Dreikreuz', pilotId: 'jona-30',
        height: '21.0m', weight: '51.5t', status: 'Verified',
        stats: { hp: 5800, en: 245, armor: 1580, mob: 162, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico Gundam NT (2021)', 'NT-D System', 'Sinergia Unicorn Phenex'],
        weapons: [
          { name: 'Beam Rifle', atk: 3500, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Psycho-Frame Resonance (con Phenex)', atk: 6400, range: '1-5', cost: '65 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Jona Basta persigue al dorado Unicorn Gundam 03 Phenex en el estreno de Mobile Suit Gundam Narrative.',
        sources: ['ogs_perfect_file'], auditNote: 'Puede reclutar también al dorado Phenex de Rita.'
      },
      {
        id: 'j-decker-30', name: 'Fire J-Decker', jp: 'ファイヤージェイデッカー', romaji: 'Faiyaa Jeidekkaa', code: 'BRAVE-PD',
        type: 'Super Robot Policía Brave', faction: 'Brave Police / Dreikreuz', pilotId: 'deckerd-30',
        height: '24.5m', weight: '162.0t', status: 'Verified',
        stats: { hp: 8600, en: 255, armor: 2150, mob: 116, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico Brave Police J-Decker (2021)', 'IA con Corazón', 'Max Cannon Mode'],
        weapons: [
          { name: 'Fire Sword', atk: 4400, range: '1', cost: '20 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Burning Fire Sword (Max Cannon)', atk: 6700, range: '1-6', cost: '75 EN', will: '135', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Deckerd y Yuuta Tomonaga llevan el corazón de la serie Brave Police a SRW 30 en uno de los debuts más emotivos del 30° aniversario.',
        sources: ['ogs_perfect_file'], auditNote: 'Comparte escenas inolvidables con GaoGaiGar y los héroes Brave.'
      },
      {
        id: 'mazinkaiser-inf-30', name: 'Mazinkaiser (Infinitism)', jp: 'マジンカイザー (INFINITISM)', romaji: 'Majinkaizaa Infinitizumu', code: 'MZ-K-INF',
        type: 'Super Robot Emperador HD', faction: 'Instituto Fotónico / Dreikreuz', pilotId: 'koji-30',
        height: '25.0m', weight: '50.0t', status: 'Verified',
        stats: { hp: 10200, en: 290, armor: 2600, mob: 112, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Rediseño Infinitism (2021)', 'Final Kaiser Blade', 'Kaiser Nova'],
        weapons: [
          { name: 'Fire Blaster', atk: 5400, range: '1-5', cost: '40 EN', will: '120', tags: ['R', 'P'] },
          { name: 'Kaiser Nova (Infinitism)', atk: 7400, range: '1', cost: '85 EN', will: '140', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Rediseño mecánico de Takayuki Yanase para Mazinkaiser dentro de la línea Infinity, desbloqueable para Koji Kabuto en SRW 30.',
        sources: ['ogs_perfect_file'], auditNote: 'Evolución directa del Mazinger Z Infinity en SRW 30.'
      },
      {
        id: 'lancelot-sin-30', name: 'Lancelot siN (Re;surrection)', jp: 'ランスロットsiN', romaji: 'Ransurotto Shin', code: 'Z-01/S',
        type: 'Knightmare Frame Novena Gen.', faction: 'Zero / Dreikreuz', pilotId: 'suzaku-30',
        height: '5.15m', weight: '9.3t', status: 'Verified',
        stats: { hp: 5600, en: 245, armor: 1580, mob: 176, move: 9, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Debut Code Geass Re;surrection (2021)', 'Geass: ¡VIVE!', 'White Fang Assault'],
        weapons: [
          { name: 'MVS Twin Blades', atk: 4200, range: '1', cost: '15 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Full Assault (White Fang)', atk: 6500, range: '1-3', cost: '65 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Suzaku Kururugi (bajo la identidad de Zero) debuta con el Lancelot siN de la película Lelouch of the Re;surrection.',
        sources: ['ogs_perfect_file'], auditNote: 'Evasión prácticamente perfecta en tamaño S.'
      },
      {
        id: 'v2-ab-30', name: 'V2 Assault Buster Gundam', jp: 'V2アサルトバスターガンダム', romaji: 'V2 Asaruto Basutaa', code: 'LM314V23/24',
        type: 'Mobile Suit Wings of Light', faction: 'Liga Militaire / Dreikreuz', pilotId: 'uso-30',
        height: '15.5m', weight: '15.9t', status: 'Verified',
        stats: { hp: 6200, en: 260, armor: 1780, mob: 170, move: 9, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['I-Field + Anti-Beam Coating', 'Wings of Light (MAP)', 'Tamaño S'],
        weapons: [
          { name: 'Mega Beam Cannon', atk: 4700, range: '2-8', cost: '30 EN', will: '115', tags: ['R', 'B'] },
          { name: 'Wings of Light (Full Assault)', atk: 6600, range: '1-5', cost: '70 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Uso Ewin regresa triunfalmente en alta definición con la versión definitiva Assault Buster del Victory 2 Gundam.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los mejores Gundam de todo SRW 30.'
      },
      {
        id: 'lgaim-mk2-30', name: 'L-Gaim Mk-II', jp: 'エルガイムMk-II', romaji: 'Erugaimu Maaku Tsuu', code: 'HM-MK2',
        type: 'Heavy Metal (Clase A)', faction: 'Rebelión Pentagona / Dreikreuz', pilotId: 'daba-30',
        height: '22.8m', weight: '32.6t', status: 'Verified',
        stats: { hp: 5800, en: 235, armor: 1580, mob: 158, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Beam Coat', 'Prowler Transform', 'Buster Launcher (MAP)'],
        weapons: [
          { name: 'Power Launcher', atk: 3700, range: '1-6', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Buster Launcher', atk: 6400, range: '2-9', cost: '70 EN', will: '130', tags: ['R', 'MAP', 'B'] }
        ],
        lore: 'Regreso nostálgico de Heavy Metal L-Gaim tras 15 años de ausencia, con Daba Myroad y su Buster Launcher en HD.',
        sources: ['ogs_perfect_file'], auditNote: 'Homenaje directo a los fans de la era clásica.'
      },
      {
        id: 'combattler-v-30', name: 'Combattler V', jp: 'コン・バトラーV', romaji: 'Konbatoraa Bui', code: 'CV-05',
        type: 'Super Robot Electromagnético (5 Pilotos)', faction: 'Nambara Connection / Dreikreuz', pilotId: 'hyouma-30',
        height: '57.0m', weight: '550.0t', status: 'Verified',
        stats: { hp: 9600, en: 270, armor: 2250, mob: 102, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['5 Pilotos en Cabina', 'Choudenji Spin', 'Grand Dasher'],
        weapons: [
          { name: 'Choudenji Yo-Yo', atk: 4200, range: '1-4', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Choudenji Spin (V-Crash)', atk: 6700, range: '1-2', cost: '70 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El veterano eterno desde 3rd SRW (1993) estrena animaciones modernas en 1080p con sus 5 pilotos.',
        sources: ['ogs_perfect_file'], auditNote: 'Cinco reservas de Spirit Commands ideales para soporte y daño.'
      },
      {
        id: 'nu-30', name: 'Nu Gundam', jp: 'νガンダム', romaji: 'Nyuu Gandamu', code: 'RX-93',
        type: 'Mobile Suit Newtype', faction: 'Londo Bell / Dreikreuz', pilotId: 'amuro-30',
        height: '23.0m', weight: '63.0t', status: 'Verified',
        stats: { hp: 6200, en: 255, armor: 1650, mob: 166, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Fin Funnel Barrier', 'Double Fin Funnel (DLC/Upgrade)'],
        weapons: [
          { name: 'Beam Rifle', atk: 3700, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Fin Funnel (All-Range)', atk: 6300, range: '2-8', cost: '55 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Amuro Ray ejerce de mentor supremo de la nueva generación (Edge, Jona, Izuru y Ernesti) en el 30° aniversario.',
        sources: ['ogs_perfect_file'], auditNote: 'Pilar incombustible de Universal Century.'
      }
    ],

    pilots: [
      { id: 'edge-30', name: 'Edge / Az Sainklaus', jp: 'エッジ / アズ・セインクラウス', age: 21, rank: 'Protagonista (30° Aniversario)', faction: 'Dreikreuz', mainUnitId: 'huckebein-30-30', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 186, rng: 188, hit: 210, evd: 212, def: 158, man: 178, sp: 142, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Prevail (底力 Nv.8)', 'Support Attack (援護攻撃)', 'Hit & Away', 'Attacker'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Protagonistas del 30° aniversario que pilotan el Huckebein 30 / 30th en la lucha contra los Quaestors.' },
      { id: 'mitsuba-30', name: 'Capitana Mitsuba Greyvalley', jp: 'ミツバ・グレイヴァレー', age: 23, rank: 'Capitana del Dreisträger', faction: 'Dreikreuz', mainUnitId: 'dreistrager-30', status: 'Verified', terrain: { air: 'S', gnd: '-', wtr: 'S', spc: 'S' }, stats: { mel: 150, rng: 196, hit: 216, evd: 162, def: 194, man: 204, sp: 156, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Commander (指揮官 Nv.4)', 'Tactical Command', 'Prevail (底力 Nv.9)', 'Hit & Away'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 6 }, { name: 'Spirit', sp: 25, lv: 13 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Drive', sp: 45, lv: 32 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Joven y brillante comandante del Dreisträger que guía a toda la coalición Dreikreuz.' },
      { id: 'yuta-30', name: 'Yuta Hibiki (Gridman)', jp: '響裕太', age: 16, rank: 'Gridman Alliance', faction: 'Dreikreuz', mainUnitId: 'gridman-30', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 188, rng: 174, hit: 202, evd: 198, def: 172, man: 174, sp: 144, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Access Flash', 'Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Fusionado con el Hyper Agent Gridman, protege la realidad de los kaiju de Alexis Kerib.' },
      { id: 'ernesti-30', name: 'Ernesti Echevarria', jp: 'エルネスティ・エチェバルリア', age: 15, rank: 'Comandante Fénix Plateado', faction: 'Orden Fénix Plateado', mainUnitId: 'ikaruga-30', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 186, rng: 188, hit: 214, evd: 218, def: 152, man: 184, sp: 146, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Genius (天才)', 'Prevail (底力)', 'Hit & Away', 'Counter (カウンター)', 'Attacker'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Ingeniero otaku prodigio fascinado por conocer en persona a todos los mechas legendarios de SRW.' },
      { id: 'izuru-30', name: 'Izuru Hitachi', jp: 'ヒタチ・イズル', age: 16, rank: 'Líder Team Rabbits', faction: 'Team Rabbits / Dreikreuz', mainUnitId: 'red-five-30', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 184, rng: 180, hit: 206, evd: 214, def: 150, man: 172, sp: 140, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Heroic Instinct (ヒーロースキル)', 'Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Soñador decidido a convertirse en héroe al mando del Red Five.' },
      { id: 'guy-30', name: 'Guy Shishioh (Final)', jp: '獅子王凱', age: 29, rank: 'Evoluder (Final GaoGaiGar)', faction: 'GGG / Dreikreuz', mainUnitId: 'final-gaogaigar-30', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 196, rng: 154, hit: 194, evd: 176, def: 188, man: 176, sp: 144, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Courage / Yuusha (勇者)', 'Prevail (底力 Nv.9)', 'In-Fight (インファイト)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Comanda la forma más poderosa de la historia de GaoGaiGar junto a Mamoru y Kaidou.' },
      { id: 'jona-30', name: 'Jona Basta', jp: 'ヨナ・バシュタ', age: 25, rank: 'Piloto Narrative Gundam', faction: 'Luio & Co. / Dreikreuz', mainUnitId: 'narrative-30', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 172, rng: 182, hit: 204, evd: 204, def: 152, man: 170, sp: 136, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Newtype (ニュータイプ Nv.8)', 'Prevail (底力)', 'Shield Defense (シールド防御)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Sobreviviente de la caída de la colonia que busca salvar a sus amigos de infancia a bordo del Narrative Gundam.' },
      { id: 'deckerd-30', name: 'Deckerd & Yuuta Tomonaga', jp: 'デッカード & 友永勇太', age: 10, rank: 'Jefe Brave Police (J-Decker)', faction: 'Brave Police', mainUnitId: 'j-decker-30', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 186, rng: 164, hit: 196, evd: 184, def: 172, man: 174, sp: 140, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Courage / Yuusha (勇者)', 'Prevail (底力 Nv.8)', 'Support Defend (援護防御)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'El robot policía con corazón humano y su joven jefe Yuuta conquistan el corazón de Dreikreuz.' },
      { id: 'koji-30', name: 'Koji Kabuto (Infinitism)', jp: '兜甲児', age: 28, rank: 'Piloto Mazinkaiser Infinitism', faction: 'Instituto Fotónico', mainUnitId: 'mazinkaiser-inf-30', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 194, rng: 166, hit: 194, evd: 172, def: 190, man: 172, sp: 138, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Guard', 'Attacker'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Despierta al rediseñado Mazinkaiser Infinitism para proteger la Tierra.' },
      { id: 'suzaku-30', name: 'Suzaku Kururugi (Zero)', jp: '枢木スザク', age: 20, rank: 'Zero (Lancelot siN)', faction: 'Dreikreuz', mainUnitId: 'lancelot-sin-30', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'S' }, stats: { mel: 192, rng: 178, hit: 214, evd: 220, def: 158, man: 180, sp: 138, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Geass: Live! (ギアスの呪縛)', 'Prevail (底力 Nv.9)', 'Counter (カウンター)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Guts', sp: 20, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Comanda el Lancelot siN junto al regreso de Lelouch en el Gekka.' },
      { id: 'uso-30', name: 'Uso Ewin', jp: 'ウッソ・エヴィン', age: 13, rank: 'As Newtype Liga Militaire', faction: 'Dreikreuz', mainUnitId: 'v2-ab-30', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 178, rng: 188, hit: 212, evd: 216, def: 154, man: 178, sp: 140, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Newtype (ニュータイプ Nv.9)', 'Prevail (底力)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Uno de los pilotos más letales del 30° aniversario al mando del V2 Assault Buster.' },
      { id: 'daba-30', name: 'Daba Myroad', jp: 'ダバ・マイロード', age: 17, rank: 'Príncipe de Yaman (L-Gaim)', faction: 'Dreikreuz', mainUnitId: 'lgaim-mk2-30', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 174, rng: 182, hit: 202, evd: 204, def: 152, man: 170, sp: 134, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Prevail (底力)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', 'Hit & Away'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Luck', sp: 30, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Lidera la rebelión contra Poseidal con nuevas animaciones en HD.' },
      { id: 'hyouma-30', name: 'Hyouma Aoi', jp: '葵豹馬', age: 17, rank: 'Líder Equipo Combattler V', faction: 'Nambara Connection', mainUnitId: 'combattler-v-30', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 186, rng: 152, hit: 186, evd: 168, def: 174, man: 162, sp: 134, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Spirit', sp: 25, lv: 14 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Courage', sp: 55, lv: 35 }], bio: 'Encabeza al equipo de 5 pilotos del Combattler V en el 30° aniversario.' },
      { id: 'amuro-30', name: 'Amuro Ray', jp: 'アムロ・レイ', age: 29, rank: 'Capitán Londo Bell', faction: 'Dreikreuz', mainUnitId: 'nu-30', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 172, rng: 194, hit: 220, evd: 220, def: 156, man: 188, sp: 144, refNote: 'SRW 30 (HD, 2021)' }, skills: ['Newtype (ニュータイプ Nv.9)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Leyenda viva que conecta 30 años de historia desde SRW 1 hasta SRW 30.' }
    ],

    arcs: [
      {
        id: 'srw30-tas', label: 'Tactical Area Select: Campaña Abierta del 30° Aniversario',
        scenarios: [
          { id: 's30-01', num: 'Inicio', name: 'El Acorazado Dreisträger y Huckebein 30', boss: 'Vanguardia Quaestor', bm: 'Elige inicio Tierra (Edge/Gridman/J-Decker) o Espacio (Az/V Gundam/Majestic Prince).' },
          { id: 's30-mid', num: 'Arco Medio', name: 'Despertar del Huckebein 30th y Final GaoGaiGar', boss: 'Caruleum / Betterman', bm: 'Actualiza el laboratorio AOS y reúne a todos los héroes del 30° aniversario.' },
          { id: 's30-fin', num: 'Final', name: '30 Años de Futuro (Karl-Richter / Quaestors)', boss: 'Caruleum / Advent (Ver. Final)', bm: 'Defiende la libertad del futuro humano con Dreikreuz.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Tactical Area Select, AOS Upgrades y Expansión DLC (OG / Sakura Wars / Ultraman)',
      intro: 'SRW 30 rompió la estructura lineal clásica con misiones elegibles libremente, modo Auto-Battle y paquetes DLC con SRX, Cybuster, Alteisen Riese, Rein Weissritter, Ultraman, Sakura Wars y Dancouga.',
      carryOver: [
        'Conserva fondos, PP, MxP (AOS Upgrades), partes y registros de derribos.',
        'Incluye DLC oficial con Cybuster, SRX, Alteisen Riese, Rein Weissritter, Gundam Barbatos, Ultraman y Sakura Wars.'
      ],
      checklist: [
        { id: 's30-ng1', label: 'Evolucionar el Huckebein 30 a Huckebein 30th.' },
        { id: 's30-ng2', label: 'Desbloquear Final GaoGaiGar y ejecutar Goldion Finger.' },
        { id: 's30-ng3', label: 'Completar el laboratorio AOS del Dreisträger al 100%.' }
      ]
    },

    achievements: [
      { id: 's30-ach1', title: '30 Años de Acero', desc: 'Desbloquea el Huckebein 30th y dispara el Black Hole Cannon.', pts: 35, tier: 'Oro' },
      { id: 's30-ach2', title: '¡Access Flash!', desc: 'Combina a Full Powered Gridman con los 4 Assist Weapons.', pts: 25, tier: 'Plata' },
      { id: 's30-ach3', title: 'Goldion Finger', desc: 'Despierta a Final GaoGaiGar con 7 pilotos.', pts: 35, tier: 'Oro' },
      { id: 's30-ach4', title: 'Comandante Dreikreuz', desc: 'Completa Super Robot Wars 30.', pts: 50, tier: 'Platino' }
    ]
  };

  NS.SECRETS_DB.srw30 = [
    { id: 's30-sec-kaiser', name: 'Mazinkaiser (Infinitism)', category: 'Unidad', route: 'Misión Relic / Fotónica', triggerStage: 'Misión Secundaria Mazinkaiser', obtainStage: 'Tras completar la misión', prereqs: 'Completar las misiones de Mazinger Z Infinity y elevar el nivel de Koji Kabuto.', conditions: 'Desbloquear y completar la misión secundaria de prueba del Mazinkaiser Infinitism en el mapa mundial.', tacticalTips: 'Invierte MxP en el laboratorio AOS para abrir misiones Relic antes.', missConsequence: 'Koji permanece con Mazinger Z Infinity.', unitId: 'mazinkaiser-inf-30', status: 'Verified', source: 'SRW 30' },
    { id: 's30-sec-v2ab', name: 'V2 Assault Buster Gundam', category: 'Unidad', route: 'Misión Espacial Victory', triggerStage: 'Arco Zanscare', obtainStage: 'Misión Mejora V2', prereqs: 'Uso Ewin con alto contador de derribos y completar misiones de Liga Militaire.', conditions: 'Completar el evento de equipamiento Assault Buster tras derrotar a los comandantes de Zanscare.', tacticalTips: 'Usa a Uso en misiones de frente para llegar rápido a Ace.', missConsequence: 'Uso conserva el V2 base.', unitId: 'v2-ab-30', status: 'Verified', source: 'SRW 30' },
    { id: 's30-sec-phenex', name: 'Unicorn Gundam 03 Phenex + Full Armor Hyaku Shiki Kai', category: 'Unidad', route: 'Misiones Secundarias UC', triggerStage: 'Arco Gundam NT & Z', obtainStage: 'Misiones Secretas UC', prereqs: 'Cumplir derribos de Jona Basta, Amuro y Quattro.', conditions: 'Completar la cadena de misiones de Gundam Narrative y las pruebas de Anaheim Electronics.', tacticalTips: 'Revisa las misiones marcadas con estrella en el Tactical Area Select.', missConsequence: 'Pierdes dos de las mejores unidades Newtype del juego.', unitId: 'narrative-30', status: 'Verified', source: 'SRW 30' }
  ];

  NS.LORE_DB.storyActs.srw30 = [
    { act: 'ACTO I — EL ACORAZADO DREISTRÄGER', title: 'Libertad Táctica en el 30° Aniversario', chapters: 'Tactical Area Select', summary: 'Bajo el mando de Mitsuba Greyvalley, la flota Dreikreuz reúne a héroes de todo el cosmos —Gridman, Ernesti, Team Rabbits, Brave Police, GGG y los veteranos de Gundam y Mazinger— mientras los misteriosos Quaestors prueban el valor de la humanidad.' },
    { act: 'ACTO II — HUCKEBEIN 30TH Y EL MAÑANA', title: 'Treinta Años de Super Robot Wars', chapters: 'Clímax', summary: 'Con el despertar del Huckebein 30th y Final GaoGaiGar, Dreikreuz rompe el estancamiento impuesto por los Quaestors y celebra tres décadas de historia mecha.' }
  ];
  NS.LORE_DB.keyCharacters.srw30 = [
    { name: 'Edge & Az Sainklaus', role: 'Protagonista', faction: 'Dreikreuz', pilotId: 'edge-30', importance: 'Pilotos del Huckebein 30th.' },
    { name: 'Mitsuba Greyvalley', role: 'Protagonista', faction: 'Dreikreuz', pilotId: 'mitsuba-30', importance: 'Capitana del colosal acorazado Dreisträger.' },
    { name: 'Yuta Hibiki (Gridman)', role: 'Aliado Clave', faction: 'Gridman Alliance', pilotId: 'yuta-30', importance: 'Debut histórico de SSSS.GRIDMAN en SRW.' }
  ];
  NS.LORE_DB.factions.srw30 = [
    { name: 'Dreikreuz', type: 'Coalición Aliada', summary: 'Fuerza multinacional del 30° aniversario con base en el Dreisträger.' },
    { name: 'Quaestors', type: 'Antagonistas', summary: 'Civilización guerrera que busca imponer una paz forzada mediante el miedo.' }
  ];
  NS.LORE_DB.chronology.srw30 = [
    { era: '28 Oct 2021', title: 'Lanzamiento Mundial Simultáneo (PS4 / Switch / Steam)', desc: 'Primer Super Robot Wars lanzado oficialmente en Steam a nivel global.' }
  ];

  NS.GAMES_DB.srw30.units.forEach(function (u) {
    NS.UNIT_HISTORY['srw30:' + u.id] = { debut: 'Super Robot Wars 30 (2021)', development: 'Creado para celebrar el 30° aniversario con sistema Tactical Area Select y mejoras AOS.', campaignRole: u.lore, sagaLegacy: 'Hito histórico que abrió la franquicia de par en par al público mundial en PC y consolas.' };
  });
  NS.GAMES_DB.srw30.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['srw30:' + p.id] = { debut: 'Super Robot Wars 30 (2021)', background: 'Miembro clave de la flota Dreikreuz en el 30° aniversario.', campaignRole: p.bio, sagaLegacy: 'Símbolo de la expansión global de Super Robot Wars.' };
  });

  NS.COMBAT_DB.combinedAttacks.srw30 = [
    { name: 'Team Rabbits Formation Attack', participants: 'Red Five + Blue One + Purple Two + Rose Three + Gold Four', atk: 6900, range: '1-5', cost: '75 EN', req: 'Team Rabbits desplegados · Moral 130', effect: 'Asalto coordinado de los cinco ASHMB de Majestic Prince.', status: 'Verified' }
  ];
  NS.EXPECTED_COVERAGE.srw30 = { units: 14, pilots: 14, scenarios: 3, weapons: 32, parts: 20, secrets: 3, achievements: 4 };
})(window);
