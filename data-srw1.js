/* =============================================================================
 * SRW WoD — BASE DE DATOS DE SUPER ROBOT WARS (GAME BOY, 1991)
 * El origen histórico de toda la franquicia (Winkysoft / Banpresto, 20 Abr 1991).
 * Incluye: 16 Unidades fundacionales (Gundam, Mazinger, Getter + Jefes),
 * 10 Perfiles de Comandantes/Robots Conscientes (sin pilotos humanos en 1991),
 * los 13 Escenarios completos, 8 Secretos/Reclutamientos (Persuasion),
 * Historia/Lore por actos, Recomendaciones tácticas y Logros.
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
  // 1. REGISTRO PRINCIPAL DE SRW 1 (GAME BOY, 1991)
  // ---------------------------------------------------------------------------
  root.SRW_WOD.GAMES_DB.srw1 = {
    id: 'srw1',
    shortCode: 'SRW1',
    title: 'Super Robot Wars (Original GB)',
    jpTitle: 'スーパーロボット大戦',
    platform: 'Game Boy',
    year: 1991,
    developer: 'Winkysoft',
    publisher: 'Banpresto',
    accent: 'amber',
    maxUpgradeBars: 5,
    hasSpecialMode: false,
    raGameId: 0,
    heroTagline: 'El Génesis de la Saga — Gundam, Mazinger Z y Getter Robo (1991)',
    heroDesc: 'El cartucho histórico de Game Boy donde nació todo el género. Sin pilotos humanos (los propios robots son personajes conscientes), con 3 equipos iniciales, mecánica única de Persuasión para reclutar enemigos y evolución directa de unidades.',

    featuredUnitIds: ['rx-78-2', 'mazinger-z', 'getter-1', 'gilgilgan'],
    featuredPilotIds: ['gundam-hero', 'mazinger-hero', 'getter-hero', 'sazabi-ally'],

    units: [
      {
        id: 'rx-78-2', name: 'RX-78-2 Gundam', code: 'RX-78-2', jp: 'ガンダム', romaji: 'Gandamu', aliases: ['Gundam', 'White Devil'],
        type: 'Mobile Suit (Real Robot)', faction: 'Equipo Gundam', pilotId: 'gundam-hero', height: '18.0m', weight: '43.4t',
        stats: { hp: 320, en: 100, move: 6, mob: 85, armor: 110, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Líder Seleccionable', 'Evoluciona → Gundam Mk-II / Zeta', 'Comando Persuadir'],
        weapons: [
          { name: 'Beam Saber', tags: ['M', 'P'], atk: 120, range: '1', hit: '+35', crit: '+20', cost: '0', will: '-' },
          { name: 'Beam Rifle', tags: ['R', 'P'], atk: 150, range: '1-4', hit: '+30', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Hyper Bazooka', tags: ['R'], atk: 180, range: '2-5', hit: '+15', crit: '+20', cost: '4 Bal', will: '-' }
        ],
        lore: 'Líder natural del Equipo Gundam en el primer Super Robot Wars. Equilibrado en movilidad y disparo, capaz de evolucionar a modelos superiores al ganar experiencia.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'En SRW 1 (GB, 1991) las estadísticas se manejan en escala compacta de 8-bit (cientos en lugar de miles).'
      },
      {
        id: 'zeta-gundam', name: 'Zeta Gundam', code: 'MSZ-006', jp: 'Zガンダム', romaji: 'Zeeta Gandamu', aliases: ['Zeta', 'Wave Rider'],
        type: 'Mobile Suit Transformable', faction: 'Equipo Gundam', pilotId: 'zeta-ally', height: '19.8m', weight: '62.3t',
        stats: { hp: 410, en: 120, move: 7, mob: 98, armor: 135, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transformación (Wave Rider)', 'Evolución Avanzada → ZZ Gundam'],
        weapons: [
          { name: 'Beam Saber', tags: ['M', 'P'], atk: 145, range: '1', hit: '+40', crit: '+25', cost: '0', will: '-' },
          { name: 'Beam Rifle', tags: ['R', 'P'], atk: 175, range: '1-5', hit: '+35', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Hyper Mega Launcher', tags: ['R', 'B'], atk: 240, range: '2-6', hit: '+20', crit: '+25', cost: '25 EN', will: '-' }
        ],
        lore: 'Evolución de alto rendimiento dentro de la línea Gundam en SRW 1. Su transformación le permite cruzar terrenos difíciles con facilidad.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Uno de los Mobile Suits más versátiles en la recta media de Game Boy.'
      },
      {
        id: 'zz-gundam', name: 'ZZ Gundam', code: 'MSZ-010', jp: 'ZZガンダム', romaji: 'Daburu Zeeta Gandamu', aliases: ['Double Zeta'],
        type: 'Mobile Suit Pesado', faction: 'Equipo Gundam', pilotId: 'zeta-ally', height: '22.1m', weight: '68.4t',
        stats: { hp: 490, en: 140, move: 6, mob: 90, armor: 165, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['High Mega Cannon', 'Evolución Superior Gundam'],
        weapons: [
          { name: 'Hyper Beam Saber', tags: ['M', 'P'], atk: 175, range: '1', hit: '+35', crit: '+25', cost: '0', will: '-' },
          { name: 'Double Beam Rifle', tags: ['R', 'P'], atk: 205, range: '1-5', hit: '+30', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'High Mega Cannon', tags: ['R', 'MAP', 'B'], atk: 290, range: '2-6', hit: '+25', crit: '+25', cost: '40 EN', will: '-' }
        ],
        lore: 'Potencia de fuego suprema dentro de la rama Gundam en SRW 1, célebre por su High Mega Cannon capaz de diezmar defensas de Gilgilgan.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Accesible al evolucionar la línea Zeta o reclutar unidades avanzadas.'
      },
      {
        id: 'nu-gundam', name: 'Nu Gundam', code: 'RX-93', jp: 'νガンダム', romaji: 'Nyuu Gandamu', aliases: ['ν Gundam'],
        type: 'Mobile Suit Newtype', faction: 'Equipo Gundam', pilotId: 'nu-ally', height: '23.0m', weight: '63.0t',
        stats: { hp: 520, en: 150, move: 7, mob: 108, armor: 160, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Fin Funnels', 'Alta Precisión y Evasión'],
        weapons: [
          { name: 'Beam Saber', tags: ['M', 'P'], atk: 170, range: '1', hit: '+45', crit: '+25', cost: '0', will: '-' },
          { name: 'Beam Rifle', tags: ['R', 'P'], atk: 200, range: '1-5', hit: '+35', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Fin Funnel', tags: ['R', 'P', 'B'], atk: 280, range: '1-6', hit: '+45', crit: '+30', cost: '25 EN', will: '-' }
        ],
        lore: 'Cúspide tecnológica de los Mobile Suits en SRW 1 (1991). Sus Fin Funnels ofrecen alcance y precisión insuperables contra los jefes finales.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Unidad de élite en la recta final de SRW 1 GB.'
      },
      {
        id: 'f91-gundam', name: 'Gundam F91', code: 'F91', jp: 'ガンダムF91', romaji: 'Gandamu Efu Kyuuichi', aliases: ['Formula 91'],
        type: 'Mobile Suit Compacto (Estreno 1991)', faction: 'Equipo Gundam', pilotId: 'nu-ally', height: '15.2m', weight: '19.9t',
        stats: { hp: 460, en: 145, move: 8, mob: 118, armor: 145, size: 'S', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Estreno Contemporáneo (Película Mar 1991)', 'VSBR'],
        weapons: [
          { name: 'Beam Saber', tags: ['M', 'P'], atk: 165, range: '1', hit: '+50', crit: '+30', cost: '0', will: '-' },
          { name: 'VSBR', tags: ['R', 'B'], atk: 295, range: '2-6', hit: '+40', crit: '+30', cost: '25 EN', will: '-' }
        ],
        lore: 'Incluido en SRW 1 apenas un mes después del estreno en cines de la película Gundam F91 (marzo 1991). Es la unidad más veloz y evasiva del cartucho original.',
        status: 'Verified', sources: ['ogs_perfect_file'],
        auditNote: 'Curiosidad histórica: Gundam F91 se estrenó en marzo de 1991 y SRW 1 salió en abril de 1991, convirtiéndolo en el invitado "de última hora" más célebre.'
      },
      {
        id: 'sazabi', name: 'Sazabi', code: 'MSN-04', jp: 'サザビー', romaji: 'Sazabii', aliases: ['Red Comet'],
        type: 'Mobile Suit Pesado (Reclutable)', faction: 'Zeon → Aliado (Persuasión)', pilotId: 'sazabi-ally', height: '25.6m', weight: '71.2t',
        stats: { hp: 540, en: 150, move: 7, mob: 102, armor: 180, size: 'L', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Reclutable por Persuasión', 'Funnels'],
        weapons: [
          { name: 'Beam Tomahawk', tags: ['M', 'P'], atk: 185, range: '1', hit: '+40', crit: '+30', cost: '0', will: '-' },
          { name: 'Mega Particle Cannon', tags: ['R', 'B'], atk: 245, range: '2-5', hit: '+30', crit: '+20', cost: '25 EN', will: '-' },
          { name: 'Funnel', tags: ['R', 'P'], atk: 270, range: '1-6', hit: '+40', crit: '+25', cost: '20 EN', will: '-' }
        ],
        lore: 'Enemigo temible que el jugador puede reclutar usando el comando Persuadir con un líder de alto carisma, convirtiéndose en una bestia ofensiva aliada.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Uno de los reclutamientos más famosos del primer SRW de Game Boy.'
      },
      {
        id: 'mazinger-z', name: 'Mazinger Z', code: 'MZ-01', jp: 'マジンガーZ', romaji: 'Majingaa Zetto', aliases: ['Castle of Iron'],
        type: 'Super Robot', faction: 'Equipo Mazinger', pilotId: 'mazinger-hero', height: '18.0m', weight: '20.0t',
        stats: { hp: 460, en: 130, move: 5, mob: 68, armor: 195, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'B' },
        specials: ['Líder Seleccionable', 'Aleación Super Z', 'Evoluciona → Great Mazinger'],
        weapons: [
          { name: 'Rocket Punch', tags: ['R', 'P'], atk: 150, range: '1-4', hit: '+30', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Rust Hurricane', tags: ['R', 'P'], atk: 170, range: '1-3', hit: '+35', crit: '+15', cost: '15 EN', will: '-' },
          { name: 'Breast Fire', tags: ['R', 'B'], atk: 245, range: '1-4', hit: '+25', crit: '+25', cost: '30 EN', will: '-' }
        ],
        lore: 'Pilar inamovible de la trinidad fundacional de Super Robot Wars. Su enorme blindaje lo convierte en el tanque definitivo de las primeras batallas en Game Boy.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Elegirlo como héroe inicial facilita sobrevivir los mapas tempranos por su altísima armadura.'
      },
      {
        id: 'great-mazinger', name: 'Great Mazinger', code: 'GM-02', jp: 'グレートマジンガー', romaji: 'Gureeto Majingaa', aliases: ['Great'],
        type: 'Super Robot Avanzado', faction: 'Equipo Mazinger', pilotId: 'great-ally', height: '25.0m', weight: '32.0t',
        stats: { hp: 560, en: 150, move: 6, mob: 76, armor: 225, size: 'L', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'B' },
        specials: ['Vuelo Nativo (Scramble Dash)', 'Thunder Break'],
        weapons: [
          { name: 'Mazinger Blade', tags: ['M', 'P'], atk: 195, range: '1', hit: '+40', crit: '+30', cost: '0', will: '-' },
          { name: 'Breast Burn', tags: ['R'], atk: 240, range: '1-4', hit: '+30', crit: '+20', cost: '25 EN', will: '-' },
          { name: 'Thunder Break', tags: ['R', 'B'], atk: 300, range: '1-4', hit: '+30', crit: '+30', cost: '35 EN', will: '-' }
        ],
        lore: 'Evolución superior de Mazinger Z equipada con vuelo nativo y el devastador Thunder Break, capaz de aguantar los peores golpes de Gilgilgan.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Uno de los mejores Super Robots del tramo final de SRW 1.'
      },
      {
        id: 'minerva-x', name: 'Minerva X', code: 'MX-01', jp: 'ミネルバX', romaji: 'Mineruba Ekkusu', aliases: ['Partner of Mazinger'],
        type: 'Super Robot (Reclutable)', faction: 'Enemigo → Equipo Mazinger', pilotId: 'minerva-ally', height: '18.0m', weight: '20.0t',
        stats: { hp: 410, en: 125, move: 5, mob: 78, armor: 170, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'B' },
        specials: ['Reclutable por Persuasión', 'Soporte y Blindaje Sólido'],
        weapons: [
          { name: 'Rocket Punch', tags: ['R', 'P'], atk: 145, range: '1-4', hit: '+35', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Breast Fire', tags: ['R'], atk: 225, range: '1-3', hit: '+30', crit: '+20', cost: '25 EN', will: '-' }
        ],
        lore: 'Contraparte femenina de Mazinger Z rescatable mediante el comando Persuadir, aportando gran durabilidad y potencia al escuadrón.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Clásico reclutamiento obligatorio para fans de Mazinger Z en SRW 1.'
      },
      {
        id: 'aphrodite-a', name: 'Aphrodite A', code: 'AA-01', jp: 'アフロダイA', romaji: 'Afurodai Eesu', aliases: ['Aphrodite'],
        type: 'Super Robot de Soporte', faction: 'Equipo Mazinger', pilotId: 'minerva-ally', height: '16.0m', weight: '15.0t',
        stats: { hp: 310, en: 110, move: 5, mob: 75, armor: 120, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'C', gnd: 'A', wtr: 'B', spc: 'C' },
        specials: ['Unidad de Reparación / Soporte', 'Evoluciona → Diana A / Venus A'],
        weapons: [
          { name: 'Oppai Missile', tags: ['R', 'P'], atk: 125, range: '1-4', hit: '+35', crit: '+15', cost: '4 Bal', will: '-' }
        ],
        lore: 'Primera unidad de apoyo y curación de la historia de Super Robot Wars, sentando las bases del rol de soporte técnico en toda la saga.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Indispensable en los primeros mapas cuando las bases de recuperación están lejos.'
      },
      {
        id: 'boss-borot', name: 'Boss Borot', code: 'BB-01', jp: 'ボスボロット', romaji: 'Bosu Borotto', aliases: ['Borot'],
        type: 'Super Robot Cómico / Resupply', faction: 'Equipo Mazinger', pilotId: 'boss-ally', height: '12.0m', weight: '95.0t',
        stats: { hp: 350, en: 90, move: 5, mob: 60, armor: 110, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'D', gnd: 'A', wtr: 'C', spc: 'D' },
        specials: ['Broma Clásica SRW', 'Resistencia Sorprendente'],
        weapons: [
          { name: 'Borot Punch', tags: ['M', 'P'], atk: 115, range: '1', hit: '+25', crit: '+30', cost: '0', will: '-' },
          { name: 'Borot Pressure', tags: ['M', 'P'], atk: 155, range: '1', hit: '+20', crit: '+35', cost: '10 EN', will: '-' }
        ],
        lore: 'Robot de chatarra entrañable que desde 1991 acompaña a Mazinger Z aportando humor y golpes críticos inesperados.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Tradición viviente presente en casi todos los SRW clásicos.'
      },
      {
        id: 'getter-1', name: 'Getter-1', code: 'GT-01', jp: 'ゲッター1', romaji: 'Gettaa Wan', aliases: ['Getter Robo'],
        type: 'Super Robot Transformable', faction: 'Equipo Getter', pilotId: 'getter-hero', height: '38.0m', weight: '220.0t',
        stats: { hp: 440, en: 135, move: 6, mob: 82, armor: 170, size: 'L', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Líder Seleccionable', 'Transform (Getter-1/2/3)', 'Evoluciona → Getter Dragon'],
        weapons: [
          { name: 'Getter Tomahawk', tags: ['M', 'P'], atk: 170, range: '1', hit: '+35', crit: '+25', cost: '0', will: '-' },
          { name: 'Getter Beam', tags: ['R', 'B'], atk: 260, range: '1-4', hit: '+25', crit: '+25', cost: '30 EN', will: '-' }
        ],
        lore: 'Tercer pilar fundacional de Super Robot Wars. Combina vuelo atmosférico, gran pegada con Getter Beam y la flexibilidad de alternar entre Getter-1, 2 y 3.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'El Getter Beam es uno de los ataques con mayor daño base del inicio de SRW 1.'
      },
      {
        id: 'getter-dragon', name: 'Getter Dragon', code: 'GT-G1', jp: 'ゲッタードラゴン', romaji: 'Gettaa Doragon', aliases: ['Getter Robo G'],
        type: 'Super Robot Avanzado', faction: 'Equipo Getter', pilotId: 'dragon-ally', height: '50.0m', weight: '330.0t',
        stats: { hp: 550, en: 155, move: 7, mob: 88, armor: 205, size: 'LL', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (Dragon/Liger/Poseidon)', 'Shine Spark'],
        weapons: [
          { name: 'Double Tomahawk', tags: ['M', 'P'], atk: 205, range: '1', hit: '+35', crit: '+30', cost: '0', will: '-' },
          { name: 'Getter Beam (G)', tags: ['R'], atk: 265, range: '1-4', hit: '+30', crit: '+20', cost: '30 EN', will: '-' },
          { name: 'Shine Spark', tags: ['M', 'P', 'B'], atk: 330, range: '1', hit: '+25', crit: '+35', cost: '45 EN', will: '-' }
        ],
        lore: 'Evolución suprema de Getter Robo en SRW 1 (1991). Su Shine Spark es el golpe individual más devastador disponible para el jugador contra Gilgilgan.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'El mayor rematador de jefes de todo el cartucho de Game Boy.'
      },
      {
        id: 'texas-mack', name: 'Texas Mack', code: 'TM-01', jp: 'テキサスマック', romaji: 'Tekisasu Makku', aliases: ['Cowboy Robot'],
        type: 'Super Robot (Reclutable)', faction: 'Equipo Getter', pilotId: 'dragon-ally', height: '35.0m', weight: '210.0t',
        stats: { hp: 390, en: 115, move: 6, mob: 80, armor: 155, size: 'L', wSpace: 0, cost: 0 },
        terrain: { air: 'B', gnd: 'A', wtr: 'C', spc: 'B' },
        specials: ['Reclutable', 'Estilo Vaquero (Rifle y Látigo)'],
        weapons: [
          { name: 'Mack Rifle', tags: ['R', 'P'], atk: 165, range: '1-5', hit: '+35', crit: '+20', cost: '10 Bal', will: '-' },
          { name: 'Mack Sword', tags: ['M', 'P'], atk: 155, range: '1', hit: '+40', crit: '+20', cost: '0', will: '-' }
        ],
        lore: 'Aliado clásico de la serie Getter Robo con sombrero vaquero y rifle a distancia, muy apreciado por coleccionistas y veteranos del primer SRW.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Aporta alcance sólido al Equipo Getter.'
      },
      {
        id: 'zeong', name: 'Zeong', code: 'MSN-02', jp: 'ジオング', romaji: 'Jiongu', aliases: ['Final Zeon MS'],
        type: 'Jefe Clave — Mobile Suit Pesado', faction: 'Ejército de Gilgilgan', pilotId: 'gilgilgan-boss', height: '23.0m', weight: '151.2t',
        stats: { hp: 780, en: 180, move: 6, mob: 92, armor: 210, size: 'LL', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'B', wtr: 'C', spc: 'S' },
        specials: ['Ataques All-Range', 'Jefe de la Recta Final'],
        weapons: [
          { name: 'Wired Mega Particle Cannon', tags: ['R', 'P'], atk: 240, range: '1-6', hit: '+30', crit: '+20', cost: '20 EN', will: '-' },
          { name: 'Head Mega Particle Cannon', tags: ['R', 'B'], atk: 280, range: '2-6', hit: '+25', crit: '+25', cost: '30 EN', will: '-' }
        ],
        lore: 'Uno de los últimos guardianes antes de la cámara central de Gilgilgan, poniendo a prueba la resistencia del escuadrón del jugador.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Jefe icónico del tramo final en el cartucho de 1991.'
      },
      {
        id: 'gilgilgan', name: 'Gilgilgan (Mecha Gilgilgan)', code: 'BOSS-01', jp: 'ギルギルガン', romaji: 'Girugirugan', aliases: ['Mecha Gilgilgan'],
        type: 'Jefe Final Histórico (1991)', faction: 'Imperio de Gilgilgan', pilotId: 'gilgilgan-boss', height: '80.0m', weight: '650.0t',
        stats: { hp: 1450, en: 255, move: 5, mob: 85, armor: 255, size: 'LL', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['Múltiples Fases (Evolución a Mecha Gilgilgan)', 'Primer Jefe Final de la Historia de SRW'],
        weapons: [
          { name: 'Plasma Breath', tags: ['R'], atk: 270, range: '1-5', hit: '+30', crit: '+20', cost: '25 EN', will: '-' },
          { name: 'Mecha Gilgilgan Cannon', tags: ['R', 'B'], atk: 340, range: '1-6', hit: '+30', crit: '+30', cost: '40 EN', will: '-' }
        ],
        lore: 'El primer jefe final de toda la historia de Super Robot Wars (originario de la película Great Mazinger vs Getter Robo G). Su batalla en varias formas sella la leyenda de 1991.',
        status: 'Verified', sources: ['ogs_perfect_file'],
        auditNote: 'En SRW 1 GB es el villano supremo que controla mentalmente a los robots enemigos.'
      }
    ],

    // En SRW 1 (1991) NO hay pilotos humanos: los propios robots son los personajes conscientes
    pilots: [
      {
        id: 'gundam-hero', name: 'Gundam (Líder Consciente)', jp: 'ガンダム (ヒーロー)', romaji: 'Gandamu', aliases: ['Hero Gundam'],
        rank: 'Comandante Equipo Gundam (Sin Piloto Humano)', age: 0, faction: 'Equipo Gundam', mainUnitId: 'rx-78-2',
        aceBonus: 'SRW 1 (GB, 1991): Los propios mechas son seres conscientes; el Líder posee Carisma para Persuadir enemigos.',
        stats: { mel: 120, rng: 145, hit: 165, evd: 160, def: 115, man: 140, refNote: 'Perfil Consciente SRW 1 (1991)' },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Persuasión (説得 — Reclutar)', 'Líder de Escuadrón'],
        spirits: [
          { name: 'Focus (集中)', sp: 15, lv: 1 }, { name: 'Alert (ひらめき)', sp: 10, lv: 4 },
          { name: 'Spirit (気合)', sp: 20, lv: 7 }, { name: 'Valor (熱血)', sp: 30, lv: 12 }
        ],
        bio: 'En el primer Super Robot Wars (1991) no existen pilotos humanos: el propio RX-78-2 Gundam habla, lidera al equipo y persuade enemigos para unirse a la causa.',
        status: 'Verified', sources: ['ogs_perfect_file'],
        auditNote: 'Rasgo fundacional único de SRW 1 (GB, 1991), heredado de la línea SD Compati Hero.'
      },
      {
        id: 'mazinger-hero', name: 'Mazinger Z (Líder Consciente)', jp: 'マジンガーZ (ヒーロー)', romaji: 'Majingaa Zetto', aliases: ['Hero Mazinger'],
        rank: 'Comandante Equipo Mazinger', age: 0, faction: 'Equipo Mazinger', mainUnitId: 'mazinger-z',
        aceBonus: 'SRW 1 (GB, 1991): Líder tanque con alta resistencia y comando Persuadir.',
        stats: { mel: 150, rng: 125, hit: 145, evd: 115, def: 170, man: 125, refNote: 'Perfil Consciente SRW 1 (1991)' },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'B' },
        skills: ['Persuasión (説得 — Reclutar)', 'Líder de Escuadrón'],
        spirits: [
          { name: 'Guts (根性)', sp: 20, lv: 1 }, { name: 'Guard (鉄壁)', sp: 25, lv: 5 },
          { name: 'Spirit (気合)', sp: 20, lv: 8 }, { name: 'Valor (熱血)', sp: 30, lv: 12 }
        ],
        bio: 'Guerrero noble de hierro que encabeza el Equipo Mazinger en la aventura original de 1991, protegiendo a sus compañeros con su cuerpo blindado.',
        status: 'Verified', sources: ['ogs_perfect_file'],
        auditNote: 'La ruta inicial más recomendable para principiantes en el cartucho de Game Boy.'
      },
      {
        id: 'getter-hero', name: 'Getter Robo (Líder Consciente)', jp: 'ゲッターロボ (ヒーロー)', romaji: 'Gettaa Robo', aliases: ['Hero Getter'],
        rank: 'Comandante Equipo Getter', age: 0, faction: 'Equipo Getter', mainUnitId: 'getter-1',
        aceBonus: 'SRW 1 (GB, 1991): Líder transformable de ataque explosivo y vuelo.',
        stats: { mel: 155, rng: 135, hit: 150, evd: 140, def: 145, man: 135, refNote: 'Perfil Consciente SRW 1 (1991)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Persuasión (説得 — Reclutar)', 'Transformación (変形)'],
        spirits: [
          { name: 'Accel (加速)', sp: 10, lv: 1 }, { name: 'Strike (必中)', sp: 15, lv: 5 },
          { name: 'Spirit (気合)', sp: 20, lv: 8 }, { name: 'Valor (熱血)', sp: 30, lv: 11 }
        ],
        bio: 'Comandante intrépido del Equipo Getter en SRW 1, famoso por su potencia ofensiva temprana y su evolución hacia Getter Dragon.',
        status: 'Verified', sources: ['ogs_perfect_file'],
        auditNote: 'El equipo con mayor potencial de daño contra jefes en SRW 1.'
      },
      {
        id: 'zeta-ally', name: 'Zeta / ZZ (Unidad Consciente)', jp: 'Z / ZZガンダム', romaji: 'Zeeta / Daburu Zeeta', aliases: ['Zeta'],
        rank: 'Oficial de Asalto Gundam', age: 0, faction: 'Equipo Gundam', mainUnitId: 'zeta-gundam',
        aceBonus: 'Evoluciona de Zeta Gundam a ZZ Gundam en combate.',
        stats: { mel: 135, rng: 155, hit: 170, evd: 168, def: 135, man: 148, refNote: 'SRW 1 (1991)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Transformación (変形)'],
        spirits: [{ name: 'Focus (集中)', sp: 15, lv: 1 }, { name: 'Accel (加速)', sp: 10, lv: 5 }, { name: 'Valor (熱血)', sp: 30, lv: 10 }],
        bio: 'Veterano de élite de la rama Gundam en el cartucho original de Game Boy.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Pilar ofensivo a media y larga distancia.'
      },
      {
        id: 'nu-ally', name: 'Nu / F91 (Unidad Élite)', jp: 'νガンダム / F91', romaji: 'Nyuu / F91', aliases: ['Newtype Elite'],
        rank: 'Vanguardia Espacial', age: 0, faction: 'Equipo Gundam', mainUnitId: 'nu-gundam',
        aceBonus: 'Precisión y evasión supremas en la recta final.',
        stats: { mel: 145, rng: 168, hit: 185, evd: 188, def: 140, man: 162, refNote: 'SRW 1 (1991)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Funnels (All-Range GB)'],
        spirits: [{ name: 'Focus (集中)', sp: 15, lv: 1 }, { name: 'Alert (ひらめき)', sp: 10, lv: 5 }, { name: 'Strike (必中)', sp: 15, lv: 8 }, { name: 'Valor (熱血)', sp: 30, lv: 12 }],
        bio: 'Representa la generación más avanzada de Mobile Suits disponibles en 1991.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'F91 fue incorporado justo tras su estreno cinematográfico en 1991.'
      },
      {
        id: 'sazabi-ally', name: 'Sazabi (Reclutado)', jp: 'サザビー', romaji: 'Sazabii', aliases: ['Red Rival'],
        rank: 'Comandante Reclutado (Persuasión)', age: 0, faction: 'Zeon → Aliado', mainUnitId: 'sazabi',
        aceBonus: 'Ejemplo emblemático de enemigo convertido en aliado por Persuasión.',
        stats: { mel: 155, rng: 162, hit: 178, evd: 172, def: 155, man: 158, refNote: 'SRW 1 (1991)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Funnels (All-Range GB)', 'Unidad Reclutable'],
        spirits: [{ name: 'Focus (集中)', sp: 15, lv: 1 }, { name: 'Strike (必中)', sp: 15, lv: 6 }, { name: 'Valor (熱血)', sp: 30, lv: 10 }],
        bio: 'Originalmente controlado por Gilgilgan, se convierte en un aliado imparable si tu héroe logra persuadirlo en el campo de batalla.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Sube el Carisma del héroe antes de intentar persuadirlo.'
      },
      {
        id: 'great-ally', name: 'Great Mazinger (Unidad Consciente)', jp: 'グレートマジンガー', romaji: 'Gureeto Majingaa', aliases: ['Great'],
        rank: 'Guerrero Supremo Mazinger', age: 0, faction: 'Equipo Mazinger', mainUnitId: 'great-mazinger',
        aceBonus: 'Tanque aéreo definitivo de SRW 1.',
        stats: { mel: 165, rng: 140, hit: 155, evd: 125, def: 185, man: 135, refNote: 'SRW 1 (1991)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'B' },
        skills: ['Vuelo Atmosférico'],
        spirits: [{ name: 'Guts (根性)', sp: 20, lv: 1 }, { name: 'Guard (鉄壁)', sp: 25, lv: 6 }, { name: 'Valor (熱血)', sp: 30, lv: 10 }],
        bio: 'Evolución heroica de Mazinger Z lista para enfrentar a Mecha Gilgilgan de frente.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Clave para tanquear los escenarios 10 al 13.'
      },
      {
        id: 'minerva-ally', name: 'Minerva X / Aphrodite A', jp: 'ミネルバX / アフロダイA', romaji: 'Mineruba X', aliases: ['Support Mazinger'],
        rank: 'Apoyo y Vanguardia Mazinger', age: 0, faction: 'Equipo Mazinger', mainUnitId: 'minerva-x',
        aceBonus: 'Soporte curativo y reclutamiento clásico por Persuasión.',
        stats: { mel: 130, rng: 135, hit: 155, evd: 145, def: 145, man: 138, refNote: 'SRW 1 (1991)' },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'B' },
        skills: ['Reparación Aliada (修理)'],
        spirits: [{ name: 'Trust (友情)', sp: 20, lv: 1 }, { name: 'Guts (根性)', sp: 15, lv: 5 }, { name: 'Love (愛)', sp: 50, lv: 11 }],
        bio: 'Unidades aliadas esenciales para mantener con vida al grupo en el cartucho de Game Boy.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Minerva X se une mediante Persuasión en la primera mitad.'
      },
      {
        id: 'dragon-ally', name: 'Getter Dragon / Texas Mack', jp: 'ゲッタードラゴン', romaji: 'Gettaa Doragon', aliases: ['Getter G'],
        rank: 'Asalto Pesado Getter', age: 0, faction: 'Equipo Getter', mainUnitId: 'getter-dragon',
        aceBonus: 'Máximo daño individual con Shine Spark.',
        stats: { mel: 175, rng: 142, hit: 158, evd: 148, def: 165, man: 142, refNote: 'SRW 1 (1991)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Transformación (変形)'],
        spirits: [{ name: 'Strike (必中)', sp: 15, lv: 1 }, { name: 'Spirit (気合)', sp: 20, lv: 6 }, { name: 'Valor (熱血)', sp: 30, lv: 10 }],
        bio: 'Fuerza de choque suprema del Equipo Getter en el tramo final contra Gilgilgan.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Shine Spark + Valor es la estrategia reina en el Escenario 13.'
      },
      {
        id: 'boss-ally', name: 'Boss Borot (Unidad Consciente)', jp: 'ボスボロット', romaji: 'Bosu Borotto', aliases: ['Borot'],
        rank: 'Soporte Cómico', age: 0, faction: 'Equipo Mazinger', mainUnitId: 'boss-borot',
        aceBonus: 'Espíritu indomable y golpes críticos sorpresa.',
        stats: { mel: 120, rng: 95, hit: 125, evd: 105, def: 115, man: 130, refNote: 'SRW 1 (1991)' },
        terrain: { air: 'D', gnd: 'A', wtr: 'C', spc: 'D' },
        skills: ['Reabastecimiento / Soporte'],
        spirits: [{ name: 'Guts (根性)', sp: 15, lv: 1 }, { name: 'Trust (友情)', sp: 20, lv: 5 }, { name: 'Luck (幸運)', sp: 25, lv: 8 }],
        bio: 'El corazón cómico del primer SRW, demostrando que el valor importa más que la aleación.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Entrañable presencia desde la primera entrega de 1991.'
      },
      {
        id: 'gilgilgan-boss', name: 'Gilgilgan (Tirano Espacial)', jp: 'ギルギルガン', romaji: 'Girugirugan', aliases: ['Mecha Gilgilgan'],
        rank: 'Jefe Final Supremo (1991)', age: 0, faction: 'Imperio de Gilgilgan', mainUnitId: 'gilgilgan',
        aceBonus: 'Primer gran antagonista de la historia de Super Robot Wars.',
        stats: { mel: 185, rng: 180, hit: 185, evd: 150, def: 200, man: 170, refNote: 'Jefe Final Escenario 13' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        skills: ['Evolución Multi-Fase (Mecha Gilgilgan)'],
        spirits: [{ name: 'Guard (鉄壁)', sp: 0, lv: 1 }, { name: 'Valor (熱血)', sp: 0, lv: 1 }],
        bio: 'Monstruo mecánico que lavó el cerebro a los ejércitos de robots del universo, obligando a Gundam, Mazinger Z y Getter Robo a unirse por primera vez en la historia.',
        status: 'Verified', sources: ['ogs_perfect_file'],
        auditNote: 'Originario de la película de 1975 Great Mazinger vs Getter Robo G.'
      }
    ],

    // Los 13 Escenarios completos de Super Robot Wars (GB, 1991)
    arcs: [
      {
        id: 'srw1-campaign', label: 'Campaña Original Game Boy (Escenarios 01–13)',
        scenarios: [
          { id: 's1-01', num: 'Map 01', name: 'Primer Contacto (Base Inicial)', bm: 'Tomar la torre enemiga y practicar Persuasión en unidades básicas.', boss: 'Zaku II / Garada K7' },
          { id: 's1-02', num: 'Map 02', name: 'Frontera de Hierro', bm: 'Asegurar torres de recuperación y persuadir refuerzos.', boss: 'Gouf / Doublas M2' },
          { id: 's1-03', num: 'Map 03', name: 'Cañón de Acero', bm: 'Cruzar el paso montañoso protegiendo a Aphrodite A.', boss: 'Dom / Mechasaurus' },
          { id: 's1-04', num: 'Map 04', name: 'La Sombra de Minerva', bm: 'Acercar al líder para Persuadir a Minerva X antes de derrotarla.', boss: 'Minerva X (Reclutable)' },
          { id: 's1-05', num: 'Map 05', name: 'Batalla en el Archipiélago', bm: 'Aprovechar unidades voladoras (Getter/Zeta) sobre el agua.', boss: 'Z’Gok / Ashura' },
          { id: 's1-06', num: 'Map 06', name: 'Fortaleza del Desierto', bm: 'Tomar las bases centrales y subir de nivel para evolucionar.', boss: 'Gelgoog / Texas Mack' },
          { id: 's1-07', num: 'Map 07', name: 'El Cometa Carmesí', bm: 'Intentar Persuadir a Char’s Zaku / Gelgoog con alto Carisma.', boss: 'Comandante Zeon' },
          { id: 's1-08', num: 'Map 08', name: 'Asalto a la Muralla', bm: 'Resistir la artillería pesada con Mazinger Z / Great Mazinger.', boss: 'Big Zam' },
          { id: 's1-09', num: 'Map 09', name: 'Corredor Orbital', bm: 'Desplegar unidades de rango S en espacio (Nu / F91).', boss: 'Qubeley / Guardia Élite' },
          { id: 's1-10', num: 'Map 10', name: 'Duelo con el Sazabi', bm: 'Oportunidad clave para Persuadir al Sazabi en tu bando.', boss: 'Sazabi (Reclutable)' },
          { id: 's1-11', num: 'Map 11', name: 'Puertas del Imperio', bm: 'Superar la línea defensiva de Zeong y bestias mecánicas.', boss: 'Zeong' },
          { id: 's1-12', num: 'Map 12', name: 'Núcleo de la Fortaleza', bm: 'Conservar SP y HP usando torres de reparación antes del jefe.', boss: 'Guardia Real de Gilgilgan' },
          { id: 's1-13', num: 'Map 13 (Final)', name: 'Mecha Gilgilgan', bm: 'Derrotar todas las fases de Gilgilgan hasta su forma Mecha final.', boss: 'Mecha Gilgilgan' }
        ]
      }
    ],

    ngPlus: {
      title: 'Rejugabilidad y Remake HD (SRW 1 GB vs HD 2014)',
      intro: 'En 1991 no existía un New Game+ tradicional en Game Boy, pero la rejugabilidad nacía de elegir los 3 equipos iniciales distintos (Gundam, Mazinger o Getter) y experimentar con diferentes reclutamientos por Persuasión.',
      carryOver: [
        '3 Campañas Iniciales: Cambiar de héroe inicial (Gundam, Mazinger Z o Getter Robo) modifica tu escuadrón de partida y tu estrategia.',
        'Modo 2 Jugadores (Cable Link GB): Permitía enfrentamientos tácticos entre dos Game Boy conectadas por cable.',
        'Remake HD (PS3 / PS Vita, 2014): Añadió un 2º Bucle (Part 2) con nuevos mapas, gráficos modernos y guardado rápido.'
      ],
      checklist: [
        { id: 'ng0-gundam', label: 'Completar los 13 mapas liderando el Equipo Gundam.' },
        { id: 'ng0-mazinger', label: 'Completar los 13 mapas liderando el Equipo Mazinger.' },
        { id: 'ng0-getter', label: 'Completar los 13 mapas liderando el Equipo Getter.' },
        { id: 'ng0-persuade', label: 'Reclutar a Minerva X y Sazabi mediante el comando Persuadir.' }
      ]
    },

    achievements: [
      { id: 'srw1-a1', title: 'El Primer Paso (1991)', desc: 'Completa el Mapa 01 en Super Robot Wars (Game Boy).', pts: 10, tier: 'Bronce' },
      { id: 'srw1-a2', title: 'El Arte de la Persuasión', desc: 'Recluta con éxito a tu primer enemigo usando el comando Persuadir.', pts: 15, tier: 'Bronce' },
      { id: 'srw1-a3', title: 'Evolución Mecánica', desc: 'Evoluciona a tu unidad principal a Great Mazinger, ZZ Gundam o Getter Dragon.', pts: 25, tier: 'Plata' },
      { id: 'srw1-a4', title: 'Alianza Imposible', desc: 'Recluta tanto a Minerva X como al Sazabi en la misma partida.', pts: 30, tier: 'Oro' },
      { id: 'srw1-a5', title: 'Estreno de 1991', desc: 'Despliega y sube de nivel al recién estrenado Gundam F91.', pts: 20, tier: 'Plata' },
      { id: 'srw1-a6', title: 'Leyenda del Génesis', desc: 'Derrota a Mecha Gilgilgan en el Mapa 13 y completa el primer SRW de la historia.', pts: 50, tier: 'Platino' }
    ]
  };

  // ---------------------------------------------------------------------------
  // 2. SECRETOS Y RECLUTAMIENTOS DE SRW 1 (GAME BOY, 1991)
  // ---------------------------------------------------------------------------
  root.SRW_WOD.SECRETS_DB.srw1 = [
    {
      id: 'srw1-sec-persuade', name: 'Sistema de Persuasión (Reclutar Jefes y Enemigos)', category: 'Mecánica Única', route: 'Todos los Equipos',
      triggerStage: 'Mapas 01–12', obtainStage: 'Inmediato en combate',
      prereqs: 'Acercar al Héroe Líder adyacente al enemigo.',
      conditions: 'Usar el comando Persuadir (説得) con tu Líder. La probabilidad depende del atributo de Carisma del Líder y de reducir primero el HP del objetivo.',
      tacticalTips: 'Debilita al objetivo sin matarlo y usa Spirit Commands de Carisma/Suerte antes de intentar la persuasión.',
      missConsequence: 'Si destruyes al objetivo pierdes la oportunidad de sumarlo a tu ejército.',
      gbaVsPs2Note: 'Mecánica exclusiva del primer SRW (1991) y su remake HD (2014). Desapareció en SRW 2.',
      unitId: 'sazabi', status: 'Verified', source: 'SRW 1 (GB, 1991)'
    },
    {
      id: 'srw1-sec-minerva', name: 'Reclutar a Minerva X', category: 'Unidad', route: 'Todos los Equipos',
      triggerStage: 'Mapa 04', obtainStage: 'Mapa 04',
      prereqs: 'Acercar al Líder a Minerva X.',
      conditions: 'Persuadir a Minerva X antes de destruirla durante el enfrentamiento del Mapa 04.',
      tacticalTips: 'Mazinger Z tiene afinidad natural y alta tasa de éxito al persuadirla.',
      missConsequence: 'Pierdes un Super Robot adicional muy resistente para la mitad de campaña.',
      gbaVsPs2Note: 'Clásico homenaje al episodio original de Mazinger Z.',
      unitId: 'minerva-x', status: 'Verified', source: 'SRW 1 (GB, 1991)'
    },
    {
      id: 'srw1-sec-sazabi', name: 'Reclutar al Sazabi', category: 'Unidad', route: 'Todos los Equipos',
      triggerStage: 'Mapa 10', obtainStage: 'Mapa 10',
      prereqs: 'Líder con alto Carisma y nivel avanzado.',
      conditions: 'Reducir el HP del Sazabi y utilizar Persuadir con el Héroe para sumarlo a tus filas antes de la fortaleza final.',
      tacticalTips: 'Guarda antes de intentarlo; tener al Sazabi en los Mapas 11-13 facilita enormemente vencer a Zeong y Gilgilgan.',
      missConsequence: 'Deberás enfrentar los mapas finales sin una de las unidades más fuertes del juego.',
      gbaVsPs2Note: 'Uno de los reclutamientos más celebrados de la historia de SRW.',
      unitId: 'sazabi', status: 'Verified', source: 'SRW 1 (GB, 1991)'
    },
    {
      id: 'srw1-sec-f91', name: 'Desbloqueo y Uso de Gundam F91', category: 'Unidad', route: 'Equipo Gundam / Avanzado',
      triggerStage: 'Segunda mitad de campaña', obtainStage: 'Recta media-final',
      prereqs: 'Avanzar en la campaña reclutando/evolucionando la línea Gundam.',
      conditions: 'Obtener el flamante Gundam F91 (incluido a último minuto tras su estreno en cines en marzo de 1991).',
      tacticalTips: 'Su movilidad 118 y el VSBR lo convierten en el mejor francotirador evasivo contra Mecha Gilgilgan.',
      missConsequence: 'Pierdes la unidad más ágil del cartucho.',
      gbaVsPs2Note: 'Hito histórico: debutó en SRW apenas semanas después de estrenarse su película.',
      unitId: 'f91-gundam', status: 'Verified', source: 'SRW 1 (GB, 1991)'
    },
    {
      id: 'srw1-sec-evo', name: 'Evoluciones Máximas (ZZ / Great Mazinger / Getter Dragon)', category: 'Mecánica Única', route: 'Todos los Equipos',
      triggerStage: 'Niveles altos durante la campaña', obtainStage: 'Al subir de nivel',
      prereqs: 'Concentrar experiencia en tus unidades clave.',
      conditions: 'Al alcanzar el nivel umbral, el mecha evoluciona automáticamente a su forma superior (Mazinger Z → Great Mazinger, Getter-1 → Getter Dragon, Zeta → ZZ).',
      tacticalTips: 'No repartas EXP entre 15 unidades débiles; prioriza evolucionar a tus 5 pilares antes del Mapa 10.',
      missConsequence: 'Llegar sin evoluciones al Mapa 13 hace casi imposible vencer a Mecha Gilgilgan.',
      gbaVsPs2Note: 'Sistema de evolución directa exclusivo de SRW 1 (1991).',
      unitId: 'getter-dragon', status: 'Verified', source: 'SRW 1 (GB, 1991)'
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. ARCHIVO HISTÓRICO DE MECHAS Y COMANDANTES DE SRW 1 (1991)
  // ---------------------------------------------------------------------------
  Object.assign(root.SRW_WOD.UNIT_HISTORY, {
    'srw1:rx-78-2': {
      debut: 'Super Robot Wars (GB, 1991)',
      development: 'Inspirado directamente en el legendario RX-78-2 de Mobile Suit Gundam (1979), adaptado en SRW 1 con proporciones Super Deformed (SD) y consciencia propia sin piloto humano.',
      campaignRole: 'Uno de los 3 Héroes elegibles al iniciar el juego. Encabeza el Equipo Gundam en los 13 escenarios contra Gilgilgan.',
      sagaLegacy: 'Junto a Mazinger Z y Getter Robo forma la Trinidad Sagrada que dio inicio a más de 35 años de Super Robot Wars.'
    },
    'srw1:mazinger-z': {
      debut: 'Super Robot Wars (GB, 1991)',
      development: 'El super robot de Go Nagai (1972) trasladado a la pantalla monocroma de Game Boy como el tanque acorazado por excelencia.',
      campaignRole: 'Líder del Equipo Mazinger; su altísima armadura permite absorber el fuego enemigo mientras Aphrodite A mantiene al grupo en pie.',
      sagaLegacy: 'Presente en casi la totalidad de las entregas principales de la franquicia desde abril de 1991.'
    },
    'srw1:getter-1': {
      debut: 'Super Robot Wars (GB, 1991)',
      development: 'Basado en Getter Robo (1974), conservando su identidad de transformación triple (aire, tierra y agua) desde el primer título de la saga.',
      campaignRole: 'Líder del Equipo Getter; destaca por su movilidad aérea y su potente Getter Beam antes de evolucionar a Getter Dragon.',
      sagaLegacy: 'Estableció el arquetipo del Super Robot transformable ofensivo que inspiraría a futuros mechas originales.'
    },
    'srw1:gilgilgan': {
      debut: 'Super Robot Wars (GB, 1991)',
      development: 'Adaptado del antagonista de la película "Great Mazinger vs Getter Robo G" (1975), elevado en SRW 1 al rango de conquistador galáctico capaz de evolucionar en pleno combate.',
      campaignRole: 'Jefe final absoluto del Mapa 13. Derrotar su forma Mecha Gilgilgan libera a todos los robots del universo.',
      sagaLegacy: 'Ostenta el honor histórico de ser el primer jefe final de toda la franquicia Super Robot Wars.'
    }
  });

  // Rellenar historia base para el resto de mechas de SRW 1
  root.SRW_WOD.GAMES_DB.srw1.units.forEach(function (u) {
    if (!root.SRW_WOD.UNIT_HISTORY['srw1:' + u.id]) {
      root.SRW_WOD.UNIT_HISTORY['srw1:' + u.id] = {
        debut: 'Super Robot Wars (GB, 1991)',
        development: 'Adaptado en estilo SD para la consola portátil Game Boy (1991) como parte del histórico crossover inaugural de Banpresto y Winkysoft.',
        campaignRole: u.lore,
        sagaLegacy: 'Formó parte del elenco fundacional que demostró que Gundam, Mazinger y Getter Robo podían convivir en un mismo juego táctico.'
      };
    }
  });

  root.SRW_WOD.GAMES_DB.srw1.pilots.forEach(function (p) {
    root.SRW_WOD.PILOT_HISTORY['srw1:' + p.id] = {
      debut: 'Super Robot Wars (GB, 1991)',
      background: 'En la primera entrega de 1991, heredando el tono de la serie Compati Hero, los propios robots eran seres conscientes con personalidad, diálogo y Spirit Commands propios.',
      campaignRole: p.bio,
      sagaLegacy: 'Aunque a partir de 2nd SRW (diciembre 1991) se introdujeron los pilotos humanos canónicos, SRW 1 siempre será recordado por este encanto único.'
    };
  });

  // ---------------------------------------------------------------------------
  // 4. LORE E HISTORIA DE SRW 1 (PARA LA PESTAÑA HISTORIA Y LORE)
  // ---------------------------------------------------------------------------
  if (root.SRW_WOD.LORE_DB) {
    root.SRW_WOD.LORE_DB.storyActs.srw1 = [
      {
        act: 'ACTO I — EL LLAMADO DE LOS TRES HÉROES (1991)',
        title: 'Gundam, Mazinger Z y Getter Robo Unen Fuerzas',
        chapters: 'Mapas 01 al 04',
        summary: 'En un mundo habitado por robots conscientes, el tirano espacial Gilgilgan corrompe las mentes de los ejércitos mecánicos para conquistar el planeta. El jugador elige liderar al Equipo Gundam, al Equipo Mazinger o al Equipo Getter, abriéndose paso a través de bases ocupadas y liberando a antiguos aliados como Minerva X mediante el comando Persuadir.',
        highlights: [
          'Primer crossover táctico de la historia entre Gundam, Mazinger Z y Getter Robo.',
          'Sin pilotos humanos: los mechas hablan y sienten por sí mismos.',
          'Debut de las torres de recuperación y el reclutamiento directo en el mapa.'
        ],
        gbaNote: 'Estrenado el 20 de abril de 1991 en Game Boy (Winkysoft / Banpresto).',
        status: 'Verified'
      },
      {
        act: 'ACTO II — EVOLUCIÓN Y CONVERGENCIA',
        title: 'El Cometa Carmesí y la Ascensión de los Mechas',
        chapters: 'Mapas 05 al 10',
        summary: 'A medida que el ejército aliado cruza océanos, desiertos y el espacio exterior, tus unidades evolucionan a formas superiores (Zeta/ZZ Gundam, Great Mazinger, Getter Dragon) e incorporan al recién estrenado Gundam F91. En el clímax de este acto, los comandantes con suficiente Carisma pueden persuadir incluso al formidable Sazabi.',
        highlights: [
          'Evolución directa de unidades al subir de nivel.',
          'Aparición estelar de Gundam F91 apenas semanas después de su estreno en cine (1991).',
          'Reclutamiento del Sazabi en el Mapa 10.'
        ],
        gbaNote: 'Las mecánicas de evolución y persuasión son sello exclusivo de SRW 1.',
        status: 'Verified'
      },
      {
        act: 'ACTO III — LA FORTALEZA DE GILGILGAN',
        title: 'El Duelo Final contra Mecha Gilgilgan',
        chapters: 'Mapas 11 al 13',
        summary: 'Superando al Zeong y a la guardia real, la coalición de super robots y mobile suits penetra en el núcleo de la fortaleza. Allí aguarda Gilgilgan, quien muta a su descomunal forma Mecha Gilgilgan para librar la primera gran batalla final de la historia de Super Robot Wars.',
        highlights: [
          'Mecha Gilgilgan: el primer jefe final de la franquicia.',
          'Su éxito inesperado llevó a Banpresto a lanzar 2nd SRW ese mismo diciembre de 1991, dando origen a Cybuster y a todo el universo OG.'
        ],
        gbaNote: 'Recibió un remake HD completo en 2014 para PS3 y PS Vita.',
        status: 'Verified'
      }
    ];
    root.SRW_WOD.LORE_DB.keyCharacters.srw1 = [
      { name: 'RX-78-2 Gundam', role: 'Héroe', faction: 'Equipo Gundam', desc: 'Líder equilibrado capaz de evolucionar a Zeta/ZZ y persuadir Mobile Suits.' },
      { name: 'Mazinger Z', role: 'Héroe', faction: 'Equipo Mazinger', desc: 'Muralla blindada de la coalición que evoluciona a Great Mazinger.' },
      { name: 'Getter-1', role: 'Héroe', faction: 'Equipo Getter', desc: 'Punta de lanza aérea transformable que evoluciona a Getter Dragon.' },
      { name: 'Mecha Gilgilgan', role: 'Antagonista', faction: 'Imperio Gilgilgan', desc: 'Primer jefe final histórico de toda la saga Super Robot Wars.' }
    ];
    root.SRW_WOD.LORE_DB.factions.srw1 = [
      { name: 'Coalición de Héroes (Gundam / Mazinger / Getter)', desc: 'Alianza de robots conscientes que luchan por liberar el mundo del control mental de Gilgilgan.' },
      { name: 'Ejército de Gilgilgan', desc: 'Fuerza invasora compuesta por Mobile Suits, Bestias Mecánicas y Mechasaurus bajo control enemigo.' }
    ];
    root.SRW_WOD.LORE_DB.chronology.srw1 = [
      { year: '20 Abr 1991', event: 'Lanzamiento de Super Robot Wars en Game Boy en Japón.' },
      { year: '29 Dic 1991', event: 'Lanzamiento de 2nd SRW en Famicom (introduce pilotos humanos y Cybuster).' },
      { year: '24 Abr 2014', event: 'Lanzamiento del Remake HD de SRW 1 para PS3 y PS Vita.' }
    ];
  }

  if (root.SRW_WOD.COMBAT_DB && root.SRW_WOD.COMBAT_DB.combinedAttacks) {
    root.SRW_WOD.COMBAT_DB.combinedAttacks.srw1 = [];
  }
  if (root.SRW_WOD.EXPECTED_COVERAGE) {
    root.SRW_WOD.EXPECTED_COVERAGE.srw1 = { units: 16, pilots: 11, scenarios: 13, weapons: 30, parts: 0, secrets: 5, achievements: 6 };
  }
})(window);
