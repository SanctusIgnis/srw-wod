/* =============================================================================
 * SRW WoD — BASE DE DATOS DE SUPER ROBOT WARS: ORIGINAL GENERATION 2 (GBA, 2005)
 * Incluye: 28 Unidades clave (debuts, evoluciones, secretos y jefes), 24 Pilotos,
 * los 43 Escenarios y Battle Masteries, 16 Secretos GBA verificados, Archivo
 * Histórico y Biográfico completo, Recomendaciones tácticas, NG+ / EX-Hard /
 * Special Mode (15 Barras) y Logros.
 * Separación estricta: NO mezcla añadidos de PS2 OGs (2007) como Twin o ART-1.
 * ============================================================================= */
(function (root) {
  'use strict';
  root.SRW_WOD = root.SRW_WOD || {};
  root.SRW_WOD.GAMES_DB = root.SRW_WOD.GAMES_DB || {};
  root.SRW_WOD.SECRETS_DB = root.SRW_WOD.SECRETS_DB || {};
  root.SRW_WOD.UNIT_RECOMMENDATIONS = root.SRW_WOD.UNIT_RECOMMENDATIONS || {};
  root.SRW_WOD.PILOT_RECOMMENDATIONS = root.SRW_WOD.PILOT_RECOMMENDATIONS || {};
  root.SRW_WOD.UNIT_HISTORY = root.SRW_WOD.UNIT_HISTORY || {};
  root.SRW_WOD.PILOT_HISTORY = root.SRW_WOD.PILOT_HISTORY || {};

  // ---------------------------------------------------------------------------
  // 1. REGISTRO PRINCIPAL DE OG2 (GBA, 2005)
  // ---------------------------------------------------------------------------
  root.SRW_WOD.GAMES_DB.og2 = {
    id: 'og2',
    shortCode: 'OG2',
    title: 'Super Robot Wars: Original Generation 2',
    jpTitle: 'スーパーロボット大戦ORIGINAL GENERATION2',
    platform: 'Game Boy Advance',
    year: 2005,
    developer: 'Banpresto',
    publisher: 'Banpresto (JP) / Atlus USA (NA)',
    accent: 'violet',
    maxUpgradeBars: 10,
    hasSpecialMode: true,
    raGameId: 6536,
    heroTagline: 'Neue DC, Shadow-Mirror, Inspectores y Einst — Cartucho GBA',
    heroDesc: 'Archivo táctico dedicado exclusivamente a OG2 de Game Boy Advance (2005). Introduce Full Upgrade Bonus, EX-Hard Mode, Special Mode (15 barras), 43 escenarios, los secretos GBA (Ashsaviour vs Vysaga) y la evolución definitiva del universo OG.',

    featuredUnitIds: ['angelg', 'alteisen-riese', 'dygenguar', 'wildwurger'],
    featuredPilotIds: ['lamia', 'kyosuke-og2', 'sanger', 'arado'],

    units: [
      {
        id: 'angelg', name: 'Angelg', code: 'SMSC', jp: 'アンジュルグ', romaji: 'Anjurugu', aliases: ['AngelG'],
        type: 'Special Real Robot (Shadow-Mirror)', faction: 'ATX Team / Shadow-Mirror', pilotId: 'lamia', height: '43.7m', weight: '98.2t',
        stats: { hp: 4800, en: 160, move: 7, mob: 115, armor: 1300, size: 'M', wSpace: 0, cost: 5200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Double Image', 'Flight', 'Full Upgrade Bonus: Movilidad +15% / Alcance +1'],
        weapons: [
          { name: 'Mirage Sword', tags: ['M', 'P'], atk: 3100, range: '1', hit: '+45', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Shadow Lancer', tags: ['R', 'P'], atk: 3500, range: '1-5', hit: '+35', crit: '+20', cost: '20 EN', will: '105' },
          { name: 'Phantom Phoenix', tags: ['M', 'P', 'B'], atk: 4900, range: '1-2', hit: '+35', crit: '+30', cost: '50 EN', will: '130' }
        ],
        lore: 'Unidad insignia de Lamia Loveless al infiltrarse en el ATX Team. Combina estética alada con Double Image y ataques de precisión a media y corta distancia.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Altura (43.7m) y peso (98.2t) de Perfect File. Unidad inicial de Lamia en OG2 GBA.'
      },
      {
        id: 'alteisen-riese', name: 'Alteisen Riese', code: 'PTX-003C-SP1', jp: 'アルトアイゼン・リーゼ', romaji: 'Arutoaizen Riize', aliases: ['Riese'],
        type: 'Personal Trooper (Asalto Pesado)', faction: 'ATX Team', pilotId: 'kyosuke-og2', height: '23.8m', weight: '99.7t',
        stats: { hp: 5600, en: 150, move: 6, mob: 95, armor: 1850, size: 'M', wSpace: 130, cost: 6000 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Heavy Frame', 'Rampage Ghost (OG2)', 'Full Upgrade Bonus: +Armadura / Crítico'],
        weapons: [
          { name: '5-Barrel Machine Cannon', tags: ['R', 'P'], atk: 2600, range: '1-3', hit: '+40', crit: '+15', cost: '12 Bal', will: '-' },
          { name: 'Plasma Horn', tags: ['M', 'P'], atk: 3300, range: '1', hit: '+35', crit: '+30', cost: '15 EN', will: '-' },
          { name: 'Revolving Bunker', tags: ['M', 'P', 'B'], atk: 4400, range: '1', hit: '+30', crit: '+45', cost: '6 Bal', will: '110' },
          { name: 'Avalanche Claymore', tags: ['M', 'P'], atk: 4200, range: '1-2', hit: '+35', crit: '+25', cost: '3 Bal', will: '115' },
          { name: 'Aerial Claymore', tags: ['M', 'P', 'B'], atk: 5100, range: '1', hit: '+30', crit: '+40', cost: '1 Bal', will: '130' },
          { name: 'Rampage Ghost (OG2)', tags: ['M', 'P', 'COMB', 'B'], atk: 5800, range: '1', hit: '+30', crit: '+35', cost: '50 EN', will: '130' }
        ],
        lore: 'Reconstrucción radical del Alteisen realizada por Marion Radom tras el ataque Einst. Duplica la potencia de embestida con el Revolving Bunker y Avalanche Claymore.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Hereda automáticamente las mejoras previas del Alteisen en OG2 GBA.'
      },
      {
        id: 'rein-weissritter', name: 'Rein Weissritter', code: 'PTX-007-03UN', jp: 'ライン・ヴァイスリッター', romaji: 'Rain Vaisurittaa', aliases: ['Rein Weiss'],
        type: 'Personal Trooper (Einst Mutado)', faction: 'ATX Team', pilotId: 'excellen-og2', height: '22.3m', weight: '61.2t',
        stats: { hp: 4600, en: 170, move: 8, mob: 125, armor: 1350, size: 'M', wSpace: 110, cost: 5800 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['HP Regen (S)', 'EN Regen (S)', 'Rampage Ghost (OG2)'],
        weapons: [
          { name: '3-Barrel Beam Cannon', tags: ['R', 'P'], atk: 2700, range: '1-4', hit: '+45', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Howling Launcher B', tags: ['R', 'P'], atk: 3600, range: '1-5', hit: '+40', crit: '+25', cost: '8 Bal', will: '105' },
          { name: 'Howling Launcher E', tags: ['R', 'B'], atk: 4400, range: '2-8', hit: '+35', crit: '+25', cost: '30 EN', will: '115' },
          { name: 'Howling Launcher X', tags: ['R', 'B'], atk: 4900, range: '2-7', hit: '+35', crit: '+30', cost: '45 EN', will: '125' },
          { name: 'Rampage Ghost (OG2)', tags: ['M', 'P', 'COMB', 'B'], atk: 5800, range: '1', hit: '+30', crit: '+35', cost: '50 EN', will: '130' }
        ],
        lore: 'Weissritter transformado por energía Einst durante el rescate de Excellen. Gana regeneración pasiva de HP/EN y el temible Howling Launcher.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Hereda mejoras del Weissritter y forma la versión definitiva de Rampage Ghost con Alteisen Riese.'
      },
      {
        id: 'dygenguar', name: 'Dygenguar', code: 'DGG-XAM1', jp: 'ダイゼンガー', romaji: 'Daizengaa', aliases: ['Daizengar', 'Double G'],
        type: 'Dynamic General Guardian', faction: 'Earth Cradle / Coalición', pilotId: 'sanger', height: '55.4m', weight: '138.6t',
        stats: { hp: 7800, en: 200, move: 6, mob: 90, armor: 2200, size: 'LL', wSpace: 0, cost: 8000 },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['DML System', 'Tatsumaki Zankantou Partner'],
        weapons: [
          { name: 'General Blaster', tags: ['R'], atk: 3400, range: '1-4', hit: '+30', crit: '+15', cost: '20 EN', will: '-' },
          { name: 'Dynamic Knuckle', tags: ['M', 'P'], atk: 3800, range: '1-3', hit: '+35', crit: '+25', cost: '15 EN', will: '105' },
          { name: 'Zankantou Unyo no Tachi', tags: ['M', 'P', 'B'], atk: 5600, range: '1', hit: '+35', crit: '+40', cost: '55 EN', will: '130' },
          { name: 'Tatsumaki Zankantou', tags: ['M', 'P', 'COMB', 'B'], atk: 6800, range: '1-2', hit: '+35', crit: '+40', cost: '70 EN', will: '140' }
        ],
        lore: 'Obra maestra póstuma del Dr. Bian Zoldark resguardada en Earth Cradle. Su sistema DML replica los movimientos marciales de Sanger con precisión absoluta.',
        status: 'Disputed', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Variante ortográfica: "Dygenguar" (oficial) vs "Daizengar" (comunidad). Debuta en el Ep. 28.'
      },
      {
        id: 'aussenseiter', name: 'Aussenseiter', code: 'DGG-XAM2', jp: 'アウセンザイター', romaji: 'Ausenzaitaa', aliases: ['Pferd Mode', 'DGG-2'],
        type: 'Dynamic General Guardian', faction: 'Earth Cradle / Coalición', pilotId: 'ratsel', height: '55.3m', weight: '142.8t',
        stats: { hp: 6200, en: 190, move: 7, mob: 112, armor: 1750, size: 'LL', wSpace: 0, cost: 7800 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Transform (Pferd Mode)', 'Tatsumaki Zankantou Partner'],
        weapons: [
          { name: 'Schulter Platte', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+40', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Lanze Kanone', tags: ['R', 'P'], atk: 3900, range: '1-6', hit: '+35', crit: '+25', cost: '20 EN', will: '105' },
          { name: 'Sturm Angriff', tags: ['R', 'B'], atk: 5100, range: '2-7', hit: '+35', crit: '+30', cost: '50 EN', will: '125' },
          { name: 'Tatsumaki Zankantou', tags: ['M', 'P', 'COMB', 'B'], atk: 6800, range: '1-2', hit: '+35', crit: '+40', cost: '70 EN', will: '140' }
        ],
        lore: 'Segunda unidad de la serie Dynamic General Guardian diseñada para Rätsel Feinschmecker. Se transforma en el corcel mecánico Pferd Mode para que Dygenguar lo cabalgue en Tatsumaki Zankantou.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'El único Super Robot LL con movilidad y precisión de francotirador Real Robot.'
      },
      {
        id: 'wildwurger', name: 'Wildwurger', code: 'PTX-015R', jp: 'ビルトビルガー', romaji: 'Birutobirugaa', aliases: ['Wildwürger', 'Wurger'],
        type: 'Personal Trooper (Alta Velocidad)', faction: 'The School → ATX Team', pilotId: 'arado', height: '20.6m', weight: '56.9t',
        stats: { hp: 4600, en: 140, move: 7, mob: 112, armor: 1450, size: 'M', wSpace: 110, cost: 4800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Jacket Armor Purge (High Mobility)', 'Twin Bird Strike Partner'],
        weapons: [
          { name: 'M90 Assault Machine Gun', tags: ['R', 'P'], atk: 2400, range: '1-4', hit: '+40', crit: '+15', cost: '10 Bal', will: '-' },
          { name: 'Cold Metal Sword', tags: ['M', 'P'], atk: 3000, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Stag Beetle Crusher', tags: ['M', 'P', 'B'], atk: 4200, range: '1', hit: '+30', crit: '+35', cost: '25 EN', will: '115' },
          { name: 'Twin Bird Strike', tags: ['M', 'P', 'COMB', 'B'], atk: 5300, range: '1-2', hit: '+35', crit: '+30', cost: '50 EN', will: '130' }
        ],
        lore: 'Personal Trooper pesado de asalto capaz de expulsar su Jacket Armor para adoptar el modo High Mobility y ejecutar el Twin Bird Strike junto al Wildfalken.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Al expulsar su Jacket Armor gana movilidad y acceso a su configuración ligera.'
      },
      {
        id: 'wildfalken', name: 'Wildfalken', code: 'PTX-016L', jp: 'ビルトファルケン', romaji: 'Birutofaruken', aliases: ['Falken'],
        type: 'Personal Trooper (Alta Movilidad)', faction: 'The School → ATX Team', pilotId: 'seolla', height: '19.8m', weight: '48.7t',
        stats: { hp: 3900, en: 150, move: 8, mob: 122, armor: 1150, size: 'M', wSpace: 100, cost: 4600 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Tesla Drive (Vuelo)', 'Twin Bird Strike Partner'],
        weapons: [
          { name: 'Roche Saber', tags: ['M', 'P'], atk: 2800, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Oxtongue Rifle', tags: ['R', 'P'], atk: 3400, range: '1-6', hit: '+35', crit: '+20', cost: '10 Bal', will: '105' },
          { name: 'Twin Bird Strike', tags: ['M', 'P', 'COMB', 'B'], atk: 5300, range: '1-2', hit: '+35', crit: '+30', cost: '50 EN', will: '130' }
        ],
        lore: 'Unidad hermana ligera del Wildwurger pilotada por Seolla Schweizer. Especializada en ataque aéreo de alta velocidad y fuego de apoyo.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Junto al Wildwurger conforma la nueva generación ofensiva del ATX Team.'
      },
      {
        id: 'ashsaviour', name: 'Ashsaviour', code: 'ASK-AD02', jp: 'アシュセイヴァー', romaji: 'Ashuseivaa', aliases: ['Ash Savior'],
        type: 'Special Real Robot (Secreto)', faction: 'Shadow-Mirror → ATX Team', pilotId: 'lamia', height: '21.8m', weight: '68.4t',
        stats: { hp: 5100, en: 170, move: 7, mob: 120, armor: 1450, size: 'M', wSpace: 0, cost: 5600 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Jammer / Evasión', 'Sword Breakers', 'Secreto OG2 GBA (Excluyente con Vysaga)'],
        weapons: [
          { name: 'Laser Blade', tags: ['M', 'P'], atk: 3100, range: '1', hit: '+45', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Halberd Launcher', tags: ['R', 'P'], atk: 3600, range: '1-5', hit: '+35', crit: '+20', cost: '20 EN', will: '105' },
          { name: 'Sword Breaker', tags: ['R', 'P', 'B'], atk: 4800, range: '1-6', hit: '+45', crit: '+30', cost: '45 EN', will: '125' }
        ],
        lore: 'Unidad de combate de largo alcance de Shadow-Mirror armada con drones autónomos Sword Breakers. Desbloqueable en OG2 GBA cumpliendo los puntos de ruta de Lamia.',
        status: 'Secondary Source', sources: ['og2_akurasu', 'ogs_perfect_file'],
        auditNote: 'SECRETO GBA: Excluyente con Vysaga; sus Sword Breakers tienen rango y precisión sobresalientes.'
      },
      {
        id: 'vysaga', name: 'Vysaga', code: 'VR-02', jp: 'ヴァイサーガ', romaji: 'Vaisaaga', aliases: ['Vaisaga'],
        type: 'Special Real Robot (Secreto)', faction: 'Shadow-Mirror → ATX Team', pilotId: 'lamia', height: '22.4m', weight: '64.2t',
        stats: { hp: 5000, en: 175, move: 7, mob: 128, armor: 1400, size: 'M', wSpace: 0, cost: 5800 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Double Image (Afterimage)', 'Cape Beam Coat', 'Secreto OG2 GBA (Excluyente con Ashsaviour)'],
        weapons: [
          { name: 'Rekka Blade', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+45', crit: '+35', cost: '10 EN', will: '-' },
          { name: 'Kourin Flash', tags: ['M', 'P', 'B'], atk: 4400, range: '1-2', hit: '+40', crit: '+35', cost: '30 EN', will: '115' },
          { name: 'Ougi Koujin Sen', tags: ['M', 'P', 'B'], atk: 5300, range: '1', hit: '+40', crit: '+45', cost: '55 EN', will: '130' }
        ],
        lore: 'Espadachín sigiloso de Shadow-Mirror con capa anti-beam y clones ópticos. Uno de los secretos más deseados de OG2 GBA.',
        status: 'Secondary Source', sources: ['og2_akurasu', 'ogs_perfect_file'],
        auditNote: 'SECRETO GBA: Se obtiene en la ruta Tierra/puntos de Lamia vs Axel; devastador en cuerpo a cuerpo.'
      },
      {
        id: 'ryukooh', name: 'Ryukooh', code: 'Choukijin-RK', jp: '龍虎王', romaji: 'Ryuukoou', aliases: ['Dragon Tiger King'],
        type: 'Choukijin (Super Robot Ancestral)', faction: 'Independiente / Coalición', pilotId: 'kusuha-og2', height: '50.0m', weight: '132.0t',
        stats: { hp: 7600, en: 220, move: 6, mob: 92, armor: 2150, size: 'LL', wSpace: 0, cost: 7500 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['HP Regen (S)', 'EN Regen (S)', 'Transform (Koryuoh)', '2-Pilot Pool (Kusuha/Bullet)'],
        weapons: [
          { name: 'Magma Drive', tags: ['R', 'P'], atk: 3600, range: '1-4', hit: '+35', crit: '+20', cost: '20 EN', will: '105' },
          { name: 'Ryuo Haouken', tags: ['M', 'P', 'B'], atk: 4900, range: '1', hit: '+35', crit: '+35', cost: '40 EN', will: '120' },
          { name: 'Ryuo Haouken: Gekirin Dan', tags: ['M', 'P', 'B'], atk: 5800, range: '1-2', hit: '+35', crit: '+35', cost: '65 EN', will: '130' }
        ],
        lore: 'Deidad mecánica ancestral nacida de la fusión de Ryuohki y Koohki, despertada por la resonancia espiritual de Kusuha Mizuha y Bullet.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Posee 2 barras de Spirit Commands (Kusuha + Bullet) y puede alternar a Koryuoh en combate.'
      },
      {
        id: 'koryuoh', name: 'Koryuoh', code: 'Choukijin-KR', jp: '虎龍王', romaji: 'Koryuuou', aliases: ['Tiger Dragon King'],
        type: 'Choukijin (Alta Velocidad)', faction: 'Independiente / Coalición', pilotId: 'bullet-og2', height: '48.2m', weight: '132.0t',
        stats: { hp: 7200, en: 210, move: 8, mob: 118, armor: 1850, size: 'LL', wSpace: 0, cost: 7500 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['HP Regen (S)', 'EN Regen (S)', 'Transform (Ryukooh)', '2-Pilot Pool (Bullet/Kusuha)'],
        weapons: [
          { name: 'Sonic Javelin', tags: ['M', 'P'], atk: 3500, range: '1-2', hit: '+45', crit: '+30', cost: '15 EN', will: '-' },
          { name: 'Tyrant Over Break', tags: ['M', 'P', 'B'], atk: 5500, range: '1', hit: '+40', crit: '+40', cost: '60 EN', will: '130' }
        ],
        lore: 'Forma alterna de alta velocidad y artes marciales del Choukijin cuando Bullet asume el mando principal, sacrificando algo de blindaje por agilidad extrema.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Ideal en mapas terrestres (S en Tierra) para alcanzar enemigos lejanos con Move 8.'
      },
      {
        id: 'huckebein-mk3-l', name: 'Huckebein Mk-III Type-L', code: 'RTX-011L', jp: 'ヒュッケバインMk-III', romaji: 'Hyukkebain Mk-III', aliases: ['Mk-III L'],
        type: 'Personal Trooper Modular (AM)', faction: 'Mao Industries / Federación', pilotId: 'ryoto-og2', height: '21.1m', weight: '55.4t',
        stats: { hp: 4300, en: 170, move: 7, mob: 118, armor: 1300, size: 'M', wSpace: 110, cost: 5200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['T-Link System', 'Compatible AM Boxer / AM Gunner'],
        weapons: [
          { name: 'Fang Slasher', tags: ['R', 'P'], atk: 3300, range: '1-5', hit: '+40', crit: '+25', cost: '15 EN', will: '-' },
          { name: 'Multi-Trace Missile', tags: ['R', 'P'], atk: 3600, range: '1-6', hit: '+40', crit: '+15', cost: '6 Bal', will: '105' },
          { name: 'Graviton Rifle', tags: ['R', 'B'], atk: 4400, range: '2-7', hit: '+30', crit: '+20', cost: '35 EN', will: '115' }
        ],
        lore: 'Tercera generación de la familia Huckebein diseñada para acoplarse a módulos Armored Module (Boxer o Gunner) y dominar cualquier frente.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Núcleo de las configuraciones más versátiles de OG2 GBA.'
      },
      {
        id: 'huckebein-mk3-boxer', name: 'Huckebein Boxer', code: 'RTX-011L+AM01', jp: 'ヒュッケバインボクサー', romaji: 'Hyukkebain Bokusaa', aliases: ['AM Boxer'],
        type: 'Personal Trooper Acorazado (AM)', faction: 'Mao Industries / Federación', pilotId: 'ryoto-og2', height: '26.5m', weight: '118.4t',
        stats: { hp: 6400, en: 200, move: 6, mob: 100, armor: 1950, size: 'L', wSpace: 0, cost: 6400 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['G-Territory', 'T-Link System', 'Expulsión a Mk-III'],
        weapons: [
          { name: 'Geist Knuckle', tags: ['M', 'P'], atk: 3800, range: '1-2', hit: '+40', crit: '+30', cost: '20 EN', will: '105' },
          { name: 'Catapult Kick', tags: ['M', 'P'], atk: 4400, range: '1', hit: '+35', crit: '+35', cost: '30 EN', will: '115' },
          { name: 'G-Sword Diver', tags: ['M', 'P', 'B'], atk: 5400, range: '1-2', hit: '+35', crit: '+35', cost: '55 EN', will: '130' }
        ],
        lore: 'Acoplamiento de combate cercano del Huckebein Mk-III con la armadura AM Boxer. Combina defensa de Super Robot con la precisión de Ryoto.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'G-Sword Diver es uno de los ataques cuerpo a cuerpo más eficientes en EN/daño de OG2 GBA.'
      },
      {
        id: 'huckebein-mk3-gunner', name: 'Huckebein Gunner', code: 'RTX-011R+AM02', jp: 'ヒュッケバインガンナー', romaji: 'Hyukkebain Gannaa', aliases: ['AM Gunner'],
        type: 'Plataforma de Artillería Pesada (AM)', faction: 'Mao Industries / Federación', pilotId: 'ryoto-og2', height: '23.4m', weight: '136.2t',
        stats: { hp: 5800, en: 220, move: 7, mob: 108, armor: 1650, size: 'L', wSpace: 0, cost: 6400 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Flight', '2-Pilot Pool', 'Artillería Orbital'],
        weapons: [
          { name: 'Graviton Rifle', tags: ['R', 'P'], atk: 3600, range: '1-6', hit: '+35', crit: '+20', cost: '20 EN', will: '-' },
          { name: 'Full Impact Cannon', tags: ['R', 'B'], atk: 5500, range: '2-9', hit: '+30', crit: '+25', cost: '60 EN', will: '130' }
        ],
        lore: 'Combinación del Huckebein Mk-III con el cañón móvil AM Gunner. Su alcance de 2-9 casillas con el Full Impact Cannon domina los mapas espaciales.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Excelente con Hit & Away para bombardear jefes desde fuera de su rango de contraataque.'
      },
      {
        id: 'huckebein-mk3-trombe', name: 'Huckebein Mk-III Trombe', code: 'RTX-011T', jp: 'ヒュッケバインMk-IIIトロンベ', romaji: 'Hyukkebain Mk-III Toronbe', aliases: ['Mk-III Trombe'],
        type: 'Personal Trooper Secreto', faction: 'Coalición', pilotId: 'ratsel', height: '21.1m', weight: '55.4t',
        stats: { hp: 4600, en: 185, move: 8, mob: 126, armor: 1380, size: 'M', wSpace: 110, cost: 5800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Alta Movilidad', 'Compatible AM Gunner', 'Secreto OG2 GBA'],
        weapons: [
          { name: 'Fang Slasher', tags: ['R', 'P'], atk: 3500, range: '1-5', hit: '+45', crit: '+30', cost: '15 EN', will: '-' },
          { name: 'Graviton Rifle', tags: ['R', 'B'], atk: 4600, range: '2-7', hit: '+35', crit: '+25', cost: '35 EN', will: '115' }
        ],
        lore: 'Unidad Huckebein Mk-III personalizada en los colores de Trombe. Unidad secreta de alto rendimiento en OG2 GBA.',
        status: 'Secondary Source', sources: ['og2_akurasu', 'ogs_perfect_file'],
        auditNote: 'SECRETO OG2 GBA: Requiere cumplir hitos de Battle Mastery / derribos de Rätsel en la campaña.'
      },
      {
        id: 'astelion', name: 'Astelion', code: 'RAM-007', jp: 'アステリオン', romaji: 'Asuterion', aliases: ['Project TD-01'],
        type: 'Armored Module (Project TD)', faction: 'Project TD → Coalición', pilotId: 'ibis', height: '19.4m', weight: '38.6t',
        stats: { hp: 3700, en: 150, move: 8, mob: 124, armor: 1050, size: 'S', wSpace: 80, cost: 4400 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Tesla Drive S', 'Tamaño S (Bono Evasión)', '2-Pilot Pool (Ibis/Tsugumi)'],
        weapons: [
          { name: 'Burst Railgun', tags: ['R', 'P'], atk: 2900, range: '1-5', hit: '+40', crit: '+20', cost: '10 Bal', will: '-' },
          { name: 'Maneuver GRaMXs', tags: ['M', 'P', 'B'], atk: 4500, range: '1-2', hit: '+40', crit: '+35', cost: '40 EN', will: '125' }
        ],
        lore: 'Prototipo de altísima aceleración desarrollado por Project TD para vuelos interplanetarios, pilotado por Ibis Douglas junto a Tsugumi Takakura.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Su doble barra de Spirit Commands (Ibis + Tsugumi) y tamaño S lo hacen letal.'
      },
      {
        id: 'altairion', name: 'Altairion', code: 'RAM-008', jp: 'アルテリオン', romaji: 'Aruterion', aliases: ['Project TD-02'],
        type: 'Armored Module Avanzado (Project TD)', faction: 'Project TD → Coalición', pilotId: 'ibis', height: '21.6m', weight: '49.2t',
        stats: { hp: 4400, en: 175, move: 9, mob: 132, armor: 1250, size: 'M', wSpace: 80, cost: 5400 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Transform (CF Mode)', 'Move 9', '2-Pilot Pool (Ibis/Tsugumi)'],
        weapons: [
          { name: 'Sonic Breaker', tags: ['M', 'P'], atk: 3600, range: '1', hit: '+45', crit: '+30', cost: '20 EN', will: '105' },
          { name: 'Maneuver GRaMXs (Altairion)', tags: ['M', 'P', 'B'], atk: 5200, range: '1-2', hit: '+40', crit: '+35', cost: '50 EN', will: '130' }
        ],
        lore: 'Evolución definitiva del Astelion con velocidad extrema (Move 9) y transformación CF. Culmina el sueño de Filio Presty y el equipo Project TD.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Uno de los mechas más rápidos de todo OG2 GBA.'
      },
      {
        id: 'fairlion-s', name: 'Fairlion Type-S', code: 'XRAM-004S', jp: 'フェアリオン・タイプS', romaji: 'Fearion Taipu S', aliases: ['Fairlion S'],
        type: 'Armored Module Ligero (Élite)', faction: 'Federación Terrestre', pilotId: 'latooni-og2', height: '14.2m', weight: '22.4t',
        stats: { hp: 3300, en: 150, move: 8, mob: 135, armor: 950, size: 'S', wSpace: 60, cost: 4200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Tamaño S', 'Royal Heart Breaker Partner', 'Evasión Máxima'],
        weapons: [
          { name: 'Assault Blade', tags: ['M', 'P'], atk: 2700, range: '1', hit: '+50', crit: '+30', cost: '0', will: '-' },
          { name: 'Sonic Driver', tags: ['M', 'P'], atk: 3700, range: '1-2', hit: '+45', crit: '+30', cost: '25 EN', will: '110' },
          { name: 'Royal Heart Breaker', tags: ['M', 'P', 'COMB', 'B'], atk: 5400, range: '1-2', hit: '+45', crit: '+35', cost: '50 EN', will: '130' }
        ],
        lore: 'Armored Module diminuto y ultrarrápido diseñado para Latooni Subbota. En manos de Latooni (Genius) es prácticamente intocable.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'La mayor evasión natural de todo OG2 GBA junto a Fairlion Type-G.'
      },
      {
        id: 'fairlion-g', name: 'Fairlion Type-G', code: 'XRAM-004G', jp: 'フェアリオン・タイプG', romaji: 'Fearion Taipu G', aliases: ['Fairlion G'],
        type: 'Armored Module Ligero (Élite)', faction: 'Federación Terrestre', pilotId: 'shine', height: '14.2m', weight: '22.4t',
        stats: { hp: 3300, en: 150, move: 8, mob: 135, armor: 950, size: 'S', wSpace: 60, cost: 4200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Tamaño S', 'Royal Heart Breaker Partner', 'Precognición de Shine'],
        weapons: [
          { name: 'Assault Blade', tags: ['M', 'P'], atk: 2700, range: '1', hit: '+50', crit: '+30', cost: '0', will: '-' },
          { name: 'Sonic Driver', tags: ['M', 'P'], atk: 3700, range: '1-2', hit: '+45', crit: '+30', cost: '25 EN', will: '110' },
          { name: 'Royal Heart Breaker', tags: ['M', 'P', 'COMB', 'B'], atk: 5400, range: '1-2', hit: '+45', crit: '+35', cost: '50 EN', will: '130' }
        ],
        lore: 'Unidad gemela dorada del Fairlion pilotada por la Princesa Shine Hausen. Forma junto a Latooni el devastador combo Royal Heart Breaker.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'El dúo Fairlion S + G rinde espectacular incluso en EX-Hard Mode.'
      },
      {
        id: 'grungust-type3', name: 'Grungust Type-3', code: 'SRG-03', jp: 'グルンガスト参式', romaji: 'Gurungasuto Sanshiki', aliases: ['Type-3'],
        type: 'Super Robot Biplaza', faction: 'Federación Terrestre', pilotId: 'bullet-og2', height: '54.2m', weight: '345.0t',
        stats: { hp: 7600, en: 195, move: 5, mob: 76, armor: 2150, size: 'LL', wSpace: 0, cost: 6500 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['2-Pilot Pool', 'Separación G-Bison / G-Raptor', 'Sanshiki Zankantou'],
        weapons: [
          { name: 'Drill Boost Knuckle', tags: ['M', 'P'], atk: 3500, range: '1-3', hit: '+35', crit: '+25', cost: '15 EN', will: '-' },
          { name: 'Omega Blaster', tags: ['R'], atk: 4200, range: '2-5', hit: '+25', crit: '+15', cost: '35 EN', will: '115' },
          { name: 'Sanshiki Zankantou', tags: ['M', 'P', 'B'], atk: 5300, range: '1', hit: '+30', crit: '+35', cost: '55 EN', will: '130' }
        ],
        lore: 'Tercera evolución colosal de la familia Grungust con cabina para dos pilotos, Drill Boost Knuckle y su propia Zankantou.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Excelente tanque biplaza antes y después del despertar de Ryukooh.'
      },
      {
        id: 'giganscudo-duro', name: 'Giganscudo Duro', code: 'EG-XX', jp: 'ジガンスクード・ドゥロ', romaji: 'Jigansukuudo Duro', aliases: ['Duro'],
        type: 'Super Robot Acorazado Avanzado', faction: 'Federación Terrestre', pilotId: 'tasuku-og2', height: '42.6m', weight: '215.0t',
        stats: { hp: 8200, en: 190, move: 5, mob: 68, armor: 2350, size: 'LL', wSpace: 0, cost: 6200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['G-Territory', 'Blindaje Máximo', 'Flight'],
        weapons: [
          { name: 'Giga Knuckle', tags: ['M', 'P'], atk: 3500, range: '1-2', hit: '+35', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'Giga Wide Blaster', tags: ['R', 'B'], atk: 4600, range: '2-6', hit: '+25', crit: '+20', cost: '45 EN', will: '120' },
          { name: 'Giga Burst', tags: ['M', 'P', 'B'], atk: 5400, range: '1', hit: '+30', crit: '+30', cost: '60 EN', will: '130' }
        ],
        lore: 'Reconstrucción potenciada del Giganscudo con propulsores de vuelo, mayor blindaje y el impacto frontal Giga Burst.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'La muralla defensiva definitiva de OG2 GBA junto a Guard de Tasuku.'
      },
      {
        id: 'r-blade', name: 'R-Blade', code: 'PTX-012', jp: 'R-ブレード', romaji: 'R-Bureedo', aliases: ['Mass-Prod R-1'],
        type: 'Personal Trooper (Serie R)', faction: 'SRX Team', pilotId: 'ryusei-og2', height: '19.3m', weight: '51.4t',
        stats: { hp: 4100, en: 145, move: 7, mob: 114, armor: 1200, size: 'M', wSpace: 110, cost: 4200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['T-Link System', 'Alta Versatilidad'],
        weapons: [
          { name: 'G-Railgun', tags: ['R', 'P'], atk: 2900, range: '1-5', hit: '+35', crit: '+15', cost: '10 Bal', will: '-' },
          { name: 'Blade Tonfa', tags: ['M', 'P'], atk: 3200, range: '1', hit: '+45', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'T-Link Blade', tags: ['M', 'P', 'B'], atk: 4000, range: '1-2', hit: '+40', crit: '+25', cost: '30 EN', will: '115' }
        ],
        lore: 'Personal Trooper derivado de los datos de combate del R-1 sin transformación, diseñado para producción limitada y despliegue rápido del equipo SRX.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Unidad de transición muy confiable antes de recuperar el SRX completo.'
      },
      {
        id: 'srx-og2', name: 'SRX (OG2)', code: 'SRX-00', jp: 'SRX', romaji: 'Super Robot X-Type', aliases: ['SRX OG2'],
        type: 'Super Robot Combinado', faction: 'SRX Team', pilotId: 'ryusei-og2', height: '51.2m', weight: '388.8t',
        stats: { hp: 8200, en: 250, move: 6, mob: 92, armor: 2100, size: 'LL', wSpace: 0, cost: 12000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Telekinesis Field', 'Tronium Engine', '3-Pilot Pool (Ryusei/Rai/Aya)'],
        weapons: [
          { name: 'Z.O. Sword', tags: ['M', 'P', 'B'], atk: 4400, range: '1', hit: '+35', crit: '+30', cost: '20 EN', will: '115' },
          { name: 'Dominion Ball', tags: ['R', 'B'], atk: 4800, range: '2-6', hit: '+25', crit: '+20', cost: '45 EN', will: '125' },
          { name: 'Tenjou Tenge Nendou Hasaiken', tags: ['M', 'P', 'B'], atk: 5800, range: '1', hit: '+30', crit: '+35', cost: '60 EN', will: '135' },
          { name: 'HTB Cannon', tags: ['R', 'COMB', 'B'], atk: 6800, range: '2-7', hit: '+25', crit: '+25', cost: '100 EN', will: '140' }
        ],
        lore: 'El arma combinada definitiva del Proyecto SRX regresa en OG2 GBA con toda su potencia contra los Inspectores, Shadow-Mirror y el núcleo Einst.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Sigue siendo uno de los 3 mayores golpeadores contra jefes de OG2 GBA.'
      },
      {
        id: 'cybuster-og2', name: 'Cybuster (OG2)', code: 'AGX-05', jp: 'サイバスター', romaji: 'Saibasutaa', aliases: ['Cybaster OG2'],
        type: 'Masou Kishin (Señor Elemental)', faction: 'La Gias', pilotId: 'masaki-og2', height: '28.48m', weight: '38.4t',
        stats: { hp: 4800, en: 175, move: 8, mob: 124, armor: 1400, size: 'M', wSpace: 0, cost: 5800 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (Cybird)', 'MAP Seguro (Cyflash)', 'Cosmo Nova'],
        weapons: [
          { name: 'Discutter', tags: ['M', 'P'], atk: 3200, range: '1', hit: '+45', crit: '+35', cost: '0', will: '-' },
          { name: 'Cyflash', tags: ['R', 'MAP'], atk: 3500, range: '1-5', hit: '+35', crit: '+15', cost: '40 EN', will: '120' },
          { name: 'Akashic Buster', tags: ['M', 'P', 'B'], atk: 4800, range: '1-2', hit: '+35', crit: '+30', cost: '45 EN', will: '125' },
          { name: 'Cosmo Nova', tags: ['R', 'B'], atk: 5600, range: '1-4', hit: '+35', crit: '+35', cost: '1 Bal', will: '135' }
        ],
        lore: 'Masaki regresa a la superficie en OG2 GBA desbloqueando el poder completo del Señor Elemental del Viento, incluyendo el devastador Cosmo Nova.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Cosmo Nova añade un remate contra jefes que complementa el control de mapa de Cyflash.'
      },
      {
        id: 'kurogane', name: 'Kurogane', code: 'SN-03', jp: 'クロガネ', romaji: 'Kurogane', aliases: ['Space Noah #3'],
        type: 'Acorazado Espacial / Subterráneo', faction: 'Earth Cradle / Coalición', pilotId: 'sanger', height: '330.0m', weight: '72000t',
        stats: { hp: 18500, en: 260, move: 6, mob: 50, armor: 2150, size: 'LL', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Nave Nodriza', 'Titanium Drill Proa', 'Movimiento Subterráneo'],
        weapons: [
          { name: 'Homing Missile', tags: ['R', 'P'], atk: 3000, range: '1-5', hit: '+35', crit: '+10', cost: '10 Bal', will: '-' },
          { name: 'Titanium Drill', tags: ['M', 'P', 'B'], atk: 4900, range: '1', hit: '+30', crit: '+35', cost: '35 EN', will: '120' },
          { name: 'Tronium Buster Cannon', tags: ['R', 'B'], atk: 5200, range: '3-8', hit: '+20', crit: '+20', cost: '65 EN', will: '130' }
        ],
        lore: 'Tercer acorazado clase Space Noah equipado con un colosal taladro en la proa para operar en Earth Cradle y perforar fortalezas enemigas.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og2_gamefaqs_units'],
        auditNote: 'Nave insignia clave en el arco de Earth Cradle y el asalto final de OG2.'
      },
      {
        id: 'soulgain', name: 'Soulgain', code: 'EG-01', jp: 'ソウルゲイン', romaji: 'Sourugein', aliases: ['Axel Soulgain'],
        type: 'Jefe Clave — Special Super Robot', faction: 'Shadow-Mirror (Axel)', pilotId: 'axel', height: '24.8m', weight: '78.2t',
        stats: { hp: 92000, en: 300, move: 7, mob: 128, armor: 2450, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['HP Regen (M)', 'EN Regen (M)', 'Artes Marciales', 'Jefe Shadow-Mirror'],
        weapons: [
          { name: 'Genbu Kongoudan', tags: ['R', 'P'], atk: 3900, range: '1-5', hit: '+40', crit: '+25', cost: '20 EN', will: '-' },
          { name: 'Maihime', tags: ['M', 'P'], atk: 4400, range: '1', hit: '+45', crit: '+35', cost: '25 EN', will: '110' },
          { name: 'Kirin (Code Kirin)', tags: ['M', 'P', 'B'], atk: 6000, range: '1-2', hit: '+40', crit: '+45', cost: '60 EN', will: '130' }
        ],
        lore: 'Máquina personal de Axel Almer venida de la dimensión Shadow-Mirror. Su regeneración de HP y su técnica definitiva Kirin ponen a prueba a Kyosuke durante toda la campaña.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Jefe recurrente de OG2 GBA; su HP Regen (M) obliga a concentrar daño en un solo turno.'
      },
      {
        id: 'thrudgelmir', name: 'Thrudgelmir', code: 'DGG-XAM0', jp: 'スレードゲルミル', romaji: 'Sureedogerumiru', aliases: ['Wodan Mech'],
        type: 'Jefe Clave — Dynamic General Guardian', faction: 'Shadow-Mirror (Wodan)', pilotId: 'wodan', height: '55.8m', weight: '162.0t',
        stats: { hp: 110000, en: 320, move: 6, mob: 98, armor: 2650, size: 'LL', wSpace: 0, cost: 0 },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Machine Cells (HP Regen M)', 'Drill Boost Knuckle', 'Jefe de Earth Cradle'],
        weapons: [
          { name: 'Drill Boost Knuckle', tags: ['M', 'P'], atk: 4200, range: '1-3', hit: '+35', crit: '+25', cost: '20 EN', will: '-' },
          { name: 'Zankantou Hoshinagiri', tags: ['M', 'P', 'B'], atk: 6200, range: '1-2', hit: '+35', crit: '+40', cost: '65 EN', will: '130' }
        ],
        lore: 'Prototipo corrompido con Machine Cells pilotado por Wodan Ymir. Protagoniza contra el Dygenguar uno de los duelos más épicos de toda la historia de SRW.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Jefe icónico del Episodio 28 en Earth Cradle.'
      },
      {
        id: 'persoenlichkeit', name: 'Persoenlichkeit', code: 'EINST-PR', jp: 'ペルゼイン・リヒカイト', romaji: 'Peruzein Rihikaito', aliases: ['Persephone / Alfimi'],
        type: 'Jefe Clave — Unidad Einst', faction: 'Einst (Alfimi)', pilotId: 'alfimi', height: '24.0m', weight: '68.0t',
        stats: { hp: 98000, en: 350, move: 7, mob: 132, armor: 2250, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['HP Regen (M)', 'EN Regen (L)', 'Teletransporte Einst', 'Jefe Clave Einst'],
        weapons: [
          { name: 'Mabui Tachi', tags: ['M', 'P'], atk: 4100, range: '1', hit: '+45', crit: '+30', cost: '15 EN', will: '-' },
          { name: 'Mabui Tsukai', tags: ['R', 'P', 'B'], atk: 5400, range: '1-6', hit: '+40', crit: '+30', cost: '50 EN', will: '125' }
        ],
        lore: 'Entidad mecánica orgánica de los Einst pilotada por la misteriosa Alfimi, cuya conexión con Excellen Browning revela el secreto del accidente espacial.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Antagonista trágica clave en la recta final de OG2 GBA.'
      }
    ],

    pilots: [
      {
        id: 'lamia', name: 'Lamia Loveless', jp: 'ラミア・ラヴレス', romaji: 'Ramia Ravuresu', aliases: ['W-17'],
        rank: 'Subteniente (Infiltrada W-17)', age: 0, faction: 'Shadow-Mirror → ATX Team', mainUnitId: 'angelg',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial y bono de piloto).',
        stats: { mel: 156, rng: 162, hit: 192, evd: 194, def: 120, man: 152, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail', 'Counter', 'Support'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 },
          { name: 'Valor', sp: 35, lv: 25 }, { name: 'Assail', sp: 25, lv: 30 }
        ],
        bio: 'Androide de combate de la Serie W infiltrada en el ATX Team. Aprende el valor de la vida humana junto a Kyosuke y Excellen y decide rebelarse contra Shadow-Mirror.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Sus enfrentamientos contra Axel y elecciones de ruta definen Ashsaviour vs Vysaga en OG2 GBA.'
      },
      {
        id: 'kyosuke-og2', name: 'Kyosuke Nanbu (OG2)', jp: 'キョウスケ・ナンブ', romaji: 'Kyousuke Nanbu', aliases: ['Kyo'],
        rank: 'Teniente (First Lieutenant)', age: 22, faction: 'ATX Team', mainUnitId: 'alteisen-riese',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 168, rng: 140, hit: 188, evd: 174, def: 136, man: 152, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Counter', 'In-Fight', 'Command', 'Prevail'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 6 }, { name: 'Assail', sp: 25, lv: 14 },
          { name: 'Sense', sp: 25, lv: 20 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Fury', sp: 30, lv: 34 }
        ],
        bio: 'Veterano de la Campaña L5 y líder táctico de campo del ATX Team. Enfrenta su mayor prueba al rescatar a Excellen de los Einst y chocar con Axel Almer.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'En OG2 GBA su Alteisen evoluciona a Alteisen Riese por evento de historia.'
      },
      {
        id: 'excellen-og2', name: 'Excellen Browning (OG2)', jp: 'エクセレン・ブロウニング', romaji: 'Ekuseren Burouningu', aliases: ['Exce'],
        rank: 'Teniente (ATX Team)', age: 23, faction: 'ATX Team', mainUnitId: 'rein-weissritter',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 126, rng: 168, hit: 194, evd: 200, def: 108, man: 156, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Support', 'Gunfight', 'Prevail'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Snipe', sp: 20, lv: 8 }, { name: 'Daunt', sp: 30, lv: 16 },
          { name: 'Assail', sp: 25, lv: 22 }, { name: 'Valor', sp: 40, lv: 28 }
        ],
        bio: 'Eje emocional de la crisis Einst en OG2. Tras ser secuestrada y transformada junto a su Weissritter, regresa con el Rein Weissritter para pelear junto a Kyosuke.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Su Daunt sigue siendo vital en EX-Hard Mode para bajar la moral de jefes Einst/Inspectores.'
      },
      {
        id: 'sanger', name: 'Sanger Zonvolt', jp: 'ゼンガー・ゾンボルト', romaji: 'Zengaa Zonboruto', aliases: ['Zengar Zonvolt'],
        rank: 'Mayor', age: 29, faction: 'Coalición / Earth Cradle', mainUnitId: 'dygenguar',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 186, rng: 138, hit: 190, evd: 172, def: 150, man: 158, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Prevail', 'Counter', 'In-Fight', 'Command'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 10 }, { name: 'Spirit', sp: 25, lv: 18 },
          { name: 'Valor', sp: 35, lv: 25 }, { name: 'Drive', sp: 45, lv: 35 }
        ],
        bio: 'Portador del Dygenguar y protagonista del duelo legendario en Earth Cradle contra su clon Wodan Ymir.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Eje narrativo del Episodio 28 de OG2 GBA.'
      },
      {
        id: 'ratsel', name: 'Rätsel Feinschmecker', jp: 'レーツェル・ファインシュメッカー', romaji: 'Reetseru Fainshumekkaa', aliases: ['Elzam V. Branstein', 'Trombe'],
        rank: 'Comandante Enmascarado', age: 29, faction: 'Independiente / Coalición', mainUnitId: 'aussenseiter',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 162, rng: 174, hit: 202, evd: 200, def: 138, man: 166, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Genius', 'Gunfight', 'Hit & Away', 'Command'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Accel', sp: 10, lv: 12 },
          { name: 'Strike', sp: 15, lv: 18 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Assail', sp: 25, lv: 36 }
        ],
        bio: 'Misterioso piloto enmascarado (cuya identidad como Elzam todos reconocen al instante) que pilota el Aussenseiter y forma con Sanger el dúo más icónico de SRW.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Con Genius + Hit & Away + Valor/Assail + Aussenseiter es uno de los pilotos más fuertes de OG2 GBA.'
      },
      {
        id: 'arado', name: 'Arado Balanga', jp: 'アラド・バランガ', romaji: 'Arado Baranga', aliases: ['Arado'],
        rank: 'Subteniente (Ex-The School)', age: 15, faction: 'The School → ATX Team', mainUnitId: 'wildwurger',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 152, rng: 135, hit: 175, evd: 172, def: 132, man: 138, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail', 'Lucky', 'In-Fight'],
        spirits: [
          { name: 'Guts', sp: 30, lv: 1 }, { name: 'Strike', sp: 15, lv: 8 }, { name: 'Luck', sp: 35, lv: 16 },
          { name: 'Valor', sp: 35, lv: 26 }, { name: 'Spirit', sp: 25, lv: 32 }
        ],
        bio: 'Joven piloto impulsivo y optimista fugado de The School. Su habilidad Lucky y el Wildwurger lo convierten en un combatiente de enorme potencial.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Forma el dúo Twin Bird Strike junto a Seolla Schweizer.'
      },
      {
        id: 'seolla', name: 'Seolla Schweizer', jp: 'ゼオラ・シュバイツァー', romaji: 'Zeora Shubaituaa', aliases: ['Seolla'],
        rank: 'Subteniente (Ex-The School)', age: 15, faction: 'The School → ATX Team', mainUnitId: 'wildfalken',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 144, rng: 156, hit: 188, evd: 192, def: 118, man: 146, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Support', 'Prevail', 'Gunfight'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 7 }, { name: 'Strike', sp: 15, lv: 14 },
          { name: 'Valor', sp: 35, lv: 25 }, { name: 'Love', sp: 60, lv: 36 }
        ],
        bio: 'Compañera de Arado en The School inicialmente manipulada para creerlo muerto. Tras descubrir la verdad se une al ATX Team en el Wildfalken.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Aprende Love en nivel alto, potenciando brutalmente el Twin Bird Strike.'
      },
      {
        id: 'ibis', name: 'Ibis Douglas', jp: 'アイビス・ダグラス', romaji: 'Aibisu Dagurasu', aliases: ['Ibis'],
        rank: 'Piloto de Pruebas (Project TD)', age: 17, faction: 'Project TD → Coalición', mainUnitId: 'altairion',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 148, rng: 154, hit: 190, evd: 196, def: 116, man: 154, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Prevail', 'Hit & Away', 'Counter'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 6 }, { name: 'Alert', sp: 10, lv: 12 },
          { name: 'Valor', sp: 35, lv: 24 }, { name: 'Zeal', sp: 55, lv: 35 }
        ],
        bio: 'Apasionada piloto de pruebas de Project TD que sueña con volar entre las estrellas. Supera su rivalidad con Sleigh y la pérdida del Dr. Filio para dominar el Altairion.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Comparte cabina con Tsugumi, logrando una de las mejores combinaciones de SP de OG2.'
      },
      {
        id: 'tsugumi', name: 'Tsugumi Takakura', jp: 'ツグミ・タカクラ', romaji: 'Tsugumi Takakura', aliases: ['Tsugumi'],
        rank: 'Copiloto e Ingeniera (Project TD)', age: 18, faction: 'Project TD → Coalición', mainUnitId: 'altairion',
        aceBonus: 'Copiloto de Astelion / Altairion (pool secundario de Spirit Commands).',
        stats: { mel: 112, rng: 132, hit: 178, evd: 175, def: 114, man: 146, refNote: 'Copiloto Project TD' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Support'],
        spirits: [
          { name: 'Trust', sp: 25, lv: 1 }, { name: 'Strike', sp: 15, lv: 8 }, { name: 'Cheer', sp: 25, lv: 16 },
          { name: 'Bless', sp: 35, lv: 24 }, { name: 'Faith', sp: 50, lv: 32 }
        ],
        bio: 'Ingeniera brillante y mejor amiga de Ibis Douglas. Como copiloto del Astelion/Altairion cubre todo el soporte de Cheer, Bless y curación.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Permite a Ibis guardar el 100% de su SP para Valor y Zeal.'
      },
      {
        id: 'sleigh', name: 'Sleigh Presty', jp: 'スレイ・プレスティ', romaji: 'Surei Puresuti', aliases: ['Sleigh'],
        rank: 'Piloto de Pruebas (Vegalion)', age: 19, faction: 'Project TD / Independiente', mainUnitId: 'astelion',
        aceBonus: 'OG2 GBA: Piloto rival y aliada en el arco Project TD.',
        stats: { mel: 152, rng: 160, hit: 194, evd: 198, def: 120, man: 156, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Genius', 'Prevail', 'Hit & Away'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 8 }, { name: 'Strike', sp: 15, lv: 15 },
          { name: 'Valor', sp: 35, lv: 26 }
        ],
        bio: 'Hermana menor del Dr. Filio Presty y prodigio del vuelo espacial. Su rivalidad con Ibis evoluciona hacia un profundo respeto mutuo en la guerra contra los Inspectores.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Personaje clave del arco Project TD en OG2 GBA.'
      },
      {
        id: 'shine', name: 'Shine Hausen', jp: 'シャイン・ハウゼン', romaji: 'Shain Hauzen', aliases: ['Princess Shine'],
        rank: 'Princesa de Riksent', age: 12, faction: 'Riksent → Federación', mainUnitId: 'fairlion-g',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 124, rng: 146, hit: 190, evd: 202, def: 96, man: 158, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prophesy', 'Support', 'Lucky'],
        spirits: [
          { name: 'Focus', sp: 10, lv: 1 }, { name: 'Bless', sp: 30, lv: 8 }, { name: 'Cheer', sp: 25, lv: 14 },
          { name: 'Attune', sp: 20, lv: 20 }, { name: 'Love', sp: 55, lv: 34 }
        ],
        bio: 'Princesa del Principado de Riksent dotada de precognición. Tras ser rescatada en OG1, decide pilotar el Fairlion Type-G junto a su amiga Latooni.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Prophesy (localización oficial GBA de Yochi) + Fairlion Type-G + Bless/Cheer la vuelven una unidad de élite.'
      },
      {
        id: 'latooni-og2', name: 'Latooni Subbota (OG2)', jp: 'ラトゥーニ・スゥボータ', romaji: 'Ratuuni Suuboota', aliases: ['Lat'],
        rank: 'Subteniente', age: 14, faction: 'Federación Terrestre', mainUnitId: 'fairlion-s',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 134, rng: 158, hit: 202, evd: 210, def: 102, man: 160, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Genius', 'Support', 'Prevail'],
        spirits: [
          { name: 'Focus', sp: 10, lv: 1 }, { name: 'Alert', sp: 10, lv: 8 }, { name: 'Cheer', sp: 25, lv: 15 },
          { name: 'Strike', sp: 15, lv: 22 }, { name: 'Valor', sp: 40, lv: 32 }
        ],
        bio: 'En OG2 confronta su pasado en The School para salvar a Arado y Seolla, alcanzando su máximo potencial al mando del Fairlion Type-S.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Su Royal Heart Breaker junto a Shine es uno de los mejores combos calidad-precio de OG2.'
      },
      {
        id: 'kusuha-og2', name: 'Kusuha Mizuha (OG2)', jp: 'クスハ・ミズハ', romaji: 'Kusuha Mizuha', aliases: ['Kusuha'],
        rank: 'Piloto Choukijin', age: 17, faction: 'Federación Terrestre', mainUnitId: 'ryukooh',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 150, rng: 140, hit: 184, evd: 178, def: 130, man: 144, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        skills: ['Telekinesis', 'Support', 'Prevail'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 }, { name: 'Focus', sp: 15, lv: 8 }, { name: 'Vigor', sp: 20, lv: 16 },
          { name: 'Valor', sp: 35, lv: 26 }, { name: 'Faith', sp: 45, lv: 34 }
        ],
        bio: 'Elegida por los Choukijin Ryuohki y Koohki durante la crisis de OG2, pasando de piloto de apoyo a protagonista de uno de los Super Robots más poderosos de la guerra.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Comparte cabina en Ryukooh/Koryuoh con Bullet.'
      },
      {
        id: 'bullet-og2', name: 'Brooklyn "Bullet" Luckfield (OG2)', jp: 'ブルックリン・ラックフィールド', romaji: 'Burukkurin Rakkufiirudo', aliases: ['Bullet'],
        rank: 'Alférez (ATX Team)', age: 18, faction: 'ATX Team', mainUnitId: 'koryuoh',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 160, rng: 146, hit: 184, evd: 182, def: 142, man: 144, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Telekinesis', 'Prevail', 'In-Fight'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 }, { name: 'Guts', sp: 30, lv: 8 }, { name: 'Focus', sp: 15, lv: 14 },
          { name: 'Valor', sp: 35, lv: 25 }, { name: 'Drive', sp: 45, lv: 36 }
        ],
        bio: 'Piloto principal del Grungust Type-3 y del Koryuoh en OG2, demostrando madurez y coraje en cada batalla por proteger a Kusuha y al ATX Team.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Su combinación con Kusuha en Ryukooh/Koryuoh es de élite absoluta.'
      },
      {
        id: 'ryusei-og2', name: 'Ryusei Date (OG2)', jp: 'リュウセイ・ダテ', romaji: 'Ryuusei Date', aliases: ['Ryu'],
        rank: 'Subteniente (SRX Team)', age: 18, faction: 'SRX Team', mainUnitId: 'srx-og2',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 156, rng: 148, hit: 186, evd: 188, def: 122, man: 144, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Telekinesis', 'Prevail', 'In-Fight'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 4 }, { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Luck', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Spirit', sp: 30, lv: 32 }
        ],
        bio: 'Veterano de la Campaña L5 que regresa al frente pilotando el R-Blade y el SRX contra los Inspectores y Shadow-Mirror.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Clave en el arco espacial y en el asalto final a White Star.'
      },
      {
        id: 'ryoto-og2', name: 'Ryoto Hikawa (OG2)', jp: 'リョウト・ヒカワ', romaji: 'Ryouto Hikawa', aliases: ['Ryoto'],
        rank: 'Piloto de Pruebas (Mao)', age: 17, faction: 'Mao Industries → Federación', mainUnitId: 'huckebein-mk3-boxer',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 150, rng: 158, hit: 192, evd: 194, def: 124, man: 150, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Expert', 'Support', 'Prevail'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 7 }, { name: 'Strike', sp: 15, lv: 13 },
          { name: 'Gain', sp: 20, lv: 19 }, { name: 'Valor', sp: 35, lv: 28 }
        ],
        bio: 'Piloto principal del Huckebein Mk-III en OG2 GBA, capaz de dominar tanto el combate cuerpo a cuerpo del AM Boxer como la artillería del AM Gunner.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Uno de los pilotos más versátiles de toda la campaña de OG2.'
      },
      {
        id: 'masaki-og2', name: 'Masaki Andoh (OG2)', jp: 'マサキ・アンドー', romaji: 'Masaki Andou', aliases: ['Masaki'],
        rank: 'Señor Elemental del Viento', age: 17, faction: 'La Gias', mainUnitId: 'cybuster-og2',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 162, rng: 150, hit: 190, evd: 202, def: 120, man: 156, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail', 'Counter', 'In-Fight'],
        spirits: [
          { name: 'Focus', sp: 10, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Luck', sp: 40, lv: 14 },
          { name: 'Valor', sp: 35, lv: 24 }, { name: 'Zeal', sp: 55, lv: 36 }
        ],
        bio: 'Regresa a la superficie junto a Lune para apoyar a la Tierra frente a los Inspectores y los Einst, desbloqueando el poder de Cosmo Nova.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Cyflash sigue siendo la mejor herramienta para cumplir Battle Masteries de límite de turnos.'
      },
      {
        id: 'tasuku-og2', name: 'Tasuku Shinguji (OG2)', jp: 'タスク・シングウジ', romaji: 'Tasuku Shinguuji', aliases: ['Tasuku'],
        rank: 'Sargento', age: 18, faction: 'Federación Terrestre', mainUnitId: 'giganscudo-duro',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 154, rng: 140, hit: 178, evd: 170, def: 158, man: 146, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail', 'Support', 'Lucky'],
        spirits: [
          { name: 'Guard', sp: 25, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Luck', sp: 30, lv: 12 },
          { name: 'Guts', sp: 30, lv: 20 }, { name: 'Valor', sp: 35, lv: 29 }
        ],
        bio: 'Recibe el Giganscudo Duro en OG2 para sostener la primera línea defensiva junto a Leona.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Fundamental en EX-Hard Mode por su combinación de Guard + Support en Giganscudo Duro.'
      },
      {
        id: 'gilliam-og2', name: 'Gilliam Yeager (OG2)', jp: 'ギリアム・イェーガー', romaji: 'Giriamu Ieegaa', aliases: ['Helios Olympus'],
        rank: 'Mayor (Inteligencia)', age: 31, faction: 'Inteligencia Federal', mainUnitId: 'huckebein-mk3-l',
        aceBonus: 'OG2 GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 156, rng: 168, hit: 198, evd: 204, def: 136, man: 168, refNote: 'Referencia OG2 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Genius', 'Support', 'Hit & Away'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 },
          { name: 'Valor', sp: 35, lv: 25 }, { name: 'Zeal', sp: 55, lv: 37 }
        ],
        bio: 'Pieza central del misterio de Shadow-Mirror en OG2, ya que su propia tecnología de salto dimensional fue la que permitió a Vindel cruzar a este universo.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Personaje indispensable para entender la conexión entre Hero Senki y la saga OG.'
      },
      {
        id: 'ouka', name: 'Ouka Nagisa', jp: 'オウカ・ナギサ', romaji: 'Ouka Nagisa', aliases: ['Onee-sama (The School)'],
        rank: 'Líder de Estudiantes (The School)', age: 18, faction: 'The School (Trágica)', mainUnitId: 'wildfalken',
        aceBonus: 'Personaje clave del arco de The School en OG2 GBA.',
        stats: { mel: 158, rng: 162, hit: 194, evd: 192, def: 132, man: 152, refNote: 'Arco The School' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail', 'Counter', 'Support'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 10 }, { name: 'Valor', sp: 35, lv: 24 }
        ],
        bio: 'Hermana mayor protectora de Latooni, Arado y Seolla dentro de The School. Su sacrificio para liberar a los jóvenes del Dr. Adler es uno de los momentos más emotivos de OG2.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Arco emocional central de la historia de The School en OG2 GBA.'
      },
      {
        id: 'axel', name: 'Axel Almer', jp: 'アクセル・アルマー', romaji: 'Akuseru Arumaa', aliases: ['Captain Axel'],
        rank: 'Capitán (Shadow-Mirror)', age: 25, faction: 'Shadow-Mirror (Jefe)', mainUnitId: 'soulgain',
        aceBonus: 'Jefe Clave de Shadow-Mirror y rival directo de Kyosuke Nanbu.',
        stats: { mel: 188, rng: 160, hit: 208, evd: 205, def: 160, man: 175, refNote: 'Perfil de Jefe OG2' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Counter', 'Prevail', 'In-Fight'],
        spirits: [
          { name: 'Focus', sp: 0, lv: 1 }, { name: 'Valor', sp: 0, lv: 1 }
        ],
        bio: 'Comandante de campo de Shadow-Mirror obsesionado con derrotar a Kyosuke Nanbu (a quien confunde con su contraparte Beowulf) y superior directo de Lamia Loveless.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Los combates de Lamia contra Axel son determinantes para los secretos Ashsaviour / Vysaga.'
      },
      {
        id: 'wodan', name: 'Wodan Ymir', jp: 'ウォーダン・ユミル', romaji: 'Woodan Yumiru', aliases: ['Sword of Magus'],
        rank: 'Guerrero de Earth Cradle', age: 0, faction: 'Shadow-Mirror / Magus (Jefe)', mainUnitId: 'thrudgelmir',
        aceBonus: 'Jefe Clave del Episodio 28 — Duelo de Zankantou.',
        stats: { mel: 192, rng: 140, hit: 202, evd: 180, def: 172, man: 168, refNote: 'Perfil de Jefe Ep. 28' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Prevail', 'In-Fight', 'Counter'],
        spirits: [
          { name: 'Guard', sp: 0, lv: 1 }, { name: 'Valor', sp: 0, lv: 1 }
        ],
        bio: 'Clon alterado de Sanger Zonvolt creado por Shadow-Mirror. Aunque carece de recuerdos, conserva intacto el espíritu del espadachín y busca un duelo digno contra Sanger.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Protagoniza junto a Sanger uno de los clímax más celebrados de toda la franquicia SRW.'
      },
      {
        id: 'alfimi', name: 'Alfimi', jp: 'アルフィミィ', romaji: 'Arufimii', aliases: ['Einst Envoy'],
        rank: 'Emisaria Einst', age: 0, faction: 'Einst (Jefe)', mainUnitId: 'persoenlichkeit',
        aceBonus: 'Jefe Clave de los Einst con conexión directa a Excellen Browning.',
        stats: { mel: 165, rng: 178, hit: 210, evd: 212, def: 150, man: 180, refNote: 'Perfil de Jefe Einst' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        skills: ['Prevail', 'Genius', 'SP Regenerate'],
        spirits: [
          { name: 'Focus', sp: 0, lv: 1 }, { name: 'Valor', sp: 0, lv: 1 }
        ],
        bio: 'Ser artificial nacido de la voluntad de los Einst a partir de la consciencia de Excellen. Su naturaleza amable y trágica la vuelve una de las antagonistas más memorables de OG2.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Figura central del Acto IV y del desenlace contra Stern Regisseur.'
      },
      {
        id: 'vindel', name: 'Vindel Mauser', jp: 'ヴィンデル・マウザー', romaji: 'Vinderu Mauzaa', aliases: ['Commander Vindel'],
        rank: 'Líder Supremo (Shadow-Mirror)', age: 36, faction: 'Shadow-Mirror (Jefe)', mainUnitId: 'soulgain',
        aceBonus: 'Antagonista principal de la facción Shadow-Mirror (ZweiZergain).',
        stats: { mel: 180, rng: 185, hit: 215, evd: 205, def: 178, man: 188, refNote: 'Perfil de Jefe Final SM' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Command', 'Genius', 'Prevail'],
        spirits: [
          { name: 'Guard', sp: 0, lv: 1 }, { name: 'Valor', sp: 0, lv: 1 }
        ],
        bio: 'Estratega implacable que cruzó desde un universo paralelo convencido de que la guerra perpetua es la única forma de evitar la decadencia de la humanidad.',
        status: 'Secondary Source', sources: ['og2_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Su caída en White Star cierra el conflicto de Shadow-Mirror antes del enfrentamiento final Einst.'
      }
    ],

    // 43 Escenarios y Battle Masteries de OG2 GBA
    arcs: [
      {
        id: 'og2-act1', label: 'Acto I: Infiltración W-17 y Neue DC (Caps. 01–15)',
        scenarios: [
          { id: 'og2-01', num: 'Ep. 01', name: 'The Visitor from Beyond', bm: 'Derrotar a todos los enemigos en 4 turnos.', boss: 'DC Remnants' },
          { id: 'og2-02', num: 'Ep. 02', name: 'A New Assignment (ATX)', bm: 'Derribar al líder enemigo antes del turno 5.', boss: 'Neue DC Recon' },
          { id: 'og2-03', num: 'Ep. 03', name: 'The School of Shadows', bm: 'Reducir el HP de Arado/Seolla o limpiar escolta en 5 turnos.', boss: 'The School Squad' },
          { id: 'og2-04', num: 'Ep. 04', name: 'Shooting Star (Project TD)', bm: 'Proteger el Astelion y derrotar al comandante en 5 turnos.', boss: 'Neue DC Air Wing' },
          { id: 'og2-05', num: 'Ep. 05', name: 'The Shadow-Mirror', bm: 'Derribar al jefe Shadow-Mirror antes de su retirada.', boss: 'Axel Almer (Soulgain)' },
          { id: 'og2-06', num: 'Ep. 06', name: 'Fugitive from The School', bm: 'Rescatar a Arado y limpiar el mapa en 6 turnos.', boss: 'Adler Koch' },
          { id: 'og2-07', num: 'Ep. 07', name: 'Cradle of Steel', bm: 'Destruir todos los transportes Neue DC en 5 turnos.', boss: 'Van Vat Tran' },
          { id: 'og2-08', num: 'Ep. 08', name: 'Ties of Blood', bm: 'Derrotar a los refuerzos en 6 turnos sin perder aliados.', boss: 'Neue DC Elite' },
          { id: 'og2-09', num: 'Ep. 09', name: 'The Red Phantom', bm: 'Bajar el HP de Soulgain antes de que escape (clave puntos Lamia).', boss: 'Axel Almer (Soulgain)' },
          { id: 'og2-10', num: 'Ep. 10', name: 'Dragon and Tiger Awaken', bm: 'Defender a Kusuha y derrotar al comandante en 6 turnos.', boss: 'Neue DC Assault' },
          { id: 'og2-11', num: 'Ep. 11', name: 'Bifurcación Tierra / Espacio (1)', bm: 'Limpiar la primera oleada enemiga en 5 turnos.', boss: 'Neue DC / Inspectores' },
          { id: 'og2-12', num: 'Ep. 12', name: 'Bifurcación Tierra / Espacio (2)', bm: 'Derribar al jefe de sector antes de su retirada.', boss: 'Vigaji / Archibald' },
          { id: 'og2-13', num: 'Ep. 13', name: 'Bifurcación Tierra / Espacio (3)', bm: 'Completar el objetivo de escolta en 6 turnos.', boss: 'Mekibos / Egret' },
          { id: 'og2-14', num: 'Ep. 14', name: 'Reunion Under Fire', bm: 'Derrotar a todos los comandantes enemigos en 6 turnos.', boss: 'Neue DC Command' },
          { id: 'og2-15', num: 'Ep. 15', name: 'The Inspectors Arrive', bm: 'Reducir el HP del jefe Inspector antes de su retirada.', boss: 'Mekibos / Vigaji' }
        ]
      },
      {
        id: 'og2-act2', label: 'Acto II: Inspectores, Shadow-Mirror y Earth Cradle (Caps. 16–30)',
        scenarios: [
          { id: 'og2-16', num: 'Ep. 16', name: 'Fall of White Star', bm: 'Resistir la ofensiva Inspector y destruir 12+ unidades.', boss: 'Wendolo / Agiha' },
          { id: 'og2-17', num: 'Ep. 17', name: 'Code: W-17', bm: 'Superar la crisis de identidad de Lamia en 6 turnos.', boss: 'Axel / Lemon' },
          { id: 'og2-18', num: 'Ep. 18', name: 'Twin Bird Wings', bm: 'Evitar bajas aliadas y derrotar al líder en 6 turnos.', boss: 'Seolla / The School' },
          { id: 'og2-19', num: 'Ep. 19', name: 'The Masked Rider (Rätsel)', bm: 'Derribar al jefe enemigo antes del turno 6.', boss: 'Sikarog (Inspector)' },
          { id: 'og2-20', num: 'Ep. 20', name: 'Fairies of Battle', bm: 'Proteger a Shine y Latooni y limpiar el mapa en 5 turnos.', boss: 'Inspector Recon' },
          { id: 'og2-21', num: 'Ep. 21', name: 'Rival Skies (Ibis vs Sleigh)', bm: 'Derrotar a la vanguardia enemiga en 6 turnos.', boss: 'Sleigh / Inspectores' },
          { id: 'og2-22', num: 'Ep. 22', name: 'Ouka Sacrifice', bm: 'Completar la batalla de The School cumpliendo el límite de turnos.', boss: 'Adler / Ouka' },
          { id: 'og2-23', num: 'Ep. 23', name: 'The Einst Shadow', bm: 'Destruir los refuerzos Einst en 6 turnos.', boss: 'Alfimi (Persoenlichkeit)' },
          { id: 'og2-24', num: 'Ep. 24', name: 'Broken Old Iron', bm: 'Proteger al Alteisen dañado y derribar al jefe en 6 turnos.', boss: 'Alfimi / Einst' },
          { id: 'og2-25', num: 'Ep. 25', name: 'Descent to Earth Cradle', bm: 'Abrir las compuertas subterráneas en 6 turnos.', boss: 'Neue DC Garrison' },
          { id: 'og2-26', num: 'Ep. 26', name: 'Machine Cells', bm: 'Derrotar al Dr. Egret Feff antes de su regeneración total.', boss: 'Egret Feff' },
          { id: 'og2-27', num: 'Ep. 27', name: 'The Kurogane Charges', bm: 'Limpiar el corredor de Earth Cradle en 6 turnos.', boss: 'Neue DC Defense' },
          { id: 'og2-28', num: 'Ep. 28', name: 'The Sword That Cleaves Evil', bm: 'Derrotar a Wodan Ymir tras el despertar de Dygenguar.', boss: 'Wodan Ymir (Thrudgelmir)' },
          { id: 'og2-29', num: 'Ep. 29', name: 'Fall of Neue DC', bm: 'Derrotar a Van Vat Tran y asegurar Earth Cradle en 7 turnos.', boss: 'Van Vat Tran' },
          { id: 'og2-30', num: 'Ep. 30', name: 'Shadow-Mirror Verdict', bm: 'Definir la ruta de Lamia (Ashsaviour / Vysaga) y limpiar el mapa.', boss: 'Axel Almer (Soulgain)' }
        ]
      },
      {
        id: 'og2-act3', label: 'Acto III: Crisis Einst, White Star y Stern Regisseur (Caps. 31–43)',
        scenarios: [
          { id: 'og2-31', num: 'Ep. 31', name: 'Operation Plantagenet', bm: 'Destruir las defensas exteriores de los Inspectores en 6 turnos.', boss: 'Vigaji / Agiha' },
          { id: 'og2-32', num: 'Ep. 32', name: 'The Four Inspectors', bm: 'Derrotar al comandante Inspector antes de que huya.', boss: 'Sikarog / Mekibos' },
          { id: 'og2-33', num: 'Ep. 33', name: 'Flight of the Altairion', bm: 'Superar el ataque orbital en 6 turnos con Ibis y Tsugumi.', boss: 'Inspector Fleet' },
          { id: 'og2-34', num: 'Ep. 34', name: 'Return of the Wind', bm: 'Limpiar la oleada Einst/Inspector en 6 turnos con Cybuster.', boss: 'Einst Vanguard' },
          { id: 'og2-35', num: 'Ep. 35', name: 'The Captive White Knight', bm: 'Acercar a Kyosuke y derribar la escolta Einst en 6 turnos.', boss: 'Alfimi (Persoenlichkeit)' },
          { id: 'og2-36', num: 'Ep. 36', name: 'Rebirth of the Old Iron', bm: 'Superar la emboscada Einst con Alteisen Riese y Rein Weissritter.', boss: 'Alfimi (Persoenlichkeit)' },
          { id: 'og2-37', num: 'Ep. 37', name: 'Assault on White Star', bm: 'Penetrar el perímetro orbital en 7 turnos.', boss: 'Mekibos / Inspectores' },
          { id: 'og2-38', num: 'Ep. 38', name: 'The Auditor General', bm: 'Derrotar a Wendolo en el núcleo de mando de White Star.', boss: 'Wendolo (Dikastis)' },
          { id: 'og2-39', num: 'Ep. 39', name: 'Kyosuke vs Axel', bm: 'Vencer a Axel Almer y al Soulgain en el duelo definitivo.', boss: 'Axel Almer (Soulgain)' },
          { id: 'og2-40', num: 'Ep. 40', name: 'End of Shadow-Mirror', bm: 'Derrotar a Vindel Mauser y Lemon Browning en 8 turnos.', boss: 'Vindel (ZweiZergain)' },
          { id: 'og2-41', num: 'Ep. 41', name: 'The Silent Singularity', bm: 'Abrir paso hacia la dimensión Einst destruyendo los guardianes.', boss: 'Einst Regisseur Guard' },
          { id: 'og2-42', num: 'Ep. 42', name: 'Farewell, Alfimi', bm: 'Derrotar a Alfimi y superar la barrera del núcleo Einst.', boss: 'Alfimi (Persoenlichkeit)' },
          { id: 'og2-43', num: 'Ep. 43 (Final)', name: 'Stern Regisseur', bm: 'Destruir al núcleo Einst definitivo Stern Regisseur en órbita terrestre.', boss: 'Stern Regisseur' }
        ]
      }
    ],

    ngPlus: {
      title: 'New Game+, EX-Hard y Special Mode (OG2 GBA)',
      intro: 'OG2 GBA amplía enormemente la rejugabilidad añadiendo Full Upgrade Bonus, el desafío extremo EX-Hard y el modo definitivo Special Mode (15 barras).',
      carryOver: [
        'Vuelta 2 (NG+ Normal): Conserva porcentaje de dinero ($), PP y derribos acumulados.',
        'Full Upgrade Bonus (Nuevo en OG2 GBA): Llevar los 4 stats de una unidad al máximo desbloquea un bono permanente exclusivo (EN, Movilidad, Alcance o Terreno).',
        'EX-Hard Mode (Desbloqueado tras Vuelta 1): Desactiva por completo las mejoras de unidades y el entrenamiento de PP; los enemigos tienen mejoras extra.',
        'Special Mode (Desbloqueado tras superar EX-Hard): Habilita 15 barras de mejora por stat y acceso anticipado a armamento secreto.'
      ],
      checklist: [
        { id: 'ng2-clear1', label: 'Completar OG2 GBA una vez para desbloquear EX-Hard Mode.' },
        { id: 'ng2-exhard', label: 'Completar EX-Hard Mode sin mejoras ni PP para desbloquear Special Mode.' },
        { id: 'ng2-fub', label: 'Activar el Full Upgrade Bonus en al menos 5 unidades clave.' },
        { id: 'ng2-lamia', label: 'Conseguir tanto Ashsaviour como Vysaga en partidas distintas.' }
      ]
    },

    achievements: [
      { id: 'og2-a1', title: 'Infiltración W-17', desc: 'Completa el prólogo con Lamia Loveless.', pts: 15, tier: 'Bronce' },
      { id: 'og2-a2', title: 'La Espada que Corta el Mal', desc: 'Despierta a Dygenguar y ejecuta Tatsumaki Zankantou en el Ep. 28.', pts: 30, tier: 'Oro' },
      { id: 'og2-a3', title: 'Renacimiento Riese', desc: 'Obtén el Alteisen Riese y el Rein Weissritter.', pts: 25, tier: 'Plata' },
      { id: 'og2-a4', title: 'Elección de Shadow-Mirror', desc: 'Desbloquea el Ashsaviour o el Vysaga para Lamia.', pts: 30, tier: 'Oro' },
      { id: 'og2-a5', title: 'Alas del Proyecto TD', desc: 'Despliega el Altairion y ejecuta Maneuver GRaMXs.', pts: 20, tier: 'Plata' },
      { id: 'og2-a6', title: 'Rey Dragón-Tigre', desc: 'Despierta a Ryukooh y domina su transformación a Koryuoh.', pts: 25, tier: 'Plata' },
      { id: 'og2-a7', title: 'Hadas de la Batalla', desc: 'Ejecuta Royal Heart Breaker con Fairlion Type-S y Type-G.', pts: 20, tier: 'Plata' },
      { id: 'og2-a8', title: 'Muerte al Espejo', desc: 'Derrota a Vindel Mauser y pon fin a Shadow-Mirror.', pts: 35, tier: 'Oro' },
      { id: 'og2-a9', title: 'Victoria sobre Stern Regisseur', desc: 'Completa los 43 escenarios de OG2 GBA.', pts: 40, tier: 'Oro' },
      { id: 'og2-a10', title: 'Superviviente EX-Hard', desc: 'Completa OG2 GBA en EX-Hard Mode para desbloquear Special Mode (15 barras).', pts: 50, tier: 'Platino' }
    ]
  };

  // ---------------------------------------------------------------------------
  // 2. SECRETOS DE OG2 GBA (SEPARADOS ESTRICTAMENTE DE PS2 OGs)
  // ---------------------------------------------------------------------------
  root.SRW_WOD.SECRETS_DB.og2 = [
    {
      id: 'og2-sec-ashsaviour', name: 'Ashsaviour (ASK-AD02)', category: 'Unidad', route: 'Arco Shadow-Mirror (Excluyente con Vysaga)',
      triggerStage: 'Caps. 05–30 (Puntos de ruta y combates de Lamia)', obtainStage: 'Ep. 30',
      prereqs: 'Acumular puntos de bandera de Lamia y elegir la rama correspondiente.',
      conditions: 'Hacer combatir a Lamia contra Axel/Shadow-Mirror en sus apariciones clave y elegir la ruta Espacial/Ashsaviour en OG2 GBA.',
      tacticalTips: 'Despliega siempre a Lamia cuando aparezca Axel y guarda antes de la bifurcación de los Caps. 11–13.',
      missConsequence: 'Recibes Vysaga (si cumples la rama Tierra) o te quedas solo con Angelg.',
      gbaVsPs2Note: 'ATENCIÓN GBA vs PS2: Las banderas de puntos para Ashsaviour/Vysaga en PS2 OGs fueron reajustadas.',
      unitId: 'ashsaviour', status: 'Secondary Source', source: 'Akurasu OG2 (GBA) Secrets'
    },
    {
      id: 'og2-sec-vysaga', name: 'Vysaga (VR-02)', category: 'Unidad', route: 'Arco Shadow-Mirror (Excluyente con Ashsaviour)',
      triggerStage: 'Caps. 05–30 (Ruta Tierra + combates Lamia vs Axel)', obtainStage: 'Ep. 30',
      prereqs: 'Cumplir la rama Tierra de puntos de Lamia.',
      conditions: 'Elegir la ruta Tierra en la bifurcación y enfrentar a Lamia contra Axel/unidades Shadow-Mirror en las batallas previas al Ep. 30.',
      tacticalTips: 'Aprovecha la movilidad del Angelg para interceptar a Axel antes de que huya y sumar los puntos necesarios.',
      missConsequence: 'Obtienes Ashsaviour o pierdes la unidad secreta de Lamia.',
      gbaVsPs2Note: 'ATENCIÓN GBA vs PS2: No mezclar tablas de PS2 OGs con OG2 GBA.',
      unitId: 'vysaga', status: 'Secondary Source', source: 'Akurasu OG2 (GBA) Secrets'
    },
    {
      id: 'og2-sec-mk3-trombe', name: 'Huckebein Mk-III Trombe (RTX-011T)', category: 'Unidad', route: 'Campaña Principal',
      triggerStage: 'Arco intermedio (Derribos de Rätsel / BM)', obtainStage: 'Segunda mitad de OG2 GBA',
      prereqs: 'Mantener alto conteo de Battle Masteries y entrenar a Rätsel.',
      conditions: 'Alcanzar los hitos de Battle Mastery y derribos con Rätsel antes del tramo de White Star para recibir el Huckebein Mk-III Trombe.',
      tacticalTips: 'Dale a Rätsel remates de escuadrones con su Aussenseiter para asegurar sus kills con holgura.',
      missConsequence: 'No recibes el Huckebein Mk-III personalizado de Trombe.',
      gbaVsPs2Note: 'Disponible en OG2 GBA; excelente para acoplar al AM Gunner.',
      unitId: 'huckebein-mk3-trombe', status: 'Secondary Source', source: 'Akurasu OG2 (GBA) Secrets'
    },
    {
      id: 'og2-sec-wurger-l', name: 'Wildwurger-L (Variante Ligera)', category: 'Unidad', route: 'Arco The School',
      triggerStage: 'Arco de The School (Arado y Seolla)', obtainStage: 'Tramo medio OG2 GBA',
      prereqs: 'Entrenar a Arado y cumplir los Battle Masteries del arco The School.',
      conditions: 'Cumplir las condiciones de nivel/derribos de Arado Balanga en la primera mitad de OG2 GBA.',
      tacticalTips: 'Usa Lucky y Strike de Arado para darle remates clave desde que se une.',
      missConsequence: 'Conservas únicamente el Wildwurger estándar.',
      gbaVsPs2Note: 'Secreto exclusivo de OG2 GBA.',
      unitId: 'wildwurger', status: 'Secondary Source', source: 'Akurasu OG2 (GBA) Secrets'
    },
    {
      id: 'og2-sec-gimpact', name: 'G-Impact Stake (Arma W-Gauge)', category: 'Arma', route: 'Arco Inspectores',
      triggerStage: 'Arco intermedio OG2', obtainStage: 'Recompensa de Battle Mastery / Jefe',
      prereqs: 'Derrotar al jefe objetivo antes de que escape.',
      conditions: 'Destruir al jefe Inspector objetivo antes de su retirada por umbral de HP para obtener el G-Impact Stake (W-Size 50, alto crítico y perforación).',
      tacticalTips: 'Usa Armor Breaker + Valor + Support Attack (Alteisen Riese / Dygenguar) para rematarlo en un turno.',
      missConsequence: 'Pierdes una de las mejores armas cuerpo a cuerpo intercambiables de OG2.',
      gbaVsPs2Note: 'Exclusivo de OG2 GBA.',
      unitId: null, status: 'Secondary Source', source: 'Akurasu OG2 (GBA) Secrets'
    },
    {
      id: 'og2-sec-shishioh2', name: 'Shishioh Blade (OG2 GBA)', category: 'Arma', route: 'Campaña Principal',
      triggerStage: 'Mitad de campaña (Battle Masteries)', obtainStage: 'Intermission tras hito de BM',
      prereqs: 'Mantener la ruta Difícil con alto conteo de Battle Masteries.',
      conditions: 'Acumular suficientes Battle Masteries en la primera mitad de OG2 GBA para recibir nuevamente la espada Shishioh Blade.',
      tacticalTips: 'Brilla equipada en Alteisen Riese, Wildwurger o Gespenst de asalto.',
      missConsequence: 'No recibes la Shishioh Blade en esa vuelta.',
      gbaVsPs2Note: 'Sus requisitos de BM en OG2 GBA difieren de los de OG1 GBA.',
      unitId: null, status: 'Secondary Source', source: 'Akurasu OG2 (GBA) Secrets'
    },
    {
      id: 'og2-sec-boosthammer', name: 'Boost Hammer (Arma W-Gauge)', category: 'Arma', route: 'Campaña Principal',
      triggerStage: 'Arco Neue DC / Inspectores', obtainStage: 'Recompensa de escenario',
      prereqs: 'Cumplir el Battle Mastery del mapa correspondiente.',
      conditions: 'Derrotar al objetivo antes del límite de turnos para obtener el Boost Hammer (arma melee perfora-barreras).',
      tacticalTips: 'Muy útil en EX-Hard Mode para unidades con W-Space libre.',
      missConsequence: 'Pierdes un arma melee de alto daño equipable.',
      gbaVsPs2Note: 'Verificado en guías de OG2 GBA.',
      unitId: null, status: 'Secondary Source', source: 'GameFAQs OG2 #35278'
    },
    {
      id: 'og2-sec-graviton2', name: 'Graviton Launcher (MAP W-Gauge)', category: 'Arma', route: 'Arco Espacial / White Star',
      triggerStage: 'Recta final de OG2', obtainStage: 'Intermission tras hito de BM',
      prereqs: 'Alto conteo acumulado de Battle Masteries.',
      conditions: 'Mantener el rango Difícil hasta el asalto a White Star para desbloquear el lanzador MAP Graviton Launcher.',
      tacticalTips: 'Ideal en unidades con alto W-Space y Hit & Away para limpiar grupos Einst.',
      missConsequence: 'No obtienes el arma MAP intercambiable.',
      gbaVsPs2Note: 'Versión OG2 GBA.',
      unitId: null, status: 'Secondary Source', source: 'Akurasu OG2 (GBA) Secrets'
    },
    {
      id: 'og2-sec-stealthwing', name: 'Stealth Wing (Arma W-Gauge)', category: 'Arma', route: 'Arco Project TD / Inspectores',
      triggerStage: 'Arco medio OG2', obtainStage: 'Recompensa de escenario',
      prereqs: 'Completar objetivo de Battle Mastery.',
      conditions: 'Cumplir el objetivo de velocidad/derribo para recibir el Stealth Wing (ataque a distancia de alta precisión).',
      tacticalTips: 'Excelente arma complementaria para pilotos con Gunfight.',
      missConsequence: 'Se pierde esa arma en la vuelta actual.',
      gbaVsPs2Note: 'Exclusivo de OG2 GBA.',
      unitId: null, status: 'Secondary Source', source: 'GameFAQs OG2 #44601'
    },
    {
      id: 'og2-sec-exhard', name: 'EX-Hard Mode y Special Mode (15 Barras)', category: 'Modo Secreto', route: 'Post-Game (Clear Data)',
      triggerStage: 'Vuelta 1 y Vuelta 2', obtainStage: 'Nueva Partida desde Clear Data',
      prereqs: 'Completar OG2 GBA una vez para EX-Hard; superar EX-Hard para Special Mode.',
      conditions: 'Completar la campaña normal desbloquea EX-Hard (sin mejoras ni PP). Completar EX-Hard desbloquea Special Mode con 15 barras de mejora.',
      tacticalTips: 'En EX-Hard tu supervivencia depende del terreno, Command Aura, Support Defend, Daunt, Armor Breaker y combos (Rampage Ghost, Tatsumaki Zankantou, Royal Heart Breaker).',
      missConsequence: 'Sin superar EX-Hard no se habilita Special Mode.',
      gbaVsPs2Note: 'Confirmado para OG2 GBA. En OG1 GBA no existen estos modos.',
      unitId: null, status: 'Verified', source: 'GameFAQs OG2 #35278 / Akurasu OG2'
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. RECOMENDACIONES TÁCTICAS DE OG2 GBA
  // ---------------------------------------------------------------------------
  Object.assign(root.SRW_WOD.UNIT_RECOMMENDATIONS, {
    'og2:angelg': {
      priority: 'ALTA — Movilidad + EN + Phantom Phoenix',
      upgrades: [
        { stat: 'Movilidad (6–8 barras)', why: 'Sumado a Double Image y su S en Aire, Lamia se vuelve casi intocable.' },
        { stat: 'EN (5–6 barras)', why: 'Phantom Phoenix (50 EN) y Shadow Lancer requieren buena reserva energética.' },
        { stat: 'Full Upgrade Bonus', why: 'Su FUB potencia aún más su evasión y alcance operativo.' }
      ],
      parts: 'Solar Panel + Thruster / Bio Sensor.',
      verdict: 'Unidad protagonista muy ágil que rinde de principio a fin.'
    },
    'og2:alteisen-riese': {
      priority: 'MÁXIMA — Armadura + HP + Revolving Bunker / Rampage Ghost',
      upgrades: [
        { stat: 'HP y Armadura (7–10 barras)', why: 'Diseñado para recibir ataques en vanguardia y contraatacar con Counter.' },
        { stat: 'Armas (Revolving Bunker / Rampage Ghost)', why: 'Destruye jefes Shadow-Mirror y Einst con críticos masivos.' },
        { stat: 'EN (4–6 barras)', why: 'Garantiza múltiples usos de Rampage Ghost (50 EN) por mapa.' }
      ],
      parts: 'Megabooster + Z.O. Armor + Cartridge.',
      verdict: 'El rey indiscutible del contraataque y de los jefes en OG2 GBA.'
    },
    'og2:dygenguar': {
      priority: 'MÁXIMA — EN + Armadura + Tatsumaki Zankantou',
      upgrades: [
        { stat: 'EN (6–8 barras)', why: 'Tatsumaki Zankantou (70 EN) y Unyo no Tachi (55 EN) consumen mucha energía.' },
        { stat: 'Armadura y HP (5–6 barras)', why: 'Tanque imparable en el tramo final contra Inspectores y Einst.' },
        { stat: 'Armas (Zankantou)', why: 'Con Valor + Tatsumaki Zankantou borra barras enteras de Stern Regisseur.' }
      ],
      parts: 'Megabooster + Solar Panel + Z.O. Armor.',
      verdict: 'Uno de los mayores destructores de jefes de toda la saga OG.'
    },
    'og2:aussenseiter': {
      priority: 'ALTA — EN + Movilidad + Sturm Angriff',
      upgrades: [
        { stat: 'EN (6–7 barras)', why: 'Imprescindible para alimentar Tatsumaki Zankantou junto a Dygenguar.' },
        { stat: 'Movilidad (5–6 barras)', why: 'Con Genius de Rätsel esquiva ataques como un Real Robot pese a ser Size LL.' }
      ],
      parts: 'Solar Panel + Radar Module / Booster.',
      verdict: 'El compañero obligatorio de Dygenguar y francotirador de élite.'
    },
    'og2:ryukooh': {
      priority: 'MUY ALTA — EN + Armadura + Gekirin Dan',
      upgrades: [
        { stat: 'EN (6–8 barras)', why: 'Sus ataques definitivos exigen gran reserva junto a EN Regen (S).' },
        { stat: 'Armadura (5–7 barras)', why: 'Permite tanquear jefes mientras Kusuha y Bullet combinan sus 2 barras de SP.' }
      ],
      parts: 'Booster + Z.O. Armor / Solar Panel.',
      verdict: 'Super Robot todoterreno con versatilidad única al alternar a Koryuoh.'
    },
    'og2:fairlion-s': {
      priority: 'ALTA — Movilidad + EN + Royal Heart Breaker',
      upgrades: [
        { stat: 'Movilidad (7–10 barras)', why: 'Alcanza evasión cercana al 100% incluso ante jefes finales.' },
        { stat: 'EN (5–6 barras)', why: 'Permite encadenar Royal Heart Breaker junto al Fairlion Type-G.' }
      ],
      parts: 'Thruster + Solar Panel.',
      verdict: 'Una de las unidades más rotas por relación coste/supervivencia en OG2.'
    }
  });

  Object.assign(root.SRW_WOD.PILOT_RECOMMENDATIONS, {
    'og2:lamia': {
      role: 'Protagonista Versátil (Angelg / Ashsaviour / Vysaga)',
      skills: [
        { skill: 'Attacker', why: 'Dispara el daño de Phantom Phoenix, Sword Breaker y Ougi Koujin Sen.' },
        { skill: 'SP Regenerate', why: 'Mantiene activos Focus, Alert y Valor en batallas largas.' }
      ],
      stats: 'Evade (EVD) y Ranged/Melee según si eliges Ashsaviour o Vysaga.',
      secretTip: 'Enfréntala siempre contra Axel para asegurar el desbloqueo de Ashsaviour o Vysaga.'
    },
    'og2:sanger': {
      role: 'Destructor de Jefes Definitivo (Dygenguar)',
      skills: [
        { skill: 'Attacker', why: 'Convierte Tatsumaki Zankantou en el mayor golpe de todo OG2 GBA.' },
        { skill: 'In-Fight', why: 'Aumenta el movimiento del Dygenguar y potencia la Zankantou.' },
        { skill: 'SP Regenerate', why: 'Asegura Valor y Guard en los duelos finales.' }
      ],
      stats: 'Melee (MEL) y Defense (DEF).',
      secretTip: 'Mantén siempre a Rätsel adyacente para lanzar Tatsumaki Zankantou.'
    },
    'og2:ratsel': {
      role: 'Élite Real/Super (Aussenseiter)',
      skills: [
        { skill: 'Attacker', why: 'Junto a Soul multiplica de forma absurda el daño de Sturm Angriff y Tatsumaki Zankantou.' },
        { skill: 'SP Regenerate', why: 'Permite usar Soul más de una vez por escenario.' }
      ],
      stats: 'Ranged (RNG) y Melee (MEL). Ya trae Genius y Hit & Away de serie.',
      secretTip: 'Asegura sus derribos para el Huckebein Mk-III Trombe secreto.'
    }
  });

  // ---------------------------------------------------------------------------
  // 4. ARCHIVO HISTÓRICO Y LEGADO EN LA SAGA (MECHAS OG2 GBA)
  // ---------------------------------------------------------------------------
  Object.assign(root.SRW_WOD.UNIT_HISTORY, {
    'og2:angelg': {
      debut: 'SRW Advance (GBA, 2001)',
      development: 'Desarrollado en la dimensión paralela por Shadow-Mirror como unidad especial de alta movilidad para agentes de la Serie W. Su chasis alado y generador de imágenes residuales (Double Image) priorizan la agilidad y el impacto quirúrgico.',
      campaignRole: 'Unidad insignia de Lamia Loveless durante toda la primera mitad de OG2 GBA, acompañando su despertar emocional junto al ATX Team.',
      sagaLegacy: 'Junto a Soulgain y Vysaga, representa el debut en OG de las unidades protagonistas originales de Super Robot Wars Advance (GBA).'
    },
    'og2:alteisen-riese': {
      debut: 'SRW Impact (PS2, 2002)',
      development: 'Cuando el Alteisen queda destrozado por los Einst, la Dra. Marion Radom aprovecha la reconstrucción para llevar su concepto al extremo: un Revolving Bunker más grande, Avalanche Claymore en ambos hombros y propulsores de vuelo de alta potencia.',
      campaignRole: 'Renace en el clímax de OG2 GBA (Ep. 36) para rescatar a Excellen y derrotar a Axel Almer, a Shadow-Mirror y al núcleo Einst.',
      sagaLegacy: 'Una de las evoluciones mid-season más celebradas de toda la historia de Super Robot Wars; su nombre alemán "Riese" (Gigante) refleja perfectamente su brutalidad.'
    },
    'og2:rein-weissritter': {
      debut: 'SRW Impact (PS2, 2002)',
      development: 'Nacido cuando los Einst asimilan y mutan el Weissritter original alrededor de Excellen Browning. Conserva su esencia aerotransportada pero sustituye el Oxtongue por el orgánico-energético Howling Launcher y gana regeneración automática.',
      campaignRole: 'Pasa de adversario trágico a aliado definitivo en el Ep. 36, elevando el ataque combinado Rampage Ghost a su forma más poderosa.',
      sagaLegacy: 'Icónico por su fusión entre estética de mecha militar y diseño biomecánico sobrenatural.'
    },
    'og2:dygenguar': {
      debut: 'SRW Alpha 2 (PS2, 2003)',
      development: 'Unidad #1 de la serie Dynamic General Guardian concebida en secreto por el Dr. Bian Zoldark como última línea de defensa terrestre. Su Direct Motion Link (DML) traduce directamente el arte marcial Jigen-ryu de Sanger a un coloso de 55 metros.',
      campaignRole: 'Despierta en el legendario Episodio 28 de Earth Cradle para derrotar a Wodan Ymir y liderar la ofensiva final de OG2 GBA.',
      sagaLegacy: 'Considerado por muchísimos fans el Super Robot original definitivo de Banpresto; su Zankantou es sinónimo de Super Robot Wars.'
    },
    'og2:aussenseiter': {
      debut: 'SRW Alpha 2 (PS2, 2003)',
      development: 'Unidad #2 de la serie DGG diseñada específicamente para complementar al Dygenguar: capa blindada, cañones gemelos Lanze Kanone y transformación completa al corcel mecánico Pferd Mode.',
      campaignRole: 'Entra en escena junto a Rätsel Feinschmecker en Earth Cradle y ejecuta junto a Sanger el inolvidable ataque combinado Tatsumaki Zankantou.',
      sagaLegacy: 'Un mecha gigante transformándose en caballo para que otro mecha gigante lo cabalgue con una espada descomunal: la máxima expresión del espíritu de SRW.'
    },
    'og2:wildwurger': {
      debut: 'SRW Alpha 2 (PS2, 2003)',
      development: 'Prototipo de combate cercano creado en la línea PTX para The School, equipado con Jacket Armor desmontable que le permite alternar entre blindaje pesado y máxima velocidad.',
      campaignRole: 'Unidad principal de Arado Balanga tras escapar de The School y sumarse al ATX Team.',
      sagaLegacy: 'Encarna el relevo generacional del ATX Team junto al Wildfalken, recordando el espíritu audaz del Alteisen.'
    },
    'og2:wildfalken': {
      debut: 'SRW Alpha 2 (PS2, 2003)',
      development: 'Unidad hermana aerotransportada del Wildwurger (PTX-016L), concebida para ataques rápidos a distancia y soporte aéreo sincronizado.',
      campaignRole: 'Pilotado por Seolla Schweizer; tras superar el lavado mental de The School se reúne con Arado para desatar el Twin Bird Strike.',
      sagaLegacy: 'Heredero directo de la filosofía ágil del Weissritter dentro de la nueva generación ATX.'
    },
    'og2:ashsaviour': {
      debut: 'SRW Advance (GBA, 2001)',
      development: 'Real Robot experimental de Shadow-Mirror diseñado para guerra electrónica y ataque a distancia mediante los drones autónomos Sword Breakers.',
      campaignRole: 'Una de las dos unidades secretas exclusivas de Lamia en OG2 GBA, ideal para jugadores que prefieren precisión y alcance.',
      sagaLegacy: 'Clásico favorito de los jugadores de SRW Advance rescatado con honores en Original Generation 2.'
    },
    'og2:vysaga': {
      debut: 'SRW Advance (GBA, 2001)',
      development: 'Unidad ninja/espadachín de Shadow-Mirror equipada con capa refractaria, clonación óptica Afterimage y la hoja energética Rekka Blade.',
      campaignRole: 'Alternativa secreta de combate cuerpo a cuerpo para Lamia en OG2 GBA (excluyente con Ashsaviour).',
      sagaLegacy: 'Famoso por sus espectaculares animaciones de espada y por ser uno de los secretos más buscados de GBA.'
    },
    'og2:ryukooh': {
      debut: 'SRW Alpha (PS1, 2000)',
      development: 'Choukijin ancestral nacido de la unión mística de Ryuohki (Dragón) y Koohki (Tigre), forjado hace milenios para proteger el planeta de amenazas cósmicas.',
      campaignRole: 'Despierta ante el coraje de Kusuha Mizuha en OG2 GBA, aportando un poder místico capaz de rivalizar con los Einst e Inspectores.',
      sagaLegacy: 'Uno de los Super Robots más queridos desde SRW Alpha; su combinación de mitología oriental y ciencia ficción es única.'
    },
    'og2:koryuoh': {
      debut: 'SRW Alpha (PS1, 2000)',
      development: 'Configuración alterna del Choukijin en la que Koohki toma la forma principal: cuerpo esbelto, velocidad explosiva y artes marciales cuerpo a cuerpo.',
      campaignRole: 'Forma insignia de Brooklyn "Bullet" Luckfield dentro de la cabina compartida con Kusuha.',
      sagaLegacy: 'Demuestra el brillante concepto de doble forma (poder místico vs velocidad marcial) que definió a la saga Alpha.'
    },
    'og2:huckebein-mk3-l': {
      debut: 'SRW Alpha (PS1, 2000)',
      development: 'Tercera generación de la familia Huckebein construida por Mao Industries con arquitectura modular AM para acoplarse a Boxer o Gunner.',
      campaignRole: 'Pilar Real Robot de Ryoto Hikawa durante gran parte de la campaña de OG2 GBA.',
      sagaLegacy: 'Cúspide de la línea Huckebein original, celebrada por su versatilidad táctica.'
    },
    'og2:huckebein-mk3-boxer': {
      debut: 'SRW Alpha (PS1, 2000)',
      development: 'Exoesqueleto pesado AM Boxer acoplado al Huckebein Mk-III, dotado de barrera G-Territory y capacidad para concentrar toda su masa en el G-Sword Diver.',
      campaignRole: 'Convierte a Ryoto en un golpeador cuerpo a cuerpo de primer nivel contra Neue DC y Shadow-Mirror.',
      sagaLegacy: 'Amado por los fans de los mechas modulares estilo armadura pesada.'
    },
    'og2:huckebein-mk3-gunner': {
      debut: 'SRW Alpha (PS1, 2000)',
      development: 'Plataforma de artillería aérea/espacial AM Gunner acoplada al Huckebein Mk-III con el cañón de largo alcance Full Impact Cannon.',
      campaignRole: 'Domina el espacio de White Star atacando a los Inspectores y Shadow-Mirror desde 9 casillas de distancia.',
      sagaLegacy: 'Homenaje clásico a las unidades de apoyo artillero estilo Dendrobium dentro del universo OG.'
    },
    'og2:huckebein-mk3-trombe': {
      debut: 'SRW OG2 (GBA, 2005)',
      development: 'Unidad Huckebein Mk-III recalibrada con los colores negro, rojo y oro de Trombe y propulsores afinados para espacio.',
      campaignRole: 'Recompensa secreta de OG2 GBA que ofrece un chasis Mk-III de élite adicional para el tramo final.',
      sagaLegacy: 'Mantiene viva la tradición "Trombe" de Elzam/Rätsel en cada entrega de OG.'
    },
    'og2:astelion': {
      debut: 'SRW Alpha 2 (PS2, 2003)',
      development: 'Prototipo de altísima aceleración del Proyecto TD diseñado por el Dr. Filio Presty para probar maniobras de combate a velocidades extremas (Maneuver GRaMXs).',
      campaignRole: 'Unidad de debut de Ibis Douglas y Tsugumi Takakura en OG2 GBA.',
      sagaLegacy: 'Representa la rama científica y aeroespacial más pura dentro del universo OG.'
    },
    'og2:altairion': {
      debut: 'SRW Alpha 2 (PS2, 2003)',
      development: 'Evolución final del Astelion con transformación CF Mode y velocidad de 9 casillas, culminando la visión aeroespacial del Dr. Filio Presty.',
      campaignRole: 'Marca la madurez definitiva de Ibis como piloto de pruebas en la segunda mitad de OG2.',
      sagaLegacy: 'Su velocidad extrema y estética de caza futurista lo hacen inolvidable.'
    },
    'og2:fairlion-s': {
      debut: 'SRW OG2 (GBA, 2005)',
      development: 'Armored Module ultracompacto de 14 metros construido por el Dr. Jonathan Kazahara con propulsión Tesla Drive miniaturizada.',
      campaignRole: 'Montura definitiva de Latooni Subbota en OG2 GBA; casi intocable en combate.',
      sagaLegacy: 'Prueba de que en Super Robot Wars el tamaño pequeño puede superar a gigantes de 50 metros.'
    },
    'og2:fairlion-g': {
      debut: 'SRW OG2 (GBA, 2005)',
      development: 'Unidad gemela dorada del Fairlion Type-S ajustada a la precognición de la Princesa Shine Hausen.',
      campaignRole: 'Forma junto al Fairlion Type-S el espectacular ataque combinado Royal Heart Breaker.',
      sagaLegacy: 'Uno de los dúos más originales, divertidos y letales nacidos en OG2 GBA.'
    },
    'og2:grungust-type3': {
      debut: 'SRW Alpha (PS1, 2000)',
      development: 'Tercer modelo de la serie Grungust con cabina biplaza, estructura reforzada y capacidad de separación en dos naves de apoyo.',
      campaignRole: 'Sirve como gran Super Robot de choque para Bullet y Kusuha antes y durante la guerra de OG2.',
      sagaLegacy: 'Completa la trilogía fundacional de la familia Grungust clásica.'
    },
    'og2:giganscudo-duro': {
      debut: 'SRW OG2 (GBA, 2005)',
      development: 'Actualización de combate pesado del Giganscudo que añade vuelo atmosférico, blindaje reforzado y la embestida gravitatoria Giga Burst.',
      campaignRole: 'Muro defensivo de Tasuku Shinguji durante las batallas más duras contra Inspectores y Einst.',
      sagaLegacy: 'Evolución exclusiva de la línea OG que premia el estilo defensivo.'
    },
    'og2:r-blade': {
      debut: 'SRW OG2 (GBA, 2005)',
      development: 'Personal Trooper derivado de la arquitectura del R-1 pensado para producción limitada y despliegue táctico rápido del equipo SRX.',
      campaignRole: 'Acompaña a Ryusei y al SRX Team en las misiones previas al despliegue completo del SRX.',
      sagaLegacy: 'Expande el realismo industrial del Proyecto SRX entre OG1 y OG2.'
    },
    'og2:srx-og2': {
      debut: 'Shin Super Robot Wars (PS1, 1996)',
      development: 'Regreso del coloso combinado de R-1, R-2 Powered y R-3 Powered, afinado tras las lecciones de la Campaña L5.',
      campaignRole: 'Pilar indiscutible de daño en el asalto final a White Star y el espacio Einst.',
      sagaLegacy: 'Eterno emblema de la colaboración entre pilotos en Super Robot Wars.'
    },
    'og2:cybuster-og2': {
      debut: 'Super Robot Wars 2 (NES, 1991)',
      development: 'El Señor Elemental del Viento regresa con pleno dominio de su energía Prana, habilitando su técnica suprema Cosmo Nova.',
      campaignRole: 'Controla mapas masivos con Cyflash y remata jefes con Akashic Buster y Cosmo Nova.',
      sagaLegacy: 'Símbolo viviente de la historia de SRW desde 1991.'
    },
    'og2:kurogane': {
      debut: 'SRW OG2 (GBA, 2005)',
      development: 'Tercer acorazado clase Space Noah modificado para navegación subterránea y asalto directo con un taladro de titanio en la proa.',
      campaignRole: 'Base móvil clave durante el arco de Earth Cradle y la ofensiva final sobre White Star.',
      sagaLegacy: 'El acorazado más aguerrido de la saga OG, recordado por embestir fortalezas de frente.'
    },
    'og2:soulgain': {
      debut: 'SRW Advance (GBA, 2001)',
      development: 'Máquina de combate cuerpo a cuerpo de Shadow-Mirror impulsada por energía directa y regeneración celular acelerada.',
      campaignRole: 'Antagonista recurrente pilotado por Axel Almer que desafía a Kyosuke durante toda la campaña.',
      sagaLegacy: 'Uno de los diseños más icónicos de SRW Advance; su técnica Kirin es legendaria.'
    },
    'og2:thrudgelmir': {
      debut: 'SRW Alpha Gaiden (PS1, 2001)',
      development: 'Prototipo de Dynamic General Guardian corrompido con Machine Cells por Shadow-Mirror, armado con Drill Boost Knuckle y una Zankantou colosal.',
      campaignRole: 'Rival directo de Dygenguar en el inolvidable Episodio 28 de Earth Cradle.',
      sagaLegacy: 'Uno de los jefes más venerados de toda la franquicia SRW por su duelo de honor con Sanger.'
    },
    'og2:persoenlichkeit': {
      debut: 'SRW Impact (PS2, 2002)',
      development: 'Unidad Einst de diseño orgánico-ceremonial vinculada directamente a la consciencia de Alfimi y al espacio dimensional Einst.',
      campaignRole: 'Protagoniza los momentos más misteriosos y emotivos del Acto III de OG2 GBA.',
      sagaLegacy: 'Representa el lado más sobrenatural y trágico de la narrativa de Original Generation.'
    }
  });

  // ---------------------------------------------------------------------------
  // 5. ARCHIVO BIOGRÁFICO Y LEGADO EN LA SAGA (PILOTOS OG2 GBA)
  // ---------------------------------------------------------------------------
  Object.assign(root.SRW_WOD.PILOT_HISTORY, {
    'og2:lamia': {
      debut: 'SRW Advance (GBA, 2001)',
      background: 'Androide W-17 creada por Lemon Browning en Shadow-Mirror para infiltrarse en la Federación. Su habla inicialmente rígida y cortés evoluciona a medida que descubre la amistad genuina en el ATX Team.',
      campaignRole: 'Verdadero hilo conductor emocional de OG2 GBA: su decisión de desafiar su propia programación para salvar a sus compañeros define el corazón de la historia.',
      sagaLegacy: 'Una de las heroínas originales más queridas de toda la franquicia SRW.'
    },
    'og2:kyosuke-og2': {
      debut: 'SRW Compact 2 (WonderSwan, 2000)',
      background: 'Ascendido a Teniente tras la Campaña L5, asume el liderazgo de campo del ATX Team mientras enfrenta el misterio de su propia contraparte oscura (Beowulf) en el universo de Axel.',
      campaignRole: 'Protagoniza dos de los clímax más fuertes de OG2: el rescate de Excellen a bordo del Alteisen Riese y el duelo definitivo contra Axel Almer.',
      sagaLegacy: 'Consolida en OG2 su estatus como el rostro más icónico de la era GBA de Original Generation.'
    },
    'og2:excellen-og2': {
      debut: 'SRW Compact 2 (WonderSwan, 2000)',
      background: 'En OG2 se revela que su milagrosa supervivencia al accidente espacial se debió a la intervención de los Einst, convirtiéndola en el objetivo central de Alfimi.',
      campaignRole: 'Supera la asimilación Einst gracias a su voluntad y al vínculo con Kyosuke, regresando al combate en el Rein Weissritter.',
      sagaLegacy: 'Su arco en OG2 es considerado uno de los mejores dramas románticos y psicológicos de la saga.'
    },
    'og2:sanger': {
      debut: 'SRW Alpha Gaiden (PS1, 2001)',
      background: 'Tras los eventos de OG1, Sanger responde al legado secreto del Dr. Bian Zoldark en Earth Cradle para reclamar el Dygenguar.',
      campaignRole: 'Enfrenta a su propio clon Wodan Ymir en el Episodio 28 y lidera la carga final junto a su inseparable amigo Rätsel.',
      sagaLegacy: 'Su entrada en el Ep. 28 con el tema "The Sword That Cleaves Evil" es uno de los momentos cumbre de la historia de los videojuegos tácticos.'
    },
    'og2:ratsel': {
      debut: 'SRW Alpha (PS1, 2000)',
      background: 'Identidad enmascarada adoptada por Elzam V. Branstein para operar libremente fuera de las ataduras políticas de la Federación, aunque todo su entorno sabe perfectamente quién es.',
      campaignRole: 'Guía desde las sombras a los aliados y desciende a Earth Cradle en el Aussenseiter para ejecutar Tatsumaki Zankantou junto a Sanger.',
      sagaLegacy: 'Famoso tanto por su elegancia táctica como por el humor cariñoso de la comunidad hacia su "disfraz".'
    },
    'og2:arado': {
      debut: 'SRW Alpha 2 (PS2, 2003)',
      background: 'Estudiante de clase baja en el brutal programa The School, compensando sus bajas notas teóricas con un instinto de combate y una suerte extraordinarias.',
      campaignRole: 'Escapa de The School, se une al ATX Team y lucha incansablemente por rescatar a Seolla y honrar el sacrificio de Ouka.',
      sagaLegacy: 'Encarna el optimismo juvenil y el relevo generacional de Original Generation.'
    },
    'og2:seolla': {
      debut: 'SRW Alpha 2 (PS2, 2003)',
      background: 'Estudiante modelo de The School engañada por el Dr. Adler tras la fuga de Arado. Detrás de su carácter firme esconde un profundo afecto por Arado y Latooni.',
      campaignRole: 'Se reconcilia con Arado y se convierte en la piloto estrella del Wildfalken dentro del ATX Team.',
      sagaLegacy: 'Forma junto a Arado una de las duplas más queridas nacidas en SRW Alpha 2 y OG2.'
    },
    'og2:ibis': {
      debut: 'SRW Alpha 2 (PS2, 2003)',
      background: 'Piloto de pruebas incansable que sueña con alcanzar las estrellas a través del Proyecto TD, heredando la voluntad del Dr. Filio Presty.',
      campaignRole: 'Evoluciona desde sus inseguridades frente a Sleigh hasta dominar el Altairion en los combates orbitales contra los Inspectores.',
      sagaLegacy: 'Una de las historias de superación personal más inspiradoras de toda la saga SRW.'
    },
    'og2:tsugumi': {
      debut: 'SRW Alpha 2 (PS2, 2003)',
      background: 'Ingeniera y copiloto de Project TD que apoya incondicionalmente a Ibis desde el asiento trasero del Astelion y el Altairion.',
      campaignRole: 'Aporta la estabilidad emocional del proyecto y un set de Spirit Commands de soporte fundamental en OG2.',
      sagaLegacy: 'Ejemplo brillante del valor narrativo y táctico de los copilotos en SRW.'
    },
    'og2:sleigh': {
      debut: 'SRW Alpha 2 (PS2, 2003)',
      background: 'Hermana del Dr. Filio Presty y piloto prodigio de Vegalion que inicialmente resiente que Ibis haya sido elegida para el Astelion.',
      campaignRole: 'Su duelo y posterior entendimiento con Ibis enriquecen enormemente el arco de Project TD.',
      sagaLegacy: 'Rival clásica que prepara el camino para el futuro Hyperion en entregas posteriores.'
    },
    'og2:shine': {
      debut: 'SRW OG1 (GBA, 2002)',
      background: 'Princesa de Riksent rescatada en OG1 que decide no quedarse atrás y aprender a pilotar junto a su amiga del alma Latooni.',
      campaignRole: 'Despliega el Fairlion Type-G aportando precognición, Bless, Cheer y el combo Royal Heart Breaker.',
      sagaLegacy: 'Uno de los crecimientos de personaje más entrañables entre OG1 y OG2.'
    },
    'og2:latooni-og2': {
      debut: 'SRW OG1 (GBA, 2002)',
      background: 'Superviviente de The School que en OG2 ya no es una niña asustada, sino una piloto segura dispuesta a salvar a sus antiguos compañeros.',
      campaignRole: 'Comanda el Fairlion Type-S con una evasión legendaria y ayuda a rescatar a Arado y Seolla.',
      sagaLegacy: 'Símbolo de la evolución continua de personajes a lo largo de la saga OG.'
    },
    'og2:kusuha-og2': {
      debut: 'SRW Alpha (PS1, 2000)',
      background: 'Su nobleza espiritual y su conexión telequinética despiertan a los Choukijin ancestrales cuando la Tierra enfrenta su hora más oscura.',
      campaignRole: 'Pilota el Ryukooh junto a Bullet, pasando a ser una de las piezas centrales del poder aliado en OG2.',
      sagaLegacy: 'Protagonista histórica de SRW Alpha plenamente consolidada en OG2.'
    },
    'og2:bullet-og2': {
      debut: 'SRW Alpha (PS1, 2000)',
      background: 'Madura notablemente tras la Campaña L5, asumiendo la responsabilidad de proteger a Kusuha y pilotar tanto el Grungust Type-3 como el Koryuoh.',
      campaignRole: 'Aporta pegada masiva cuerpo a cuerpo y determinación en el frente del ATX Team.',
      sagaLegacy: 'Co-protagonista inseparable de la mitología Choukijin.'
    },
    'og2:ryusei-og2': {
      debut: 'Shin Super Robot Wars (PS1, 1996)',
      background: 'Más experimentado tras sobrevivir a White Star, sigue conservando su entusiasmo por los mechas y su amistad inquebrantable con Rai y Aya.',
      campaignRole: 'Lidera nuevamente al SRX en las batallas más exigentes contra Inspectores y Shadow-Mirror.',
      sagaLegacy: 'Referente eterno del equipo SRX en toda la franquicia.'
    },
    'og2:ryoto-og2': {
      debut: 'SRW Alpha (PS1, 2000)',
      background: 'Evoluciona de joven piloto de pruebas a especialista de primera línea de Mao Industries al mando de la serie Huckebein Mk-III.',
      campaignRole: 'Domina los módulos AM Boxer y AM Gunner adaptándose a cualquier situación táctica de OG2.',
      sagaLegacy: 'Representante emblemático de la línea Real Robot de SRW Alpha.'
    },
    'og2:masaki-og2': {
      debut: 'Super Robot Wars 2 (NES, 1991)',
      background: 'Regresa desde La Gias al sentir las distorsiones dimensionales provocadas por Shadow-Mirror y los Einst.',
      campaignRole: 'Su Cybuster con Cyflash y Cosmo Nova vuelve a ser indispensable en el tramo avanzado de OG2.',
      sagaLegacy: 'Pilar inmortal de la historia de Super Robot Wars.'
    },
    'og2:tasuku-og2': {
      debut: 'SRW Alpha (PS1, 2000)',
      background: 'Sigue fiel a su estilo relajado pero valiente, fortaleciendo su relación con Leona mientras protege a sus aliados.',
      campaignRole: 'Al mando del Giganscudo Duro absorbe golpes imposibles en los escenarios finales.',
      sagaLegacy: 'Uno de los secundarios más queridos por la comunidad OG.'
    },
    'og2:gilliam-og2': {
      debut: 'Hero Senki: Project Olympus (SNES, 1992)',
      background: 'En OG2 se destapa su conexión directa con el sistema de salto dimensional que dio origen a la invasión de Shadow-Mirror.',
      campaignRole: 'Aporta inteligencia estratégica y evasión de élite para cerrar las brechas entre universos.',
      sagaLegacy: 'El gran nexo viviente de toda la mitología multiversal de Banpresto.'
    },
    'og2:ouka': {
      debut: 'SRW OG2 (GBA, 2005)',
      background: 'Estudiante mayor de The School que actuó como hermana protectora para Latooni, Arado y Seolla pese a los experimentos que destruían su cuerpo.',
      campaignRole: 'Su sacrificio frente al Dr. Adler marca uno de los momentos más desgarradores de OG2 GBA.',
      sagaLegacy: 'Recordada con enorme cariño por todos los jugadores que vivieron el arco de The School.'
    },
    'og2:axel': {
      debut: 'SRW Advance (GBA, 2001)',
      background: 'Oficial de Shadow-Mirror atormentado por la guerra interminable de su dimensión y obsesionado con vencer a Kyosuke Nanbu.',
      campaignRole: 'Rival principal de Kyosuke y figura clave en la evolución moral de Lamia Loveless.',
      sagaLegacy: 'Uno de los rivales más carismáticos y populares de toda la historia de SRW.'
    },
    'og2:wodan': {
      debut: 'SRW Alpha Gaiden (PS1, 2001)',
      background: 'Clon artificial de Sanger creado para servir a Shadow-Mirror, pero cuyo código interior de guerrero trasciende su programación.',
      campaignRole: 'Entrega su vida en un duelo honorable contra Sanger y el Dygenguar en el Episodio 28.',
      sagaLegacy: 'Antagonista trágico legendario desde SRW Alpha Gaiden y OG2.'
    },
    'og2:alfimi': {
      debut: 'SRW Impact (PS2, 2002)',
      background: 'Manifestación creada por los Einst a partir del alma de Excellen. Habla con dulzura arcaica mientras lucha por comprender qué significa vivir.',
      campaignRole: 'Núcleo emocional del conflicto Einst en el último acto de OG2 GBA.',
      sagaLegacy: 'Uno de los personajes más singulares y queridos de la saga Original Generation.'
    },
    'og2:vindel': {
      debut: 'SRW Advance (GBA, 2001)',
      background: 'Comandante supremo de Shadow-Mirror convencido de que la paz corrompe a la humanidad y solo el conflicto eterno garantiza la supervivencia.',
      campaignRole: 'Gran antagonista ideológico de la segunda mitad de OG2 GBA antes del clímax Einst.',
      sagaLegacy: 'Jefe clásico de SRW Advance elevado a villano central en la historia de OG2.'
    }
  });
})(window);
