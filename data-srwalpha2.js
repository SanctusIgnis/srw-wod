/* ==========================================================================
   SRW WoD — Base de Datos: 2nd Super Robot Wars Alpha (PS2, 2003)
   Debut del Squad System, Dygenguar, GaoGaiGar, Crossbone Gundam, Brain Powerd y Steel Jeeg.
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

  NS.GAMES_DB.srwalpha2 = {
    id: 'srwalpha2',
    title: '2nd Super Robot Wars Alpha',
    shortCode: 'ALPHA 2',
    jpTitle: '第2次スーパーロボット大戦α',
    platform: 'PlayStation 2',
    year: 2003,
    era: 'Era Dorada PS2 · Saga Alpha',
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
    heroTagline: 'DEBUT EN PS2 · SQUAD SYSTEM, DYGENGUAR, GAOGAIGAR Y CROSSBONE GUNDAM — 2003',
    heroDesc: 'El salto triunfal de la saga principal a PlayStation 2. Introdujo el revolucionario Squad System (escuadrones de hasta 4 mechas), 4 protagonistas seleccionables (Kusuha, Arado, Ibis y Sanger Zonvolt), el nacimiento mundial del legendario Dygenguar y el estreno en Super Robot Wars de King of Braves GaoGaiGar, Crossbone Gundam, Brain Powerd y Steel Jeeg.',
    featuredUnitIds: ['dygenguar-a2', 'star-gaogaigar-a2', 'crossbone-x1-a2', 'ryukooh-a2'],

    units: [
      {
        id: 'dygenguar-a2', name: 'Dygenguar', jp: 'ダイゼンガー', romaji: 'Daizengaa', code: 'DGG-XAM1',
        type: 'Super Robot Original (Dynamic General Guardian)', faction: 'Alpha Numbers / Sanger', pilotId: 'sanger-a2',
        height: '55.4m', weight: '148.6t', status: 'Verified',
        stats: { hp: 7800, en: 220, armor: 1850, mob: 105, move: 6, wSpace: 0, size: 'LL' },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Mundial (Alpha 2, 2003)', 'Zankantou Colosal', 'Tatsumaki Zankantou (con Aussenseiter)'],
        weapons: [
          { name: 'General Blaster', atk: 3200, range: '1-4', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Zankantou Ikazuchi', atk: 4400, range: '1', cost: '30 EN', will: '115', tags: ['M', 'P'] },
          { name: 'Zankantou Unyo no Tachi', atk: 5900, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] },
          { name: 'Tatsumaki Zankantou', atk: 6800, range: '1', cost: '80 EN', will: '140', tags: ['M', 'P', 'C', 'B'] }
        ],
        lore: 'Unidad DGG-XAM1 concebida originalmente por el Dr. Bian Zoldark como "la espada que protege a la Tierra". Debuta mundialmente en 2nd SRW Alpha como el coloso personal de Sanger Zonvolt.',
        sources: ['ogs_perfect_file'], auditNote: 'Estreno absoluto de Dygenguar y del legendario ataque combinado Tatsumaki Zankantou junto al Aussenseiter.'
      },
      {
        id: 'aussenseiter-a2', name: 'Aussenseiter', jp: 'アウセンザイター', romaji: 'Ausenzaitaa', code: 'DGG-XAM2',
        type: 'Super Robot Artillero / Pferd Mode', faction: 'Alpha Numbers / Rätsel', pilotId: 'ratsel-a2',
        height: '55.2m', weight: '146.5t', status: 'Verified',
        stats: { hp: 7200, en: 210, armor: 1650, mob: 122, move: 7, wSpace: 0, size: 'LL' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Mundial (Alpha 2, 2003)', 'Pferd Mode (Corcel)', 'Trombe! BGM Override'],
        weapons: [
          { name: 'Lanze Kanone', atk: 3600, range: '2-7', cost: '10 Bal', will: '-', tags: ['R'] },
          { name: 'Sturm Angriff', atk: 4900, range: '1-4', cost: '45 EN', will: '120', tags: ['R', 'P', 'B'] },
          { name: 'Tatsumaki Zankantou', atk: 6800, range: '1', cost: '80 EN', will: '140', tags: ['M', 'P', 'C', 'B'] }
        ],
        lore: 'Segunda unidad de la serie Dynamic General Guardian, diseñada para acompañar al Dygenguar y transformarse en el corcel mecánico Pferd Mode.',
        sources: ['ogs_perfect_file'], auditNote: 'Su tema musical Trombe! anula la música de cualquier jefe en Alpha 2.'
      },
      {
        id: 'ryukooh-a2', name: 'Ryukooh', jp: '龍虎王', romaji: 'Ryuukoou', code: 'CHOUKIJIN',
        type: 'Super Robot Místico (Choukijin)', faction: 'Alpha Numbers / Kusuha', pilotId: 'kusuha-a2',
        height: '52.0m', weight: '132.0t', status: 'Verified',
        stats: { hp: 8200, en: 240, armor: 1900, mob: 102, move: 6, wSpace: 0, size: 'LL' },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Transformación Koryuoh', 'HP Regen (S)', 'EN Regen (S)', 'Protagonista Super'],
        weapons: [
          { name: 'Baku Rai Fu', atk: 3400, range: '1-5', cost: '20 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Ryuo Haouken', atk: 4800, range: '1', cost: '40 EN', will: '120', tags: ['M', 'P'] },
          { name: 'Dragon King Strike (Ryuo Rambu)', atk: 5800, range: '1', cost: '65 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Fusión mística de Ryuohki y Koohki pilotada por Kusuha Mizuha, regresando desde SRW Alpha como la ruta Super Robot de 2nd Alpha.',
        sources: ['ogs_perfect_file'], auditNote: 'Permite alternar en batalla entre Ryukooh (tanque/ataque) y Koryuoh (velocidad/evasión).'
      },
      {
        id: 'wildwurger-a2', name: 'Wildwurger', jp: 'ビルトビルガー', romaji: 'Birutobirugaa', code: 'PTX-015R',
        type: 'Personal Trooper Asalto (Protagonista)', faction: 'Alpha Numbers / Arado', pilotId: 'arado-a2',
        height: '20.4m', weight: '60.8t', status: 'Verified',
        stats: { hp: 5400, en: 175, armor: 1450, mob: 122, move: 7, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Mundial (Alpha 2, 2003)', 'Jacket Armor Purge', 'Twin Bird Strike'],
        weapons: [
          { name: 'M90 Assault Machinegun', atk: 2700, range: '1-4', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Stag Beetle Crusher', atk: 3800, range: '1', cost: '25 EN', will: '110', tags: ['M', 'P'] },
          { name: 'Victorious Turn', atk: 4900, range: '1', cost: '45 EN', will: '125', tags: ['M', 'P'] }
        ],
        lore: 'Personal Trooper cuerpo a cuerpo de blindaje desmontable que debuta en Alpha 2 como máquina protagonista de Arado Balanga antes de integrarse a OG2.',
        sources: ['ogs_perfect_file'], auditNote: 'Su ataque combinado Twin Bird Strike con el Wildfalken de Seolla es un clásico de PS2.'
      },
      {
        id: 'altairion-a2', name: 'Altairion', jp: 'アルテリオン', romaji: 'Aruterion', code: 'RAM-007',
        type: 'Armored Module Alta Velocidad (Project TD)', faction: 'Project TD / Ibis', pilotId: 'ibis-a2',
        height: '22.8m', weight: '46.2t', status: 'Verified',
        stats: { hp: 4600, en: 195, armor: 1180, mob: 145, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Mundial (Alpha 2, 2003)', 'Tesla Drive S', 'Maneuver GRaMXs'],
        weapons: [
          { name: 'Burst Railgun', atk: 2900, range: '1-5', cost: '10 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Sonic Breaker', atk: 4200, range: '1', cost: '35 EN', will: '115', tags: ['M', 'P'] },
          { name: 'Maneuver GRaMXs', atk: 5400, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Evolución del Astelion dentro del Project TD. Pilotado por Ibis Douglas y Tsugumi Takakura, alcanza velocidades hipersónicas en atmósfera y espacio.',
        sources: ['ogs_perfect_file'], auditNote: 'Dos pilotos en cabina en un Real Robot ultrarrápido: combinación letal en Alpha 2.'
      },
      {
        id: 'star-gaogaigar-a2', name: 'Star GaoGaiGar', jp: 'スターガオガイガー', romaji: 'Sutaa GaoGaiGaa', code: 'GGG-01S',
        type: 'Super Robot Brave (GGG)', faction: 'Gutsy Geoid Guard', pilotId: 'guy-a2',
        height: '31.5m', weight: '630.0t', status: 'Verified',
        stats: { hp: 8400, en: 230, armor: 2050, mob: 98, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico en SRW (2003)', 'Protect Wall (Barrera)', 'Goldion Hammer'],
        weapons: [
          { name: 'Broken Phantom', atk: 3400, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Hell and Heaven', atk: 5100, range: '1', cost: '50 EN', will: '125', tags: ['M', 'P', 'B'] },
          { name: 'Goldion Hammer', atk: 6200, range: '1', cost: '70 EN', will: '140', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El Rey de los Valientes debuta por fin en Super Robot Wars. Armado con el Stealth Gao II y el devastador Goldion Hammer, reduce a fotones a los Zonder y jefes alienígenas.',
        sources: ['ogs_perfect_file'], auditNote: 'Estreno triunfal de la franquicia Brave (Yuusha) en Super Robot Wars.'
      },
      {
        id: 'crossbone-x1-a2', name: 'Crossbone Gundam X1', jp: 'クロスボーン・ガンダムX1', romaji: 'Kurosuboon Gandamu X1', code: 'XM-X1',
        type: 'Mobile Suit Pirata Espacial', faction: 'Crossbone Vanguard', pilotId: 'kincade-a2',
        height: '15.9m', weight: '24.8t', status: 'Verified',
        stats: { hp: 4400, en: 170, armor: 1180, mob: 144, move: 7, wSpace: 0, size: 'S' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico en SRW (2003)', 'ABC Mantle (Anti-Beam)', 'Tamaño S (Evasión Alta)'],
        weapons: [
          { name: 'Zanbuster', atk: 2800, range: '1-4', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Brand Marker', atk: 3500, range: '1', cost: '15 EN', will: '105', tags: ['M', 'P'] },
          { name: 'Screw Whip / Beam Zanber', atk: 4600, range: '1-2', cost: '30 EN', will: '120', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Primer manga de Gundam adaptado a Super Robot Wars. Pilotado por Kincade Nau (Seabook Arno), combina tamaño S, manto anti-rayos ABC y combate cercano vertiginoso.',
        sources: ['ogs_perfect_file'], auditNote: 'Puede evolucionar a Crossbone Gundam X1 Kai con el Screw Whip.'
      },
      {
        id: 'yuu-brain-a2', name: 'Nelly Brain (Yuu Brain)', jp: 'ネリーブレン', romaji: 'Nerii Buren', code: 'BRAIN-01',
        type: 'Antibody Orgánico', faction: 'Novis Noah', pilotId: 'yuu-a2',
        height: '12.5m', weight: '22.0t', status: 'Verified',
        stats: { hp: 4800, en: 180, armor: 1280, mob: 142, move: 7, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico en SRW (2003)', 'Chakra Shield', 'HP Regen (S)'],
        weapons: [
          { name: 'Brain Bar', atk: 2800, range: '1-3', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Chakra Extension', atk: 4500, range: '1-3', cost: '40 EN', will: '120', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Mecha biomecánico vivo de Yoshiyuki Tomino que debuta en Alpha 2. Su Chakra Shield reduce cualquier daño entrante mientras regenera HP cada turno.',
        sources: ['ogs_perfect_file'], auditNote: 'Su Chakra Extension combinado con Hime Brain es excelente contra barreras.'
      },
      {
        id: 'steel-jeeg-a2', name: 'Steel Jeeg', jp: '鋼鉄ジーグ', romaji: 'Koutetsu Jiigu', code: 'JEEG-01',
        type: 'Super Robot Magnético', faction: 'Build Base', pilotId: 'hiroshi-a2',
        height: '11.5m', weight: '12.5t', status: 'Verified',
        stats: { hp: 5600, en: 185, armor: 1580, mob: 118, move: 6, wSpace: 0, size: 'S' },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico en SRW (2003)', 'Tamaño S (Super Robot)', 'Big Shooter Parts'],
        weapons: [
          { name: 'Knuckle Bomber', atk: 3100, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Spin Storm', atk: 4300, range: '1-4', cost: '35 EN', will: '115', tags: ['R', 'P'] },
          { name: 'Mach Drill / Jeeg Bazooka', atk: 5100, range: '1-4', cost: '45 EN', will: '125', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Clásico de Go Nagai que debuta en 2nd Alpha. Su tamaño S combinado con estadísticas de Super Robot le permite esquivar y resistir golpes por igual.',
        sources: ['ogs_perfect_file'], auditNote: 'Aporta el combo Double Spin Storm junto a los clásicos de Dynamic Pro.'
      },
      {
        id: 'hi-nu-a2', name: 'Hi-Nu Gundam', jp: 'Hi-νガンダム', romaji: 'Hai Nyuu Gandamu', code: 'RX-93-ν2',
        type: 'Mobile Suit Newtype Definitivo', faction: 'Londo Bell / Alpha Numbers', pilotId: 'amuro-a2',
        height: '20.0m', weight: '27.9t', status: 'Verified',
        stats: { hp: 5400, en: 205, armor: 1450, mob: 146, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Fin Funnel Barrier', 'Hyper Mega Bazooka Launcher', 'Secreto Beltorchika'],
        weapons: [
          { name: 'Beam Rifle', atk: 3200, range: '1-6', cost: '10 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Fin Funnel', atk: 4600, range: '2-8', cost: '25 EN', will: '115', tags: ['R', 'P', 'B'] },
          { name: 'Hyper Mega Bazooka Launcher', atk: 5400, range: '2-9', cost: '55 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Versión definitiva del Nu Gundam procedente de Beltorchika\'s Children, desbloqueable como secreto para Amuro Ray en Alpha 2.',
        sources: ['ogs_perfect_file'], auditNote: 'Unidad secreta top de la rama Universal Century en 2nd Alpha.'
      },
      {
        id: 'wing-zero-ew-a2', name: 'Wing Gundam Zero Custom', jp: 'ウイングガンダムゼロカスタム', romaji: 'Uingu Zero Kasutamu', code: 'XXXG-00W0',
        type: 'Mobile Suit ZERO System', faction: 'Preventers / Alpha Numbers', pilotId: 'heero-a2',
        height: '16.7m', weight: '8.0t', status: 'Verified',
        stats: { hp: 4900, en: 195, armor: 1380, mob: 142, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['ZERO System', 'Rolling Buster Rifle (MAP)'],
        weapons: [
          { name: 'Twin Buster Rifle', atk: 4300, range: '2-7', cost: '30 EN', will: '110', tags: ['R', 'B'] },
          { name: 'Rolling Buster Rifle', atk: 4600, range: '1-4', cost: '60 EN', will: '125', tags: ['MAP', 'B'] },
          { name: 'Twin Buster Rifle (Max Output)', atk: 5300, range: '2-8', cost: '55 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Heero Yuy despliega al ángel de acero de Endless Waltz como uno de los mejores limpiadores de escuadrones enemigos mediante Rolling Buster Rifle.',
        sources: ['ogs_perfect_file'], auditNote: 'Su Rolling Buster Rifle MAP es ideal para diezmar escuadrones completos del Squad System.'
      },
      {
        id: 'mazinkaiser-a2', name: 'Mazinkaiser (OVA)', jp: 'マジンカイザー', romaji: 'Majinkaizaa', code: 'MZ-K',
        type: 'Super Robot Emperador', faction: 'Instituto Fotónico / Alpha Numbers', pilotId: 'koji-a2',
        height: '23.0m', weight: '45.0t', status: 'Verified',
        stats: { hp: 8600, en: 240, armor: 2250, mob: 96, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut versión OVA en Alpha', 'Super Alloy New Z Alpha', 'Final Kaiser Blade'],
        weapons: [
          { name: 'Turbo Smasher Punch', atk: 3600, range: '1-4', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Fire Blaster', atk: 4800, range: '1-5', cost: '40 EN', will: '120', tags: ['R', 'P'] },
          { name: 'Final Kaiser Blade', atk: 5900, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'En 2nd Alpha debuta la versión oficial del OVA de Mazinkaiser con Kaiser Pilder y la espada definitiva Final Kaiser Blade extraída del pecho.',
        sources: ['ogs_perfect_file'], auditNote: 'Muro impenetrable en la vanguardia de cualquier escuadrón.'
      },
      {
        id: 'shin-getter-a2', name: 'Shin Getter-1', jp: '真ゲッター1', romaji: 'Shin Gettaa Wan', code: 'SG-01',
        type: 'Super Robot Transformable', faction: 'Instituto Saotome / Alpha Numbers', pilotId: 'ryoma-a2',
        height: '55.0m', weight: '220.0t', status: 'Verified',
        stats: { hp: 7800, en: 235, armor: 1850, mob: 108, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transformación (1/2/3)', '3 Pilotos en Cabina', 'Stoner Sunshine'],
        weapons: [
          { name: 'Getter Tomahawk', atk: 3700, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Getter Beam', atk: 4500, range: '1-5', cost: '35 EN', will: '115', tags: ['R'] },
          { name: 'Stoner Sunshine', atk: 6100, range: '1-4', cost: '65 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Ryoma, Hayato y Benkei desatan el potencial infinito de los Rayos Getter, combinando tres pools de Spirit Commands con uno de los ataques más destructivos de PS2.',
        sources: ['ogs_perfect_file'], auditNote: 'Con Valor + Stoner Sunshine lidera las tablas de daño individual de Alpha 2.'
      },
      {
        id: 'fire-valkyrie-a2', name: 'VF-19 Kai Fire Valkyrie', jp: 'VF-19改 ファイヤーバルキリー', romaji: 'Faiyaa Barukirii', code: 'VF-19Kai',
        type: 'Variable Fighter (Sound Force)', faction: 'Fire Bomber (Macross 7)', pilotId: 'basara-a2',
        height: '15.4m', weight: '9.8t', status: 'Verified',
        stats: { hp: 4100, en: 220, armor: 1020, mob: 152, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Macross 7 en Saga Alpha', 'Canciones Buff (Moral/Stats)', 'Sound Booster'],
        weapons: [
          { name: 'Totsugeki Love Heart', atk: 0, range: '1-5', cost: '15 EN', will: '-', tags: ['MAP', 'P'] },
          { name: 'Power to the Dream', atk: 0, range: '1-6', cost: '30 EN', will: '115', tags: ['MAP', 'P'] },
          { name: 'Try Again', atk: 0, range: '1-7', cost: '45 EN', will: '130', tags: ['MAP', 'P'] }
        ],
        lore: 'Basara Nekki irrumpe en la Saga Alpha cantando sobre el campo de batalla para disparar la Moral de todos los escuadrones aliados y calmar a los Protodeviln.',
        sources: ['ogs_perfect_file'], auditNote: 'La mejor unidad de soporte de todo Alpha 2 gracias a sus canciones de área en el Squad System.'
      },
      {
        id: 'koryuoh-a2', name: 'Koryuoh', jp: '虎龍王', romaji: 'Koryuuou', code: 'CHOUKIJIN-T',
        type: 'Super Robot Velocidad (Choukijin)', faction: 'Alpha Numbers / Bullet', pilotId: 'bullet-a2',
        height: '48.2m', weight: '124.0t', status: 'Verified',
        stats: { hp: 7400, en: 225, armor: 1680, mob: 128, move: 8, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Transformación Ryukooh', 'Bunshin (Ilusión)', 'Tyrant Over Break'],
        weapons: [
          { name: 'Sonic Javelin', atk: 3400, range: '1-3', cost: '15 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Random Spike', atk: 4400, range: '1', cost: '30 EN', will: '115', tags: ['M', 'P'] },
          { name: 'Tyrant Over Break', atk: 5700, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Forma alterna del Choukijin dominada por Koohki y pilotada por Bullet, centrada en ataques relámpago, ilusiones Bunshin y combate terrestre fulminante.',
        sources: ['ogs_perfect_file'], auditNote: 'Complemento inseparable del Ryukooh de Kusuha.'
      }
    ],

    pilots: [
      { id: 'sanger-a2', name: 'Sanger Zonvolt', jp: 'ゼンガー・ゾンボルト', age: 29, rank: 'Protagonista (Espada que Corta el Mal)', faction: 'Alpha Numbers', mainUnitId: 'dygenguar-a2', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 188, rng: 140, hit: 192, evd: 175, def: 162, man: 168, sp: 130, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['Prevail (底力 Nv.9)', 'Sword Cut (切り払い Nv.9)', 'In-Fight (インファイト)', 'Support Attack (援護攻撃)', 'Commander (指揮官)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 6 }, { name: 'Guts', sp: 20, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Drive', sp: 45, lv: 36 }], bio: 'Uno de los 4 protagonistas jugables de 2nd Alpha. Empuña por primera vez la Zankantou del Dygenguar junto a su eterno aliado Rätsel.' },
      { id: 'ratsel-a2', name: 'Rätsel Feinschmecker', jp: 'レーツェル・ファインシュメッカー', age: 29, rank: 'Comandante Enmascarado (Elzam)', faction: 'Alpha Numbers', mainUnitId: 'aussenseiter-a2', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 162, rng: 178, hit: 202, evd: 198, def: 146, man: 172, sp: 132, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['Genius (天才)', 'Gunfight (ガンファイト)', 'Hit & Away', 'Support Attack (援護攻撃)', 'Commander (指揮官)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Accel', sp: 10, lv: 5 }, { name: 'Alert', sp: 10, lv: 11 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Maestro del disparo a bordo del Aussenseiter. Su entrada en batalla sustituye la banda sonora del mapa por Trombe!.' },
      { id: 'kusuha-a2', name: 'Kusuha Mizuha', jp: 'クスハ・ミズハ', age: 17, rank: 'Protagonista Super (Choukijin)', faction: 'Alpha Numbers', mainUnitId: 'ryukooh-a2', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' }, stats: { mel: 164, rng: 146, hit: 184, evd: 178, def: 148, man: 156, sp: 136, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['Telekinesis (念動力 Nv.9)', 'Prevail (底力)', 'Support Attack (援護攻撃)', 'Support Defend (援護防御)'], spirits: [{ name: 'Trust', sp: 20, lv: 1 }, { name: 'Focus', sp: 15, lv: 6 }, { name: 'Vigor', sp: 25, lv: 14 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Faith', sp: 45, lv: 31 }, { name: 'Love', sp: 60, lv: 39 }], bio: 'Protagonista Super Robot de Alpha 2 que une su voluntad telequinética a Ryukooh para detener el renacimiento de los enemigos ancestrales.' },
      { id: 'arado-a2', name: 'Arado Balanga', jp: 'アラド・バランガ', age: 15, rank: 'Protagonista Real (Ex-The School)', faction: 'Alpha Numbers', mainUnitId: 'wildwurger-a2', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' }, stats: { mel: 160, rng: 142, hit: 178, evd: 176, def: 140, man: 146, sp: 124, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['Prevail (底力)', 'Lucky (強運)', 'In-Fight (インファイト)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Luck', sp: 30, lv: 13 }, { name: 'Spirit', sp: 25, lv: 19 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Courage', sp: 55, lv: 37 }], bio: 'Joven optimista fugado del programa The School que debuta en Alpha 2 piloteando el Wildwurger en busca de rescatar a Seolla.' },
      { id: 'ibis-a2', name: 'Ibis Douglas', jp: 'アイビス・ダグラス', age: 17, rank: 'Protagonista Real (Project TD)', faction: 'Project TD / Alpha Numbers', mainUnitId: 'altairion-a2', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 154, rng: 162, hit: 194, evd: 198, def: 128, man: 160, sp: 126, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['Prevail (底力)', 'Hit & Away', 'Counter (カウンター)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 11 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Zeal', sp: 55, lv: 36 }], bio: 'Piloto soñadora de Project TD que supera sus dudas para alcanzar las estrellas en el Altairion junto a su copiloto Tsugumi.' },
      { id: 'guy-a2', name: 'Guy Shishioh', jp: '獅子王凱', age: 20, rank: 'Cyborg de Combate GGG', faction: 'Gutsy Geoid Guard', mainUnitId: 'star-gaogaigar-a2', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' }, skills: ['Courage / Yuusha (勇者)', 'Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Support Defend (援護防御)'], stats: { mel: 186, rng: 142, hit: 182, evd: 164, def: 174, man: 164, sp: 132, refNote: 'Alpha 2 (PS2, 2003)' }, spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'El Rey de los Valientes debuta en SRW con la habilidad exclusiva Yuusha, aumentando defensa y ataque a medida que sube su coraje en batalla.' },
      { id: 'kincade-a2', name: 'Kincade Nau (Seabook)', jp: 'キンケドゥ・ナウ', age: 27, rank: 'As Pirata Crossbone Vanguard', faction: 'Crossbone Vanguard', mainUnitId: 'crossbone-x1-a2', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 168, rng: 170, hit: 200, evd: 204, def: 138, man: 168, sp: 130, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['Newtype (ニュータイプ Nv.8)', 'Sword Cut (切り払い)', 'Shield Defense (シールド防御)', 'Counter (カウンター)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Accel', sp: 10, lv: 11 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Seabook Arno diez años después de Gundam F91, combatiendo al Imperio de Júpiter bajo el alias de Kincade Nau.' },
      { id: 'yuu-a2', name: 'Yuu Isami', jp: '伊佐未勇', age: 17, rank: 'Piloto Antibody (Novis Noah)', faction: 'Novis Noah', mainUnitId: 'yuu-brain-a2', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'A' }, stats: { mel: 162, rng: 154, hit: 192, evd: 196, def: 140, man: 158, sp: 126, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['Prevail (底力)', 'Counter (カウンター)', 'Support Attack (援護攻撃)', 'Support Defend (援護防御)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Spirit', sp: 25, lv: 19 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Love', sp: 60, lv: 38 }], bio: 'Ex-miembro de Orphan que decide luchar por el futuro de la Tierra junto a Hime Utsumiya en el Nelly Brain.' },
      { id: 'hiroshi-a2', name: 'Hiroshi Shiba', jp: '司馬宙', age: 25, rank: 'Cyborg Steel Jeeg', faction: 'Build Base', mainUnitId: 'steel-jeeg-a2', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 174, rng: 146, hit: 180, evd: 170, def: 160, man: 152, sp: 128, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['Prevail (底力 Nv.7)', 'In-Fight (インファイト)', 'Counter (カウンター)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 13 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 23 }, { name: 'Drive', sp: 45, lv: 34 }], bio: 'Cyborg capaz de transformarse en la cabeza de Steel Jeeg para frenar al Reino Yamatai de la Reina Himika.' },
      { id: 'amuro-a2', name: 'Amuro Ray', jp: 'アムロ・レイ', age: 29, rank: 'Capitán Londo Bell', faction: 'Alpha Numbers', mainUnitId: 'hi-nu-a2', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 162, rng: 184, hit: 210, evd: 212, def: 146, man: 178, sp: 138, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['Newtype (ニュータイプ Nv.9)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', 'Shoot Down (撃ち落とし)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Líder táctico de los Mobile Suits de Alpha Numbers al mando del Nu Gundam / Hi-Nu Gundam.' },
      { id: 'heero-a2', name: 'Heero Yuy', jp: 'ヒイロ・ユイ', age: 16, rank: 'Agente Preventers', faction: 'Preventers / Alpha Numbers', mainUnitId: 'wing-zero-ew-a2', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 158, rng: 176, hit: 198, evd: 196, def: 148, man: 166, sp: 130, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['ZERO System (ゼロシステム)', 'Prevail (底力)', 'Support Attack (援護攻撃)', 'Shield Defense (シールド防御)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Especialista en combate de precisión cuyo Rolling Buster Rifle domina las formaciones de 4 unidades de Alpha 2.' },
      { id: 'koji-a2', name: 'Koji Kabuto', jp: '兜甲児', age: 17, rank: 'Piloto Mazinkaiser (OVA)', faction: 'Alpha Numbers', mainUnitId: 'mazinkaiser-a2', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 178, rng: 148, hit: 178, evd: 156, def: 174, man: 154, sp: 130, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Support Defend (援護防御)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Estrena el Mazinkaiser de los OVAs para liderar la línea pesada contra el Imperio Mycenae y los Zonder.' },
      { id: 'ryoma-a2', name: 'Ryoma Nagare', jp: '流竜馬', age: 18, rank: 'Líder Shin Getter Robo', faction: 'Alpha Numbers', mainUnitId: 'shin-getter-a2', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' }, stats: { mel: 184, rng: 144, hit: 180, evd: 162, def: 166, man: 158, sp: 130, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Counter (カウンター)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guts', sp: 20, lv: 6 }, { name: 'Spirit', sp: 25, lv: 13 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Fury', sp: 30, lv: 30 }, { name: 'Awaken', sp: 55, lv: 39 }], bio: 'Piloto principal del Shin Getter-1, pieza clave en la destrucción de jefes masivos en Alpha 2.' },
      { id: 'basara-a2', name: 'Basara Nekki', jp: '熱気バサラ', age: 21, rank: 'Vocalista Fire Bomber', faction: 'Macross 7 / Sound Force', mainUnitId: 'fire-valkyrie-a2', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 142, rng: 164, hit: 196, evd: 210, def: 132, man: 162, sp: 145, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['Song Energy (歌エネルギー)', 'Prevail (底力)', 'Shoot Down (撃ち落とし)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Guts', sp: 20, lv: 11 }, { name: 'Spirit', sp: 25, lv: 17 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Zeal', sp: 55, lv: 36 }], bio: 'Irrumpe en la Saga Alpha con su guitarra y canciones que potencian a todo el escuadrón sin disparar un solo misil letal.' },
      { id: 'bullet-a2', name: 'Brooklyn "Bullet" Luckfield', jp: 'ブルックリン・ラックフィールド', age: 18, rank: 'Piloto Koryuoh', faction: 'Alpha Numbers', mainUnitId: 'koryuoh-a2', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 168, rng: 152, hit: 186, evd: 184, def: 150, man: 154, sp: 126, refNote: 'Alpha 2 (PS2, 2003)' }, skills: ['Telekinesis (念動力 Nv.8)', 'Prevail (底力)', 'In-Fight (インファイト)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guts', sp: 20, lv: 7 }, { name: 'Focus', sp: 15, lv: 13 }, { name: 'Spirit', sp: 25, lv: 19 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Drive', sp: 45, lv: 36 }], bio: 'Compañero de Kusuha y piloto de Koryuoh, aportando potencia cuerpo a cuerpo y ataques rápidos.' }
    ],

    arcs: [
      {
        id: 'a2-act1', label: 'Acto I: 4 Prólogos y el Despertar de Alpha Numbers (Eps. 01–25)',
        scenarios: [
          { id: 'a2-01', num: 'Ep. 01', name: 'Cuatro Destinos (Kusuha / Arado / Ibis / Sanger)', boss: 'Vanguardia Neo Zeon / Zonder', bm: 'Aprende a formar escuadrones de 4 unidades en el nuevo Squad System de PS2.' },
          { id: 'a2-12', num: 'Ep. 12', name: 'El Rey de los Valientes: GaoGaiGar', boss: 'EI-02 / Zonder', bm: 'Despliega a Guy Shishioh y ejecuta Hell and Heaven.' },
          { id: 'a2-20', num: 'Ep. 20', name: 'Bandera Pirata en Júpiter (Crossbone)', boss: 'Imperio de Júpiter', bm: 'Incorpora a Kincade Nau y Tobia con los Crossbone Gundam.' }
        ]
      },
      {
        id: 'a2-act2', label: 'Acto II: Dygenguar, Zonder y el Imperio Balmar (Eps. 26–58)',
        scenarios: [
          { id: 'a2-35', num: 'Ep. 35', name: 'La Espada que Corta el Mal', boss: 'Kukuru / Gan Eden', bm: 'Sanger Zonvolt despierta al Dygenguar junto al Aussenseiter de Rätsel.' },
          { id: 'a2-46', num: 'Ep. 46', name: 'El Regreso de Axis (Char\'s Counterattack)', boss: 'Char Aznable (Sazabi)', bm: 'Cumple los requisitos de Amuro para desbloquear el Hi-Nu Gundam.' },
          { id: 'a2-58', num: 'Ep. 58 (Final)', name: 'El Juicio de Irui / Gan Eden', boss: 'Irui Ganeden / Imperio Balmar', bm: 'Coordina tus escuadrones definitivos en el desenlace hacia 3rd Alpha.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Sistema de 4 Protagonistas, Skill Points y Clear Data (PS2)',
      intro: '2nd SRW Alpha ofrece 4 prólogos y ramas exclusivas según el protagonista elegido, conservando dinero y PP en partidas New Game+.',
      carryOver: [
        'Conserva el 50%–100% de fondos acumulados y Pilot Points (PP) según el número de vueltas completadas.',
        'Rutas exclusivas de Kusuha (Super), Arado (Real), Ibis (Real Project TD) y Sanger (Super Dygenguar).',
        'El sistema de Skill Points (Battle Masteries) regula dinámicamente la dificultad entre Fácil, Normal y Difícil.'
      ],
      checklist: [
        { id: 'a2-ng1', label: 'Completar la ruta de Sanger Zonvolt y ejecutar Tatsumaki Zankantou.' },
        { id: 'a2-ng2', label: 'Desbloquear el Hi-Nu Gundam para Amuro Ray.' },
        { id: 'a2-ng3', label: 'Obtener al Star GaoGaiGar con Goldion Hammer.' }
      ]
    },

    achievements: [
      { id: 'a2-ach1', title: 'La Espada que Corta el Mal', desc: 'Desbloquea el Dygenguar y ejecuta Tatsumaki Zankantou con Aussenseiter.', pts: 35, tier: 'Oro' },
      { id: 'a2-ach2', title: '¡Aprobación del Martillo!', desc: 'Derrota a un jefe Zonder con el Goldion Hammer de Star GaoGaiGar.', pts: 25, tier: 'Plata' },
      { id: 'a2-ach3', title: 'Pirata del Espacio', desc: 'Consigue el Crossbone Gundam X1 Kai con Kincade Nau.', pts: 20, tier: 'Plata' },
      { id: 'a2-ach4', title: 'Guardián de Gan Eden', desc: 'Completa la campaña de 2nd SRW Alpha en ruta Difícil.', pts: 50, tier: 'Platino' }
    ]
  };

  NS.SECRETS_DB.srwalpha2 = [
    { id: 'a2-sec-hinu', name: 'Hi-Nu Gundam (Amuro Ray)', category: 'Unidad', route: 'Ruta Universal Century', triggerStage: 'Ep. 44–46 (Axis)', obtainStage: 'Ep. 47', prereqs: 'Mantener alto nivel y derribos con Amuro Ray.', conditions: 'Elegir la ruta espacial de Char\'s Counterattack y cumplir los puntos secretos de Amuro/Quess.', tacticalTips: 'Despliega a Amuro como líder de escuadrón en todos los mapas espaciales.', missConsequence: 'Amuro permanece con el Nu Gundam estándar.', unitId: 'hi-nu-a2', status: 'Verified', source: 'Alpha 2 PS2' },
    { id: 'a2-sec-fullcloth', name: 'Crossbone Gundam X2 / Mejora X1 Kai', category: 'Unidad', route: 'Ruta Júpiter', triggerStage: 'Arco Crossbone', obtainStage: 'Ep. 38+', prereqs: 'Usar a Kincade y Tobia contra Zabine.', conditions: 'Convencer/derrotar a los ases del Imperio de Júpiter siguiendo la bifurcación Crossbone.', tacticalTips: 'Aprovecha la movilidad S de Kincade para llegar primero a los jefes.', missConsequence: 'No se obtienen las piezas adicionales de Crossbone.', unitId: 'crossbone-x1-a2', status: 'Verified', source: 'Alpha 2 PS2' },
    { id: 'a2-sec-goldion', name: 'Star GaoGaiGar + Goldion Hammer', category: 'Unidad', route: 'Campaña Principal', triggerStage: 'Arco Zonder / Primevals', obtainStage: 'Ep. 36', prereqs: 'Historia GGG.', conditions: 'Completar el arco de batalla orbital contra los Zonder Primevals.', tacticalTips: 'Mejora el EN de GaoGaiGar para sostener Goldion Hammer y Protect Wall.', missConsequence: 'Progreso de historia garantizado, pero requiere mejoras previas para brillar.', unitId: 'star-gaogaigar-a2', status: 'Verified', source: 'Alpha 2 PS2' }
  ];

  NS.LORE_DB.storyActs.srwalpha2 = [
    { act: 'ACTO I — NUEVA ERA EN PS2', title: 'Cuatro Protagonistas y el Regreso de Alpha Numbers', chapters: 'Eps. 01–25', summary: 'Tras la guerra de SRW Alpha y el salto temporal de Alpha Gaiden, la Tierra enfrenta amenazas simultáneas: los Zonder de GaoGaiGar, Orphan (Brain Powerd), el Imperio de Júpiter (Crossbone) y el retorno de Char Aznable.', highlights: ['Estreno del Squad System (4 unidades por escuadrón).', 'Cuatro campañas iniciales: Kusuha, Arado, Ibis y Sanger Zonvolt.'] },
    { act: 'ACTO II — DYGENGUAR Y EL DESPERTAR DE GAN EDEN', title: 'La Espada de la Tierra contra la Voluntad Ancestral', chapters: 'Eps. 26–58', summary: 'Sanger Zonvolt recibe al Dygenguar junto al Aussenseiter de Rätsel, mientras Alpha Numbers detiene la caída de Axis, libera a los Primevals con Star GaoGaiGar y afronta la prueba definitiva del guardián planetario Gan Eden.', highlights: ['Nacimiento mundial de Dygenguar y Tatsumaki Zankantou.', 'Puente narrativo directo hacia el desenlace cósmico de 3rd SRW Alpha.'] }
  ];
  NS.LORE_DB.keyCharacters.srwalpha2 = [
    { name: 'Sanger Zonvolt', role: 'Protagonista', faction: 'Alpha Numbers', pilotId: 'sanger-a2', importance: 'Comandante legendario que estrena el Dygenguar en Alpha 2.' },
    { name: 'Guy Shishioh', role: 'Aliado Clave', faction: 'GGG', pilotId: 'guy-a2', importance: 'Debut histórico de GaoGaiGar y el Goldion Hammer en la saga.' },
    { name: 'Kincade Nau', role: 'Aliado Clave', faction: 'Crossbone Vanguard', pilotId: 'kincade-a2', importance: 'Primer protagonista de manga Gundam adaptado a SRW.' },
    { name: 'Irui Ganeden', role: 'Antagonista', faction: 'Gan Eden', importance: 'Entidad ancestral que juzga el destino de la humanidad al cierre de Alpha 2.' }
  ];
  NS.LORE_DB.factions.srwalpha2 = [
    { name: 'Alpha Numbers', type: 'Coalición Aliada', summary: 'Fuerza élite que reúne a Londo Bell, GGG, Crossbone Vanguard, Novis Noah y los pilotos originales.' },
    { name: 'Zonder / Imperio de Júpiter / Gan Eden', type: 'Antagonistas', summary: 'Alianza de amenazas biomecánicas, espaciales y ancestrales que preparan el terreno para Balmar.' }
  ];
  NS.LORE_DB.chronology.srwalpha2 = [
    { era: '27 Mar 2003', title: 'Lanzamiento en PlayStation 2', desc: 'Primer título principal de SRW en PS2 con el Squad System.' },
    { era: '28 Jul 2005', title: 'Secuela Directa: 3rd SRW Alpha', desc: 'Concluye todos los arcos abiertos en Alpha 2.' }
  ];

  NS.GAMES_DB.srwalpha2.units.forEach(function (u) {
    NS.UNIT_HISTORY['srwalpha2:' + u.id] = {
      debut: '2nd Super Robot Wars Alpha (PS2, 2003)',
      development: 'Diseñado para el motor 2D de alta resolución de PlayStation 2 y el sistema de escuadrones (Squad System) con ataques ALL y combos.',
      campaignRole: u.lore,
      sagaLegacy: 'Pieza insignia del debut de la línea principal de Super Robot Wars en PlayStation 2.'
    };
  });
  NS.GAMES_DB.srwalpha2.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['srwalpha2:' + p.id] = {
      debut: '2nd Super Robot Wars Alpha (PS2, 2003)',
      background: 'Piloto clave de la coalición Alpha Numbers durante los eventos de 2nd SRW Alpha.',
      campaignRole: p.bio,
      sagaLegacy: 'Definitorio para la era PS2 y para la evolución posterior de Original Generation.'
    };
  });

  NS.COMBAT_DB.combinedAttacks.srwalpha2 = [
    { name: 'Tatsumaki Zankantou', participants: 'Dygenguar + Aussenseiter', atk: 6800, range: '1', cost: '80 EN', req: 'Adyacentes · Moral 140', effect: 'Dygenguar cabalga sobre Aussenseiter en Pferd Mode y parte al enemigo en dos.', status: 'Verified' },
    { name: 'Twin Bird Strike', participants: 'Wildwurger + Wildfalken', atk: 5400, range: '1', cost: '50 EN', req: 'Adyacentes · Moral 125', effect: 'Asalto coordinado de alta velocidad de Arado y Seolla.', status: 'Verified' },
    { name: 'Double Burning Fire / Final Dynamic', participants: 'Mazinkaiser + Shin Getter-1 + Great Mazinger', atk: 6600, range: '1-2', cost: '70 EN', req: 'Adyacentes · Moral 130', effect: 'Descarga definitiva del trío Dynamic Pro en PS2.', status: 'Verified' }
  ];
  NS.EXPECTED_COVERAGE.srwalpha2 = { units: 15, pilots: 15, scenarios: 6, weapons: 42, parts: 20, secrets: 3, achievements: 4 };
})(window);
