/* =============================================================================
 * SRW WoD — BASE DE DATOS DE 3RD SUPER ROBOT WARS (SUPER FAMICOM / SNES, 1993)
 * Estrenado el 23 de julio de 1993 (Winkysoft / Banpresto).
 * Hito histórico: Debut en 16-bit (SNES), introduce mejoras de unidades con
 * dinero (Upgrades), Partes equipables, rutas ramificadas, debut de Lune
 * Zoldark (Valsione), Combattler V, Reideen, Daitarn 3, los Inspectores y el
 * escenario secreto Ragnarok contra Neo Granzon.
 * ============================================================================= */
(function (root) {
  'use strict';
  root.SRW_WOD = root.SRW_WOD || {};
  root.SRW_WOD.GAMES_DB = root.SRW_WOD.GAMES_DB || {};
  root.SRW_WOD.SECRETS_DB = root.SRW_WOD.SECRETS_DB || {};
  root.SRW_WOD.UNIT_HISTORY = root.SRW_WOD.UNIT_HISTORY || {};
  root.SRW_WOD.PILOT_HISTORY = root.SRW_WOD.PILOT_HISTORY || {};

  root.SRW_WOD.GAMES_DB.srw3 = {
    id: 'srw3',
    shortCode: 'SRW3',
    title: '3rd Super Robot Wars',
    jpTitle: '第3次スーパーロボット大戦',
    platform: 'Super Famicom (SNES)',
    year: 1993,
    developer: 'Winkysoft',
    publisher: 'Banpresto',
    accent: 'rose',
    maxUpgradeBars: 7,
    hasSpecialMode: false,
    raGameId: 0,
    features: { wGauge: false, parts: true, pp: false, bm: false, combos: false, ngPlus: true, humanPilots: true },
    heroTagline: 'Salto a 16-Bit, Upgrades, Inspectores, Valsione y Neo Granzon (1993)',
    heroDesc: 'Estreno de Super Robot Wars en Super Famicom (1993). Introduce por primera vez las mejoras de unidades con dinero, partes equipables, rutas ramificadas, los alienígenas Inspectores, Lune Zoldark (Valsione), Combattler V, Reideen, Daitarn 3 y el temible jefe secreto Neo Granzon.',

    featuredUnitIds: ['valsione-srw3', 'combattler-v', 'gp03-dendrobium', 'neo-granzon'],
    featuredPilotIds: ['lune-srw3', 'hyouma-srw3', 'kou-srw3', 'shu-srw3'],

    units: [
      {
        id: 'valsione-srw3', name: 'Valsione', code: 'VAL-02', jp: 'ヴァルシオーネ', romaji: 'Varushioone', aliases: ['Lune Mech'],
        type: 'Armored Module (Original Debut 1993)', faction: 'DC → Londo Bell', pilotId: 'lune-srw3', height: '24.6m', weight: '39.7t',
        stats: { hp: 3100, en: 160, move: 7, mob: 112, armor: 820, size: 'M', wSpace: 0, cost: 3500 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Original 1993', 'Psy-Blaster (MAP)', 'Reclutable con Masaki'],
        weapons: [
          { name: 'Divine Arm', tags: ['M', 'P'], atk: 1200, range: '1', hit: '+40', crit: '+25', cost: '0', will: '-' },
          { name: 'Cross Smasher', tags: ['R', 'B'], atk: 1850, range: '2-6', hit: '+30', crit: '+25', cost: '35 EN', will: '115' },
          { name: 'Psy-Blaster', tags: ['R', 'MAP'], atk: 1650, range: '1-5', hit: '+30', crit: '+15', cost: '45 EN', will: '120' }
        ],
        lore: 'Debut absoluto de la máquina diseñada por Bian Zoldark para su hija Lune. Su estética humanoide y el ataque MAP Psy-Blaster hicieron historia en SNES.',
        status: 'Verified', sources: ['ogs_perfect_file'],
        auditNote: 'Reclutable en 3rd SRW al persuadirla en combate.'
      },
      {
        id: 'combattler-v', name: 'Combattler V', code: 'CB-V', jp: 'コン・バトラーV', romaji: 'Kon Batoraa Bui', aliases: ['Choudenji Robo'],
        type: 'Super Robot Combinado (5 Pilotos)', faction: 'Nambara Connection', pilotId: 'hyouma-srw3', height: '57.0m', weight: '550.0t',
        stats: { hp: 4600, en: 200, move: 6, mob: 76, armor: 1350, size: 'LL', wSpace: 0, cost: 5000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['¡5 Barras de Spirit Commands!', 'Choudenji Spin'],
        weapons: [
          { name: 'Choudenji Yo-Yo', tags: ['R', 'P'], atk: 1450, range: '1-4', hit: '+35', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Big Blast Divider', tags: ['R'], atk: 1850, range: '2-5', hit: '+25', crit: '+15', cost: '30 EN', will: '110' },
          { name: 'Choudenji Spin', tags: ['M', 'P', 'B'], atk: 2550, range: '1', hit: '+30', crit: '+35', cost: '50 EN', will: '125' }
        ],
        lore: 'Debut estelar en 3rd SRW (1993): el primer Super Robot con 5 pilotos en cabina, otorgando una reserva gigantesca de Spirit Commands.',
        status: 'Verified', sources: ['ogs_perfect_file'],
        auditNote: 'Uno de los pilares ofensivos más icónicos desde su estreno en SNES.'
      },
      {
        id: 'reideen', name: 'Reideen', code: 'RD-01', jp: '勇者ライディーン', romaji: 'Yuusha Raidiin', aliases: ['Brave Raideen'],
        type: 'Super Robot Místico', faction: 'Mu / Londo Bell', pilotId: 'akira-srw3', height: '52.0m', weight: '420.0t',
        stats: { hp: 4100, en: 185, move: 7, mob: 88, armor: 1200, size: 'LL', wSpace: 0, cost: 4500 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (God Bird)', 'God Voice'],
        weapons: [
          { name: 'God Gorgon', tags: ['R', 'P'], atk: 1400, range: '1-5', hit: '+35', crit: '+20', cost: '8 Bal', will: '-' },
          { name: 'God Bird', tags: ['M', 'P', 'B'], atk: 2200, range: '1', hit: '+35', crit: '+30', cost: '35 EN', will: '115' },
          { name: 'God Voice', tags: ['R', 'B'], atk: 2700, range: '1-4', hit: '+30', crit: '+30', cost: '60 EN', will: '130' }
        ],
        lore: 'Debuta en 3rd SRW aportando transformación aérea God Bird y el poder psíquico del temible God Voice.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Excelente equilibrio entre agilidad y daño místico.'
      },
      {
        id: 'daitarn-3', name: 'Daitarn 3', code: 'DT-03', jp: 'ダイターン3', romaji: 'Daitaan Surii', aliases: ['Muteki Koujin'],
        type: 'Super Robot Colosal', faction: 'Fundación Haran', pilotId: 'banjo-srw3', height: '120.0m', weight: '800.0t',
        stats: { hp: 5200, en: 210, move: 6, mob: 74, armor: 1500, size: 'LL', wSpace: 0, cost: 5200 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['120 Metros de Altura', 'Sun Attack'],
        weapons: [
          { name: 'Daitarn Fan', tags: ['M', 'P'], atk: 1500, range: '1', hit: '+35', crit: '+25', cost: '0', will: '-' },
          { name: 'Sun Attack', tags: ['R', 'B'], atk: 2650, range: '1-5', hit: '+35', crit: '+35', cost: '50 EN', will: '125' }
        ],
        lore: 'Coloso de 120 metros pilotado por el carismático Banjo Haran. Su Sun Attack reduce la defensa enemiga y devasta a los Inspectores.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Junto a Combattler V y Getter Dragon forma la trinidad Super Robot de 3rd SRW.'
      },
      {
        id: 'gp03-dendrobium', name: 'Gundam GP03 Dendrobium', code: 'RX-78GP03', jp: 'ガンダム試作3号機 デンドロビウム', romaji: 'Dendorobiumu', aliases: ['Orchis', 'GP03'],
        type: 'Mobile Armor (Unidad Secreta)', faction: 'Federación / Londo Bell', pilotId: 'kou-srw3', height: '38.5m', weight: '453.1t',
        stats: { hp: 4800, en: 200, move: 8, mob: 105, armor: 1380, size: 'LL', wSpace: 0, cost: 6000 },
        terrain: { air: 'B', gnd: 'B', wtr: 'C', spc: 'S' },
        specials: ['I-Field', 'Mega Beam Cannon', 'Unidad Secreta Clave'],
        weapons: [
          { name: 'Micro Missile', tags: ['R', 'MAP'], atk: 1750, range: '1-6', hit: '+35', crit: '+15', cost: '4 Bal', will: '110' },
          { name: 'Mega Beam Cannon', tags: ['R', 'B'], atk: 2450, range: '2-8', hit: '+30', crit: '+25', cost: '40 EN', will: '120' }
        ],
        lore: 'Fortaleza espacial móvil de Kou Uraki (Gundam 0083). Su I-Field, alcance 2-8 y Micro Missiles MAP la vuelven una de las unidades más rotas de SNES.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Debut estelar de Gundam 0083 en la franquicia.'
      },
      {
        id: 'nu-srw3', name: 'Nu Gundam', code: 'RX-93', jp: 'νガンダム', romaji: 'Nyuu Gandamu', aliases: ['ν Gundam'],
        type: 'Mobile Suit Newtype', faction: 'Londo Bell', pilotId: 'amuro-srw3', height: '23.0m', weight: '63.0t',
        stats: { hp: 3400, en: 170, move: 7, mob: 118, armor: 980, size: 'M', wSpace: 0, cost: 4800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Fin Funnels', 'Alta Precisión'],
        weapons: [
          { name: 'Beam Rifle', tags: ['R', 'P'], atk: 1400, range: '1-5', hit: '+40', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Fin Funnel', tags: ['R', 'P', 'B'], atk: 2100, range: '1-7', hit: '+45', crit: '+30', cost: '25 EN', will: '110' }
        ],
        lore: 'Montura definitiva de Amuro Ray en 3rd SRW, capaz de mantener a raya a los comandantes Inspectores con Fin Funnels.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Se beneficia enormemente del nuevo sistema de mejoras (Upgrades) de SNES.'
      },
      {
        id: 'zeta-srw3', name: 'Zeta Gundam', code: 'MSZ-006', jp: 'Zガンダム', romaji: 'Zeeta Gandamu', aliases: ['Zeta'],
        type: 'Mobile Suit Transformable', faction: 'Londo Bell', pilotId: 'kamille-srw3', height: '19.8m', weight: '62.3t',
        stats: { hp: 2900, en: 145, move: 7, mob: 110, armor: 860, size: 'M', wSpace: 0, cost: 3800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (Wave Rider)', 'Hyper Mega Launcher'],
        weapons: [
          { name: 'Beam Saber', tags: ['M', 'P'], atk: 1200, range: '1', hit: '+40', crit: '+25', cost: '0', will: '-' },
          { name: 'Hyper Mega Launcher', tags: ['R', 'B'], atk: 1950, range: '2-6', hit: '+30', crit: '+25', cost: '30 EN', will: '110' }
        ],
        lore: 'Unidad insignia de Kamille Bidan en la campaña contra los Inspectores y Neo Zeon.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Muy versátil tanto en Tierra como en Espacio.'
      },
      {
        id: 'zz-srw3', name: 'ZZ Gundam', code: 'MSZ-010', jp: 'ZZガンダム', romaji: 'Daburu Zeeta', aliases: ['Double Zeta'],
        type: 'Mobile Suit Pesado', faction: 'Londo Bell', pilotId: 'judau-srw3', height: '22.1m', weight: '68.4t',
        stats: { hp: 3500, en: 175, move: 6, mob: 96, armor: 1050, size: 'M', wSpace: 0, cost: 4600 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['High Mega Cannon (MAP)'],
        weapons: [
          { name: 'Double Beam Rifle', tags: ['R', 'P'], atk: 1450, range: '1-5', hit: '+35', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'High Mega Cannon', tags: ['R', 'MAP', 'B'], atk: 2250, range: '2-6', hit: '+25', crit: '+25', cost: '45 EN', will: '120' }
        ],
        lore: 'Artillero Newtype de Judau Ashta indispensable para limpiar los mapas masivos de 3rd SRW.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Con mejoras al arma su High Mega Cannon borra oleadas.'
      },
      {
        id: 'f91-srw3', name: 'Gundam F91', code: 'F91', jp: 'ガンダムF91', romaji: 'Gandamu F91', aliases: ['Formula 91'],
        type: 'Mobile Suit Compacto', faction: 'Londo Bell', pilotId: 'seabook-srw3', height: '15.2m', weight: '19.9t',
        stats: { hp: 3000, en: 160, move: 8, mob: 128, armor: 880, size: 'S', wSpace: 0, cost: 4400 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['VSBR', 'Evasión Suprema'],
        weapons: [
          { name: 'Beam Saber', tags: ['M', 'P'], atk: 1250, range: '1', hit: '+50', crit: '+30', cost: '0', will: '-' },
          { name: 'VSBR', tags: ['R', 'B'], atk: 2150, range: '2-6', hit: '+40', crit: '+30', cost: '25 EN', will: '110' }
        ],
        lore: 'El Mobile Suit más ágil de Londo Bell en SNES, ideal para esquivar a los jefes Inspectores.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Sobresale en espacio con Seabook.'
      },
      {
        id: 'mazinger-z-srw3', name: 'Mazinger Z', code: 'MZ-01', jp: 'マジンガーZ', romaji: 'Majingaa Zetto', aliases: ['Mazinger'],
        type: 'Super Robot', faction: 'Londo Bell', pilotId: 'koji-srw3', height: '18.0m', weight: '20.0t',
        stats: { hp: 3800, en: 165, move: 5, mob: 76, armor: 1320, size: 'M', wSpace: 0, cost: 3400 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'B' },
        specials: ['Jet Scrander', 'Blindaje Super Z'],
        weapons: [
          { name: 'Rocket Punch', tags: ['R', 'P'], atk: 1200, range: '1-4', hit: '+35', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Breast Fire', tags: ['R', 'B'], atk: 1950, range: '1-4', hit: '+25', crit: '+25', cost: '30 EN', will: '110' }
        ],
        lore: 'El clásico de Koji Kabuto regresa reforzado con el nuevo sistema de mejoras y partes de 16-bit.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Sólido tanque frontal durante toda la campaña.'
      },
      {
        id: 'great-mazinger-srw3', name: 'Great Mazinger', code: 'GM-02', jp: 'グレートマジンガー', romaji: 'Gureeto Majingaa', aliases: ['Great'],
        type: 'Super Robot Avanzado', faction: 'Londo Bell', pilotId: 'tetsuya-srw3', height: '25.0m', weight: '32.0t',
        stats: { hp: 4300, en: 180, move: 6, mob: 82, armor: 1450, size: 'L', wSpace: 0, cost: 4200 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'B' },
        specials: ['Scramble Dash', 'Thunder Break'],
        weapons: [
          { name: 'Mazinger Blade', tags: ['M', 'P'], atk: 1450, range: '1', hit: '+40', crit: '+30', cost: '0', will: '-' },
          { name: 'Thunder Break', tags: ['R', 'B'], atk: 2300, range: '1-4', hit: '+30', crit: '+30', cost: '35 EN', will: '115' }
        ],
        lore: 'Pilar aéreo de Tetsuya Tsurugi en los combates más exigentes de 3rd SRW.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'Gran rematador con Thunder Break mejorado.'
      },
      {
        id: 'getter-dragon-srw3', name: 'Getter Dragon', code: 'GT-G1', jp: 'ゲッタードラゴン', romaji: 'Gettaa Doragon', aliases: ['Getter G'],
        type: 'Super Robot Avanzado', faction: 'Londo Bell', pilotId: 'ryoma-srw3', height: '50.0m', weight: '330.0t',
        stats: { hp: 4400, en: 190, move: 7, mob: 92, armor: 1380, size: 'LL', wSpace: 0, cost: 4800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (Dragon/Liger/Poseidon)', 'Shine Spark'],
        weapons: [
          { name: 'Double Tomahawk', tags: ['M', 'P'], atk: 1550, range: '1', hit: '+35', crit: '+30', cost: '0', will: '-' },
          { name: 'Shine Spark', tags: ['M', 'P', 'B'], atk: 2750, range: '1', hit: '+25', crit: '+35', cost: '50 EN', will: '130' }
        ],
        lore: 'Con 3 barras de Spirit Commands y Shine Spark, es el arma número uno contra Neo Granzon en Ragnarok.',
        status: 'Secondary Source', sources: ['ogs_perfect_file'],
        auditNote: 'El mayor pico de daño en un solo golpe de 3rd SRW.'
      },
      {
        id: 'cybuster-srw3', name: 'Cybuster', code: 'AGX-05', jp: 'サイバスター', romaji: 'Saibasutaa', aliases: ['Elemental Lord of Wind'],
        type: 'Masou Kishin', faction: 'La Gias / Londo Bell', pilotId: 'masaki-srw3', height: '28.48m', weight: '38.4t',
        stats: { hp: 3400, en: 180, move: 8, mob: 124, armor: 950, size: 'M', wSpace: 0, cost: 4800 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Cyflash (MAP)', 'Cosmo Nova', 'Transform (Cybird)'],
        weapons: [
          { name: 'Discutter', tags: ['M', 'P'], atk: 1350, range: '1', hit: '+45', crit: '+35', cost: '0', will: '-' },
          { name: 'Cyflash', tags: ['R', 'MAP'], atk: 1650, range: '1-5', hit: '+35', crit: '+15', cost: '40 EN', will: '115' },
          { name: 'Akashic Buster', tags: ['M', 'P', 'B'], atk: 2250, range: '1-2', hit: '+35', crit: '+30', cost: '45 EN', will: '120' },
          { name: 'Cosmo Nova', tags: ['R', 'B'], atk: 2800, range: '1-4', hit: '+35', crit: '+35', cost: '1 Bal', will: '135' }
        ],
        lore: 'Masaki regresa en 3rd SRW con el debut del ataque definitivo Cosmo Nova y una relación central con Lune Zoldark.',
        status: 'Verified', sources: ['ogs_perfect_file'],
        auditNote: 'Indispensable para reclutar a Lune y limpiar mapas con Cyflash.'
      },
      {
        id: 'neo-granzon', name: 'Neo Granzon', code: 'AGX-01N', jp: 'ネオ・グランゾン', romaji: 'Neo Guranzon', aliases: ['Shukutaihou'],
        type: 'Jefe Secreto Final (Ragnarok)', faction: 'Volkruss / Shu Shirakawa', pilotId: 'shu-srw3', height: '32.8m', weight: '158.0t',
        stats: { hp: 65000, en: 255, move: 7, mob: 135, armor: 2200, size: 'LL', wSpace: 0, cost: 0 },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        specials: ['Debut Histórico 1993', 'Distortion Field', 'Shukutaihou (Degeneracy Cannon)', 'Escenario Secreto Ragnarok'],
        weapons: [
          { name: 'Worm Smasher', tags: ['R', 'B'], atk: 2600, range: '2-9', hit: '+40', crit: '+25', cost: '30 EN', will: '-' },
          { name: 'Black Hole Cluster', tags: ['R', 'B'], atk: 3200, range: '2-9', hit: '+40', crit: '+35', cost: '60 EN', will: '-' },
          { name: 'Shukutaihou (Degeneracy Cannon)', tags: ['R', 'MAP', 'B'], atk: 4200, range: '1-10', hit: '+45', crit: '+40', cost: '100 EN', will: '-' }
        ],
        lore: 'La forma despertada y más legendariamente poderosa del Granzon. Solo aparece en el escenario secreto final "Ragnarok" si terminas la campaña en pocos turnos.',
        status: 'Verified', sources: ['ogs_perfect_file'],
        auditNote: 'Considerado universalmente uno de los jefes más difíciles e icónicos de toda la historia de Super Robot Wars.'
      }
    ],

    pilots: [
      { id: 'lune-srw3', name: 'Lune Zoldark', jp: 'リューネ・ゾルダーク', romaji: 'Ryuune Zorudaaku', aliases: ['Debut 1993'], rank: 'Piloto Independiente', age: 16, faction: 'DC → Londo Bell', mainUnitId: 'valsione-srw3', aceBonus: 'Debut histórico de la hija de Bian Zoldark.', stats: { mel: 145, rng: 152, hit: 184, evd: 190, def: 112, man: 146, refNote: 'SRW 3 (1993)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' }, skills: ['Sword Cut (切り払い)', '2x Action (2回行動)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Accel', sp: 10, lv: 11 }, { name: 'Spirit', sp: 25, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Love', sp: 65, lv: 36 }], bio: 'Debuta en 3rd SRW buscando vengar a su padre Bian, pero descubre la nobleza de Londo Bell y se une con su Valsione.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Su debut aquí la convirtió en coprotagonista de Masou Kishin y OG.' },
      { id: 'hyouma-srw3', name: 'Hyouma Aoi', jp: '葵豹馬', romaji: 'Aoi Hyouma', aliases: ['Líder Combattler'], rank: 'Líder del Equipo Combattler', age: 17, faction: 'Nambara Connection', mainUnitId: 'combattler-v', aceBonus: 'Comanda 5 pilotos simultáneos en cabina.', stats: { mel: 168, rng: 138, hit: 168, evd: 148, def: 158, man: 140, refNote: 'SRW 3 (1993)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' }, skills: ['Sword Cut (切り払い)', '2x Action (2回行動)'], spirits: [{ name: 'Guts', sp: 25, lv: 1 }, { name: 'Strike', sp: 15, lv: 8 }, { name: 'Spirit', sp: 25, lv: 14 }, { name: 'Valor', sp: 35, lv: 20 }, { name: 'Awaken (覚醒)', sp: 60, lv: 35 }], bio: 'Piloto principal del legendario Combattler V en su estreno histórico en Super Robot Wars.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Sus 4 copilotos (Juzo, Daisaku, Chizuru, Kosuke) aportan Luck, Trust, Guard y Accel.' },
      { id: 'akira-srw3', name: 'Akira Hibiki', jp: 'ひびき洸', romaji: 'Hibiki Akira', aliases: ['Piloto Reideen'], rank: 'Elegido de Mu', age: 15, faction: 'Londo Bell', mainUnitId: 'reideen', aceBonus: 'Apto para activar God Voice.', stats: { mel: 158, rng: 148, hit: 176, evd: 164, def: 145, man: 150, refNote: 'SRW 3 (1993)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' }, skills: ['Shield Defense (シールド防御)', 'Sword Cut (切り払い)', '2x Action (2回行動)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Strike', sp: 15, lv: 10 }, { name: 'Spirit', sp: 25, lv: 16 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Love', sp: 65, lv: 34 }], bio: 'Heredero de la civilización Mu al mando del místico Reideen.', status: 'Secondary Source', sources: ['ogs_perfect_file'], auditNote: 'Gran poder ofensivo en 3rd SRW.' },
      { id: 'banjo-srw3', name: 'Banjo Haran', jp: '破嵐万丈', romaji: 'Haran Banjou', aliases: ['Banjo'], rank: 'Comandante Daitarn 3', age: 18, faction: 'Fundación Haran', mainUnitId: 'daitarn-3', aceBonus: 'Financista y golpeador supremo de Londo Bell.', stats: { mel: 174, rng: 146, hit: 178, evd: 160, def: 165, man: 155, refNote: 'SRW 3 (1993)' }, terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, skills: ['Shield Defense (シールド防御)', 'Sword Cut (切り払い)', '2x Action (2回行動)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 8 }, { name: 'Luck', sp: 30, lv: 14 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 23 }, { name: 'Love', sp: 65, lv: 35 }], bio: 'Elegante y letal piloto del gigante de 120 metros Daitarn 3.', status: 'Secondary Source', sources: ['ogs_perfect_file'], auditNote: 'Valor + Sun Attack derrite barras de jefes Inspectores (Soul recién debutó en SRW Alpha en el año 2000).' },
      { id: 'kou-srw3', name: 'Kou Uraki', jp: 'コウ・ウラキ', romaji: 'Kou Uraki', aliases: ['Gundam 0083'], rank: 'Alférez', age: 19, faction: 'Londo Bell', mainUnitId: 'gp03-dendrobium', aceBonus: 'Piloto del GP03 Dendrobium.', stats: { mel: 142, rng: 156, hit: 186, evd: 184, def: 126, man: 148, refNote: 'SRW 3 (1993)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, skills: ['Shield Defense (シールド防御)', 'Sword Cut (切り払い)', '2x Action (2回行動)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Accel', sp: 10, lv: 8 }, { name: 'Strike', sp: 15, lv: 14 }, { name: 'Guts', sp: 25, lv: 19 }, { name: 'Valor', sp: 35, lv: 24 }], bio: 'Piloto de pruebas de Gundam 0083 que alcanza la gloria al comandar el GP03 Dendrobium.', status: 'Secondary Source', sources: ['ogs_perfect_file'], auditNote: 'Muy útil en espacio.' },
      { id: 'amuro-srw3', name: 'Amuro Ray', jp: 'アムロ・レイ', romaji: 'Amuro Rei', aliases: ['White Devil'], rank: 'Capitán (Newtype)', age: 29, faction: 'Londo Bell', mainUnitId: 'nu-srw3', aceBonus: 'Evasión y precisión Newtype definitivas.', stats: { mel: 150, rng: 172, hit: 200, evd: 202, def: 128, man: 164, refNote: 'SRW 3 (1993)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, skills: ['Newtype', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', '2x Action (2回行動)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 10 }, { name: 'Spirit', sp: 25, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken (覚醒)', sp: 55, lv: 34 }], bio: 'Pilar veterano de Londo Bell al mando del Nu Gundam.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Imprescindible en Ragnarok gracias a Awaken (Kakusei) + 2x Action.' },
      { id: 'kamille-srw3', name: 'Kamille Bidan', jp: 'カミーユ・ビダン', romaji: 'Kamiiyu Bidan', aliases: ['Kamille'], rank: 'Piloto Newtype', age: 17, faction: 'Londo Bell', mainUnitId: 'zeta-srw3', aceBonus: 'Fuerte potencial Newtype.', stats: { mel: 148, rng: 160, hit: 190, evd: 188, def: 124, man: 152, refNote: 'SRW 3 (1993)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, skills: ['Newtype', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', '2x Action (2回行動)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Spirit', sp: 25, lv: 17 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Awaken (覚醒)', sp: 60, lv: 36 }], bio: 'Piloto del Zeta Gundam.', status: 'Secondary Source', sources: ['ogs_perfect_file'], auditNote: 'Clave en el arco espacial.' },
      { id: 'judau-srw3', name: 'Judau Ashta', jp: 'ジュドー・アーシタ', romaji: 'Judoo Aashita', aliases: ['Judau'], rank: 'Piloto Newtype', age: 14, faction: 'Londo Bell', mainUnitId: 'zz-srw3', aceBonus: 'Luck + High Mega Cannon.', stats: { mel: 146, rng: 158, hit: 185, evd: 184, def: 130, man: 148, refNote: 'SRW 3 (1993)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' }, skills: ['Newtype', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', '2x Action (2回行動)'], spirits: [{ name: 'Guts', sp: 25, lv: 1 }, { name: 'Luck', sp: 30, lv: 7 }, { name: 'Focus', sp: 15, lv: 12 }, { name: 'Spirit', sp: 25, lv: 17 }, { name: 'Valor', sp: 35, lv: 22 }], bio: 'Piloto del ZZ Gundam.', status: 'Secondary Source', sources: ['ogs_perfect_file'], auditNote: 'Excelente farmeo de fondos para Upgrades.' },
      { id: 'seabook-srw3', name: 'Seabook Arno', jp: 'シーブック・アノー', romaji: 'Shiibukku Anoo', aliases: ['Seabook'], rank: 'Piloto Newtype', age: 17, faction: 'Londo Bell', mainUnitId: 'f91-srw3', aceBonus: 'Gran evasión en F91.', stats: { mel: 144, rng: 165, hit: 194, evd: 196, def: 122, man: 156, refNote: 'SRW 3 (1993)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, skills: ['Newtype', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', '2x Action (2回行動)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Accel', sp: 10, lv: 12 }, { name: 'Strike', sp: 15, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }], bio: 'Piloto del Gundam F91.', status: 'Secondary Source', sources: ['ogs_perfect_file'], auditNote: 'Alta supervivencia en mapas difíciles.' },
      { id: 'koji-srw3', name: 'Koji Kabuto', jp: '兜甲児', romaji: 'Kabuto Kouji', aliases: ['Koji'], rank: 'Piloto Mazinger Z', age: 17, faction: 'Londo Bell', mainUnitId: 'mazinger-z-srw3', aceBonus: 'Tanque incansable.', stats: { mel: 162, rng: 142, hit: 168, evd: 148, def: 165, man: 140, refNote: 'SRW 3 (1993)' }, terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'B' }, skills: ['2x Action (2回行動)'], spirits: [{ name: 'Guts', sp: 25, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 11 }, { name: 'Spirit', sp: 25, lv: 15 }, { name: 'Valor', sp: 35, lv: 20 }], bio: 'Héroe clásico de Mazinger Z.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Siempre fiable en primera línea.' },
      { id: 'tetsuya-srw3', name: 'Tetsuya Tsurugi', jp: '剣鉄也', romaji: 'Tsurugi Tetsuya', aliases: ['Tetsuya'], rank: 'Piloto Great Mazinger', age: 19, faction: 'Londo Bell', mainUnitId: 'great-mazinger-srw3', aceBonus: 'Especialista aéreo.', stats: { mel: 170, rng: 144, hit: 174, evd: 152, def: 170, man: 146, refNote: 'SRW 3 (1993)' }, terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'B' }, skills: ['Sword Cut (切り払い)', '2x Action (2回行動)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guts', sp: 25, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 16 }, { name: 'Valor', sp: 35, lv: 20 }], bio: 'Piloto de Great Mazinger.', status: 'Secondary Source', sources: ['ogs_perfect_file'], auditNote: 'Gran pegada con Thunder Break.' },
      { id: 'ryoma-srw3', name: 'Ryoma Nagare', jp: '流竜馬', romaji: 'Nagare Ryouma', aliases: ['Ryoma'], rank: 'Piloto Getter Dragon', age: 17, faction: 'Londo Bell', mainUnitId: 'getter-dragon-srw3', aceBonus: 'Daño extremo con Shine Spark.', stats: { mel: 176, rng: 140, hit: 174, evd: 158, def: 162, man: 144, refNote: 'SRW 3 (1993)' }, terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' }, skills: ['2x Action (2回行動)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Spirit', sp: 25, lv: 7 }, { name: 'Guts', sp: 25, lv: 12 }, { name: 'Valor', sp: 35, lv: 20 }, { name: 'Awaken (覚醒)', sp: 60, lv: 34 }], bio: 'Líder del Equipo Getter.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Tu mayor esperanza contra Neo Granzon.' },
      { id: 'masaki-srw3', name: 'Masaki Andoh', jp: 'マサキ・アンドー', romaji: 'Masaki Andou', aliases: ['Cybuster'], rank: 'Señor Elemental del Viento', age: 17, faction: 'La Gias', mainUnitId: 'cybuster-srw3', aceBonus: 'Desbloquea Cosmo Nova y recluta a Lune.', stats: { mel: 154, rng: 146, hit: 184, evd: 196, def: 120, man: 150, refNote: 'SRW 3 (1993)' }, terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' }, skills: ['Sword Cut (切り払い)', '2x Action (2回行動)'], spirits: [{ name: 'Focus', sp: 10, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Accel', sp: 10, lv: 10 }, { name: 'Luck', sp: 35, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken (覚醒)', sp: 55, lv: 35 }], bio: 'Regresa con el Cybuster y Cosmo Nova para enfrentar a los Inspectores y a Neo Granzon.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Vital para cumplir el límite de turnos de Ragnarok.' },
      { id: 'shu-srw3', name: 'Shu Shirakawa (Neo Granzon)', jp: 'シュウ・シラカワ', romaji: 'Shuu Shirakawa', aliases: ['Ragnarok Boss'], rank: 'Jefe Secreto Supremo', age: 25, faction: 'Volkruss / Neo Granzon', mainUnitId: 'neo-granzon', aceBonus: 'Jefe del legendario escenario secreto Ragnarok.', stats: { mel: 195, rng: 210, hit: 230, evd: 225, def: 195, man: 205, refNote: 'Ragnarok (SRW 3)' }, terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' }, skills: ['2x Action (2回行動 — Jefe)'], spirits: [{ name: 'Focus', sp: 0, lv: 1 }, { name: 'Guard', sp: 0, lv: 1 }, { name: 'Valor', sp: 0, lv: 1 }], bio: 'Despierta el poder prohibido de Volkruss en el Neo Granzon, aguardando solo a los jugadores que superan la campaña en tiempo récord.', status: 'Verified', sources: ['ogs_perfect_file'], auditNote: 'Uno de los combates más míticos de la historia de los SRPG.' }
    ],

    arcs: [
      {
        id: 'srw3-main', label: 'Campaña 3rd SRW — Hitos Clave y Ruta Ragnarok (SNES, 1993)',
        scenarios: [
          { id: 's3-01', num: 'Ep. 01', name: 'Nueva Crisis en la Tierra', bm: 'Reunir a Londo Bell frente al resurgir de DC.', boss: 'Remanentes DC' },
          { id: 's3-06', num: 'Ep. 06', name: 'El Despertar de Combattler V y Reideen', bm: 'Incorporar a los nuevos Super Robots aliados.', boss: 'Imperio Campbell / Demonios' },
          { id: 's3-12', num: 'Ep. 12', name: 'La Hija de Bian (Lune y Valsione)', bm: 'Persuadir a Lune Zoldark en combate para sumarla al equipo.', boss: 'Lune (Valsione)' },
          { id: 's3-18', num: 'Ep. 18', name: 'Llegada de los Inspectores', bm: 'Primer choque contra Mekibos, Vigaji y el Imperio Zuvorg.', boss: 'Vigaji / Inspectores' },
          { id: 's3-25', num: 'Ep. 25', name: 'Operación Stardust (GP03 Dendrobium)', bm: 'Desbloquear el GP03 Dendrobium para Kou Uraki.', boss: 'Anavel Gato (GP02A)' },
          { id: 's3-32', num: 'Ep. 32', name: 'El Sol de Daitarn 3', bm: 'Superar la ofensiva combinada de los Inspectores.', boss: 'Sikarog / Agiha' },
          { id: 's3-40', num: 'Ep. 40', name: 'El Auditor Wendolo', bm: 'Derrotar a Wendolo (completar en <420 turnos totales para Ragnarok).', boss: 'Wendolo (Dikastis)' },
          { id: 's3-41', num: 'Ep. Final (Secreto)', name: 'RAGNAROK — Neo Granzon', bm: 'Vencer al legendario Neo Granzon de Shu Shirakawa.', boss: 'Shu Shirakawa (Neo Granzon)' }
        ]
      }
    ],

    ngPlus: {
      title: 'Rutas Ramificadas, Mejoras y Remake Complete Box (PS1)',
      intro: '3rd SRW fue el primer título con rutas ramificadas múltiples, mejoras permanentes con dinero y un escenario secreto final basado en eficiencia de turnos totales.',
      carryOver: [
        'Sistema de Upgrades (Debut 1993): Gasta fondos ganados en batalla para mejorar HP, EN, Armadura, Movilidad y Armas.',
        'Ruta Secreta Ragnarok: Terminar el juego por debajo del límite estricto de turnos totales desbloquea el duelo contra Neo Granzon.',
        'SRW Complete Box (PS1, 1999): Remake 32-bit con gráficos mejorados, música remasterizada y ajustes de balance.'
      ],
      checklist: [
        { id: 'ng3-lune', label: 'Reclutar a Lune Zoldark y el Valsione.' },
        { id: 'ng3-gp03', label: 'Desbloquear el Gundam GP03 Dendrobium.' },
        { id: 'ng3-ragnarok', label: 'Desbloquear el escenario secreto Ragnarok y vencer a Neo Granzon.' }
      ]
    },

    achievements: [
      { id: 'srw3-a1', title: '¡Let’s Combine!', desc: 'Despliega a Combattler V con sus 5 pilotos en 3rd SRW.', pts: 15, tier: 'Bronce' },
      { id: 'srw3-a2', title: 'Testamento de Bian', desc: 'Recluta a Lune Zoldark y su Valsione.', pts: 25, tier: 'Plata' },
      { id: 'srw3-a3', title: 'Fortaleza Orchis', desc: 'Desbloquea el GP03 Dendrobium.', pts: 25, tier: 'Plata' },
      { id: 'srw3-a4', title: 'Sobreviviente de Ragnarok', desc: 'Desbloquea el escenario secreto y derrota a Neo Granzon.', pts: 50, tier: 'Platino' }
    ]
  };

  root.SRW_WOD.SECRETS_DB.srw3 = [
    { id: 'srw3-sec-ragnarok', name: 'Escenario Secreto: Ragnarok (Neo Granzon)', category: 'Escenario', route: 'Final Verdadero', triggerStage: 'Toda la campaña (Límite de turnos)', obtainStage: 'Tras derrotar a Wendolo', prereqs: 'Completar la campaña con eficiencia máxima de turnos totales.', conditions: 'Llegar al final del juego por debajo del umbral de turnos totales (420 turnos en SNES) sin perder mapas para enfrentar a Shu Shirakawa en el Neo Granzon.', tacticalTips: 'Usa Cyflash, High Mega Cannon y Accel/Zeal para recortar turnos en mapas grandes.', missConsequence: 'El juego termina tras Wendolo sin el combate contra Neo Granzon.', gbaVsPs2Note: 'Uno de los secretos más famosos de toda la era SNES.', unitId: 'neo-granzon', status: 'Verified', source: 'SRW 3 (SNES, 1993)' },
    { id: 'srw3-sec-lune', name: 'Reclutar a Lune Zoldark (Valsione)', category: 'Unidad', route: 'Campaña Principal', triggerStage: 'Encuentro con Valsione', obtainStage: 'En combate', prereqs: 'Seguir las elecciones de diálogo y usar a Masaki/Londo Bell.', conditions: 'Persuadir a Lune durante su enfrentamiento para que descubra la verdad sobre DC y los Inspectores.', tacticalTips: 'Despliega siempre a Masaki cuando aparezca el Valsione.', missConsequence: 'Pierdes a Lune y su ataque MAP Psy-Blaster.', gbaVsPs2Note: 'Debut histórico de Lune en la franquicia.', unitId: 'valsione-srw3', status: 'Verified', source: 'SRW 3 (SNES, 1993)' },
    { id: 'srw3-sec-gp03', name: 'Gundam GP03 Dendrobium', category: 'Unidad', route: 'Arco Espacial (0083)', triggerStage: 'Misiones de Gundam 0083', obtainStage: 'Arco Espacial', prereqs: 'Elegir la ruta espacial de Stardust Memory.', conditions: 'Cumplir los eventos de Kou Uraki en la ruta espacial para recibir el colosal GP03 Dendrobium.', tacticalTips: 'Con su I-Field y alcance 2-8 es una pieza clave contra Neo Granzon.', missConsequence: 'Kou permanece en el GP01Fb.', gbaVsPs2Note: 'Secreto icónico de 3rd SRW.', unitId: 'gp03-dendrobium', status: 'Verified', source: 'SRW 3 (SNES, 1993)' }
  ];

  root.SRW_WOD.GAMES_DB.srw3.units.forEach(function (u) {
    root.SRW_WOD.UNIT_HISTORY['srw3:' + u.id] = {
      debut: u.id.includes('valsione') || u.id.includes('neo-granzon') || u.id.includes('combattler') || u.id.includes('reideen') || u.id.includes('daitarn') || u.id.includes('gp03')
        ? 'Super Robot Wars 3 (SNES, 1993)'
        : 'Super Robot Wars 2 (NES, 1991)',
      development: 'Estrenado o rediseñado en el salto de 16-bit de Super Famicom (1993), compatible con el nuevo sistema de mejoras (Upgrades) y partes equipables.',
      campaignRole: u.lore,
      sagaLegacy: 'Formó parte del título que consolidó las mecánicas modernas de SRW e introdujo a los Inspectores y al temible Neo Granzon.'
    };
  });
  root.SRW_WOD.GAMES_DB.srw3.pilots.forEach(function (p) {
    root.SRW_WOD.PILOT_HISTORY['srw3:' + p.id] = {
      debut: 'Super Robot Wars 3 (SNES, 1993)',
      background: 'Protagonista o antagonista clave en la gran guerra de 3rd Super Robot Wars contra los Inspectores y Neo Granzon.',
      campaignRole: p.bio,
      sagaLegacy: 'Contribuyó a convertir a 3rd SRW en el gran clásico de culto de Super Famicom.'
    };
  });

  if (root.SRW_WOD.LORE_DB) {
    root.SRW_WOD.LORE_DB.storyActs.srw3 = [
      { act: 'ACTO I — NUEVA GUERRA DC Y NUEVOS HÉROES', title: 'Combattler V, Reideen, Daitarn 3 y Lune Zoldark', chapters: 'Caps. 01–17', summary: 'Seis meses tras la caída de Bian Zoldark, los remanentes de DC se reorganizan. Londo Bell recibe refuerzos legendarios —Combattler V, Reideen, Daitarn 3 y Gundam 0083— y logra convencer a Lune Zoldark (hija de Bian en el Valsione) de unirse a la defensa de la Tierra.', highlights: ['Debut de Lune Zoldark (Valsione), Combattler V, Reideen y Daitarn 3.', 'Estreno del sistema de Upgrades y Partes equipables en SNES.'], gbaNote: 'Estrenado en Super Famicom el 23 de julio de 1993.', status: 'Verified' },
      { act: 'ACTO II — LOS INSPECTORES Y RAGNAROK', title: 'El Imperio Zuvorg y el Despertar de Neo Granzon', chapters: 'Caps. 18–41 (Secreto)', summary: 'Se cumple la advertencia de Bian Zoldark: los alienígenas Inspectores (Wendolo, Mekibos, Vigaji, Agiha, Sikarog) invaden el sistema solar. Si el jugador demuestra maestría táctica completando la campaña bajo el límite de turnos, Shu Shirakawa desata el Neo Granzon en el escenario secreto Ragnarok.', highlights: ['Debut histórico de los Inspectores (que luego protagonizarían OG2 GBA).', 'Neo Granzon y su Shukutaihou se convierten en leyenda viva de SRW.'], gbaNote: 'Remasterizado en 1999 dentro de SRW Complete Box (PS1).', status: 'Verified' }
    ];
    root.SRW_WOD.LORE_DB.keyCharacters.srw3 = [
      { name: 'Lune Zoldark', role: 'Héroe', faction: 'Londo Bell', desc: 'Hija de Bian Zoldark y piloto del Valsione.' },
      { name: 'Hyouma Aoi', role: 'Héroe', faction: 'Combattler V', desc: 'Líder del equipo de 5 pilotos del Combattler V.' },
      { name: 'Wendolo', role: 'Antagonista', faction: 'Inspectores', desc: 'Comandante supremo de los invasores Inspectores.' },
      { name: 'Shu Shirakawa', role: 'Antagonista', faction: 'Neo Granzon', desc: 'Jefe secreto supremo del escenario Ragnarok.' }
    ];
    root.SRW_WOD.LORE_DB.factions.srw3 = [
      { name: 'Londo Bell', desc: 'Coalición ampliada de Real y Super Robots de la Tierra.' },
      { name: 'Inspectores (Imperio Zuvorg)', desc: 'Invasores alienígenas que debutan en 3rd SRW.' }
    ];
    root.SRW_WOD.LORE_DB.chronology.srw3 = [
      { year: '23 Jul 1993', event: 'Lanzamiento de 3rd SRW en Super Famicom.' },
      { year: '10 Jun 1999', event: 'Remake 32-bit en SRW Complete Box (PS1).' }
    ];
  }
  if (root.SRW_WOD.COMBAT_DB && root.SRW_WOD.COMBAT_DB.combinedAttacks) root.SRW_WOD.COMBAT_DB.combinedAttacks.srw3 = [];
  if (root.SRW_WOD.EXPECTED_COVERAGE) root.SRW_WOD.EXPECTED_COVERAGE.srw3 = { units: 14, pilots: 14, scenarios: 8, weapons: 28, parts: 20, secrets: 3, achievements: 4 };
})(window);
