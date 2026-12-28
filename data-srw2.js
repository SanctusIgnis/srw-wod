/* =============================================================================
 * SRW WoD — BASE DE DATOS DE 2ND SUPER ROBOT WARS (FAMICOM / NES, 1991)
 * Estrenado el 29 de diciembre de 1991 (Winkysoft / Banpresto).
 * Hito histórico: Introduce pilotos humanos canónicos, Divine Crusaders (DC)
 * y el debut absoluto de Masaki Andoh (Cybuster), Bian Zoldark (Valsion) y
 * Shu Shirakawa (Granzon).
 * ============================================================================= */
(function (root) {
  'use strict';
  root.SRW_WOD = root.SRW_WOD || {};
  root.SRW_WOD.GAMES_DB = root.SRW_WOD.GAMES_DB || {};
  root.SRW_WOD.SECRETS_DB = root.SRW_WOD.SECRETS_DB || {};
  root.SRW_WOD.UNIT_HISTORY = root.SRW_WOD.UNIT_HISTORY || {};
  root.SRW_WOD.PILOT_HISTORY = root.SRW_WOD.PILOT_HISTORY || {};

  root.SRW_WOD.GAMES_DB.srw2 = {
    id: 'srw2',
    shortCode: 'SRW2',
    title: '2nd Super Robot Wars',
    jpTitle: '第2次スーパーロボット大戦',
    platform: 'Famicom (NES)',
    year: 1991,
    developer: 'Winkysoft',
    publisher: 'Banpresto',
    accent: 'emerald',
    maxUpgradeBars: 5,
    hasSpecialMode: false,
    raGameId: 0,
    features: { wGauge: false, parts: false, pp: false, bm: false, combos: false, ngPlus: true, humanPilots: true },
    heroTagline: 'Pilotos Humanos, Divine Crusaders y el Nacimiento de Cybuster (1991)',
    heroDesc: 'Lanzado en Famicom apenas 8 meses después del primer juego. Abandona los robots parlantes para introducir a Amuro Ray, Koji Kabuto y Ryoma Nagare junto al debut histórico de Masaki Andoh (Cybuster), Bian Zoldark (Valsion) y Shu Shirakawa (Granzon).',

    featuredUnitIds: ['cybuster-srw2', 'rx-78-2-srw2', 'mazinger-z-srw2', 'granzon-srw2'],
    featuredPilotIds: ['masaki-srw2', 'amuro-srw2', 'koji-srw2', 'shu-srw2'],

    units: [
      {
        id: 'cybuster-srw2', name: 'Cybuster', code: 'AGX-05', jp: 'サイバスター', romaji: 'Saibasutaa', aliases: ['Elemental Lord of Wind'],
        type: 'Masou Kishin (Original Debut 1991)', faction: 'La Gias → Aliados', pilotId: 'masaki-srw2', height: '28.48m', weight: '38.4t',
        stats: { hp: 1850, en: 160, move: 8, mob: 118, armor: 540, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Primer Original Protagonista de SRW', 'Cyflash (MAP)', 'Transform (Cybird)'],
        weapons: [
          { name: 'Discutter', tags: ['M', 'P'], atk: 760, range: '1', hit: '+40', crit: '+30', cost: '0', will: '-' },
          { name: 'High Familiar', tags: ['R'], atk: 880, range: '2-6', hit: '+35', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'Cyflash', tags: ['R', 'MAP'], atk: 820, range: '1-5', hit: '+35', crit: '+15', cost: '40 EN', will: '-' },
          { name: 'Akashic Buster', tags: ['M', 'P', 'B'], atk: 1220, range: '1-2', hit: '+30', crit: '+30', cost: '45 EN', will: '-' }
        ],
        lore: 'Debut histórico del primer mecha 100% original protagonista de Super Robot Wars. Llega con Masaki Andoh persiguiendo a Shu Shirakawa y revoluciona el combate con Cyflash.',
        status: 'Verified', sources: ['ogs_perfect_file'],
        auditNote: 'Debut absoluto en 2nd SRW (Famicom, 29 Dic 1991).'
      },
      {
        id: 'rx-78-2-srw2', name: 'RX-78-2 Gundam', code: 'RX-78-2', jp: 'ガンダム', romaji: 'Gandamu', aliases: ['Gundam'],
        type: 'Mobile Suit', faction: 'Federación / White Base', pilotId: 'amuro-srw2', height: '18.0m', weight: '43.4t',
        stats: { hp: 1350, en: 110, move: 6, mob: 92, armor: 460, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Unidad Inicial de Amuro Ray'],
        weapons: [
          { name: 'Beam Saber', tags: ['M', 'P'], atk: 600, range: '1', hit: '+35', crit: '+20', cost: '0', will: '-' },
          { name: 'Beam Rifle', tags: ['R', 'P'], atk: 720, range: '1-4', hit: '+30', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Hyper Bazooka', tags: ['R'], atk: 810, range: '2-5', hit: '+20', crit: '+20', cost: '5 Bal', will: '-' }
        ],
        lore: 'Primera montura de Amuro Ray en 2nd SRW al iniciar la resistencia contra Divine Crusaders antes de pasar a modelos avanzados como Nu Gundam.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Representa el salto de Famicom a pilotos canónicos.'
      },
      {
        id: 'zeta-srw2', name: 'Zeta Gundam', code: 'MSZ-006', jp: 'Zガンダム', romaji: 'Zeeta Gandamu', aliases: ['Zeta'],
        type: 'Mobile Suit Transformable', faction: 'AEUG / White Base', pilotId: 'kamille-srw2', height: '19.8m', weight: '62.3t',
        stats: { hp: 1620, en: 130, move: 7, mob: 105, armor: 510, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (Wave Rider)', 'Hyper Mega Launcher'],
        weapons: [
          { name: 'Beam Saber', tags: ['M', 'P'], atk: 680, range: '1', hit: '+40', crit: '+25', cost: '0', will: '-' },
          { name: 'Beam Rifle', tags: ['R', 'P'], atk: 790, range: '1-5', hit: '+35', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Hyper Mega Launcher', tags: ['R', 'B'], atk: 1080, range: '2-6', hit: '+25', crit: '+25', cost: '30 EN', will: '-' }
        ],
        lore: 'Mobile Suit insignia de Kamille Bidan, clave en la mitad de campaña por su agilidad aérea en Wave Rider.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Excelente movilidad en los mapas terrestres y espaciales de 2nd SRW.'
      },
      {
        id: 'zz-srw2', name: 'ZZ Gundam', code: 'MSZ-010', jp: 'ZZガンダム', romaji: 'Daburu Zeeta', aliases: ['Double Zeta'],
        type: 'Mobile Suit Pesado', faction: 'AEUG / White Base', pilotId: 'judau-srw2', height: '22.1m', weight: '68.4t',
        stats: { hp: 1950, en: 150, move: 6, mob: 92, armor: 610, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['High Mega Cannon (MAP)'],
        weapons: [
          { name: 'Hyper Beam Saber', tags: ['M', 'P'], atk: 780, range: '1', hit: '+35', crit: '+25', cost: '0', will: '-' },
          { name: 'Double Beam Rifle', tags: ['R', 'P'], atk: 880, range: '1-5', hit: '+30', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'High Mega Cannon', tags: ['R', 'MAP', 'B'], atk: 1240, range: '2-6', hit: '+25', crit: '+25', cost: '45 EN', will: '-' }
        ],
        lore: 'Potencia artillera de Judau Ashta capaz de barrer formaciones enteras de Divine Crusaders con su High Mega Cannon.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Junto a Cyflash, una de las mejores armas MAP del juego.'
      },
      {
        id: 'nu-srw2', name: 'Nu Gundam', code: 'RX-93', jp: 'νガンダム', romaji: 'Nyuu Gandamu', aliases: ['ν Gundam'],
        type: 'Mobile Suit Newtype', faction: 'Londo Bell / White Base', pilotId: 'amuro-srw2', height: '23.0m', weight: '63.0t',
        stats: { hp: 2050, en: 160, move: 7, mob: 115, armor: 600, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Fin Funnels (Newtype)', 'Unidad Final de Amuro'],
        weapons: [
          { name: 'Beam Saber', tags: ['M', 'P'], atk: 760, range: '1', hit: '+45', crit: '+25', cost: '0', will: '-' },
          { name: 'Beam Rifle', tags: ['R', 'P'], atk: 860, range: '1-5', hit: '+35', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Fin Funnel', tags: ['R', 'P', 'B'], atk: 1200, range: '1-6', hit: '+45', crit: '+30', cost: '25 EN', will: '-' }
        ],
        lore: 'Unidad definitiva de Amuro Ray en el tramo final de 2nd SRW para enfrentar al Valsion de Bian Zoldark y al Granzon.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Indispensable para los escenarios espaciales finales.'
      },
      {
        id: 'f91-srw2', name: 'Gundam F91', code: 'F91', jp: 'ガンダムF91', romaji: 'Gandamu F91', aliases: ['Formula 91'],
        type: 'Mobile Suit Compacto', faction: 'White Base', pilotId: 'seabook-srw2', height: '15.2m', weight: '19.9t',
        stats: { hp: 1800, en: 150, move: 8, mob: 124, armor: 540, size: 'S', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['VSBR', 'Alta Evasión'],
        weapons: [
          { name: 'Beam Saber', tags: ['M', 'P'], atk: 720, range: '1', hit: '+50', crit: '+30', cost: '0', will: '-' },
          { name: 'VSBR', tags: ['R', 'B'], atk: 1250, range: '2-6', hit: '+40', crit: '+30', cost: '25 EN', will: '-' }
        ],
        lore: 'Pilotado por Seabook Arno en 2nd SRW, aportando la mayor velocidad y evasión de la flota.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'El VSBR perfora blindajes pesados de DC con facilidad.'
      },
      {
        id: 'hyaku-shiki-srw2', name: 'Hyaku Shiki', code: 'MSN-00100', jp: '百式', romaji: 'Hyaku Shiki', aliases: ['Type 100'],
        type: 'Mobile Suit Dorado', faction: 'AEUG / White Base', pilotId: 'quattro-srw2', height: '18.5m', weight: '54.5t',
        stats: { hp: 1580, en: 135, move: 7, mob: 108, armor: 500, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Mega Bazooka Launcher'],
        weapons: [
          { name: 'Beam Saber', tags: ['M', 'P'], atk: 680, range: '1', hit: '+40', crit: '+25', cost: '0', will: '-' },
          { name: 'Beam Rifle', tags: ['R', 'P'], atk: 760, range: '1-5', hit: '+35', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Mega Bazooka Launcher', tags: ['R', 'MAP'], atk: 1120, range: '2-7', hit: '+25', crit: '+20', cost: '40 EN', will: '-' }
        ],
        lore: 'El icónico Mobile Suit dorado de Quattro Bajeena, vital como apoyo de precisión y evasión.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Excelente en mapas espaciales.'
      },
      {
        id: 'mazinger-z-srw2', name: 'Mazinger Z', code: 'MZ-01', jp: 'マジンガーZ', romaji: 'Majingaa Zetto', aliases: ['Mazinger'],
        type: 'Super Robot', faction: 'Laboratorio Fotónico', pilotId: 'koji-srw2', height: '18.0m', weight: '20.0t',
        stats: { hp: 2100, en: 140, move: 5, mob: 72, armor: 720, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'B' },
        specials: ['Jet Scrander (Vuelo)', 'Aleación Super Z'],
        weapons: [
          { name: 'Rocket Punch', tags: ['R', 'P'], atk: 680, range: '1-4', hit: '+30', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Breast Fire', tags: ['R', 'B'], atk: 1060, range: '1-4', hit: '+25', crit: '+25', cost: '30 EN', will: '-' }
        ],
        lore: 'Pilotado por Koji Kabuto desde el inicio de 2nd SRW; su Jet Scrander y blindaje sostienen la línea frontal.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Pilar defensivo durante toda la campaña de Famicom.'
      },
      {
        id: 'great-mazinger-srw2', name: 'Great Mazinger', code: 'GM-02', jp: 'グレートマジンガー', romaji: 'Gureeto Majingaa', aliases: ['Great'],
        type: 'Super Robot Avanzado', faction: 'Fortaleza Científica', pilotId: 'tetsuya-srw2', height: '25.0m', weight: '32.0t',
        stats: { hp: 2450, en: 160, move: 6, mob: 78, armor: 820, size: 'L', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'B' },
        specials: ['Scramble Dash', 'Thunder Break'],
        weapons: [
          { name: 'Mazinger Blade', tags: ['M', 'P'], atk: 880, range: '1', hit: '+40', crit: '+30', cost: '0', will: '-' },
          { name: 'Thunder Break', tags: ['R', 'B'], atk: 1280, range: '1-4', hit: '+30', crit: '+30', cost: '35 EN', will: '-' }
        ],
        lore: 'Super Robot de Tetsuya Tsurugi que refuerza a Koji en los combates más encarnizados contra el Dr. Hell y DC.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Gran pegada y resistencia contra jefes.'
      },
      {
        id: 'getter-1-srw2', name: 'Getter-1', code: 'GT-01', jp: 'ゲッター1', romaji: 'Gettaa Wan', aliases: ['Getter Robo'],
        type: 'Super Robot Transformable', faction: 'Laboratorio Saotome', pilotId: 'ryoma-srw2', height: '38.0m', weight: '220.0t',
        stats: { hp: 2000, en: 150, move: 6, mob: 85, armor: 650, size: 'L', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (Getter-1/2/3)', '3 Pilotos (Ryoma/Hayato/Musashi)'],
        weapons: [
          { name: 'Getter Tomahawk', tags: ['M', 'P'], atk: 760, range: '1', hit: '+35', crit: '+25', cost: '0', will: '-' },
          { name: 'Getter Beam', tags: ['R', 'B'], atk: 1120, range: '1-4', hit: '+25', crit: '+25', cost: '30 EN', will: '-' }
        ],
        lore: 'Con 3 barras de Spirit Commands por primera vez gracias a Ryoma, Hayato y Musashi/Benkei, redefine la ofensiva de Super Robots.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'El trío de Spirit Commands lo vuelve letal contra jefes.'
      },
      {
        id: 'getter-dragon-srw2', name: 'Getter Dragon', code: 'GT-G1', jp: 'ゲッタードラゴン', romaji: 'Gettaa Doragon', aliases: ['Getter G'],
        type: 'Super Robot Avanzado', faction: 'Laboratorio Saotome', pilotId: 'ryoma-srw2', height: '50.0m', weight: '330.0t',
        stats: { hp: 2550, en: 170, move: 7, mob: 90, armor: 790, size: 'LL', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (Dragon/Liger/Poseidon)', 'Shine Spark'],
        weapons: [
          { name: 'Double Tomahawk', tags: ['M', 'P'], atk: 900, range: '1', hit: '+35', crit: '+30', cost: '0', will: '-' },
          { name: 'Shine Spark', tags: ['M', 'P', 'B'], atk: 1450, range: '1', hit: '+25', crit: '+35', cost: '50 EN', will: '-' }
        ],
        lore: 'Evolución suprema del equipo Getter en la recta final de 2nd SRW; su Shine Spark es el arma más temida por Bian Zoldark.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Mayor daño bruto individual de todo 2nd SRW.'
      },
      {
        id: 'psyco-gundam-srw2', name: 'Psyco Gundam', code: 'MRX-009', jp: 'サイコガンダム', romaji: 'Saiko Gandamu', aliases: ['Four Gundam'],
        type: 'Mobile Armor (Reclutable)', faction: 'DC → Aliado', pilotId: 'four-srw2', height: '40.0m', weight: '214.1t',
        stats: { hp: 2800, en: 180, move: 5, mob: 70, armor: 840, size: 'LL', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['I-Field', 'Reclutable con Kamille'],
        weapons: [
          { name: 'Diffusion Mega Particle Cannon', tags: ['R', 'P'], atk: 1050, range: '1-5', hit: '+30', crit: '+20', cost: '25 EN', will: '-' }
        ],
        lore: 'Colosal Mobile Armor pilotado por Four Murasame. Si Kamille logra convencerla en combate, se une como un tanque colosal.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Uno de los secretos clásicos más queridos de 2nd SRW.'
      },
      {
        id: 'white-base-srw2', name: 'White Base', code: 'SCV-70', jp: 'ホワイトベース', romaji: 'Howaito Beesu', aliases: ['Trojan Horse'],
        type: 'Nave Nodriza Espacial', faction: 'Federación Terrestre', pilotId: 'bright-srw2', height: '262.0m', weight: '68000t',
        stats: { hp: 4800, en: 200, move: 6, mob: 50, armor: 760, size: 'LL', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: '-', wtr: 'B', spc: 'A' },
        specials: ['Nave Nodriza (Reparación/Hangar)', 'Mega Particle Cannon'],
        weapons: [
          { name: 'Mega Particle Cannon', tags: ['R'], atk: 980, range: '2-6', hit: '+25', crit: '+15', cost: '25 EN', will: '-' }
        ],
        lore: 'Legendario acorazado comandado por Bright Noa que sirve de base móvil al ejército de héroes en 2nd SRW.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Primera nave nodriza icónica comandada por Bright en la saga.'
      },
      {
        id: 'valsion-srw2', name: 'Valsion', code: 'DCAM-001', jp: 'ヴァルシオン', romaji: 'Varushion', aliases: ['Bian Valsion'],
        type: 'Jefe Final — Original Debut 1991', faction: 'Divine Crusaders (Bian)', pilotId: 'bian-srw2', height: '66.3m', weight: '264.5t',
        stats: { hp: 6500, en: 255, move: 6, mob: 95, armor: 980, size: 'LL', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Original 1991', 'Cross Smasher', 'Mega Graviton Wave'],
        weapons: [
          { name: 'Cross Smasher', tags: ['R', 'B'], atk: 1420, range: '2-8', hit: '+30', crit: '+25', cost: '40 EN', will: '-' },
          { name: 'Mega Graviton Wave', tags: ['R', 'MAP'], atk: 1200, range: '1-5', hit: '+25', crit: '+15', cost: '50 EN', will: '-' }
        ],
        lore: 'Obra suprema del Dr. Bian Zoldark y debut histórico del primer gran jefe original de Banpresto en 1991.',
        status: 'Verified', sources: ['ogs_perfect_file'],
        auditNote: 'Origen directo de la trama de Divine Crusaders que luego formaría la base de OG1 GBA.'
      },
      {
        id: 'granzon-srw2', name: 'Granzon', code: 'AGX-01', jp: 'グランゾン', romaji: 'Guranzon', aliases: ['Black Hole Machine'],
        type: 'Jefe Supremo — Original Debut 1991', faction: 'Independiente (Shu Shirakawa)', pilotId: 'shu-srw2', height: '27.8m', weight: '132.5t',
        stats: { hp: 7200, en: 255, move: 6, mob: 115, armor: 1050, size: 'L', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut Original 1991', 'Distortion Field', 'Black Hole Cluster'],
        weapons: [
          { name: 'Worm Smasher', tags: ['R', 'B'], atk: 1300, range: '2-8', hit: '+35', crit: '+25', cost: '30 EN', will: '-' },
          { name: 'Black Hole Cluster', tags: ['R', 'B'], atk: 1650, range: '2-9', hit: '+35', crit: '+35', cost: '60 EN', will: '-' }
        ],
        lore: 'Aquí debutó en diciembre de 1991 la máquina más temida de la historia de Super Robot Wars: el Granzon de Shu Shirakawa.',
        status: 'Verified', sources: ['ogs_perfect_file'],
        auditNote: 'Jefe final verdadero en el clímax de 2nd SRW.'
      }
    ],

    pilots: [
      { id: 'masaki-srw2', name: 'Masaki Andoh', jp: 'マサキ・アンドー', romaji: 'Masaki Andou', aliases: ['Debut 1991'], rank: 'Piloto Original (La Gias)', age: 17, faction: 'La Gias', mainUnitId: 'cybuster-srw2', aceBonus: 'Primer protagonista 100% original de la saga SRW.', stats: { mel: 148, rng: 140, hit: 175, evd: 188, def: 118, man: 145, refNote: 'SRW 2 (1991)' }, terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' }, skills: ['2x Action (2回行動 — Nv. 28)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Accel', sp: 10, lv: 9 }, { name: 'Spirit', sp: 25, lv: 14 }, { name: 'Valor', sp: 35, lv: 20 }, { name: 'Love', sp: 60, lv: 30 }], bio: 'Debut histórico del primer protagonista original de Banpresto, persiguiendo a Shu Shirakawa desde La Gias.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Su éxito dio origen a Masou Kishin y a todo el universo OG.' },
      { id: 'amuro-srw2', name: 'Amuro Ray', jp: 'アムロ・レイ', romaji: 'Amuro Rei', aliases: ['White Devil'], rank: 'Capitán (Newtype)', age: 29, faction: 'Federación / White Base', mainUnitId: 'nu-srw2', aceBonus: 'Piloto Newtype de élite con evasión y precisión máximas.', stats: { mel: 145, rng: 168, hit: 196, evd: 198, def: 125, man: 160, refNote: 'SRW 2 (1991)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, skills: ['Newtype (Uso de Funnels)', '2x Action (2回行動 — Nv. 27)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 4 }, { name: 'Strike', sp: 15, lv: 10 }, { name: 'Spirit', sp: 25, lv: 16 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Zeal', sp: 55, lv: 32 }], bio: 'El piloto legendario de Gundam hace su debut humano canónico en 2nd SRW, liderando los Mobile Suits contra Divine Crusaders.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Uno de los mejores pilotos de toda la era clásica.' },
      { id: 'kamille-srw2', name: 'Kamille Bidan', jp: 'カミーユ・ビダン', romaji: 'Kamiiyu Bidan', aliases: ['Kamille'], rank: 'Piloto Newtype', age: 17, faction: 'AEUG', mainUnitId: 'zeta-srw2', aceBonus: 'Clave para reclutar a Four Murasame.', stats: { mel: 146, rng: 158, hit: 188, evd: 186, def: 122, man: 150, refNote: 'SRW 2 (1991)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, skills: ['Newtype (Uso de Funnels)', '2x Action (2回行動 — Nv. 29)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 15 }, { name: 'Valor', sp: 35, lv: 20 }], bio: 'Piloto del Zeta Gundam con enorme potencial Newtype.', status: 'Secondary Source', sources: ['ogs_perfect_file'], auditNote: 'Imprescindible para el reclutamiento secreto de Four.' },
      { id: 'judau-srw2', name: 'Judau Ashta', jp: 'ジュドー・アーシタ', romaji: 'Judoo Aashita', aliases: ['Judau'], rank: 'Piloto Newtype', age: 14, faction: 'AEUG', mainUnitId: 'zz-srw2', aceBonus: 'Posee Luck y alta pegada con el ZZ Gundam.', stats: { mel: 142, rng: 155, hit: 182, evd: 180, def: 128, man: 146, refNote: 'SRW 2 (1991)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' }, skills: ['Newtype (Uso de Funnels)', '2x Action (2回行動 — Nv. 31)'], spirits: [{ name: 'Guts', sp: 25, lv: 1 }, { name: 'Luck', sp: 30, lv: 7 }, { name: 'Focus', sp: 15, lv: 12 }, { name: 'Spirit', sp: 25, lv: 16 }, { name: 'Valor', sp: 35, lv: 20 }], bio: 'Joven piloto optimista al mando del poderoso ZZ Gundam.', status: 'Secondary Source', sources: ['ogs_perfect_file'], auditNote: 'Su High Mega Cannon + Luck farmea muchísimo dinero.' },
      { id: 'seabook-srw2', name: 'Seabook Arno', jp: 'シーブック・アノー', romaji: 'Shiibukku Anoo', aliases: ['Seabook'], rank: 'Piloto Newtype', age: 17, faction: 'White Base', mainUnitId: 'f91-srw2', aceBonus: 'Máxima evasión a bordo del Gundam F91.', stats: { mel: 140, rng: 162, hit: 192, evd: 194, def: 120, man: 154, refNote: 'SRW 2 (1991)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, skills: ['Newtype (Uso de Funnels)', '2x Action (2回行動 — Nv. 29)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Accel', sp: 10, lv: 11 }, { name: 'Strike', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 22 }], bio: 'Piloto prodigio del Gundam F91.', status: 'Secondary Source', sources: ['ogs_perfect_file'], auditNote: 'Top evasión junto a Amuro y Masaki.' },
      { id: 'quattro-srw2', name: 'Quattro Bajeena', jp: 'クワトロ・バジーナ', romaji: 'Kuwatoro Bajiina', aliases: ['Char Aznable'], rank: 'Capitán', age: 27, faction: 'AEUG', mainUnitId: 'hyaku-shiki-srw2', aceBonus: 'Comandante carismático del Hyaku Shiki.', stats: { mel: 150, rng: 162, hit: 192, evd: 192, def: 126, man: 158, refNote: 'SRW 2 (1991)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, skills: ['Newtype (Uso de Funnels)', '2x Action (2回行動 — Nv. 28)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Accel', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 15 }, { name: 'Valor', sp: 35, lv: 22 }], bio: 'El legendario Cometa Rojo combatiendo en el bando aliado a bordo del Hyaku Shiki.', status: 'Secondary Source', sources: ['ogs_perfect_file'], auditNote: 'Excelente líder de vanguardia.' },
      { id: 'bright-srw2', name: 'Bright Noa', jp: 'ブライト・ノア', romaji: 'Buraito Noa', aliases: ['Captain Bright'], rank: 'Capitán (White Base)', age: 25, faction: 'Federación Terrestre', mainUnitId: 'white-base-srw2', aceBonus: 'Comandante eterno de las naves nodriza de SRW.', stats: { mel: 110, rng: 145, hit: 170, evd: 125, def: 145, man: 140, refNote: 'SRW 2 (1991)' }, terrain: { air: 'A', gnd: '-', wtr: 'B', spc: 'S' }, skills: ['Capitán de Nave Nodriza'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guts', sp: 25, lv: 6 }, { name: 'Accel', sp: 10, lv: 10 }, { name: 'Guard', sp: 25, lv: 15 }, { name: 'Valor', sp: 35, lv: 22 }], bio: 'El capitán insignia de toda la historia clásica de Super Robot Wars.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Lidera el White Base durante toda la campaña.' },
      { id: 'koji-srw2', name: 'Koji Kabuto', jp: '兜甲児', romaji: 'Kabuto Kouji', aliases: ['Koji'], rank: 'Piloto Super Robot', age: 17, faction: 'Laboratorio Fotónico', mainUnitId: 'mazinger-z-srw2', aceBonus: 'Corazón ardiente de Mazinger Z.', stats: { mel: 160, rng: 140, hit: 165, evd: 145, def: 162, man: 138, refNote: 'SRW 2 (1991)' }, terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'B' }, skills: ['2x Action (2回行動 — Nv. 34)'], spirits: [{ name: 'Guts', sp: 25, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 10 }, { name: 'Spirit', sp: 25, lv: 14 }, { name: 'Valor', sp: 35, lv: 18 }], bio: 'Héroe legendario de Mazinger Z y pilar inamovible de la primera línea.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Junto a Amuro y Ryoma conforma el trío clásico humano de SRW.' },
      { id: 'tetsuya-srw2', name: 'Tetsuya Tsurugi', jp: '剣鉄也', romaji: 'Tsurugi Tetsuya', aliases: ['Combat Pro'], rank: 'Piloto Profesional', age: 19, faction: 'Fortaleza Científica', mainUnitId: 'great-mazinger-srw2', aceBonus: 'Especialista ofensivo en Great Mazinger.', stats: { mel: 168, rng: 142, hit: 172, evd: 150, def: 168, man: 144, refNote: 'SRW 2 (1991)' }, terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'B' }, skills: ['2x Action (2回行動 — Nv. 33)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guts', sp: 25, lv: 6 }, { name: 'Guard', sp: 25, lv: 11 }, { name: 'Spirit', sp: 25, lv: 15 }, { name: 'Valor', sp: 35, lv: 18 }], bio: 'Entrenado desde niño para pilotar al Great Mazinger con precisión letal.', status: 'Secondary Source', sources: ['ogs_perfect_file'], auditNote: 'Brilla en el tramo avanzado con Thunder Break.' },
      { id: 'ryoma-srw2', name: 'Ryoma Nagare', jp: '流竜馬', romaji: 'Nagare Ryouma', aliases: ['Ryoma'], rank: 'Piloto Getter-1 / Dragon', age: 17, faction: 'Laboratorio Saotome', mainUnitId: 'getter-dragon-srw2', aceBonus: 'Líder del trío Getter con acceso a Shine Spark.', stats: { mel: 172, rng: 138, hit: 170, evd: 155, def: 158, man: 142, refNote: 'SRW 2 (1991)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' }, skills: ['2x Action (2回行動 — Nv. 34)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Spirit', sp: 25, lv: 6 }, { name: 'Guts', sp: 25, lv: 11 }, { name: 'Valor', sp: 35, lv: 18 }, { name: 'Awaken (覚醒)', sp: 60, lv: 30 }], bio: 'Guerrero feroz del Equipo Getter capaz de desatar el poder definitivo de Getter Dragon.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Su trío de pilotos multiplica los Spirit Commands disponibles.' },
      { id: 'four-srw2', name: 'Four Murasame', jp: 'フォウ・ムラサメ', romaji: 'Fou Murasame', aliases: ['Cyber-Newtype'], rank: 'Piloto Secreta (Reclutable)', age: 17, faction: 'DC → AEUG', mainUnitId: 'psyco-gundam-srw2', aceBonus: 'Reclutable mediante persuasión de Kamille.', stats: { mel: 138, rng: 154, hit: 182, evd: 175, def: 135, man: 148, refNote: 'SRW 2 (1991)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' }, skills: ['Cyber-Newtype (強化人間)', '2x Action (2回行動 — Nv. 32)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 7 }, { name: 'Strike', sp: 15, lv: 13 }, { name: 'Valor', sp: 35, lv: 20 }, { name: 'Love', sp: 55, lv: 28 }], bio: 'Cyber-Newtype que puede ser salvada por Kamille para cambiar su destino trágico.', status: 'Secondary Source', sources: ['ogs_perfect_file'], auditNote: 'Uno de los primeros grandes secretos emocionales de la saga.' },
      { id: 'bian-srw2', name: 'Bian Zoldark', jp: 'ビアン・ゾルダーク', romaji: 'Bian Zorudaaku', aliases: ['Líder DC'], rank: 'Comandante Supremo DC (Jefe)', age: 58, faction: 'Divine Crusaders', mainUnitId: 'valsion-srw2', aceBonus: 'Debut histórico del líder de Divine Crusaders.', stats: { mel: 170, rng: 172, hit: 195, evd: 170, def: 175, man: 172, refNote: 'Jefe 2nd SRW (1991)' }, terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, skills: ['2x Action (2回行動 — Jefe)'], spirits: [{ name: 'Guard', sp: 0, lv: 1 }, { name: 'Valor', sp: 0, lv: 1 }], bio: 'Fundador de Divine Crusaders y piloto del Valsion. Su debut en 1991 cimentó toda la mitología de OG1.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Jefe principal de la guerra DC.' },
      { id: 'shu-srw2', name: 'Shu Shirakawa', jp: 'シュウ・シラカワ', romaji: 'Shuu Shirakawa', aliases: ['Piloto del Granzon'], rank: 'Jefe Final Verdadero', age: 25, faction: 'Independiente / Granzon', mainUnitId: 'granzon-srw2', aceBonus: 'Debut absoluto del villano/antihéroe más legendario de SRW.', stats: { mel: 180, rng: 190, hit: 210, evd: 205, def: 180, man: 190, refNote: 'Jefe Final 2nd SRW (1991)' }, terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' }, skills: ['2x Action (2回行動 — Jefe)'], spirits: [{ name: 'Guard', sp: 0, lv: 1 }, { name: 'Valor', sp: 0, lv: 1 }], bio: 'Genio indescifrable creador del Granzon que espera al final de 2nd SRW para desafiar a Masaki y a toda la coalición.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Su debut en 1991 lo convirtió en un ícono eterno.' }
    ],

    arcs: [
      {
        id: 'srw2-act1', label: 'Acto I: El Alzamiento de Divine Crusaders (Caps. 01–13)',
        scenarios: [
          { id: 's2-01', num: 'Ep. 01', name: 'Primer Encuentro con DC', bm: 'Sobrevivir la emboscada inicial con Gundam y Mazinger Z.', boss: 'Vanguardia DC' },
          { id: 's2-04', num: 'Ep. 04', name: 'La Llegada de Getter Robo', bm: 'Unir al Equipo Getter y defender el Laboratorio Saotome.', boss: 'Barón Ashura' },
          { id: 's2-07', num: 'Ep. 07', name: 'El Viento de La Gias (Debut Cybuster)', bm: 'Incorporar a Masaki Andoh y el Cybuster a la flota.', boss: 'Fuerzas DC / Shu (Encuentro)' },
          { id: 's2-10', num: 'Ep. 10', name: 'Hong Kong en Llamas (Four)', bm: 'Acercar a Kamille a Four Murasame para reclutar el Psyco Gundam.', boss: 'Four (Psyco Gundam)' },
          { id: 's2-13', num: 'Ep. 13', name: 'Ofensiva sobre Jaburo', bm: 'Romper las defensas de Divine Crusaders y ascender al espacio.', boss: 'Comandantes DC' }
        ]
      },
      {
        id: 'srw2-act2', label: 'Acto II: Guerra Espacial, Valsion y Granzon (Caps. 14–26)',
        scenarios: [
          { id: 's2-16', num: 'Ep. 16', name: 'Despertar del Zeta y ZZ', bm: 'Reforzar la flota con Kamille, Judau y Quattro.', boss: 'Haman / Neo Zeon' },
          { id: 's2-20', num: 'Ep. 20', name: 'Nu Gundam y Formula 91', bm: 'Desplegar la vanguardia Newtype de Amuro y Seabook.', boss: 'Char / Sazabi' },
          { id: 's2-23', num: 'Ep. 23', name: 'El Desafío de Bian Zoldark', bm: 'Enfrentar al colosal Valsion de Bian Zoldark.', boss: 'Bian Zoldark (Valsion)' },
          { id: 's2-25', num: 'Ep. 25', name: 'La Fortaleza Final de DC', bm: 'Superar la última guardia del Imperio DC.', boss: 'Dr. Hell / Élite DC' },
          { id: 's2-26', num: 'Ep. 26 (Final)', name: 'El Juicio del Granzon', bm: 'Derrotar a Shu Shirakawa y su Granzon en el combate definitivo.', boss: 'Shu Shirakawa (Granzon)' }
        ]
      }
    ],

    ngPlus: {
      title: 'Remakes Históricos de 2nd SRW (GB, PS1 y GBA 2004)',
      intro: 'El éxito monumental de 2nd SRW en Famicom (1991) generó múltiples versiones y remakes que hoy son piezas de culto para los coleccionistas.',
      carryOver: [
        '2nd SRW G (Game Boy, 1995): Remake portátil ampliado con series nuevas como G Gundam y Victory Gundam.',
        'SRW Complete Box (PlayStation, 1999): Remake 32-bit con gráficos renovados, música CD y sistema modernizado.',
        '2nd SRW GBA (2004 — Bono Promocional de SRW GC): Port directo de Famicom en cartucho GBA; hoy uno de los mayores Santos Griales del coleccionismo.'
      ],
      checklist: [
        { id: 'ng2c-four', label: 'Reclutar a Four Murasame y el Psyco Gundam con Kamille.' },
        { id: 'ng2c-bian', label: 'Derrotar al Valsion de Bian Zoldark.' },
        { id: 'ng2c-shu', label: 'Vencer al Granzon de Shu Shirakawa en el Ep. 26.' }
      ]
    },

    achievements: [
      { id: 'srw2-a1', title: 'Nace el Señor del Viento', desc: 'Recluta a Masaki Andoh y desata Cyflash por primera vez.', pts: 20, tier: 'Plata' },
      { id: 'srw2-a2', title: 'Destino Cambiado', desc: 'Persuade a Four Murasame con Kamille y obtén el Psyco Gundam.', pts: 25, tier: 'Plata' },
      { id: 'srw2-a3', title: 'Caída de Divine Crusaders', desc: 'Derrota a Bian Zoldark y su Valsion.', pts: 35, tier: 'Oro' },
      { id: 'srw2-a4', title: 'Más Allá del Agujero Negro', desc: 'Vence a Shu Shirakawa y el Granzon en el combate final.', pts: 50, tier: 'Platino' }
    ]
  };

  root.SRW_WOD.SECRETS_DB.srw2 = [
    { id: 'srw2-sec-four', name: 'Reclutar a Four Murasame (Psyco Gundam)', category: 'Unidad', route: 'Campaña Principal', triggerStage: 'Batalla de Hong Kong', obtainStage: 'Inmediato', prereqs: 'Desplegar a Kamille Bidan.', conditions: 'Acercar a Kamille a Four Murasame y utilizar el comando Persuadir.', tacticalTips: 'Evita contraatacar y destruir el Psyco Gundam antes de que Kamille llegue.', missConsequence: 'Pierdes tanto a Four como al Psyco Gundam.', gbaVsPs2Note: 'Clásico secreto de 2nd SRW mantenido en Complete Box (PS1).', unitId: 'psyco-gundam-srw2', status: 'Verified', source: 'SRW 2 (1991)' },
    { id: 'srw2-sec-minerva', name: 'Minerva X (Aliada)', category: 'Unidad', route: 'Campaña Principal', triggerStage: 'Primera mitad', obtainStage: 'En mapa', prereqs: 'Desplegar a Koji Kabuto.', conditions: 'Usar a Koji (Mazinger Z) para convencer a Minerva X en combate.', tacticalTips: 'Aporta un Super Robot adicional resistente para el equipo Mazinger.', missConsequence: 'No se une Minerva X.', gbaVsPs2Note: 'Tradición mantenida desde SRW 1.', unitId: null, status: 'Secondary Source', source: 'SRW 2 (1991)' },
    { id: 'srw2-sec-gba', name: 'Edición Promocional GBA (2004)', category: 'Coleccionismo', route: 'Externo', triggerStage: 'Campaña SRW GC', obtainStage: '2004 (Japón)', prereqs: 'Sorteo/cupón de SRW GC en GameCube.', conditions: 'Port oficial de Famicom en cartucho GBA con etiqueta exclusiva.', tacticalTips: 'Consulta su ficha en el Museo de Coleccionismo.', missConsequence: 'Pieza de vitrina de altísimo valor.', gbaVsPs2Note: 'Dato histórico para coleccionistas.', unitId: null, status: 'Verified', source: 'SRW WoD Museo' }
  ];

  root.SRW_WOD.GAMES_DB.srw2.units.forEach(function (u) {
    root.SRW_WOD.UNIT_HISTORY['srw2:' + u.id] = {
      debut: u.id.includes('cybuster') || u.id.includes('valsion') || u.id.includes('granzon') ? 'Super Robot Wars 2 (NES, 1991)' : 'Super Robot Wars (GB, 1991)',
      development: 'Adaptado a la arquitectura de 8-bit de Famicom (1991), integrando por primera vez pilotos humanos canónicos y estadísticas ampliadas.',
      campaignRole: u.lore,
      sagaLegacy: 'Pieza clave del título que definió la fórmula definitiva de Super Robot Wars y dio nacimiento al universo Original Generation.'
    };
  });
  root.SRW_WOD.GAMES_DB.srw2.pilots.forEach(function (p) {
    root.SRW_WOD.PILOT_HISTORY['srw2:' + p.id] = {
      debut: 'Super Robot Wars 2 (NES, 1991)',
      background: 'Forma parte de la primera generación de pilotos humanos canónicos introducidos en Super Robot Wars en diciembre de 1991.',
      campaignRole: p.bio,
      sagaLegacy: 'Sentó el estándar narrativo que mantendría toda la franquicia durante las siguientes tres décadas.'
    };
  });

  if (root.SRW_WOD.LORE_DB) {
    root.SRW_WOD.LORE_DB.storyActs.srw2 = [
      { act: 'ACTO I — EL ALZAMIENTO DE DIVINE CRUSADERS', title: 'Nace la Coalición del White Base y Cybuster', chapters: 'Caps. 01–13', summary: 'El brillante científico Dr. Bian Zoldark funda Divine Crusaders reuniendo a Zeon, el Dr. Hell y el Imperio Dinosaurio para dominar la Tierra. Amuro Ray, Koji Kabuto y Ryoma Nagare unen fuerzas a bordo del White Base, recibiendo la ayuda inesperada de Masaki Andoh y el Cybuster desde el reino subterráneo de La Gias.', highlights: ['Primer juego con pilotos humanos canónicos.', 'Debut absoluto de Masaki Andoh (Cybuster), Bian Zoldark (Valsion) y Shu Shirakawa (Granzon).'], gbaNote: 'Estrenado en Famicom el 29 de diciembre de 1991.', status: 'Verified' },
      { act: 'ACTO II — VALSION Y EL JUICIO DEL GRANZON', title: 'La Caída de DC y el Desafío de Shu Shirakawa', chapters: 'Caps. 14–26', summary: 'Tras escalar al espacio con Zeta, ZZ, Nu Gundam y F91, los héroes derrotan a Bian Zoldark y su Valsion. Antes de caer, Bian advierte sobre una amenaza alienígena mayor, y Shu Shirakawa emerge en el Granzon para el enfrentamiento final.', highlights: ['Bian Zoldark establece el trasfondo que luego heredará OG1 GBA.', 'Shu Shirakawa se consagra como el rival supremo de la saga.'], gbaNote: 'Contó con remakes en Game Boy (2nd G), PS1 (Complete Box) y GBA (2004).', status: 'Verified' }
    ];
    root.SRW_WOD.LORE_DB.keyCharacters.srw2 = [
      { name: 'Masaki Andoh', role: 'Héroe', faction: 'La Gias', desc: 'Primer protagonista original de Banpresto (Cybuster).' },
      { name: 'Amuro Ray', role: 'Héroe', faction: 'White Base', desc: 'As Newtype de Gundam y Nu Gundam.' },
      { name: 'Bian Zoldark', role: 'Antagonista', faction: 'Divine Crusaders', desc: 'Fundador de DC y piloto del Valsion.' },
      { name: 'Shu Shirakawa', role: 'Antagonista', faction: 'Independiente', desc: 'Genio enigmático creador del Granzon.' }
    ];
    root.SRW_WOD.LORE_DB.factions.srw2 = [
      { name: 'Flota White Base / Londo Bell', desc: 'Alianza de Gundam, Mazinger, Getter Robo y Masaki Andoh.' },
      { name: 'Divine Crusaders (DC)', desc: 'Organización militar fundada por el Dr. Bian Zoldark.' }
    ];
    root.SRW_WOD.LORE_DB.chronology.srw2 = [
      { year: '29 Dic 1991', event: 'Lanzamiento de 2nd SRW en Famicom.' },
      { year: '30 Jun 1995', event: 'Lanzamiento de 2nd SRW G en Game Boy.' },
      { year: '10 Jun 1999', event: 'Remake 32-bit en SRW Complete Box (PS1).' }
    ];
  }
  if (root.SRW_WOD.COMBAT_DB && root.SRW_WOD.COMBAT_DB.combinedAttacks) root.SRW_WOD.COMBAT_DB.combinedAttacks.srw2 = [];
  if (root.SRW_WOD.EXPECTED_COVERAGE) root.SRW_WOD.EXPECTED_COVERAGE.srw2 = { units: 15, pilots: 13, scenarios: 10, weapons: 30, parts: 0, secrets: 3, achievements: 4 };
})(window);
